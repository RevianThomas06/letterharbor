const {test} = require('node:test');
const assert = require('node:assert/strict');
const m = require('../engine.js');

test('an overdue draft cannot enter review',()=>{
  const draft=m.initial();
  assert.equal(m.state({...draft,now:draft.due+1e9}),'Draft');
});
test('two full days of grace, then a manual review',()=>{
  const s=m.change(m.initial(),'enable');
  assert.equal(m.state(s),'Scheduled');
  assert.equal(m.state({...s,now:s.due}),'Grace period');
  const late={...s,now:s.due+2*86400000};
  assert.equal(m.state(late),'Ready for review');
  assert.equal(m.state(m.change(late,'check')),'Scheduled');
});
test('editing a recipient or schedule revokes approval',()=>{
  const s=m.change(m.initial(),'enable');
  assert.equal(m.edit(s,{...s,to:'Sam'}).active,false);
  assert.equal(m.change(s,'schedule',1).active,false);
  assert.throws(()=>m.edit(s,{...s,to:'  '}));
});
