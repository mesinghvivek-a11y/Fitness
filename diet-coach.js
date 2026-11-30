/* Urzaa.fit Diet Intelligence — introductory meal ideas, not a clinical diet prescription. */
const DIET_COACH_QUESTIONS=[
  ['style','What do you usually eat?',[['veg','Vegetarian'],['vegan','Vegan'],['mixed','Non-vegetarian']]],
  ['focus','What matters most?',[['balanced','Balanced meals'],['protein','Protein-focused meals']]],
  ['meals','How many meals suit your day?',[['3','3 meals'],['4','3 meals + snack']]],
  ['restrictions','Any food allergies or medical dietary restrictions?',[['none','None'],['yes','Yes / unsure']]]
];
let dietCoachDraft=null;
function dietCoachReset(){dietCoachDraft=null;}
function dietCoachAllowed(){return !!authUser&&state.syncMeta?.userId===authUser.id;}
function dietCoachBuild(p){
  if(!['veg','vegan','mixed'].includes(p.style)||!['balanced','protein'].includes(p.focus)||!['3','4'].includes(p.meals)||p.restrictions!=='none')throw Error('This basic planner cannot adapt to dietary restrictions.');
  const vegan=p.style==='vegan',mixed=p.style==='mixed',protein=p.focus==='protein';
  const meals=[
    {meal:'Breakfast',idea:`${protein?'Besan chilla':'Vegetable poha'} · ${vegan?'Unsweetened fortified soy drink':'Plain curd'} · Fruit`},
    {meal:'Lunch',idea:`Roti or rice · ${mixed?'Chicken or dal':protein?'Soya chunks or dal':'Dal'} · Seasonal vegetables`},
    {meal:'Dinner',idea:`Rice or roti · ${mixed?'Fish or beans':vegan?'Tofu or chickpeas':protein?'Paneer or tofu':'Chickpeas or paneer'} · Vegetables`}
  ];
  if(p.meals==='4')meals.splice(2,0,{meal:'Snack',idea:`Fruit · ${vegan||protein?'Roasted chana':'Plain curd or roasted chana'}`});
  return {version:1,preferences:{...p},meals};
}
function dietCoachOpen(rebuild=false){
  if(!dietCoachAllowed())return;
  if(dietCoachDraft?.owner!==authUser.id)dietCoachDraft=null;
  if(rebuild)dietCoachDraft=null;
  if(!rebuild&&dietCoachDraft){dietCoachQuestion();return;}
  const saved=state.profile.dietCoachPlan;
  if(!rebuild&&saved?.version===1&&Array.isArray(saved.meals)){dietCoachPreview(saved,true);return;}
  dietCoachDraft={owner:authUser.id,step:0,prefs:{},transcript:[]};dietCoachQuestion();
}
function dietCoachQuestion(){
  const d=dietCoachDraft;if(!dietCoachAllowed()||!d||d.owner!==authUser.id)return;
  const row=DIET_COACH_QUESTIONS[d.step];if(!row){try{dietCoachPreview(dietCoachBuild(d.prefs),false);}catch(e){setSheetContent(`${coachChatHead()}<div class="coach-panel">${coachChatIntro('I can’t safely adapt this basic plan to your restrictions. Ask a qualified dietitian.')}<button class="outline-button wide" data-action="diet-coach-rebuild">Review answers</button></div>`,'tall');}return;}
  const [key,q,opts]=row;
  setSheetContent(`${coachChatHead()}<div class="coach-panel coach-conversation"><div class="coach-chat-history" role="log" aria-live="polite">${coachChatIntro('Let’s plan your meals.')}${d.transcript.map(t=>`<div class="coach-bubble">${safe(t.q)}</div><div class="coach-bubble mine">${safe(t.a)}</div>`).join('')}<div class="coach-bubble coach-latest">${safe(q)}</div><div class="coach-replies coach-reply-right" aria-label="Choose a reply">${opts.map(([v,label],i)=>`<button class="coach-pill" data-action="diet-coach-answer" data-index="${i}">${safe(label)}</button>`).join('')}</div></div>${coachComposer()}<div class="coach-chat-footer">${d.step?'<button class="muted-link" data-action="diet-coach-back">Change answer</button>':''}<button class="muted-link" data-action="close-modal">Not now</button></div><small class="section-note">Basic meal ideas · On-device</small></div>`,'tall');coachChatScroll();
}
function dietCoachPreview(plan,saved){
  if(!dietCoachAllowed())return;
  setSheetContent(`${coachChatHead()}<div class="coach-panel">${coachChatIntro(saved?'Your saved meal ideas.':'Here are your meal ideas.')}<h3>One-day meal plan</h3>${plan.meals.map(m=>`<div class="coach-summary"><strong>${safe(m.meal)}</strong><small>${safe(m.idea)}</small></div>`).join('')}<p class="section-note">Examples only. Portions and nutrition targets are not calculated. No food is logged automatically.</p>${saved?'':'<button class="primary-button wide" data-action="diet-coach-save">Save meal plan</button>'}<button class="outline-button wide" data-action="diet-coach-rebuild">Change preferences</button></div>`,'tall');
}
function dietCoachAction(action,button){
  if(!dietCoachAllowed())return;
  if(action==='diet-coach-open'||action==='diet-coach-rebuild'){dietCoachOpen(action.endsWith('rebuild'));return;}
  const d=dietCoachDraft;if(!d||d.owner!==authUser.id)return;
  if(action==='diet-coach-back'){const last=d.transcript.pop();if(last){d.step--;delete d.prefs[DIET_COACH_QUESTIONS[d.step][0]];dietCoachQuestion();}return;}
  if(action==='diet-coach-answer'){const row=DIET_COACH_QUESTIONS[d.step],i=Number(button.dataset.index);if(!row||!Number.isInteger(i)||!row[2][i])return;const [key,q,opts]=row;d.prefs[key]=opts[i][0];d.transcript.push({q,a:opts[i][1]});d.step++;dietCoachQuestion();return;}
  if(action==='diet-coach-save'&&d.step===DIET_COACH_QUESTIONS.length){try{const plan=dietCoachBuild(d.prefs);state.profile={...state.profile,dietCoachPlan:plan};state.profileUpdatedAt=new Date().toISOString();state.syncMeta.pendingProfile=true;scheduleSave(false);dietCoachReset();dietCoachPreview(plan,true);toast('Meal plan saved.');}catch(e){toast(e.message,true);}}
}
