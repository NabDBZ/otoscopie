// Atelier continu. Une seule scène relie le geste, l’image et l’observation.
// Le patient fictif, le plan et les résultats appartiennent au même cas.
let studio=null,firstLiveVisit=true,practiceChoice=40
const practiceBank=[
 ['Tympan et oreille moyenne',[[40,'Normal'],[0,'Rougeur'],[1,'Bombement discret'],[2,'Bombement net'],[4,'Symptômes sévères'],[5,'Perforation']]],
 ['Liquide et pression',[[12,'Rétraction'],[10,'Niveau liquide'],[11,'Bulles'],[17,'Liquide persistant'],[14,'Tube']]],
 ['Conduit auditif',[[20,'Rougeur diffuse'],[21,'Œdème partiel'],[22,'Conduit fermé'],[25,'Amas cotonneux'],[7,'Cérumen']]],
 ['Peau et pavillon',[[30,'Lobe'],[31,'Contour du casque'],[32,'Squames'],[36,'Œdème étendu'],[38,'Pus et squames']]],
 ['Variation de pression',[[41,'Rétraction discrète'],[43,'Ecchymose'],[44,'Hémotympan'],[45,'Déchirure']]]
]
const liveButton=(action,label,cls='',value='')=>`<button type="button" class="${cls}" data-live="${action}" data-value="${value}">${label}</button>`
const liveGroup=id=>practiceBank.findIndex(([,list])=>list.some(([n])=>n===id))
const liveSegment=(act,options,value,label)=>`<div class="stSegment" role="group" aria-label="${label}">${options.map(([n,name])=>`<button type="button" data-live="${act}" data-value="${n}" aria-pressed="${n===value}">${name}</button>`).join('')}</div>`
const savedStudio=id=>state.liveCases?.[id]
const activeStudioId=()=>state.liveLatest!=null&&!savedStudio(state.liveLatest)?.complete?state.liveLatest:null
function latestStudio(){
 const id=activeStudioId(),c=exercises[id]
 if(!c)return ''
 return `<div class="vResume"><div>${I('clock')}<span><b>${visitTitle(c)}</b> · Consultation en cours</span></div><button class="secondary" data-go="cas/${id}">Reprendre</button></div>`
}
function openStudio(id=null){
 const isCase=id!==null
 if(isCase&&(!Number.isInteger(id)||!exercises[id])){jump('cas');return}
 const c=isCase?id:practiceChoice
 if(isCase){
  focusCase=id
  const saved=savedStudio(id)
  if(!series&&saved?.run&&!saved.complete)series=saved.run
  if(series&&!series.ids.includes(id))series=null
  if(series)seq=series.ids.slice()
  if(!seq.includes(id))seq=exercises.map(v=>v.id)
 }
 visit=null
 studio=new ClinicalStudio(c,isCase)
 studio.mount()
}
function closeStudio(){
 if(studio){studio.destroy();studio=null}
}
function liveDraft(id){
 const side=earCases[id].side
 return {id,side:side==='B'?'D':side,asked:[],motion:null,optic:null,exam:{G:0,D:0},notes:[],care:null,dx:null,key:null,checked:false,complete:false,choiceOrder:shuffle([0,1,2]),keyOrder:shuffle([0,1]),run:series}
}
// Coupe schématique toujours pilotée par la main. Le cône indique la ligne
// de visée. Il ne représente ni la longueur ni la progression du spéculum.
function liveAxis(){
 return `<div class="stAxis" aria-hidden="true">
 <svg viewBox="0 0 192 74" fill="none">
  <defs>
   <linearGradient id="stWall" x2="0" y2="1"><stop stop-color="#efbe9b"/><stop offset="1" stop-color="#d6936e"/></linearGradient>
   <linearGradient id="stHandle"><stop stop-color="#415e6f"/><stop offset=".4" stop-color="#587288"/><stop offset="1" stop-color="#173548"/></linearGradient>
  </defs>
  <path d="M38 4C59 9 88 7 117 10S161 3 175 7L184 67Q118 63 82 66T34 64Z" fill="#f4dac0"/>
  <g stroke-linecap="round">
   <path class="stProfile1" stroke="#e4a780" stroke-width="39"/>
   <path class="stProfile2" stroke="#7c5144" stroke-width="26"/>
   <path class="stProfile3" stroke="#452d2a" stroke-width="20"/>
   <path class="stProfile4" stroke="#fbe9c8" opacity=".22" stroke-width="1.3"/>
  </g>
  <path class="stEnd" d="M158 20Q151 38 169 55" stroke="#8c7773" stroke-width="5" stroke-linecap="round"/>
  <path class="stBarrier" d="M67 24Q83 36 76 49Q61 52 57 35T67 24" fill="#916029" stroke="#694126" stroke-width="2"/>
  <path class="stSight" opacity=".86"/>
  <path class="stSightLine" stroke="#fff9c6" stroke-width="1.4" stroke-dasharray="3 3"/>
  <g class="stTip"><path d="M0 26H12L35 34V40L12 48H0Z" fill="url(#stHandle)"/>
   <rect x="7" y="24" width="6" height="26" rx="2" fill="#0f837c"/><path d="M33 34V40" stroke="#fffacd" stroke-width="3"/></g>
 </svg><small>Axe de visée</small></div>`
}
function traceAxis(m,c){
 const el=$('.stAxis')
 if(!el||el.hidden)return
 const f=ease(m.traction),a=m.alignment
 const width=c.kind==='wax'?27:125
 const bend=(1-f)*30,dy=clamp((m.tipY-48)*.65,-9,9)
 const path=`M44 37C70 ${37-bend*1.38} 96 ${38+bend*1.42} 124 37S148 37 161 37`
 if(el.dataset.path!==path){
  for(const p of $$('path[class^="stProfile"]',el))p.setAttribute('d',path)
  el.dataset.path=path
 }
 const x=18+a*17,y=37+dy
 const fullyAligned=m.ready&&width>30
 const far=clamp(20+Math.min(f,a)*width*(m.brace?1:.63),18,width)
 const h=3+far*.047,angle=clamp(m.axisY*6+dy*.58,-7,7)
 $('.stTip',el).setAttribute('transform',`translate(${x-35} ${dy}) rotate(${-dy*.8} 35 37)`)
 const toX=x+far,toY=37+angle
 $('.stSight',el).setAttribute('d',`M${x} ${y-2}L${toX} ${toY-h}V${toY+h}L${x} ${y+2}Z`)
 $('.stSight',el).setAttribute('fill',fullyAligned?'#9ef9d9':'#f4bd6a')
 $('.stSightLine',el).setAttribute('d',`M${x} ${y}L${toX} ${toY}`)
 $('.stEnd',el).style.opacity=c.kind==='wax'?0:1
 $('.stBarrier',el).style.opacity=c.kind==='wax'?1:0
}

