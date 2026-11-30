const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const engine=require('../program-engine'),catalog=require('../exercises.json');
const base={adult:true,goal:'muscle',experience:'beginner',days:6,minutes:60,equipment:'full',bench:true,rack:true,pullup:true,priority:'balanced',restrictions:'none',increment:0};
const options={full:[[true,true,true]],basic:[],dumbbells:[],bodyweight:[[false,false,false],[false,false,true]]};
for(const b of [false,true])for(const r of [false,true])for(const p of [false,true])options.basic.push([b,r,p]);
for(const b of [false,true])for(const p of [false,true])options.dumbbells.push([b,false,p]);
const allowed={full:['Bodyweight','Dumbbell','Barbell','Cable Machine','Plate-Loaded & Pin Machines'],basic:['Bodyweight','Dumbbell','Barbell'],dumbbells:['Bodyweight','Dumbbell'],bodyweight:['Bodyweight']};
const lookup=new Map(catalog.map(e=>[e.id,e]));let successful=0,blocked=0;
for(const [equipment,setups] of Object.entries(options))for(const [bench,rack,pullup] of setups)for(const days of [2,3,4,5,6])for(const experience of ['beginner','intermediate','advanced'])for(const minutes of [30,45,60,75])for(const goal of ['muscle','strength','fatloss','fitness'])for(const priority of ['balanced','vtaper','chest','legs']){
 const pref={...base,equipment,bench,rack,pullup,days,experience,minutes,goal,priority};let plan;
 try{plan=engine.generate(pref,catalog);}catch(e){assert.ok(equipment==='bodyweight'&&!pullup&&days>=5);assert.match(e.message,/pulling equipment/);blocked++;continue;}
 assert.equal(plan.days,days);assert.equal(plan.week.length,7);assert.equal(plan.week.filter(d=>d.exercises.length).length,days);assert.equal(plan.week.filter(d=>!d.exercises.length).length,7-days);
 for(const d of plan.week){assert.ok(d.minutes<=minutes);assert.equal(new Set(d.exercises.map(e=>e.exercise_id)).size,d.exercises.length);for(const p of d.exercises){const e=lookup.get(p.exercise_id);assert.ok(e&&allowed[equipment].includes(e.equipment));assert.ok(bench||!['flat_bench','incline_bench'].includes(e.equipment_setup));assert.ok(rack||!['ex_101','ex_102','ex_627'].includes(e.id));assert.ok(pullup||!['ex_502','ex_609'].includes(e.id));if(experience==='beginner'){assert.ok(p.sets<=2);assert.equal(p.rir,3);}}}successful++;
}
assert.equal(successful+blocked,14400);
// UI contract: full gym skips accessories, returning to limited equipment restores question, and old age is reused.
let html='';const state={profile:{age:25},logs:{},syncMeta:{userId:'u'},activeDate:'2026-11-30'};const ctx={state,authUser:{id:'u'},masterExercises:catalog,UrzaaProgram:engine,safe:x=>String(x??''),sheetHead:x=>x,setSheetContent:x=>html=x,toast:()=>{},scheduleSave:()=>{},toDateKey:()=> '2026-11-30',shiftDate:(d,n)=>new Date(Date.parse(d)+n*86400000).toISOString().slice(0,10),document:{getElementById:()=>({value:''})}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(require.resolve('../coach.js'),'utf8'),ctx);
ctx.coachOpen();assert.doesNotMatch(html,/18 or older/);for(const i of [0,0,4,2,0])ctx.coachAnswer(i);assert.match(html,/muscle groups/);assert.doesNotMatch(html,/Which accessories/);assert.equal(vm.runInContext('coachDraft.bench&&coachDraft.rack&&coachDraft.pullup',ctx),true);
ctx.coachAction('coach-back',{});ctx.coachAnswer(1);assert.match(html,/Which accessories/);assert.equal(vm.runInContext('coachDraft.bench||coachDraft.rack||coachDraft.pullup',ctx),false);
ctx.coachAction('coach-back',{});ctx.coachAnswer(0);ctx.coachAnswer(0);ctx.coachAnswer(0);assert.match(html,/6 days \/ week/);assert.equal(vm.runInContext('coachPreview.week.filter(d=>d.exercises.length).length',ctx),6);ctx.coachSave();assert.equal(state.profile.coachProgram.days,6);
const p=state.profile.coachProgram;ctx.coachCalendarImport(p,state.activeDate);state.profile.coachCalendar[state.activeDate].day.exercises[0].sets=1;assert.equal(ctx.coachDailyPlan(p).week[0].exercises[0].sets,1);assert.notEqual(p.week[0].exercises[0].sets,1);
state.logs[state.activeDate]={workout_history:[{status:'completed'}]};assert.match(ctx.coachCalendarTimeline(state.activeDate),/Completed · Day 1/);
const fixture={'2026-11-29':{workout_history:[{exercises:[{exercise_id:'ex_101',feel:'hard',coachActualRir:2,coachForm:'good',sets:[1,2,3].map(()=>({completed:true,weight:50,reps:12}))}]}]}};assert.ok(engine.progression(fixture,'ex_101',{sets:3,repMax:12,rir:2},'2026-11-30',2.5).weight<50);
assert.equal(engine.recordWeight({},'2026-11-30',22)['2026-11-30'],22);assert.equal(engine.weightTrend({'2026-11-30':22},'2026-11-30').current,22);
console.log(`Stability: ${successful} valid schedules, ${blocked} explicit equipment limitations; ${successful+blocked} cases. UI, calendar, progression and weight checks passed.`);
