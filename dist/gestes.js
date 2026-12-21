shapes.pause='M8 5v14M16 5v14'
shapes.aim='M12 2v5m0 10v5M2 12h5m10 0h5 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M13 12a1 1 0 1 1-2 0 1 1 0 0 1 2 0'
// Vue schématique de l'instrument. L'origine du dessin est centrée sur la pointe.
function instrument(right=sim.right){
 return `<div class="instrument${right?' flip':''}" aria-hidden="true"><svg viewBox="0 -62 242 280" overflow="visible">
 <defs>
  <linearGradient id="metal"><stop stop-color="#577485"/><stop offset=".2" stop-color="#eef7fb"/><stop offset=".46" stop-color="#b7cbd6"/><stop offset=".76" stop-color="#6a8492"/><stop offset="1" stop-color="#30485b"/></linearGradient>
  <linearGradient id="noir"><stop stop-color="#0d1b25"/><stop offset=".32" stop-color="#395365"/><stop offset=".48" stop-color="#213745"/><stop offset="1" stop-color="#091725"/></linearGradient>
  <linearGradient id="head" x2="0%" y2="100%"><stop stop-color="#486275"/><stop offset=".24" stop-color="#142536"/><stop offset=".45" stop-color="#334e62"/><stop offset=".9" stop-color="#0d1d2b"/></linearGradient>
  <radialGradient id="lens" cx=".65" cy=".3"><stop stop-color="#57dbcc"/><stop offset=".36" stop-color="#1c6f83"/><stop offset=".74" stop-color="#112e43"/><stop offset="1" stop-color="#071521"/></radialGradient>
  <pattern id="grip" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 1h7" stroke="#fff" stroke-opacity=".19"/><path d="M0 0h7" stroke="#000" stroke-opacity=".5"/></pattern>
 </defs>
 <g transform="translate(133 26) rotate(-13)">
  <rect x="-23" y="8" width="46" height="177" rx="13" fill="url(#metal)"/>
  <rect x="-24" y="34" width="48" height="140" rx="6" fill="url(#noir)"/>
  <rect x="-24" y="40" width="48" height="125" fill="url(#grip)"/>
  <rect x="-23" y="26" width="46" height="7" fill="#079892"/>
  <path d="M-23 36h46M-23 166h46" stroke="#091724" stroke-width="3"/>
  <rect x="-6" y="44" width="12" height="24" rx="6" fill="#0d1c28"/><circle cy="50" r="4" fill="#58e0ca"/>
 </g>
 <path d="M0-4Q35-8 74-22L79 22Q33 8 0 4Z" fill="url(#head)"/>
 <ellipse rx="2" ry="4" fill="#fff7cd"/><path d="M4-2L65-15" stroke="#93a9b8" stroke-width="1.5"/>
 <rect x="66" y="-26" width="13" height="52" rx="4" fill="url(#head)"/>
 <rect x="79" y="-23" width="13" height="46" rx="5" fill="#00a399"/>
 <path d="M85-24L147-42Q170-48 181-32V32Q166 49 146 41L85 24Z" fill="url(#head)"/>
 <path d="M96-21L155-37M96 21L155 37" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>
 <ellipse cx="171" rx="30" ry="46" fill="url(#metal)"/>
 <ellipse cx="177" rx="30" ry="46" fill="#142535" stroke="#486271" stroke-width="3"/>
 <ellipse cx="177" rx="23" ry="37" fill="url(#lens)" stroke="#7997a4" stroke-width="2"/>
 <path d="M168-25Q183-36 192-9Q187-22 168-19Z" fill="#cffbff" opacity=".69"/>
 <circle cx="123" r="10" fill="#0c2539" stroke="#637883"/><path d="M117 0h4l2-5 3 10 2-5h2" fill="none" stroke="#61e4d5" stroke-width="2"/>
 </svg><span class="tip"></span></div>`
}
const place=(el,x,y)=>{el.style.left=x+'%';el.style.top=y+'%'}
const reflex=()=>sim.right?[73,81]:[31,48]
function aimScope(x,y){
 const scope=$('.instrument')
 place(scope,x,y)
 scope.style.setProperty('--tilt',clamp((y-47)*.41,-12,16)+'deg')
 const box=$('.earbox')
 box.style.setProperty('--x',x+'%');box.style.setProperty('--y',y+'%')
 box.classList.add('aim')
}
function aimAt(x,y){
 const a=$('.focusPin')
 place(a,x,y);a.hidden=false
}
function magnify(box,x,y){
 const lens=$('.loupe',box),rect=box.getBoundingClientRect()
 if(!lens||!rect.width)return
 lens.hidden=false
 const width=lens.clientWidth,height=lens.clientHeight
 const z=2.35
 lens.style.backgroundSize=rect.width*z+'px '+rect.height*z+'px'
 lens.style.backgroundPosition=(width/2-rect.width*x*z/100)+'px '+(height/2-rect.height*y*z/100)+'px'
 place(lens,x<50?78:22,50)
}
function bindAim(box){
 let pointer=null,start,delta,moved
 const step=sim.step
 box.onkeydown=e=>{
  if(demo||sim.feedback?.ok)return
  const [x,y]=cursor||sim.pos||(step===2?[mirror(57),27]:[50,50])
  const d=e.shiftKey?1:3
  const to={ArrowUp:[x,y-d],ArrowDown:[x,y+d],ArrowLeft:[x-d,y],ArrowRight:[x+d,y]}[e.key]
  if(to){
   e.preventDefault()
   cursor=to.map(v=>clamp(v,1,99))
   if(step===2)aimScope(...cursor)
   aimAt(...cursor)
   if(step===3)magnify(box,...cursor)
  }
  if(e.key==='Enter'||e.key===' '){e.preventDefault();submit(x,y)}
 }
 let cursor=null
 const track=e=>{
  const [x,y]=relative(box,e),p=[clamp(x-delta[0],1,99),clamp(y-delta[1],1,99)]
  if(step===2)aimScope(...p)
  else aimAt(...p)
  if(step===3)magnify(box,...p)
  return p
 }
 box.onpointerdown=e=>{
  if(sim.feedback?.ok||demo||e.isPrimary===false||e.button>0)return
  const onTool=step===2&&e.target.closest('.instrument')
  pointer=e.pointerId;start=relative(box,e);moved=false;cursor=null
  delta=onTool?[start[0]-(sim.pos?.[0]??mirror(57)),start[1]-(sim.pos?.[1]??27)]:[0,0]
  box.setPointerCapture(pointer);box.classList.add('tracking');track(e)
 }
 box.onpointermove=e=>{
  if(demo||sim.feedback?.ok)return
  if(pointer===e.pointerId){
   const [x,y]=relative(box,e)
   if(Math.hypot(x-start[0],y-start[1])>1)moved=true
   track(e)
  }else if(pointer===null&&e.pointerType==='mouse'&&step===3)magnify(box,...relative(box,e))
 }
 box.onpointerleave=()=>{if(step===3&&pointer===null)$('.loupe',box).hidden=true}
 box.onpointercancel=()=>{pointer=null;redraw()}
 box.onblur=()=>{if(step===3&&$('.earbox')===box)$('.loupe',box).hidden=true}
 box.onpointerup=e=>{
  if(pointer!==e.pointerId||demo)return
  pointer=null
  if(!moved)delta=[0,0]
  submit(...track(e))
 }
 function submit(x,y){
  sim.pos=[x,y];sim.feedback=null
  if(step===1)sim.sel=mirror(x)<34&&y>32&&y<90?1:0
  if(step===3){sim.sel=y<39?1:x<50?0:2;sim.precise=true}
  if(step===2&&sim.sel===null)toast('Indiquez maintenant comment avancer.')
  redraw()
 }
}
function lessonSequence(){
 const b=sim.baby
 return [
  [['Saisir le pavillon',b?'Placez les doigts sur le bas du pavillon, près du lobule.':'Repérez la partie haute du pavillon, du côté des cheveux.'],
  ['Ajuster la traction',b?'Tirez doucement vers le bas et l’arrière.':'Tirez doucement vers le haut et l’arrière.'],
  ['Observer l’axe','La courbure diminue sur le schéma. Maintenez une traction douce pour faciliter la vue.']],
  [['Choisir la main','Tenez l’otoscope de la main '+sideName()+', comme un crayon.'],
  ['Prendre appui','Posez le dos de la main ou un doigt contre la joue.'],
  ['Stabiliser','L’appui aide à suivre les mouvements de la tête. Gardez l’autre main sur le pavillon.']],
  [['Trouver le méat','Repérez l’ouverture sombre juste derrière le tragus.'],
  ['Approcher sous contrôle visuel','Regardez dans l’otoscope avant d’avancer. L’animation s’arrête à l’entrée.'],
  ['Rester prudent','En cas de douleur vive, de résistance ou de mouvement, retirez l’instrument et réinstallez le patient.']],
  [['Explorer la vue','Sur ce cliché, suivez le relief clair du manche du marteau.'],
  ['Repérer l’ombilic','Suivez le manche jusqu’à son extrémité centrale. Observez la zone juste en dessous.'],
  ['Localiser le reflet','Le reflet est ici vers '+(sim.right?'5 h.':'7 h.')+' Sa forme varie avec l’angle de vue. Son absence isolée ne confirme pas une otite.']]
 ][sim.step]
}
let demo=null,playRate=1
function stopDemo(){
 if(demo?.frame)cancelAnimationFrame(demo.frame)
 demo=null
}
function startDemo(){
 sim.labels=false
 redraw(true)
 const items=lessonSequence()
 demo={items,t:0,phase:-1,frame:0,playing:false,stamp:0}
 $('.lesson').innerHTML='<div class="steprow">Démonstration · Étape '+(sim.step+1)+'/4</div><h2>'+steps[sim.step]+'</h2><div class="sequence">'+items.map(([title,sub],i)=>'<button data-act="beat" data-id="'+i+'"><b>'+(i+1)+'</b><span><strong>'+title+'</strong><small>'+sub+'</small></span></button>').join('')+'</div><div class="actions"><button class="quiet" data-act="restart">'+I('reset',17)+'Revoir</button><button class="primary" data-act="practice">À mon tour</button></div>'
 $('.visual').classList.add('demo')
 const opposite=sim.right
 $('.visual').insertAdjacentHTML('beforeend','<div class="demoCue'+(opposite?' other':'')+'" aria-live="polite"></div>')
 if(sim.step===1){
  $('.visual').insertAdjacentHTML('beforeend','<button data-act="handPhoto" class="handPhoto'+(sim.right?' other':'')+'" aria-label="Agrandir les photos de la technique"></button>')
 }
 $('.bottomtools').innerHTML='<div class="transport"><button data-act="toggleDemo" aria-label="Lire"></button><input type="range" min="0" max="12000" step="10" value="0" aria-label="Avancement de la démonstration"><time></time><button data-act="speed" title="Changer de vitesse">'+speedText()+'</button><button data-act="practice" aria-label="Quitter la démonstration">'+I('close',17)+'</button></div>'
 const range=$('.transport input')
 range.oninput=()=>{demo.t=Number(range.value);pauseDemo();drawDemo()}
 range.onpointerdown=pauseDemo
 $('.toptools').hidden=true
 const drag=$('.drag')
 if(drag)drag.disabled=true
 drawDemo();playDemo()
 $('[data-act="toggleDemo"]').focus({preventScroll:true})
}
const speedText=()=>playRate===1?'1×':'0,5×'
function pauseDemo(){
 if(!demo)return
 if(demo.frame)cancelAnimationFrame(demo.frame)
 demo.playing=false;demo.frame=0
 const button=$('[data-act="toggleDemo"]')
 button.innerHTML=I(demo.t>=12000?'reset':'play',17);button.ariaLabel=demo.t>=12000?'Rejouer':'Lire'
}
function playDemo(){
 if(demo.t>=12000)demo.t=0
 if(demo.frame)cancelAnimationFrame(demo.frame)
 const button=$('[data-act="toggleDemo"]')
 button.innerHTML=I('pause',17);button.ariaLabel='Pause'
 demo.playing=true;demo.stamp=performance.now()
 demo.frame=requestAnimationFrame(demoTick)
}
function demoTick(now){
 if(!demo?.playing)return
 demo.t=clamp(demo.t+Math.max(0,now-demo.stamp)*playRate,0,12000);demo.stamp=now
 drawDemo()
 if(demo.t>=12000)pauseDemo()
 else demo.frame=requestAnimationFrame(demoTick)
}
function drawDemo(){
 const {t}=demo,phase=Math.min(2,Math.floor(t/4000)),change=phase!==demo.phase
 const range=$('.transport input')
 range.value=t;range.style.setProperty('--fill',t/120+'%')
 $('.transport time').textContent='0:'+String(Math.floor(t/1000)).padStart(2,'0')+' / 0:12'
 if(change){
  demo.phase=phase
  const prompt=[['Saisir','Tirer doucement','Maintenir'],['Prise du manche','Appui sur la joue','Stabiliser'],['Repérer le méat','Approcher','S’arrêter'],['Manche','Ombilic','Reflet']][sim.step][phase]
  $('.demoCue').innerHTML='<span>'+I('aim',16)+prompt+'</span>'
  if(sim.step===1){
   const grip=phase===0
   $('.handPhoto').innerHTML='<img src="photos/T'+(grip?'2':'3')+'.jpg" alt="'+(grip?'Prise du manche':'Appui sur la joue')+'"><span>'+(grip?'Prise':'Appui')+' · T. Harris</span>'
  }
  $$('.sequence button').forEach((b,i)=>{b.setAttribute('aria-current',String(i===phase));b.classList.toggle('done',phase>i)})
 }
 const quiet=quietMotion(),d=quiet?phase>=1?1:0:ease((t-3950)/3200)
 if(quiet&&!change)return
 const [u,v]=target()
 if(sim.step===0){
  if(!d&&!change&&demo.lastD===0)return
  if(d===1&&!change&&demo.lastD===1)return
  demo.lastD=d
  showVector([u+(sim.right?-1:1)*9*d,v+(sim.baby?1:-1)*8*d],true)
 }else if(sim.step===1){
  aimAt(mirror(13+10*d),78-17*d)
  $('.focusPin').classList.toggle('pressed',d>.88)
 }else if(sim.step===2){
  aimScope(mirror(59-19*d),29+19*d)
  aimAt(mirror(40),48)
 }else{
  const [rx,ry]=reflex(),[mx,my]=sim.right?[62,66]:[35,41]
  const sweep=quiet?phase>=1?1:0:ease((t-750)/3900),down=quiet?phase>=2?1:0:ease((t-5650)/3250)
  const x=(sim.right?78:26)*(1-sweep)+mx*(sweep-down)+rx*down
  const y=(sim.right?31:19)*(1-sweep)+my*(sweep-down)+ry*down
  aimAt(x,y);magnify($('.earbox'),x,y)
 }
}
window.addEventListener('visibilitychange',()=>{if(document.hidden&&demo)pauseDemo()})