class ClinicalStudio{
 constructor(id,isCase){
  this.isCase=isCase
  const slot=isCase?savedStudio(id):null
  const last=series&&series.key!==slot?.run?.key?null:slot
  this.d=last?JSON.parse(JSON.stringify(last)):liveDraft(id)
  this.setup(id)
  this.timer=0;this.frame=0;this.pos=0;this.rate=1;this.running=false
  this.moving=false;this.disposed=false;this.assisting=false;this.shown=''
  this.click=ev=>{
   const b=ev.target.closest('[data-live]')
   if(!b||b.disabled)return
   this.action(b.dataset.live,b.dataset.value,b)
  }
  this.input=ev=>this.change(ev.target)
  this.key=ev=>{
   if(modal.open)return
   if(ev.key==='Escape'&&this.focused)this.focus()
  }
  this.flush=()=>{this.pause();this.persist()}
  this.visibility=()=>{if(document.hidden)this.flush()}
 }
 setup(id){
  this.id=id;this.c=earCases[id];this.item=exercises[id];this.t=entretiens[id]
  this.baby=this.isCase?infantCase(id):sim.baby
  this.child=this.isCase&&oYoung(this.c)
  this.urgent=this.isCase&&deferredCase(id)
  this.noTouch=noTouchCase(id)||exteriorCase(id)
  if(!this.isCase)this.d.side=sim.right?'D':'G'
 }
 get waiting(){return this.urgent&&!this.d.care?.oriented}
 get ready(){return !this.waiting&&!this.moving&&!!this.opt?.visible}
 get both(){return this.isCase&&this.c.side==='B'}
 get examined(){const x=this.d.exam;return this.both?x.G===3&&x.D===3:x[this.d.side]===3}
 mount(){
  const d=this.d
  app.innerHTML=`<article class="stRoom ${this.isCase?'stClinical':'stFree'}">
   ${this.head()}
   ${this.isCase?this.patient():''}
   <section class="stWorkbench" aria-label="Atelier d’otoscopie">${this.desk()}</section>
   ${this.isCase?this.caseFloor():this.practiceFloor()}
  </article>`
  app.addEventListener('click',this.click);app.addEventListener('input',this.input)
  window.addEventListener('keydown',this.key);window.addEventListener('pagehide',this.flush)
  document.addEventListener('visibilitychange',this.visibility)
  if(this.isCase){
   this.care=mountCare($('#stCare'),{id:this.id,unlocked:d.checked,initial:d.care||undefined},(data,evt)=>this.careEvent(data,evt))
   this.drawChat();this.drawCase()
   if(d.complete)this.drawReport()
  }
  const over=()=>this.intervene()
  for(const el of [$('#stHandling'),$('#stLens')]){
   el.addEventListener('pointerdown',over,true)
   el.addEventListener('keydown',over,true)
  }
  this.connect(d.motion,d.optic)
  if(!this.isCase){
   this.practiceText()
   if(firstLiveVisit&&!quietMotion()&&!this.noTouch){
    this.frame=requestAnimationFrame(()=>{this.frame=0;if(!this.disposed&&!this.used)this.play()})
   }
   firstLiveVisit=false
  }else this.schedule()
 }
 head(){
  if(!this.isCase)return `<div class="stHeading"><h1>Simulateur d’otoscopie</h1>${liveSegment('age',[[0,I('person',17)+'Adulte'],[1,I('baby',17)+'Nourrisson']],Number(this.baby),'Âge du modèle')}</div>
   <div class="stPresets"><label class="select"><select aria-label="Famille de présentations" id="stFamily">${practiceBank.map(([name],i)=>opt(i,name,i===liveGroup(this.id))).join('')}</select>${I('down',16)}</label>
   <div id="stOptions">${this.presets()}</div></div>`
  return `<div class="stHeading stCaseHeading"><div class="stBack"><a href="#cas">Tous les cas</a><span>${series?'Série':'Cas'} ${seq.indexOf(this.id)+1} sur ${seq.length}</span></div>
  <div class="stTitle"><h1>${visitTitle(this.item)}</h1>${tag(this.item.level)}${bookmark(this.id)}</div>
  <div class="stCaseNav">${liveButton('care',I('case',18)+'Plan de soins','secondary')}${liveButton('restart',I('reset',16)+'Rejouer','quiet')}</div></div>`
 }
 presets(){
  return liveSegment('example',practiceBank[liveGroup(this.id)][1],this.id,'Présentation clinique')
 }
 patient(){
  const c=this.item
  return `<section class="stPatient" aria-label="Entretien avec le patient">
  <div class="stQuote"><div id="stFace">${visitPortrait(this.id,true)}</div><div><b>${accompanied(this.id)?'Parent · Enfant de ':'Patient de '}${c.age} · Cas fictif</b><p>« ${this.t.opening} »</p>
  <div id="stAudio"></div></div></div>
  <div class="stQuestions">${this.t.questions.map(([q],j)=>`<div>${liveButton('ask',visitMessage+q,'stAsk',j)}<p id="stReply${j}" aria-live="polite"></p></div>`).join('')}</div>
  </section>
  <div id="stAlert" role="status"></div>`
 }
 sideSwitch(){
  return this.isCase&&!this.both?`<span class="stSideName">Oreille ${sideLabel(this.d.side)}</span>`:liveSegment('side',[['G','Gauche'],['D','Droite']],this.d.side,'Oreille examinée')
 }
 desk(){
  return `<div class="stRail"><span>${I('ear',21)}<b id="stStageName">Examen</b></span>
    <div class="stPlayback">
     ${liveButton('play',I('play',17)+'Démo','stPlay')}
     <input id="stTrack" type="range" min="0" max="14000" step="10" value="0" aria-label="Rejouer le geste à n’importe quel instant">
     <span id="stTimer">0:00</span>${liveButton('speed','1×','stSpeed')}
    </div>
   <div class="stTools">${liveButton('precautions',I('shield',17)+'Sécurité','stToolbarBtn')}${liveButton('how',I('hand',17)+'Tenue','stToolbarBtn')}
   <button type="button" class="stExpand" aria-label="Agrandir l’atelier" title="Agrandir l’atelier" data-live="expand">${I('expand',19)}</button></div>
   </div>
   <div class="stDual"><section class="stOut"><div class="stOutBoard">
   <div id="stHandling"></div>
   <div id="stLabels" hidden></div>
   <div id="stSide">${this.sideSwitch()}</div>
   ${liveButton('labels',I('pin',17)+'Repères','stReperes')}
   </div></section>
   <section class="stIn"><div id="stLens"></div>
    <div class="stMask" hidden></div>
    <div class="stOptLabel" aria-live="polite"></div>
    <div id="stCamera"></div>
   </section></div>
   <div class="stFilmBar">
    <div class="stFilmHint"></div>
    <div id="stFilmMode"></div>
   </div>
   <div class="stMix">
    <div class="stAssist"></div>
    <div class="stKnobs">
     <label><span>Éclairage <output id="stBrightness"></output></span><input id="stLight" type="range" min="65" max="135" step="5" value="100"></label>
     <label><span>Zoom <output id="stMagnification"></output></span><input id="stZoom" type="range" min="1" max="2" step=".1" value="1"></label>
     ${liveButton('target',I('aim',17)+'Cibler','stTarget')}
    </div>
   </div>
   <div class="stDirect">${liveAxis()}<div class="stAdvice" aria-live="polite"></div><div class="stRest"></div></div>
   <div class="stTransport">
    <div id="stSafetyLine"></div><div class="stGlassTools">
     ${liveButton('rim','Bord','stMini')}${liveButton('center','Centre','stMini')}${liveButton('upper','Haut','stMini')}
     ${liveButton('capture',I('photo',17)+'Mémoriser','stFreeze')}
    </div>
   </div>
   <div id="stGallery"></div>`
 }
 practiceFloor(){
  return `<section class="stReading"><div id="stPracticeRead"></div><div id="stPracticeLink"></div></section>
   <div class="stPracticeEnd"><span>Les photos montrent des patients différents. La visée et l’éclairage sont simulés. Le côté et l’âge choisis s’appliquent au modèle de pratique.</span><a href="#technique">Réviser les gestes séparément</a></div>
   ${featured()}`
 }
 caseFloor(){
  return `<section class="stReview" id="stReview"><div class="stNotes"><div class="stBlockTitle">${I('eye')}Observations du cas</div><div id="stObservations"></div></div>
   <div class="stConclusion"><div class="stBlockTitle">${I('case')}Impression clinique</div><div id="stReason"></div></div></section>
   <div id="stCare"></div><div id="stReport" aria-live="polite"></div>
   <div class="stPracticeEnd">Les signes du dossier fictif complètent la photo de référence. La gravité dépend aussi de l’histoire et des symptômes.<button class="textlink" data-go="ressources">Références et limites</button></div>`
 }
 connect(start=null,view=null){
  this.pause()
  this.rig?.destroy();this.lens?.destroy()
  this.rig=null;this.lens=null;this.opt=null;this.motion=null
  const d=this.d,c=this.c,locked=this.noTouch||this.waiting
  this.moving=false;this.shown='';
  for(const el of $$('#stHandling,#stLens,.stAssist,.stPlayback'))el.inert=false
  $('.stOutBoard').classList.remove('stShift')
  $('.stOutBoard').classList.toggle('stRight',this.d.side==='D')
  $('[data-live="labels"]').setAttribute('aria-pressed','false')
  this.lessonTouches=0;this.manualZones=0;this.lastRead=''
  this.pos=0;this.showTime();this.updatePlay()
  $('#stLabels').hidden=true
  $('.stAxis').hidden=locked
  $('#stLens').inert=this.waiting
  if(this.waiting)$('#stHandling').inert=true
  $('#stSide').innerHTML=this.sideSwitch()
  $('#stStageName').textContent=this.waiting?'Sécurité prioritaire':this.noTouch?'Vue sans contact':'Manipulation libre'
  const mask=$('.stMask')
  mask.hidden=!this.waiting
  mask.innerHTML=this.waiting?I('shield',30)+'<strong>Examen différé</strong><span>Priorité à la mise en sécurité.</span>':''
  $('.stAssist').innerHTML=locked?`<span class="stContext">${I('shield',17)}${this.waiting?'Aucune manipulation':'Inspection à distance'}</span>`:
    [['pull','Traction','hand'],['brace','Appui','pin'],['aim','Visée','aim']].map(([a,txt,ic])=>liveButton(a,I(ic,17)+txt,'stHelp')).join('')
  $('.stRest').innerHTML=locked?'':liveButton('motion','Le patient bouge','stInterrupt')+liveButton('withdraw',I('reset',16)+'Retirer','stWithdraw')
  $('.stPlayback').hidden=locked
  $('.stTransport').classList.toggle('stNoDemo',locked)
  $('#stSafetyLine').innerHTML=this.waiting?'':`<span>${I('info',16)}${this.noTouch?'Reconstitution sans manipulation. '+(exteriorCase(this.id)?'Inspection externe uniquement.':'Ne pas forcer le passage.'):this.isCase?oSafety(c):'Sur un patient, arrêtez dès qu’il bouge, que la douleur est vive ou qu’une résistance apparaît.'}</span>`
  $('.stFilmBar').hidden=this.waiting
  const modes=[['photo',this.id===49?'Dossier':this.id===23?'Photo 1':'Photo clinique']]
  if(lensCases[this.id][3])modes.push(['second','Photo 2'])
  modes.push(['schema',this.id===49?'Pavillon · schéma':'Schéma'])
  $('#stFilmMode').innerHTML=liveSegment('view',modes,'photo','Image du viseur')+
   liveButton('original',I('expand',16)+'Cliché entier','stOpenOriginal')+
   (extraExternal[this.id]?liveButton('outer',I('ear',16)+'Pavillon','stOpenOriginal'):'')
  this.rig=mountHandling($('#stHandling'),{c,e:{side:d.side},baby:this.baby,child:this.child,locked,initial:start||undefined},(s,src)=>this.handChanged(s,src))
  this.lens=mountLens($('#stLens'),{c,e:{side:d.side},baby:this.baby,child:this.child,initial:view||undefined},(s,src)=>this.lensChanged(s,src))
  this.motion=this.rig.snapshot()
  this.lens.updateHandling(this.noTouch&&!this.waiting?{...this.motion,ready:true,traction:1,alignment:1,brace:true}:this.motion)
  this.opt=this.lens.snapshot()
  this.indicate()
  this.paintCaptures()
  if(this.isCase)this.observations()
 }
 handChanged(s,source){
  if(this.disposed||!this.lens||this.waiting||this.noTouch)return
  if(source==='user')this.intervene()
  this.motion=s
  this.lens.updateHandling(s)
  this.opt=this.lens.snapshot()
  this.indicate()
  if(!this.playingFrame&&source==='user'){
   if(this.motion.ready)this.lessonTouches=1
   this.explore()
  }
  this.schedule()
 }
 lensChanged(s,source){
  if(this.disposed||!this.rig)return
  this.opt=s
  if(source==='user'){
   this.intervene()
   this.explore()
  }
  if(this.motion)this.indicate()
  this.schedule()
 }
 intervene(){this.used=true;this.pause();this.playingFrame=false}
 indicate(){
  const m=this.motion,l=this.opt
  if(!m||!l)return
  if(!this.noTouch&&!this.waiting)traceAxis(m,this.c)
  const traction=m.traction>=.72,brace=m.brace,aim=m.alignment>=.72
  const ready=this.ready
  const tipState=[traction,brace,aim,ready,this.waiting,this.moving,this.running,this.d.side,l.hit,l.label,this.noTouch,l.mode,l.failed,this.d.checked].join('|')
  if(this.shown!==tipState){
   this.shown=tipState
   for(const [a,ok] of [['pull',traction],['brace',brace],['aim',aim]]){
    const b=$('.stAssist [data-live="'+a+'"]')
    if(b)b.setAttribute('aria-pressed',String(ok))
   }
   let title,tip
   if(this.waiting){title='Orientation immédiate';tip='L’examen reste en attente jusqu’à l’activation de la prise en charge.'}
   else if(this.moving){title='Geste interrompu';tip='Le spéculum a été retiré. Réinstallez le patient et vérifiez qu’il est prêt avant de reprendre.'}
   else if(this.id===49){title='Après le transfert';tip='Consultez le cliché comparatif du dossier ou le schéma externe. Aucun geste sur cette oreille.'}
   else if(this.noTouch){title=exteriorCase(this.id)?'Inspection externe':'Examen sans contact';tip='Faites glisser la vue dans le viseur. Aucun geste dans le conduit.'}
   else if(!traction){
    title='Mobilisez le pavillon'
    tip=this.baby?'Tirez doucement le bas du pavillon vers le bas et l’arrière.':this.child?'Tirez doucement vers l’arrière et l’extérieur. Adaptez la hauteur à la vue.':'Tirez doucement la partie haute vers le haut et l’arrière.'
    tip+=' Ici, l’arrière est à '+(this.d.side==='G'?'droite.':'gauche.')
   }else if(!brace){title='Stabilisez la main';tip='Touchez la main sur la joue pour créer un appui. Maintenez la traction sans pincer.'}
   else if(!aim){title='Visez l’entrée du conduit';tip='Tenez le manche comme un crayon de la main '+sideLabel(this.d.side)+'. Glissez la pointe derrière le tragus, sous contrôle visuel.'}
   else{title='Explorez le champ';tip='Orientez le manche ou balayez le viseur pour inspecter le centre et les parois. Le zoom ne fait pas avancer la pointe.'}
   $('.stAdvice').innerHTML=`<strong>${title}</strong> ${tip}`
   $('.stOptLabel').textContent=this.waiting?'':ready?(l.hit&&l.label?l.label:photographicField(this.id,l.mode)):this.moving?'Examen arrêté':'Vue d’approche'
   $('.stOptLabel').classList.toggle('found',!!(ready&&l.hit))
   for(const b of $$('#stFilmMode [data-live="view"]')){
    b.setAttribute('aria-pressed',String(b.dataset.value===l.mode))
    b.disabled=this.waiting||l.failed&&b.dataset.value!=='schema'
   }
   const original=$('[data-live="original"]')
   original.disabled=!ready||l.failed||l.mode==='schema'
   original.title=original.disabled?'Alignez le viseur en mode photo pour consulter le cliché entier':'Vue complète, source et licence'
   const outer=$('[data-live="outer"]')
   if(outer)outer.disabled=this.waiting
   const ref=this.lens.reference()
   const exception=[5,6,22,23,30,35,36,37,38,41,44,49].includes(this.id)
   const hint=l.failed?'Photo indisponible. Le schéma reste accessible.':
    l.mode==='schema'?'Illustration du scénario. La position exacte des repères peut différer du cliché.':
    !ready?'La photo apparaît lorsque le champ est aligné et la main en appui.':
    exception||!this.isCase||this.d.checked?ref.note:'Le côté et la gravité se rapportent au cas. Utilisez le schéma pour compléter la photo.'
   $('.stFilmHint').innerHTML=(l.mode!=='schema'&&ready?'<b>Autre patient · '+ref.code+'</b> ':'')+hint
   for(const b of $$('.stGlassTools button,.stTarget'))b.disabled=!ready
   for(const k of ['#stLight','#stZoom'])$(k).disabled=this.waiting||this.moving
   const withdraw=$('[data-live="withdraw"]')
   if(withdraw)withdraw.disabled=this.moving
  }
  $('#stLight').value=String(l.light);$('#stZoom').value=String(l.zoom)
  $('#stBrightness').textContent=Math.round(l.light)+' %'
  $('#stMagnification').textContent=Number(l.zoom).toFixed(1).replace('.',',')+'×'
 }
 explore(){
  if(!this.ready||this.running||this.playingFrame)return
  const l=this.opt,d=this.d,r=Math.hypot(l.x,l.y),area=r>.60?1:r<.34?2:0
  if(!area)return
  const old=d.exam[d.side]
  d.exam[d.side]|=area
  if(this.isCase&&old!==d.exam[d.side]){
   this.observations();this.canDecide()
  }
  if(!this.isCase&&!this.noTouch&&this.lessonTouches){
   this.manualZones|=area
   if(this.manualZones===3){
    const key=(this.baby?'b':'a')+d.side.toLowerCase()
    if(!state.sim[key]){
     state.sim[key]=true;save();toast('Traction, appui, visée et balayage réalisés')
    }
   }
  }
  this.schedule()
 }
 exploreAt(x,y){
  if(!this.ready)return
  this.intervene()
  this.opt=this.lens.set({x,y})
  this.indicate();this.explore()
 }
 change(t){
  if(t.id==='stDx'){this.d.dx=t.value===''?null:Number(t.value);this.canDecide();this.schedule();return}
  if(t.id==='stFamily'){
   this.example(practiceBank[Number(t.value)][1][0][0]);return
  }
  if(t.id==='stTrack'){this.intervene();this.atTime(+t.value);this.updatePlay();return}
  if(t.id==='stLight'||t.id==='stZoom'){
   this.intervene();this.opt=this.lens.set(t.id==='stLight'?{light:+t.value}:{zoom:+t.value})
   this.indicate();this.schedule()
  }
 }
 showTime(){
  const track=$('#stTrack')
  track.value=this.pos
  const secs=Math.floor(this.pos/1000)
  $('#stTimer').textContent='0:'+String(secs).padStart(2,'0')
  track.setAttribute('aria-valuetext',secs+' secondes, '+(secs<4?'traction':secs<6?'appui':secs<9?'visée':'exploration'))
  track.style.setProperty('--filled',this.pos/140+'%')
 }
 atTime(ms){
  if(!this.rig||this.noTouch||this.waiting||this.moving)return
  this.playingFrame=true
  this.pos=clamp(ms,0,14000)
  const t=this.pos/1000,side=this.d.side==='D'?-1:1
  const pull=ease((t-.65)/2.75),aim=ease((t-5.15)/3.05)
  const demoX=ease((t-8.6)/1.4)*.84-ease((t-10.1)/2.1)*1.51+ease((t-12.2)/1.75)*.67
  const demoY=-.57*ease((t-9.9)/1.7)+.57*ease((t-11.8)/2)
  this.rig.set({pullX:pull,pullY:pull*(this.baby?1:this.child?-.2:-1),brace:t>=4.4,tipX:50+side*(11-21*aim),tipY:53-5*aim-Math.sin(aim*Math.PI)*3.1,axisX:demoX,axisY:demoY})
  this.showTime()
  this.playingFrame=false
 }
 play(){
  if(this.running||this.noTouch||this.waiting||this.moving||this.disposed)return
  if(this.pos>=13990)this.pos=0
  this.running=true;this.lessonTouches=0;this.manualZones=0
  this.lastTick=performance.now()
  this.updatePlay()
  const tick=now=>{
   if(!this.running||this.disposed)return
   const delta=clamp(now-this.lastTick,0,145)
   this.lastTick=now
   this.atTime(this.pos+delta*this.rate)
   if(this.pos>=14000){this.pause();return}
   this.frame=requestAnimationFrame(tick)
  }
  this.frame=requestAnimationFrame(tick)
 }
 updatePlay(){
  const btn=$('[data-live="play"]')
  if(!btn)return
  btn.innerHTML=I(this.running?'pause':'play',16)+(this.running?'Pause':this.pos>0&&this.pos<13990?'Reprendre':'Démo')
  btn.setAttribute('aria-pressed',String(this.running))
 }
 pause(){
  if(this.frame)cancelAnimationFrame(this.frame)
  this.frame=0
  if(!this.running)return
  this.running=false;this.updatePlay()
 }
 async assist(name){
  if(this.noTouch||this.waiting||this.moving)return
  this.intervene()
  if(name==='withdraw'){
   this.pos=0;this.showTime();this.updatePlay()
   await this.rig.assist('withdraw')
   return
  }
  const ok=await this.rig.assist(name)
  if(!ok||this.disposed||!this.rig||this.moving)return
  this.lessonTouches=1;this.explore()
 }
 interrupt(){
  this.intervene()
  if(this.noTouch||this.waiting)return
  this.moving=!this.moving
  const btn=$('[data-live="motion"]')
  btn.textContent=this.moving?'Réinstaller le patient':'Le patient bouge'
  $('#stHandling').inert=this.moving
  $('#stLens').inert=this.moving
  $('.stAssist').inert=this.moving
  $('.stPlayback').inert=this.moving
  $('.stOutBoard').classList.toggle('stShift',this.moving)
  this.pos=0;this.showTime();this.updatePlay()
  this.rig.reset();this.indicate()
  if(this.moving)btn.focus({preventScroll:true})
 }
 example(id){
  if(this.isCase||!exercises[id])return
  this.intervene()
  const m=!this.noTouch&&this.rig.snapshot(),view=this.lens.snapshot(),captures=this.d.notes
  this.setup(id);this.d=liveDraft(id);this.d.notes=captures;this.d.side=sim.right?'D':'G'
  practiceChoice=id
  $('#stFamily').value=liveGroup(id)
  $('#stOptions').innerHTML=this.presets()
  this.connect(this.noTouch?null:m||null,{...view,x:0,y:0})
  this.practiceText()
 }
 practiceText(){
  const item=this.item,c=this.c
  $('#stPracticeRead').innerHTML=`<b>${I('eye',18)} Signes du scénario</b><p>${[c.outside,c.wall,c.deep].filter(Boolean).join(' ')}</p>`
  $('#stPracticeLink').innerHTML=`<span>Cas associé · ${item.age}</span><button class="primary" data-go="cas/${c.id}">${visitMessage}Mener la consultation</button>`
 }
 switchTo(action,value){
  if(action==='age'&&this.isCase||action==='side'&&this.isCase&&!this.both)return
  this.intervene()
  if(action==='age'){
   if(this.baby===!!Number(value))return
   this.baby=sim.baby=!!Number(value)
   for(const b of $$('[data-live="age"]'))b.setAttribute('aria-pressed',String(b.dataset.value===value))
  }else{
   if(value===this.d.side)return
   this.d.side=value
   if(!this.isCase)sim.right=value==='D'
   toast('Oreille '+sideLabel(value)+' · '+(this.noTouch?'vue sans contact':'nouveau spéculum'))
  }
  this.connect(null,{mode:this.opt?.mode||'photo'})
  this.schedule()
 }
 drawChat(latest=-1){
  const d=this.d
  for(const [i,q] of this.t.questions.entries()){
   const asked=d.asked.includes(i),reply=$('#stReply'+i),button=$('.stAsk[data-value="'+i+'"]')
   button.setAttribute('aria-expanded',String(asked))
   button.disabled=this.waiting
   button.setAttribute('aria-controls','stReply'+i)
   if(asked&&!reply.textContent){
    reply.textContent=q[1]
    if(latest===i&&!quietMotion())reply.animate?.([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:325})
   }
  }
  if(latest>=0)$('#stFace').innerHTML=visitPortrait(this.id,true)
  const voice=$('#stAudio')
  if(voice)voice.innerHTML=listenLink()
 }
 ask(i){
  if(this.waiting||!this.isCase)return
  endVoice()
  const a=this.d.asked
  this.d.asked=a.filter(j=>j!==i).concat(i)
  this.drawChat(i);this.canDecide();this.schedule()

 }
 speak(){
  if(!this.isCase)return
  const prev=visit
  visit=this.d
  try{speakVisit()}finally{visit=prev}
 }
 drawAlert(){
  const wrap=$('#stAlert')
  if(!this.urgent){wrap.innerHTML='';return}
  wrap.innerHTML=this.waiting?`<div class="stPriority"><div>${I('shield',20)}<div><b>Priorité à l’orientation</b><p>${oAdmission(this.item)}</p><small>Action simulée. Aucun appel réel.</small></div></div>
   ${liveButton('urgent',careScripts[this.id][0],'primary')}</div>`:
   `<div class="stSecured">${I('shield',18)}<span>Prise en charge activée dans la simulation. La vue est une reconstitution après orientation.</span>${liveButton('care','Transmission','textlink')}</div>`
 }
 drawCase(){
  this.drawAlert()
  this.observations()
  const d=this.d
  $('#stReason').innerHTML=d.checked?`<div class="stVerdict">
    <div class="stAnswer ${d.dx===0?'stCorrect':'stRevise'}">${I(d.dx===0?'check':'bulb',18)}<div><b>${d.dx===0?'Hypothèse étayée':'Hypothèse à revoir'}</b><p>${this.c.choices[0]}</p></div></div>
    <div class="stAnswer ${d.key===0?'stCorrect':'stRevise'}">${I(d.key===0?'check':'bulb',18)}<div><b>${this.t.clues[0]}</b><p>${this.t.reason}</p></div></div>
    <details><summary>Revoir mon raisonnement</summary><p>Votre hypothèse initiale · ${this.c.choices[d.dx]}</p><p>Indice choisi · ${this.t.clues[d.key]}</p><p>${this.item.q}</p></details>
    <div class="stClinicalTools">${liveButton('compare',I('compare',18)+'Comparer les aspects','textlink')}${liveButton('real',I('photo',18)+'Atlas de comparaison','textlink')}${liveButton('hunt',I('aim',17)+'Repérage photo','textlink')}</div>
    ${sourcePanel(caseRefs[this.item.group])}
   </div>`:
   `<p>Reliez les observations au motif de consultation. Vous pourrez modifier vos choix avant de les vérifier.</p>
    <div class="stForm" id="stHypotheses" hidden>
     <label>Quel indice retenez-vous ?</label>
     ${d.keyOrder.map(j=>liveButton('evidence',I('pin',17)+this.t.clues[j],'stPick',j)).join('')}
     <label for="stDx">Hypothèse principale</label>
     <div class="select"><select id="stDx"><option value="">Choisir une hypothèse</option>${d.choiceOrder.map(j=>opt(j,this.c.choices[j],d.dx===j)).join('')}</select>${I('down',16)}</div>
     <div class="stSelected"></div>
    </div>
    <div class="stPending"></div>
    ${liveButton('verify','Vérifier mon raisonnement','primary')}`
  this.canDecide()
 }
 observations(){
  const d=this.d
  const lines=[]
  if(this.waiting){
   $('#stObservations').innerHTML='<p>Les gestes sont suspendus jusqu’à la mise en sécurité du patient.</p>'
   return
  }
  if(this.c.outside)lines.push(`<p class="stOutside">${this.c.outside}</p>`)
  for(const s of this.both?['D','G']:[d.side]){
   const flags=d.exam[s]
   const external=exteriorCase(this.id)
   const names=this.id===49?['Précautions','Dossier après transfert']:external?['Pavillon','Limites de l’inspection']:['Paroi du conduit',limitCase(this.id)?'Limites de la vue':'Fond du champ']
   const desc=[this.c.wall,this.c.deep]
   lines.push(`<div class="stSideNotes"><div><b>Oreille ${sideLabel(s)}</b>${this.both&&s!==d.side?liveButton('side','Examiner','textlink',s):''}</div>
    ${names.map((name,n)=>{
      const flag=!!(flags&(n+1))
      return `<div class="stFinding ${flag?'seen':''}">${I(flag?'check':'eye',18)}<div><b>${name}</b><p>${flag?desc[n]:n?'Centrez la vue.':'Balayez le bord du champ.'}</p></div></div>`
    }).join('')}</div>`)
  }
  if(!this.examined)lines.push(liveButton('goView',I('ear',17)+'Revenir au viseur','textlink'))
  $('#stObservations').innerHTML=lines.join('')
  if(this.both)for(const b of $$('#stSide button'))b.classList.toggle('stSideChecked',d.exam[b.dataset.value]===3)
 }
 canDecide(){
  if(!this.isCase||this.d.checked)return
  const d=this.d
  const hint=$('.stPending'),form=$('#stHypotheses')
  if(!form)return
  const enough=this.examined&&!this.waiting
  form.hidden=!enough
  const asked=this.urgent||d.asked.length===2
  hint.innerHTML=this.waiting?'Activez la prise en charge sans attendre.':!enough?'Explorez le centre et le bord '+(this.both?'des deux oreilles.':'dans le viseur.'):!asked?liveButton('talk','Compléter l’entretien avec le patient','textlink'):''
  hint.hidden=!hint.innerHTML
  for(const b of $$('.stPick'))b.setAttribute('aria-pressed',String(d.key===+b.dataset.value))
  $('.stSelected').textContent=d.dx==null?'':this.c.choices[d.dx]
  $('[data-live="verify"]').disabled=!enough||!asked||d.dx==null||d.key==null
 }
 verify(){
  const d=this.d
  if(!this.isCase||this.waiting||!this.examined||d.dx==null||d.key==null||d.checked||(!this.urgent&&d.asked.length!==2))return
  d.checked=true;this.indicate()
  this.care.unlock()
  this.drawCase()
  this.result()
  this.persist()
  this.scroll('.stVerdict')
 }
 careEvent(data,event){
  if(!this.isCase||this.disposed)return
  const waiting=this.waiting
  this.d.care=data
  if(waiting&&!this.waiting){
   this.drawChat();this.drawCase();this.connect()
  }
  if(event==='complete'&&!this.d.checked){
   $('#stReport').innerHTML=`<div class="stResult"><p>Transmission effectuée. Vous pouvez maintenant revoir l’examen simulé après l’orientation.</p>${liveButton('goView','Explorer la reconstitution','secondary')}</div>`
  }
  this.result();this.persist()
 }
 result(){
  const d=this.d
  if(d.complete||!d.care?.done||!d.checked)return
  const ok=d.dx===0&&d.key===0&&d.care.orientation&&d.care.follow
  const record={ok,diagnosis:d.dx===0,clue:d.key===0,orientation:d.care.orientation,follow:d.care.follow,attempts:(state.cases[this.id]?.attempts||0)+1}
  state.cases[this.id]=record
  if(series)series.results[this.id]=record
  d.complete=true
  this.drawReport()
  save()
  toast(ok?'Consultation réussie':'Bilan enregistré · à revoir')
 }
 drawReport(){
  const d=this.d
  const scores=[['Hypothèse',d.dx===0],['Indice',d.key===0],['Orientation',d.care.orientation],['Suivi',d.care.follow]]
  const n=scores.filter(([,v])=>v).length
  const last=seq.indexOf(this.id)===seq.length-1
  $('#stReport').innerHTML=`<section class="stResult">
    <div class="stScore"><span class="scoreArc" style="--part:${n*25}%"><b>${n} / 4</b></span>
    <div><h2>${n===4?'Consultation réussie':'Points à retravailler'}</h2><p>${severity(this.id)} · ${this.item.a}</p></div></div>
    <div class="stOutcomes">${scores.map(([name,pass])=>`<span class="${pass?'stYes':'stNo'}">${I(pass?'check':'reset',16)}${name} · ${pass?'réussi':'à revoir'}</span>`).join('')}</div>
    <div class="stClinicalTools">${liveButton('restart',I('reset',16)+'Rejouer ce cas','secondary')}${liveButton('next',last?(series?'Bilan de la série':'Ma progression'):'Cas suivant','primary')}</div>
   </section>`
 }
 capture(){
  if(!this.ready)return
  this.intervene()
  const {x,y,zoom,light,hit,label,mode}=this.opt
  const s=this.d.side
  const what=hit&&label?label:Math.hypot(x,y)>.60?'Bord du champ':y<-.3?'Région supérieure':'Centre'
  const {pullX,pullY,tipX,tipY,alignment,traction,axisX,axisY}=this.motion
  const handle=this.noTouch?null:{pullX,pullY,tipX,tipY,alignment,traction,axisX,axisY,brace:true}
  this.d.notes.unshift({x,y,zoom,light,mode,handle,side:s,what,id:this.id,baby:this.baby,child:this.child})
  this.d.notes.length=Math.min(this.d.notes.length,5)
  this.paintCaptures();this.persist()
  const el=$('#stCamera')
  if(!quietMotion())el.animate?.([{opacity:.68},{opacity:0}],{duration:320})
  toast('Vue mémorisée · touchez-la pour retrouver la visée')
 }
 paintCaptures(){
  const wrap=$('#stGallery')
  const key=JSON.stringify(this.d.notes)
  if(this.lastCaptures===key)return
  this.lastCaptures=key
  wrap.hidden=!this.d.notes.length
  wrap.innerHTML=!this.d.notes.length?'':`<div class="stGalleryTitle"><b>Vues mémorisées</b>${this.d.notes.length>1?liveButton('pairViews',I('compare',16)+'Comparer les deux dernières','textlink'):''}</div>
   <div class="stGalleryList">${this.d.notes.map(({side,what,zoom,mode},i)=>`<div>${liveButton('recall','<span class="stTiny" aria-hidden="true"></span><span>'+side+' · '+(!mode||mode==='schema'?'Schéma':'Photo')+' · '+what+' · '+zoom.toFixed(1).replace('.',',')+'×</span>','stMemory',i)}<button type="button" aria-label="Supprimer cette vue" data-live="remove" data-value="${i}">${I('close',16)}</button></div>`).join('')}</div>`
  $$('.stTiny',wrap).forEach((el,i)=>this.still(el,this.d.notes[i]))
 }
 still(el,note){
  const view=mountLens(el,{c:earCases[note.id],e:{side:note.side},baby:note.baby,child:note.child,initial:{...note,mode:note.mode||'schema'}},()=>{})
  view.updateHandling({...note.handle,ready:true,snap:true})
  const image=el.firstElementChild.cloneNode(true)
  view.destroy()
  image.inert=true
  const field=image.querySelector('.vl-glass')
  field.removeAttribute('tabindex');field.removeAttribute('role')
  el.append(image)
 }
 pairViews(){
  this.intervene()
  const notes=this.d.notes.slice(0,2).reverse()
  show(`<h2>Comparer deux vues</h2><p>Les photos proviennent de patients de référence. L’angle et l’éclairage simulés peuvent modifier l’aspect.</p>
    <div class="stPairs">${notes.map(n=>`<div><div class="stStill"></div><b>Oreille ${sideLabel(n.side)} · ${n.what}</b><p>Zoom ${n.zoom.toFixed(1).replace('.',',')}× · Éclairage ${n.light} %</p>${n.mode&&n.mode!=='schema'?clinicalCredit(clinicalPhoto(n.id,n.side,n.mode==='second').code):'<p>Schéma</p>'}</div>`).join('')}</div>
    <button class="primary" data-act="close">Retour au viseur</button>`,'wide')
  $$('.stStill',modal).forEach((el,i)=>this.still(el,notes[i]))
 }
 recall(i){
  const p=this.d.notes[i]
  if(!p||this.waiting)return
  this.intervene()
  if(this.moving)this.interrupt()
  if(!this.isCase&&p.id!==this.id)this.example(p.id)
  if(!this.isCase&&this.baby!==p.baby)this.switchTo('age',Number(p.baby))
  if(this.d.side!==p.side)this.switchTo('side',p.side)
  if(!this.noTouch&&p.handle)this.rig.set(p.handle)
  else if(!this.noTouch&&!this.ready){
   this.rig.set({pullX:1,pullY:this.baby?1:this.child?-.2:-1,brace:true,tipX:p.side==='D'?60:40,tipY:48})
  }
  this.opt=this.lens.set({...p,mode:p.mode||'schema'});this.indicate()
  this.scroll('#stLens')
 }
 labels(){
  const slot=$('#stLabels')
  slot.hidden=!slot.hidden
  $('[data-live="labels"]').setAttribute('aria-pressed',String(!slot.hidden))
  if(slot.hidden)return
  const flip=x=>this.d.side==='D'?100-x:x
  const coords=[[81,22],[15,31],[17,67],[32,85],[77,55]]
  slot.innerHTML='<svg viewBox="0 0 100 75" aria-hidden="true">'+labelText.map(([,help,x,y],i)=>{
   const [a,b]=coords[i]
   return `<path d="M${flip(x)} ${y*.75}L${flip(a)} ${b*.75}"/><circle cx="${flip(x)}" cy="${y*.75}" r=".9"/>`
  }).join('')+'</svg>'+labelText.map(([key],i)=>`<button style="left:${flip(coords[i][0])}%;top:${coords[i][1]}%" data-act="repere" data-id="${i}">${key}</button>`).join('')
 }
 scroll(selector){
  if(this.focused&&!$('.stWorkbench').contains($(selector)))this.focus()
  $(selector)?.scrollIntoView({block:'center',behavior:quietMotion()?'auto':'smooth'})
 }
 focus(){
  this.focused=!this.focused
  const panel=$('.stWorkbench')
  panel.classList.toggle('stWide',this.focused)
  document.body.classList.toggle('stExpanded',this.focused)
  const toggle=$('[data-live="expand"]')
  toggle.innerHTML=I(this.focused?'close':'expand',19)
  toggle.setAttribute('aria-label',this.focused?'Réduire l’atelier':'Agrandir l’atelier')
  toggle.title=toggle.getAttribute('aria-label')
  for(const el of $$('header,footer,.stRoom > :not(.stWorkbench)'))el.inert=this.focused
  if(this.focused)panel.scrollTop=0
  toggle.focus({preventScroll:true})
 }
 action(name,value,button){
  if(this.disposed)return
  this.used=true
  const n=Number(value)
  switch(name){
   case 'age':case 'side':this.switchTo(name,value);break
   case 'example':this.example(n);break
   case 'play':if(this.running)this.pause();else this.play();break
   case 'speed':this.rate=this.rate===1?.5:1;button.textContent=this.rate===1?'1×':'0,5×';break
   case 'expand':this.focus();break
   case 'pull':case 'brace':case 'aim':case 'withdraw':this.assist(name);break
   case 'labels':this.intervene();this.labels();break
   case 'precautions':this.intervene();safety();break
   case 'how':this.intervene();technique();break
   case 'motion':this.interrupt();break
   case 'view':
    if(!this.waiting&&this.opt.mode!==value){
     this.intervene()
     this.opt=this.lens.set({mode:value,snap:true});this.indicate();this.schedule()
    }
    break
   case 'original':
    if(this.ready&&this.opt.mode!=='schema'){this.intervene();inspectSource(this.lens,this.id)}
    break
   case 'outer':
    if(!this.waiting&&extraExternal[this.id]){this.intervene();inspectSource(this.lens,this.id,true)}
    break
   case 'target':if(this.ready){this.intervene();this.lens.focusDetail();this.explore()}break
   case 'center':this.exploreAt(0,0);break
   case 'rim':this.exploreAt(this.opt.x>.65?-.93:.93,.12);break
   case 'upper':this.exploreAt(0,-.89);break
   case 'capture':this.capture();break
   case 'recall':this.recall(n);break
   case 'pairViews':this.pairViews();break
   case 'remove':this.d.notes.splice(n,1);this.paintCaptures();this.schedule();break
   case 'ask':this.ask(n);break
   case 'evidence':if(!this.d.checked){this.d.key=n;this.canDecide();this.schedule()}break
   case 'verify':this.verify();break
   case 'compare':this.intervene();comparePresentations(this.c,-1);break
   case 'hunt':this.intervene();visitHunt(this.item);break
   case 'real':this.intervene();slide(this.item.img);break
   case 'care':this.scroll('#stCare');break
   case 'urgent':this.care.orientNow();break
   case 'talk':this.scroll('.stPatient');break
   case 'goView':this.scroll('.stWorkbench');break
   case 'restart':
    if(this.d.complete){this.restart();break}
    show('<h2>Rejouer cette consultation ?</h2><p>Les réponses de la tentative en cours seront effacées. Les bilans précédents restent disponibles.</p><div class="flex"><button class="secondary" data-act="close">Annuler</button><button class="primary" data-act="studioRestart">Rejouer</button></div>')
    break
   case 'next':{
    const next=seq[seq.indexOf(this.id)+1]
    if(next!==undefined)jump('cas/'+next)
    else if(series)seriesReport()
    else jump('progres')
    break
   }
  }
 }
 restart(){
  const id=this.id
  closeStudio()
  if(state.liveCases)delete state.liveCases[id]
  openStudio(id)
  window.scrollTo(0,0)
 }
 schedule(){
  if(!this.isCase||this.disposed||this.playingFrame)return
  clearTimeout(this.timer)
  this.timer=setTimeout(()=>this.persist(),240)
 }
 persist(){
  if(!this.isCase||this.disposed)return
  clearTimeout(this.timer)
  const d=this.d
  d.motion=this.rig?.snapshot()||null
  d.optic=this.lens?.snapshot()||null
  d.care=this.care?.snapshot()||null
  if(series?.ids.includes(this.id)&&series.key===d.run?.key)d.run=series
  state.liveCases=state.liveCases||{}
  state.liveCases[this.id]=d
  if(!d.complete)state.liveLatest=this.id
  else if(state.liveLatest===this.id)state.liveLatest=null
  try{localStorage.setItem(storage,JSON.stringify(state))}catch{disk=false}
 }
 destroy(){
  this.pause();this.persist();this.disposed=true
  if(this.focused)this.focus()
  this.rig?.destroy();this.lens?.destroy();this.care?.destroy()
  app.removeEventListener('click',this.click);app.removeEventListener('input',this.input)
  window.removeEventListener('keydown',this.key);window.removeEventListener('pagehide',this.flush)
  document.removeEventListener('visibilitychange',this.visibility)
  endVoice()
 }
}
