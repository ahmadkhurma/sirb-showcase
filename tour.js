'use strict';
const chapters = [
 {label:'App landing',title:'Start on the group map.',copy:'The landing page combines the active group, people on the map, and quick access to updates. Try the group switcher or jump into a workflow directly from the phone.',steps:[
 ['sirb-landing','App landing page','The map and member list give people two ways to find what they need. Use the group name to change contexts.',50,10,'Tap the group name or another marked control on the phone.','home'],
 ['sirb-switch','Switch groups','A person could be an admin in one group and a member in another. The picker makes both the active group and role visible.',50,55,'Choose the family admin view or preview the member view.','switch']]},
 {label:'Onboarding',title:'Show the value before asking for access.',copy:'The five introductory screens explain why group sharing, saved places and driving insights matter before users start setup.',steps:[
 ['intro-1','Welcome to Sirb','Introduce the core promise: staying connected with the people in a group.',61,92,'Tap the page indicators to continue.'],
 ['intro-2','Track your group','Introduce a shared map for family members or employees.',63,92,'Continue to places.'],
 ['intro-3','Set up places','Show how arrival and departure updates relate to a boundary on the map.',64,92,'Continue to driving events.'],
 ['intro-4','Review driving events','Explain why the app surfaces events rather than showing only a position on the map.',65,92,'Continue to reports.'],
 ['intro-5','Start with a clear next step','Weekly reports summarize trips and events. A clear final action leads to setup.',50,90,'Tap Let’s Get Started.']]},
 {label:'Account & groups',title:'Set up access and invite a group.',copy:'The setup covers phone verification, permissions, and group invitations. The demo never asks for your number or contacts.',steps:[
 ['sign-in','Enter a phone number','Start with one phone number field and explain what happens next.',50,29,'Tap the field to preview verification.'],
 ['verify','Verify the code','Keep account verification in a separate step with space for each digit. The example number is hidden here.',51,20,'Continue to location access.'],
 ['location','Explain location access','Explain why location is useful before asking for it.',75,90,'Continue without granting access in the demo.'],
 ['notifications','Introduce notifications','Explain why a group might need timely updates before opening system permissions.',75,90,'Continue to group setup.'],
 ['group-name','Name the group','A recognizable name gives invitees context before joining.',52,91,'Tap Next to preview adding contacts.'],
 ['group-contacts','Choose group members','Give a clear limit before people start selecting contacts.',52,91,'Continue to the invitation preview.'],
 ['group-invite','Send an invitation','Explain what the SMS will do before it is sent.',52,91,'Continue to the next chapter.']]},
 {label:'Places',title:'Know what counts as an arrival.',copy:'Create a place by drawing a boundary on the map, then give it a name the group understands.',steps:[
 ['place-radius','Set a boundary','The visible radius explains what counts as arriving or leaving.',52,90,'Tap Next to name the place.'],
 ['place-name','Name the place','A clear label makes later notifications understandable without reading an address.',52,89,'Tap Finish to explore urgent alerts.']]},
 {label:'Urgent alerts',title:'Follow the original Panic flow.',copy:'Try the original General Alert journey, including the chance to cancel and the map control that ends an active alert. Nothing is sent.',steps:[
 ['panic-menu','Choose General','The original picker groups common vehicle emergencies, SOS and a General alert.',75,43,'Tap the General tile.','panic-choice'],
 ['panic-menu','Press and hold','The circular control requires a deliberate hold, reducing accidental alerts.',50,77,'Press and hold. With a keyboard, use Enter or Space.','hold'],
 ['panic-countdown','Cancel before sending','The original countdown gives ten seconds to cancel an accidental alert.',50,89,'Try Cancel Alert, or let the ten seconds run out.','countdown'],
 ['panic-sent','Confirm the alert was sent','The original success screen tells the user that the alert reached their admin. In this demo, no one is contacted.',0,0,'The next screen shows how to stop an active alert.','sent'],
 ['panic-active','End Panic Alert','Once the alert is active, the original map offers a dedicated End Panic Alert button.',50,68.5,'Tap End Panic Alert on the map.','active'],
 ['alert-ended','Confirm that it ended','The final confirmation makes it clear that the Panic alert is no longer active.',50,65,'Tap Done to dismiss the confirmation.','ended']]},
 {label:'Driving',title:'Understand what happened on a trip.',copy:'Move from a weekly summary into an event and back to a specific route or date.',steps:[
 ['driving-report','Read the weekly report','A summary provides speed, distance, trip count and driving events.',25,54,'Tap a driving metric to inspect it.'],
 ['driving-insight','Inspect a driving metric','The selected metric gets its own chart rather than crowding the summary.',53,64,'Continue to the date filter.'],
 ['driving-calendar','Filter by date','The calendar narrows the report to the period someone needs to review.',73,89,'Tap Apply to view a trip detail.'],
 ['trip-detail','Read an event in context','The map and playback timeline connect a driving event to a point on the trip. Street and stop labels are masked in this portfolio copy.',50,65,'Continue to notifications.']]},
 {label:'Notifications',title:'Make updates easy to find.',copy:'A dedicated notification center puts group updates in one place and explains what to expect when none have arrived.',steps:[
 ['alerts-inbox','Open the notification center','The original inbox distinguishes urgent notifications from general updates.',12,10,'Use the phone’s Back arrow, or select the empty state in the demo steps.','notification-back'],
 ['alerts-empty','Design the empty state','This view explains what people can expect before notifications arrive.',12,10,'Use the phone’s Back arrow to return to the map.','notification-back']]}
];
const $ = id=>document.getElementById(id);
const el = {chapters:$('chapters'), steps:$('steps'), shot:$('shot'), hotspot:$('hotspot'), count:$('panic-count'), action:$('step-action')};
let context='family';
let c=0,s=0,playing=false,playTimer=0,holdTimer=0,countTimer=0,clickGuard=0;
const markers={'sirb-member':'Figma design · member view','sirb-landing':'Figma design','sirb-switch':'Figma design · group picker','intro-1':'Figma design','intro-2':'Figma design','intro-3':'Figma design','intro-4':'Figma design','group-map':'Figma design','alert-ended':'Figma design · alert ended','place-radius':'Figma design','place-name':'Figma design','trip-detail':'Figma design'};
const current=()=>chapters[c].steps[s];
const variant=()=>current()[6];
const btn=(str,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=str;b.addEventListener('click',fn);return b;};
const chapterBtns=chapters.map((chapter,i)=>{const b=btn(chapter.label,()=>{pause(); go(i,0);});el.chapters.append(b);return b;});
function haltTimers(){clearTimeout(holdTimer);clearInterval(countTimer);holdTimer=0;countTimer=0;}
function startCountdown(){
 const end=Date.now()+10000;
 const tick=()=>{
  const sec=Math.max(0,Math.ceil((end-Date.now())/1000));
  if(sec<1){const refocus=document.activeElement===el.hotspot;go(c,s+1);if(refocus)el.action.focus({preventScroll:true});return;}
  el.count.textContent=String(sec);
 };
 tick();countTimer=setInterval(tick,100);
}
const hotspotLabels={'panic-choice':'Choose General alert',hold:'Press and hold to start the countdown',countdown:'Cancel Alert',active:'End Panic Alert',ended:'Done','notification-back':'Back to group map'};
function go(ch,st,notice){
 haltTimers();clearTimeout(playTimer);c=ch;s=st;
 const chapter=chapters[c], [asset,title,description,x,y,prompt,mode]=current();
 const memberHome=mode==='home'&&context!=='family';
 const file=memberHome?(context==='after-alert'?'panic-cleared':'sirb-member'):asset;
 chapterBtns.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===c)));
 $('chapter-label').textContent=chapter.label;$('chapter-title').textContent=chapter.title;$('chapter-copy').textContent=chapter.copy;
 $('step-index').textContent=String(s+1).padStart(2,'0')+' / '+String(chapter.steps.length).padStart(2,'0');
 $('step-title').textContent=memberHome?'Group member view':title;$('step-copy').textContent=description;$('prompt').textContent=notice||prompt;
 $('screen-label').textContent=['countdown','sent','active','ended'].includes(mode)?'Original Figma screen · simulated alert':file==='verify'?'Figma design · example number hidden':markers[file]||'Figma design';
 el.steps.replaceChildren(...chapter.steps.map((v,i)=>{const b=btn(v[1],()=>{pause();go(c,i);});const n=document.createElement('span');n.textContent=String(i+1).padStart(2,'0');n.setAttribute('aria-hidden','true');b.prepend(n);if(i===s)b.setAttribute('aria-current','step');return b;}));
 el.shot.classList.remove('fade');el.shot.src='screens/'+file+'.webp';el.shot.alt='Sirb: '+title;void el.shot.offsetWidth;el.shot.classList.add('fade');
 el.count.hidden=mode!=='countdown';
 el.action.hidden=mode!=='sent'&&!memberHome;
 el.action.textContent=mode==='sent'?'View active alert':'Back to My Family';
 el.action.onclick=()=>{pause();if(mode==='sent'){go(c,s+1);el.hotspot.focus({preventScroll:true});}else{context='family';go(0,0);$('map-controls').querySelector('button')?.focus({preventScroll:true});}};
 el.hotspot.hidden=['home','switch','sent'].includes(mode);renderMapControls(mode);
 el.hotspot.className='hotspot'+(hotspotLabels[mode]?' real-control real-'+mode:'');
 el.hotspot.style.setProperty('--x',x+'%');el.hotspot.style.setProperty('--y',y+'%');el.hotspot.setAttribute('aria-label',hotspotLabels[mode]||'Continue from '+title);
 if(mode==='countdown')startCountdown();
 if(playing&&mode!=='countdown')schedule();
}
function renderMapControls(mode){
 const node=$('map-controls');node.replaceChildren();
 const points=mode==='home'?(context!=='family'?[
  ['Notifications',87,10,6,0],...(context==='work'?[['Panic alerts',57,70,4,0]]:[]),['Driving',50,93,5,0]
  ]:[['Switch groups',50,10,0,1],['Notifications',87,10,6,0],['Places',38,93,3,0],['Driving',61,93,5,0]])
  :mode==='switch'?[['Close group switcher',50,10,0,0],['Switch to My Family',89,20,0,0,'family'],['Preview work group',89,28,0,0,'work']]:[];
 points.forEach(([label,x,y,ch,st,group],i)=>{
  const b=btn('',()=>{pause();if(group)context=group;go(ch,st);const next=$('map-controls').querySelector('button');(next||el.hotspot).focus({preventScroll:true});});
  b.className='map-point'+(i===0&&label==='Switch groups'?' featured':'');b.setAttribute('aria-label',label);b.title=label;b.style.setProperty('--x',x+'%');b.style.setProperty('--y',y+'%');node.append(b);
 });
}
function advance(d){
 if(d>0){if(s<chapters[c].steps.length-1)go(c,s+1);else go((c+1)%chapters.length,0);}
 else if(s>0)go(c,s-1);else{const p=(c+chapters.length-1)%chapters.length;go(p,chapters[p].steps.length-1);}
}
function pause(){playing=false;clearTimeout(playTimer);$('play').setAttribute('aria-pressed','false');$('play').textContent='Play tour';}
function schedule(){
 clearTimeout(playTimer);
 if(variant()==='countdown')return;
 playTimer=setTimeout(()=>{if(c===chapters.length-1&&s===chapters[c].steps.length-1)pause();else advance(1);},4100);
}
$('prev').onclick=()=>{pause();advance(-1);};$('next').onclick=()=>{pause();advance(1);};
$('play').onclick=()=>{if(playing){pause();return;}playing=true;$('play').setAttribute('aria-pressed','true');$('play').textContent='Pause tour';if(c===chapters.length-1&&s===chapters[c].steps.length-1)go(0,0);else schedule();};
function reachCountdown(){
 go(c,s+1);el.hotspot.focus({preventScroll:true});
}
el.hotspot.addEventListener('pointerdown',e=>{
 if(variant()!=='hold')return;
 pause();el.hotspot.setPointerCapture(e.pointerId);holdTimer=setTimeout(()=>{clickGuard=Date.now()+1200;reachCountdown();},700);
});
for(const event of ['pointerup','pointercancel','lostpointercapture'])el.hotspot.addEventListener(event,()=>clearTimeout(holdTimer));
el.hotspot.onclick=e=>{
 const mode=variant();
 if(Date.now()<clickGuard&&e.detail!==0){
  const r=el.hotspot.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;
 }
 pause();
 if(mode==='hold'){
  if(e.detail===0)reachCountdown();
  else $('prompt').textContent='Hold the circular button until the countdown appears.';
  return;
 }
 if(mode==='countdown'||mode==='ended'){
  context=mode==='ended'?'after-alert':'work';
  go(0,0,mode==='countdown'?'Demo alert cancelled. Nothing was sent.':'Demo alert ended. You’re back on the map.');
  el.action.focus({preventScroll:true});return;
 }
 if(mode==='notification-back'){
  go(0,0);$('map-controls').querySelector('[aria-label="Notifications"]')?.focus({preventScroll:true});return;
 }
 advance(1);
 if(mode==='active'||mode==='panic-choice')el.hotspot.focus({preventScroll:true});
};
const track=$('hero-track'), slides=[...track.children], dots=[...$('hero-dots').children];
const labels=['Welcome to Sirb','Group location','Place alerts','Driving events','Weekly reports'];
let heroIndex=0,heroGoal=null,heroTimer=0;
const motion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
function heroStatus(index){
 heroIndex=index;$('hero-caption').textContent=labels[index];
 $('hero-prev').disabled=index===0;$('hero-next').disabled=index===slides.length-1;
 dots.forEach((b,i)=>{if(i===index)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
}
function heroMove(i){
 const index=Math.min(slides.length-1,Math.max(0,i));heroGoal=index;heroStatus(index);
 track.scrollTo({left:slides[index].offsetLeft,behavior:motion()});
 clearTimeout(heroTimer);heroTimer=setTimeout(()=>{heroGoal=null;syncHero();},650);
}
function syncHero(){
 const index=Math.min(slides.length-1,Math.max(0,Math.round(track.scrollLeft/(track.clientWidth||1))));
 if(heroGoal===index)heroGoal=null;
 if(heroGoal===null&&index!==heroIndex)heroStatus(index);
}
track.addEventListener('scroll',syncHero,{passive:true});
track.addEventListener('pointerdown',()=>{heroGoal=null;clearTimeout(heroTimer);},{passive:true});
track.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();heroMove(heroIndex+(e.key==='ArrowRight'?1:-1));}});
$('hero-prev').onclick=()=>heroMove(heroIndex-1);
$('hero-next').onclick=()=>heroMove(heroIndex+1);
dots.forEach((b,i)=>b.onclick=()=>heroMove(i));
new ResizeObserver(()=>track.scrollTo({left:slides[heroIndex].offsetLeft,behavior:'instant'})).observe(track);
go(0,0);
