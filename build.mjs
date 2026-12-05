import fs from 'fs';
import {loadPyodide} from 'pyodide';
await import('./app/src/main/assets/www/pycore.js');
const py = await loadPyodide();
PyCore.init(py);
const files = fs.readdirSync('src').filter(f=>/^u\d+\.mjs$/.test(f)).sort((a,b)=>parseInt(a.slice(1))-parseInt(b.slice(1)));
const units = [];
for (const f of files) units.push((await import('./src/'+f)).default);
function run(code, answers=[]) { py.runPython("import os\nfor _f in os.listdir('.'):\n    os.remove(_f) if os.path.isfile(_f) else None"); let out=''; const r = PyCore.run(code, answers, t=>out+=t); return {out, r}; }
const norm = s => String(s).split('\n').map(x=>x.replace(/\s+$/,'')).join('\n').replace(/^\n+|\n+$/g,'');
let bad = 0, nl=0, nq=0, nb=0;
const ids = new Set();
for (const u of units) for (const l of u.lessons) {
  nl++;
  if (ids.has(l.id)) { console.log('DUP id', l.id); bad++; } ids.add(l.id);
  for (const b of l.blocks) if (b.code != null) {
    nb++;
    const {out, r} = run(b.code, b.inputs||[]);
    if (b.err) { if (r.status!=='error') { console.log(l.id,'expected error but', r.status, b.code.slice(0,40)); bad++; } continue; }
    if (r.status!=='ok') { console.log(l.id,'BLOCK FAIL', JSON.stringify(r), b.code.slice(0,60)); bad++; continue; }
    if (b.out != null && norm(b.out)!==norm(out)) { console.log(l.id,'OUT MISMATCH', JSON.stringify(b.out), JSON.stringify(out)); bad++; }
    if (b.out == null && out.trim() && !b.noout) b.out = out.replace(/\n+$/,''); // fill
    if (b.out == null && b.show !== false && !out.trim()) {}
  }
  const ex = l.exercise;
  if (ex) {
    const {out, r} = run(ex.solution);
    if (r.status!=='ok' || norm(out)!==norm(ex.expected)) { console.log(l.id,'EXERCISE MISMATCH', JSON.stringify(ex.expected), JSON.stringify(out), r.status); bad++; }
    const s = run(ex.starter);
    if (s.r.status==='ok' && norm(s.out)===norm(ex.expected)) { console.log(l.id,'starter already passes'); bad++; }
  }
  if (!l.quiz || l.quiz.length<3) { console.log(l.id,'quiz <3'); bad++; }
  for (const [i,q] of (l.quiz||[]).entries()) {
    nq++;
    if (q.a==null || !q.opts[q.a]) { console.log(l.id,'q',i,'bad answer idx'); bad++; }
    if (new Set(q.opts).size!==q.opts.length) { console.log(l.id,'q',i,'dup options'); bad++; }
    if (q.check) {
      const {out, r} = run(q.code);
      if (r.status!=='ok') { console.log(l.id,'q',i,'code error', JSON.stringify(r)); bad++; }
      else if (norm(out)!==norm(q.opts[q.a])) { console.log(l.id,'q',i,'ANSWER MISMATCH out=',JSON.stringify(out),'ans=',JSON.stringify(q.opts[q.a])); bad++; }
    }
  }
}
const data = { version: '1.0', units: units.map(u=>({id:u.id,title:u.title,intro:u.intro,lessons:u.lessons.map(l=>({id:l.id,title:l.title,blocks:l.blocks.map(b=>{const c={...b}; delete c.err; return c;}),exercise:l.exercise&&{task:l.exercise.task,starter:l.exercise.starter,expected:l.exercise.expected,solution:l.exercise.solution,hint:l.exercise.hint},quiz:l.quiz.map(q=>{const c={...q}; delete c.check; return c;})}))})) };
fs.writeFileSync('app/src/main/assets/www/course.js', 'window.COURSE='+JSON.stringify(data)+';');
console.log(`units=${units.length} lessons=${nl} blocks=${nb} questions=${nq} problems=${bad}`);
process.exit(bad?1:0);
