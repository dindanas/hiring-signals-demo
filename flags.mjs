const databaseName = 'hiring-assessment-feedback-loop-v5';

export const populations = {
  stage:'eligible stage cases',
  probation:'completed probation reviews'
};

export const decisionLabels = {
  keep:'Keep current assessment', trial:'Try an assessment change', defer:'Defer review'
};

export function flagPopulation(flag) {
  const count = flag.cases.length;
  const contributing = flag.saves.filter(entry => entry.population);
  if (!contributing.length) return { count };
  const names = [...new Set(contributing.map(entry => entry.population))];
  if (names.length > 1) return { count, context:'Coverage and probation' };
  const signature = entry => JSON.stringify([...new Set(entry.eligibleCaseIds ?? [])].sort());
  const first = contributing[0];
  const comparable = first.eligibleCaseIds?.length === first.denominator &&
    contributing.every(entry => entry.denominator === first.denominator && signature(entry) === signature(first)) &&
    flag.cases.every(item => first.eligibleCaseIds.includes(item.caseId));
  return comparable ? { count, denominator:first.denominator, label:first.population } : { count };
}

export function evidenceKeys(flag) {
  const perCase = flag.cases.flatMap(item => [
    JSON.stringify([item.caseId]),
    ...['supporting','qualifying','background'].flatMap(kind =>
      item[kind].map(ref => JSON.stringify([item.caseId,kind,ref])))
  ]);
  return [...new Set([
    ...perCase,
    ...flag.saves.flatMap(entry => (entry.qualifying ?? []).map(ref => JSON.stringify(['comparison',ref])))
  ])].sort();
}

export function flagDisposition(flag) {
  const latest = flag.decisions.at(-1);
  if (!latest) return { label:'Needs decision', needsDecision:true };
  const reviewed = new Set(latest.reviewedEvidence);
  const hasNewEvidence = evidenceKeys(flag).some(key => !reviewed.has(key));
  return {
    latest, hasNewEvidence, needsDecision:hasNewEvidence,
    label:hasNewEvidence ? 'Needs decision' : decisionLabels[latest.outcome]
  };
}

function mergeCase(previous, next) {
  if (!previous) return next;
  return {
    ...next,
    supporting:[...new Set([...previous.supporting, ...next.supporting])],
    qualifying:[...new Set([...previous.qualifying, ...next.qualifying])],
    background:[...new Set([...previous.background, ...next.background])]
  };
}

export function applyFlagChange(previous, change) {
  if (change.type === 'keep-case') {
    const review = applyFlagChange(previous,{ ...change,type:'save' });
    return applyFlagChange(review,{ type:'decision',entry:change.decision });
  }
  if (change.type === 'save') {
    const { group, entry } = change;
    if (change.append && (!previous || previous.status !== 'saved' ||
        previous.criterionId !== group.criterionId || previous.stage !== group.stage ||
        previous.scorecard !== group.scorecard)) throw new Error('The existing review question is unavailable.');
    const cases = new Map((previous?.cases ?? []).map(item => [item.caseId, item]));
    for (const item of entry.cases) cases.set(item.caseId, mergeCase(cases.get(item.caseId), item));
    return {
      ...previous, ...group, status:'saved',
      cases:[...cases.values()].sort((a, b) => a.caseId.localeCompare(b.caseId)),
      saves:[...(previous?.saves ?? []), entry],
      decisions:previous?.decisions ?? []
    };
  }
  if (!previous) throw new Error('This flag no longer exists.');
  if (change.type === 'status') return { ...previous, status:change.status };
  if (change.type === 'decision') {
    if (previous.status !== 'saved') throw new Error('Reopen this flag before recording a decision.');
    const entry = { ...change.entry, reviewedEvidence:change.entry.reviewedEvidence ?? evidenceKeys(previous) };
    return { ...previous, decisions:[...previous.decisions, entry] };
  }
  throw new Error('Unknown queue change.');
}

export function createQueue(database = globalThis.indexedDB) {
  let connection;
  function open() {
    if (!connection) {
      connection = new Promise((resolve, reject) => {
        const request = database.open(databaseName, 1);
        request.onupgradeneeded = () => request.result.createObjectStore('flags', { keyPath:'id' });
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      }).catch(error => {
        connection = null;
        throw error;
      });
    }
    return connection;
  }
  return {
    async read() {
      const db = await open();
      return new Promise((resolve, reject) => {
        const request = db.transaction('flags', 'readonly').objectStore('flags').getAll();
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    },
    async change(id, change) {
      const db = await open();
      return new Promise((resolve, reject) => {
        const tx = db.transaction('flags', 'readwrite');
        const store = tx.objectStore('flags');
        let failure;
        const request = store.get(id);
        // IndexedDB serializes read/write transactions on this store across tabs.
        request.onsuccess = () => {
          try {
            store.put(applyFlagChange(request.result, change));
          } catch (error) {
            failure = error;
            tx.abort();
          }
        };
        tx.oncomplete = () => resolve();
        tx.onabort = () => reject(failure ?? tx.error ?? new Error('Queue update was interrupted.'));
        tx.onerror = () => {};
      });
    }
  };
}


// Compare saved snapshots with the evidence the lead actually reviewed. This also
// detects additions from another tab while the lead's decision form was open.
export function additionsSinceDecision(flag) {
  const latest = flag.decisions.at(-1);
  if (!latest) return [];
  const seen = new Set(latest.reviewedEvidence ?? []);
  const additions = [];
  for (const entry of flag.saves) {
    const keys = evidenceKeys({cases:entry.cases,saves:[entry]});
    const fresh = keys.filter(key => !seen.has(key));
    if (fresh.length) additions.push({at:entry.at, items:fresh.map(key => JSON.parse(key))});
    for (const key of fresh) seen.add(key);
  }
  return additions.reverse();
}
