'use strict';
const Model = (()=>{
  const day=86400000;
  const start=Date.UTC(2026,5,8,10);
  function nextCheck(now,weekday) {
    if(!Number.isInteger(weekday) || weekday<0 || weekday>6) throw Error('Invalid day');
    return now+((7+weekday-new Date(now).getUTCDay())%7 || 7)*day;
  }
  function initial(){
    return {now:start,weekday:0,due:nextCheck(start,0),active:false,grace:2,
      to:'Mira R.',subject:'The Sunday train',
      body:'Dear Mira,\n\nI still think of the train we took on Sundays. You always picked the window seat, even in the rain.\n\nWith love, R.'};
  }
  function state(s){
    if(!s.active) return 'Draft';
    if(s.now<s.due) return 'Scheduled';
    return s.now<s.due+s.grace*day?'Grace period':'Ready for review';
  }
  function edit(s,fields){
    const {to,subject,body}=fields;
    if(![to,subject,body].every(x=>typeof x==='string' && x.trim())) throw Error('Complete all three fields.');
    return {...s,to:to.trim(),subject:subject.trim(),body:body.trim(),active:false};
  }
  function change(s,action,weekday=s.weekday){
    switch(action){
      case 'schedule':return {...s,weekday,due:nextCheck(s.now,weekday),active:false};
      case 'enable':return {...s,active:true,due:nextCheck(s.now,s.weekday)};
      case 'pause':return {...s,active:false};
      case 'check':return {...s,due:nextCheck(Math.max(s.due,s.now),s.weekday)};
      case 'advance':return {...s,now:s.now+day};
      default:throw Error('Unknown action');
    }
  }
  return {initial,state,change,edit,nextCheck};
})();
if (typeof module !== 'undefined') module.exports = Model;
