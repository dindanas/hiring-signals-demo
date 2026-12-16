const escape = value => String(value ?? '').replace(/[&<>"']/g, ch =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
const limit = 1000;

export function createTrialNotes({ persistent = false } = {}) {
  const notes = new Map();
  const storageKey = id => 'hiring-signals-demo-trial-v1:' + id;
  function read(id) {
    try { return (persistent ? localStorage.getItem(storageKey(id)) : notes.get(id)) ?? ''; }
    catch { return ''; }
  }
  function editor(id) {
    const saved = read(id);
    return '<details class="trial-note"><summary>' + (saved ? 'Trial idea' : 'Add trial idea') + '</summary>' +
      '<form class="review-form" data-trial-note="' + escape(id) + '">' +
      '<label>What would you trial?<textarea name="trial" required rows="3" maxlength="' + limit + '">' +
      escape(saved) + '</textarea></label>' +
      '<p class="review-hint">' + (persistent ? 'Saved in this browser.' : 'Reloading, replacing or clearing this import removes the idea.') +
      '</p><div class="trial-note-actions"><button type="submit" class="outline-btn">Save idea</button>' +
      '<button type="submit" name="remove" formnovalidate class="text-btn"' + (saved ? '' : ' hidden') + '>Remove idea</button></div>' +
      '<p class="review-hint" role="status"></p></form></details>';
  }
  function bind(root) {
    root.addEventListener('submit', event => {
      const form = event.target;
      if (!form.matches('[data-trial-note]')) return;
      event.preventDefault();
      const id = form.dataset.trialNote;
      const field = form.elements.namedItem('trial');
      const status = form.querySelector('[role="status"]');
      const remove = form.elements.namedItem('remove');
      const deleting = event.submitter === remove;
      const value = deleting ? '' : field.value.trim();
      if (!deleting && (!value || value.length > limit)) {
        status.textContent = 'Enter a trial idea of up to 1,000 characters.';
        field.focus();
        return;
      }
      try {
        if (persistent) {
          if (deleting) localStorage.removeItem(storageKey(id));
          else localStorage.setItem(storageKey(id),value);
        } else if (deleting) notes.delete(id);
        else notes.set(id,value);
      } catch {
        status.textContent = 'Could not save your change. Your draft is still here.';
        return;
      }
      field.value = value;
      remove.hidden = deleting;
      form.parentElement.querySelector('summary').textContent = deleting ? 'Add trial idea' : 'Trial idea';
      status.textContent = deleting ? 'Idea removed.' : 'Idea saved.';
      if (deleting) field.focus();
    });
  }
  return { editor, bind, clear: () => notes.clear() };
}
