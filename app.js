'use strict';
const days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
let letter=Model.initial();
let draft={...letter};
const art='<img class="letter" alt="" src="docs/letter.svg">';
const date=t=>new Date(t).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'long',timeZone:'UTC'});
const meta=()=>row('Recipient',esc(letter.to))+row('Check-in',days[letter.weekday]+' · 10 am')+row('Status',pill(Model.state(letter)));
function render(){
  const s=letter;
  if(page===0){
    show('A letter for later','Write a sample note. Only this tab holds your draft.',
      pair(panel('Your letter',`<form>
        ${field('Recipient','to',draft.to,'required maxlength="60"')}
        ${field('Subject','subject',draft.subject,'required maxlength="120"')}
        <label>Message<textarea name="body" required maxlength="4000" rows="6">${esc(draft.body)}</textarea></label>
        ${actions('<button class="primary">Save draft</button>',button('Discard edits','discard'))}
      </form>`),panel('',art+'<h2>'+esc(s.subject)+'</h2>'+meta()+
        '<p>Saving changes pauses the schedule. Use fictional details only.</p>'+actions(go('Review check-ins',1))),'wide'));
  } else if(page===1){
    show('Your next check-in','Choose a day to check in each week. This clock starts in June 2026.',
      pair(panel('Weekly schedule',choose('Day of the week','weekday',days,days[s.weekday])+
        row('Simulated date',date(s.now))+row('Next scheduled date',date(s.active?s.due:Model.nextCheck(s.now,s.weekday)))+
        row('Grace period','48 hours')+'<p>Changing the day pauses the schedule. Confirm the new settings under Delivery.</p>'+
        actions(go('Review delivery',2))),panel('How it works',art+
          '<p>A check-in moves the deadline forward. If you miss one, there are two days to check in before the letter is marked for review.</p>')));
  } else {
    show('Review delivery','The preview never sends a letter or contacts the recipient.',
      pair(panel(esc(s.subject),meta()+`<blockquote>${esc(s.body)}</blockquote>`),
      panel('Try the schedule',row('Demo clock',date(s.now))+row(s.active?'Due':'First check-in',date(s.active?s.due:Model.nextCheck(s.now,s.weekday)))+
        (s.active?row('Review opens',date(s.due+s.grace*86400000)):'')+
        '<p>Enable the simulation, then advance the clock to see how a missed check-in changes the status.</p>'+
        (s.active?actions(button('Check in','check','primary'),button('Advance 1 day','advance'),button('Pause','pause')):
          actions(button('Enable simulation','enable','primary'))))));
  }
}
function act(action){
  if(action==='discard') draft={...letter};
  else letter=Model.change(letter,action);
  render();
}
document.addEventListener('input',e=>{
  if(page===0 && e.target.name) draft[e.target.name]=e.target.value;
});
document.addEventListener('change',e=>{
  if(e.target.name==='weekday'){
    letter=Model.change(letter,'schedule',days.indexOf(e.target.value));
    render();
  }
});
document.addEventListener('submit',e=>{
  e.preventDefault();
  try {
    letter=Model.edit(letter,draft);
    draft={...letter};
    render();
    notice('Draft saved in this tab. Scheduling is off.');
  } catch(err){ notice(err.message); }
});

render();
