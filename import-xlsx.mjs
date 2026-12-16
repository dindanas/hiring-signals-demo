// Read the subset of XLSX used by the import template. No script, formula, or remote link is executed.
export async function readWorkbook(file,required) {
  const fail = message => { throw new Error(message); };
  if (!file || !/\.xlsx$/i.test(file.name) || !file.size || file.size > 5_000_000)
    fail('Choose an .xlsx workbook under 5 MB.');
  const bytes=new Uint8Array(await file.arrayBuffer()), v=new DataView(bytes.buffer);
  const dec=new TextDecoder('utf-8'), u16=i=>v.getUint16(i,true), u32=i=>v.getUint32(i,true);
  let end=bytes.length-22;
  for (;end>=Math.max(0,bytes.length-65557);end--) if(u32(end)===0x06054b50 && end+22+u16(end+20)===bytes.length) break;
  if(end<0 || end<bytes.length-65557 || u16(end+4) || u16(end+6)) fail('This isn’t a supported Excel workbook.');
  const count=u16(end+10), offset=u32(end+16), files=new Map();
  if(!count || count>1024 || offset+u32(end+12)>end) fail('Workbook archive is too large or damaged.');
  let at=offset, budget=0;
  for(let i=0;i<count;i++){
    if(at+46>end || u32(at)!==0x02014b50) fail('Workbook archive is damaged.');
    const n=u16(at+28), next=at+46+n+u16(at+30)+u16(at+32);
    if(next>end) fail('Workbook archive is damaged.');
    const name=dec.decode(bytes.subarray(at+46,at+46+n));
    if(files.has(name)) fail('Workbook contains duplicate archive entries.');
    files.set(name,{local:u32(at+42),method:u16(at+10),flags:u16(at+8),size:u32(at+20),plain:u32(at+24)});at=next;
  }
  async function xml(name) {
    const f=files.get(name);
    if(!f || f.local+30>offset || u32(f.local)!==0x04034b50 || f.plain>8_000_000 ||
        (budget+=f.plain)>16_000_000 || f.flags&1 || ![0,8].includes(f.method)) fail('Workbook contains an unsupported or oversized sheet.');
    const start=f.local+30+u16(f.local+26)+u16(f.local+28);
    if(start+f.size>offset) fail('Workbook archive is damaged.');
    const raw=bytes.subarray(start,start+f.size);
    let value;
    if(f.method===0) value=raw;
    else {
      const reader=new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
      value=new Uint8Array(f.plain); let used=0;
      try {
        for(;;){const {done,value:chunk}=await reader.read();if(done)break;
          if(used+chunk.length>value.length) fail('A workbook sheet exceeds its declared size.');
          value.set(chunk,used);used+=chunk.length;
        }
      } finally { await reader.cancel().catch(()=>{}); }
      if(used!==value.length) fail('A workbook sheet is incomplete.');
    }
    if(value.length!==f.plain) fail('A workbook sheet is incomplete.');
    const str=dec.decode(value);
    if(/<!DOCTYPE|<!ENTITY/i.test(str)) fail('Unsupported workbook XML.');
    const doc=new DOMParser().parseFromString(str,'application/xml');
    if(doc.querySelector('parsererror')) fail('Could not read the workbook.');
    return doc;
  }
  const main=await xml('xl/workbook.xml'), rel=await xml('xl/_rels/workbook.xml.rels');
  const list=(root,tag)=>[...root.getElementsByTagNameNS('*',tag)];
  const map=new Map(list(rel,'Relationship').filter(e=>e.getAttribute('TargetMode')!=='External').map(e=>[e.getAttribute('Id'),e.getAttribute('Target')]));
  const sheets=new Map(list(main,'sheet').map(e=>[e.getAttribute('name'),e.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id')]));
  const stringValue=e=>list(e,'t').map(t=>t.textContent).join('');
  const strings=files.has('xl/sharedStrings.xml')?list(await xml('xl/sharedStrings.xml'),'si').map(stringValue):[];
  const result={};
  for(const name of required){
    const target=map.get(sheets.get(name));
    if(!target) fail('Missing sheet: '+name+'.');
    const path=target.startsWith('/')?target.slice(1):'xl/'+target;
    if(!/^xl\/worksheets\/[a-zA-Z0-9_.-]+\.xml$/.test(path)) fail('Unsupported sheet link: '+name+'.');
    const nodes=list(await xml(path),'row');
    if(nodes.length>10001) fail(name+' has more than 10,000 rows.');
    result[name]=nodes.map((row,i)=>{
      const values=[];
      for(const cell of list(row,'c')){
        if(list(cell,'f').length) fail(name+' row '+(row.getAttribute('r')??i+1)+': paste values, not formulas.');
        const col=cell.getAttribute('r')?.match(/^([A-Z]+)\d+$/)?.[1];
        if(!col) fail('Invalid cell reference in '+name+'.');
        const index=[...col].reduce((n,c)=>26*n+c.charCodeAt(0)-64,0)-1;
        if(index>100){if(cell.textContent.trim())fail('Unexpected columns in '+name+'.');continue;}
        const type=cell.getAttribute('t'), raw=list(cell,'v')[0]?.textContent??'';
        if(type==='e') fail('Fix the spreadsheet error in '+name+' '+cell.getAttribute('r')+'.');
        if(type==='s' && !Object.hasOwn(strings,Number(raw))) fail('Invalid text reference in '+name+'.');
        values[index]=type==='s'?strings[Number(raw)]:type==='inlineStr'?stringValue(cell):raw;
      }
      return {line:Number(row.getAttribute('r'))||i+1, values};
    });
  }
  return result;
}
