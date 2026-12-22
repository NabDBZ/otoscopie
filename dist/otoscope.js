// Examen intégré. Un cas prioritaire peut être orienté au premier contact.
// L'exploration se fait alors rétrospectivement, sans retarder les secours.
const oButton=(act,label,cls='secondary',val='',disabled=false)=>`<button class="${cls}" data-act="scope${act}" data-id="${val}" ${disabled?'disabled':''}>${label}</button>`
const oModel=(c,e)=>({right:e.side==='D',baby:infantCase(c.id)})
const oGrasp=(c,e)=>[infantCase(c.id)?(e.side==='D'?55:45):(e.side==='D'?36:64),infantCase(c.id)?76:16]
const oMeatus=e=>[e.side==='D'?60:40,48]
const oYoung=c=>[1,4,5,8,10,11,12,13,14,15,17,18,23,37,38,41].includes(c.id)
const oSeen=(e,area)=>!!((e.zones[e.side]||0)&area)
const oReady=(c,e)=>c.side==='B'?e.zones.D===3&&e.zones.G===3:e.zones[e.side]===3
const oScanning=e=>['scan','dx','checked','replay'].includes(e.phase)
const oActive=v=>v.exam&&v.exam.phase!=='done'&&(v.step===1||v.bypass&&v.step===3||v.exam.phase==='replay')
const oPicture=c=>infantCase(c.id)?'bebe.png':'adulte.png'
const oTargetType=c=>exteriorCase(c.id)?'Inspection externe':limitCase(c.id)?'Vue d’entrée':'Vue otoscopique'
function oDirection(c){
 return infantCase(c.id)?'Saisissez le bas du pavillon. Tirez doucement vers l’arrière et légèrement vers le bas.':oYoung(c)?'Mobilisez doucement le pavillon vers l’arrière et l’extérieur. Ajustez la hauteur selon la vue obtenue.':'Saisissez le haut du pavillon et tirez doucement vers le haut et l’arrière.'
}
function oSafety(c){
 if(c.id===49)return 'Traumatisme crânien avec liquide clair. Aucune manipulation. Seule une inspection externe est reconstituée.'
 if(c.id===42)return 'Le personnel du caisson a été alerté en priorité. Reconstitution après prise en charge.'
 if(deferredCase(c.id))return 'Reconstitution après orientation urgente. Un examen local ne doit jamais retarder le transfert.'
 if([45,48,5,6,14,23].includes(c.id))return 'Pas de lavage, de pression ni d’insufflation. Limiter l’inspection à ce qui est bien toléré.'
 if(noTouchCase(c.id))return 'Vue sans contact. Ne provoquez pas la douleur et ne tentez pas de franchir une zone obstruée.'
 return 'Consentement, mains propres, tête stabilisée et spéculum propre adapté. Arrêt si douleur vive, résistance ou mouvement brusque.'
}
function oEar(c,e){
 const [x,y]=oGrasp(c,e),ready=e.phase==='aim',still=noTouchCase(c.id)||exteriorCase(c.id)
 return `<div class="oEar earbox ${ready?'s2 aim':''}" tabindex="0" role="group" aria-label="${ready?'Positionner la pointe avec les flèches puis Entrée':'Mobiliser le pavillon. Les boutons donnent accès aux mêmes gestes.'}">
 <img class="scene ${e.side==='D'?'reverse':''}" draggable="false" src="${oPicture(c)}" alt="Pavillon ${sideLabel(e.side)} illustré">${externalSigns(c,e)}
 ${ready?instrument(e.side==='D'):still?'':`<svg class="trace" viewBox="0 0 100 75" aria-hidden="true"><path class="vectorShadow"/><path class="vector"/></svg><button class="drag" aria-label="Glisser le pavillon ou utiliser les commandes du geste" style="left:${x}%;top:${y}%">${I('hand',24)}</button>`}
 </div>`
}
function oLens(c,e){
 const exterior=exteriorCase(c.id)
 const img=`<div id="oField" class="oWindow"><div class="oSkin"><img src="${oPicture(c)}" alt="" draggable="false" class="scene ${e.side==='D'?'reverse':''}">${externalSigns(c,e)}</div></div>`
 return `<div class="oOptic"><div class="oBarrel"><div class="oGlass" role="group" tabindex="0" aria-label="Champ simulé. Utilisez les flèches pour balayer puis Entrée pour revenir au centre.">${exterior?img:opticField(c,e)}<span class="oReticle"></span></div></div>
 <div class="oNav" aria-hidden="true"><i class="oMarker"></i></div></div>
 ${oFocusPoint(c,e)?'<div class="oFocal" role="status"></div>':''}
 <div class="oKnobs"><label>Éclairage<input type="range" id="oLightKnob" min="65" max="135" step="5" value="${e.light}"></label>
 <label>Zoom <output id="oMag">${e.zoom.toFixed(1).replace('.',',')}×</output><input type="range" id="oMagKnob" min="1" max="2" step=".1" value="${e.zoom}"></label></div>`
}
function oSidebar(c,e){
 const v=visit,ready=e.phase==='aim',still=noTouchCase(c.id)||exteriorCase(c.id)
 const xtra=c.outside?`<p class="oFinding">${c.outside}</p>`:''
 const safety=`<div class="oPrecaution">${I('shield',18)}<span>${oSafety(c)}</span></div>`
 if(!ready){
  const action=still?(exteriorCase(c.id)?'Observer sans contact':'Ouvrir la vue simulée'):
  infantCase(c.id)?'Traction arrière et bas':oYoung(c)?'Traction vers l’arrière':'Traction arrière et haut'
  return `<div class="vLabel">${I('ear',18)}Inspection du pavillon</div>
  <h2 id="vPrompt">${still?'Respectez la limite du geste':'Prenez le pavillon'}</h2>
  ${xtra}${safety}
  ${still?'':`<p>${oDirection(c)} Glissez la poignée ou utilisez le bouton.</p>`}
  <div class="oCheck" role="status"></div>
  <div class="oActions">${oButton(still?'Inspect':'Pull',I(still?'eye':'hand',18)+action,'primary')}</div>`
 }
 return `<div class="vLabel">${I('hand',18)}Traction maintenue</div><h2 id="vPrompt">Alignez l’otoscope</h2>
 <p>Tenez-le de la main ${sideLabel(e.side)}, en appui sur la joue. Glissez la pointe vers l’entrée du conduit, juste derrière le tragus, ou touchez cette zone.</p>
 <div class="oPrecaution">${I('shield',18)}<span>Regardez avant d’avancer. N’introduisez que la pointe sous contrôle visuel, sans forcer. Retirez-la à la moindre résistance ou douleur vive.</span></div>
 <div class="oCheck" role="status"></div>
 <div class="oActions">${oButton('Guide',I('aim',17)+'Aide au positionnement','secondary')}${oButton('Back','Relâcher le pavillon','quiet')}</div>`
}
function oNotes(c,e){
 const external=exteriorCase(c.id)
 const rows=[external?'Pavillon':'Paroi du conduit',external?'Limites de la vue':limitCase(c.id)?'Visibilité':'Fond du champ']
 const tick=i=>oSeen(e,i)?I('check',17):I('aim',17)
 return `<div class="oFindings" aria-live="polite">${[1,2].map((flag,j)=>`<div class="oNote ${oSeen(e,flag)?'seen':''}"><b>${tick(flag)}${rows[j]}</b><p>${oSeen(e,flag)?(flag===1?c.wall:c.deep):j?'Centrez la visée.':'Balayez vers le bord du champ.'}</p></div>`).join('')}</div>`
}
function oScanTask(c,e){
 const both=c.side==='B',seen=oSeen(e,1)&&oSeen(e,2),done=oReady(c,e)
 const main=done?oButton('Dx','Formuler mon hypothèse','primary'):seen&&both?oButton('Side','Examiner l’autre oreille','primary',e.side==='G'?1:0):oButton('Zone',oSeen(e,1)?'Centrer la visée':'Explorer le bord','primary',oSeen(e,1)?2:1)
 const untrained=noTouchCase(c.id)||exteriorCase(c.id)
 return `<div class="vLabel">${I('eye',18)}${oTargetType(c)}</div><h2 id="vPrompt">${done?'Que retenez-vous ?':seen?'Comparez les deux oreilles':'Explorez le champ'}</h2>
 <p>${seen&&both&&!done?'Changez de côté avec un nouveau spéculum si indiqué.':done?'Le champ reste mobile. Vérifiez vos observations avant de conclure.':'Glissez dans le cercle pour changer l’angle ou utilisez les commandes. Le zoom grossit la vue sans avancer le spéculum.'}</p>
 <div class="oPan">${oButton('Zone',I('move',17)+'Bord','secondary',1)}${oButton('Zone',I('aim',17)+'Centre','secondary',2)}${oButton('Zone',I('eye',17)+'Haut','secondary',3)}</div>
 ${seen&&oFocusPoint(c,e)?oButton('Focus',I('pin',17)+'Cibler le détail à revoir','textlink oCompareBtn'):''}
 ${oNotes(c,e)}
 ${c.outside?`<p class="oOutside">${c.outside}</p>`:''}
 <div class="oActions">${e.phase==='replay'?oButton('Close','Retour au cas','primary'):main}${e.phase==='replay'||e.dx!==null?'':oButton('Back',untrained?'Revoir le pavillon':'Retirer l’otoscope','quiet')}</div>`
}
function oDxTask(c,e){
 const done=e.dx!==null,correct=e.dx===0
 return `<div class="vLabel">${I('case',18)}Hypothèse clinique</div><h2 id="vPrompt">Quelle est votre hypothèse principale ?</h2>
 <p>${entretiens[c.id].opening}</p>
 <div class="options">${e.order.map((i,j)=>{
 const good=done&&i===0,bad=done&&e.dx===i&&!correct
 return oButton('Answer',(good||bad?I(good?'check':'close',18):`<span class="vKey">${String.fromCharCode(65+j)}</span>`)+c.choices[i],'option '+(good?'right':bad?'incorrect':''),i,done)
 }).join('')}</div>
 ${done?`<div class="vReply" tabindex="-1" role="status"><div class="feedback ${correct?'good':'wrong'}"><strong>${correct?'Hypothèse bien étayée':'Hypothèse à revoir'}</strong><b>${c.choices[0]}</b><br>${entretiens[c.id].reason}</div>
 ${oButton('Finish',visit.bypass?'Préparer la transmission':'Analyser les indices','primary')}${oCompareButton()}</div>`:''}
 ${oButton('Review','Revoir le champ et les notes','quiet')}`
}
function oRecall(c,e){
 const t=entretiens[c.id],view=oScanning(e)
 return ` <details class="oRecall"><summary>Revoir les données de consultation</summary><p>${t.opening}</p>${(visit.bypass?[0,1]:visit.asked).map(i=>`<p><b>${t.questions[i][0]}</b><br>${t.questions[i][1]}</p>`).join('')}${view?`<p>${c.outside}</p>${oNotes(c,e)}`:''}</details>`
}
function oWorkspace(c,e){
 const view=oScanning(e),both=c.side==='B'
 const controls=both?`<div class="oSides">${['G','D'].map((s,i)=>`<button data-act="scopeSide" data-id="${i}" aria-pressed="${s===e.side}" aria-label="Oreille ${sideLabel(s)}">${s}${e.zones[s]===3?I('check',15):''}</button>`).join('')}</div>`:''
 const diagnosis=['dx','checked'].includes(e.phase)
 return `<div class="vShell oShell"><section class="oView">
 <div class="oTop"><span>${I('ear',19)} Oreille ${sideLabel(e.side)} · ${exercises[c.id].age}</span>${controls}</div>
 ${view?oLens(c,e):oEar(c,e)}
 <div class="oCaption">${view?oTargetType(c)+' · schéma interactif':'Illustration pédagogique'}${deferredCase(c.id)?' après mise en sécurité':''}</div>
 </section><section class="vTask oTask" aria-labelledby="vPrompt">
 ${!view?oSidebar(c,e):diagnosis?oDxTask(c,e):oScanTask(c,e)}
${oRecall(c,e)}
 </section></div>`
}
function oNoteFrame(){
 const task=$('.oTask'),c=earCases[visit.id],e=visit.exam
 if(!task||e.phase!=='scan')return
 const focus=document.activeElement?.dataset?.act==='scopeZone'?document.activeElement.dataset.id:null
 task.innerHTML=oScanTask(c,e)+oRecall(c,e)
 if(focus!=null)$(`[data-act="scopeZone"][data-id="${focus}"]`)?.focus({preventScroll:true})
}
function oStoreZone(e,flag){
 const prev=e.zones[e.side]||0
 if(flag&&(prev&flag)!==flag){
  e.zones[e.side]=prev|flag
  keepVisit()
  oNoteFrame()
 }
}
function oLook(e,x,y,record=true){
 const m=Math.max(1,Math.hypot(x,y))
 e.x=clamp(x/m,-1,1);e.y=clamp(y/m,-1,1)
 opticLighting(e);oFocusLabel(earCases[visit.id],e)
 if(e.phase==='scan'&&record)oStoreZone(e,Math.hypot(e.x,e.y)<.33?2:Math.hypot(e.x,e.y)>.61?1:0)
}
function oShow(focus='exam'){
 keepVisit()
 paintVisit(focus)
}
function oOpenField(c,e){
 e.phase='scan';e.x=.4;e.y=.12;e.zoom=1;e.light=100
 oShow()
}
function scopeAction(act,i){
 if(!visit?.exam)return
 const v=visit,c=earCases[v.id],e=v.exam
 endVoice()
 if(act==='scopeCompare'&&e.dx!==null){comparePresentations(c,i);return}
 if(act==='scopeReplay'){
  if(e.phase!=='done')return
  e.phase='replay';e.side=c.side==='B'?'D':c.side
  oShow();return
 }
 if(!oActive(v))return
 switch(act){
  case 'scopePull':
   if(e.phase!=='ear'||noTouchCase(c.id)||exteriorCase(c.id))return
   e.phase='aim';e.aligned=true;break
  case 'scopeInspect':
   if(e.phase==='ear'&&(noTouchCase(c.id)||exteriorCase(c.id)))oOpenField(c,e)
   return
  case 'scopeGuide':
   if(e.phase!=='aim')return
   aimScope(...oMeatus(e));e.guided=true
   $('.oCheck').innerHTML=`<p>La pointe est à l’entrée du conduit. Ne cherchez pas à progresser en profondeur.</p>${oButton('Enter','Regarder dans l’otoscope','primary')}`
   return
  case 'scopeEnter':
   if(e.phase==='aim'&&e.guided)oOpenField(c,e)
   return
  case 'scopeBack':
   if(e.phase==='replay'){e.phase='done';break}
   if(e.dx!==null){e.phase='checked';break}
   e.phase='ear';e.aligned=false;e.guided=false;break
  case 'scopeSide':{
   if(c.side!=='B'||!Number.isInteger(i)||i<0||i>1)return
   const s=i?'D':'G'
   if(e.side===s)return
   e.side=s
   if(e.phase!=='replay'&&e.dx===null&&(!e.zones[s]||e.zones[s]!==3)){
    e.aligned=false;e.guided=false;e.phase='ear'
   }else if(e.phase!=='replay'&&e.zones[s]===3&&!oScanning(e))e.phase='scan'
   e.x=.4;e.y=.1;e.zoom=1;e.light=100
   toast('Oreille '+sideLabel(s)+' · '+(noTouchCase(c.id)||exteriorCase(c.id)?'vue sans contact':'nouveau spéculum'))
   break
  }
  case 'scopeFocus':{
   const pos=oFocusPoint(c,e)
   if(!pos||!oScanning(e)||e.zones[e.side]!==3)return
   oLook(e,pos[0],pos[1]);keepVisit()
   visitFocus($('.oGlass'),'center')
   return
  }
  case 'scopeZone':
   if(!oScanning(e))return
   if(i===1)oLook(e,e.x>.6?-.9:.9,.07)
   else if(i===2)oLook(e,0,0)
   else oLook(e,0,-.88)
   keepVisit();return
  case 'scopeDx':
   if(!oReady(c,e)||e.phase!=='scan')return
   e.phase=e.dx==null?'dx':'checked';break
  case 'scopeAnswer':
   if(e.phase!=='dx'||!oReady(c,e)||e.dx!=null||!e.order.includes(i))return
   e.dx=i;e.phase='checked';oShow('answer');return
  case 'scopeReview':
   if(!['dx','checked'].includes(e.phase))return
   e.phase='scan';break
  case 'scopeFinish':
   if(e.dx===null||e.phase!=='checked')return
   e.phase='done';oShow('start');return
  case 'scopeClose':
   if(e.phase!=='replay')return
   e.phase='done';break
  default:return
 }
 oShow()
}
function oSwipe(el,box,onMove,onRelease,onStart=()=>{},cancel=()=>{}){
 let pointer=null,start=null
 el.onpointerdown=ev=>{
  if(ev.button>0||ev.isPrimary===false||pointer!==null)return
  ev.preventDefault()
  pointer=ev.pointerId;start=relative(box,ev)
  el.setPointerCapture(pointer);box.classList.add('tracking')
  onStart(start,ev)
 }
 el.onpointermove=ev=>{
  if(pointer!==ev.pointerId)return
  onMove(relative(box,ev),start)
 }
 el.onpointerup=ev=>{
  if(pointer!==ev.pointerId)return
  pointer=null;box.classList.remove('tracking')
  onRelease(relative(box,ev),start)
 }
 el.onpointercancel=()=>{pointer=null;box.classList.remove('tracking');cancel()}
}
function oBindGrip(c,e,box){
 const b=$('.oEar .drag')
 if(!b)return
 const [x,y]=oGrasp(c,e),m=oModel(c,e),dir=m.right?-1:1
 const move=([u,v],[a,d])=>{
  const dx=clamp(u-a,-12,12),dy=clamp(v-d,-10,10)
  place(b,x+dx,y+dy)
  for(const p of $$('.oEar .trace path'))p.setAttribute('d',`M${x} ${y*.75} L${x+dx} ${(y+dy)*.75}`)
  pullEar(clamp(dx*dir/9,-1,1),clamp(dy/8,-1,1),true,m)
 }
 const reset=()=>{
  b.classList.remove('moving');place(b,x,y);pullEar(0,0,false,m)
  for(const p of $$('.oEar .trace path'))p.setAttribute('d','')
 }
 oSwipe(b,box,move,([u,v],[a,d])=>{
  const good=(u-a)*dir>=2.3&&(m.baby?v-d>=1.6:oYoung(c)?true:v-d<=-1.6)
  if(good)scopeAction('scopePull')
  else{
   reset()
   $('.oCheck').textContent='Réessayez doucement. L’arrière est du côté des cheveux, à '+(dir<0?'gauche':'droite')+' de l’image. '+oDirection(c)
  }
 },()=>b.classList.add('moving'),reset)
 b.onclick=ev=>{if(ev.detail===0)scopeAction('scopePull')}
}
function oBindAim(c,e,box){
 let loc=[e.side==='D'?43:57,28],offset=[0,0]
 const placeTip=([x,y])=>{
  loc=[clamp(x-offset[0],4,96),clamp(y-offset[1],6,93)]
  aimScope(...loc)
 }
 const select=()=>{
  const [x,y]=oMeatus(e)
  if(Math.hypot(loc[0]-x,(loc[1]-y)*.75)<7.4)oOpenField(c,e)
  else $('.oCheck').textContent='La pointe est décentrée. Visez la petite ouverture sombre, derrière le tragus.'
 }
 placeTip(loc)
 pullEar(1,infantCase(c.id)?1:oYoung(c)?-.26:-1,false,oModel(c,e))
 oSwipe(box,box,placeTip,(p,s)=>{
  if(Math.hypot(p[0]-s[0],p[1]-s[1])<1)offset=[0,0]
  placeTip(p);select()
 },(p,ev)=>{offset=ev.target.closest('.instrument')?[p[0]-loc[0],p[1]-loc[1]]:[0,0]})
 box.onkeydown=ev=>{
  const [x,y]=loc
  const to={ArrowLeft:[x-3,y],ArrowRight:[x+3,y],ArrowUp:[x,y-3],ArrowDown:[x,y+3]}[ev.key]
  if(to){ev.preventDefault();offset=[0,0];placeTip(to)}
  if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();select()}
 }
}
function oBindLens(c,e){
 const field=$('.oGlass')
 const move=([x,y])=>oLook(e,(x-50)/48,(y-50)/48)
 oSwipe(field,field,move,p=>{move(p);keepVisit()},move)
 field.onkeydown=ev=>{
  const {x,y}=e
  const next={ArrowLeft:[x-.2,y],ArrowRight:[x+.2,y],ArrowUp:[x,y-.2],ArrowDown:[x,y+.2],Enter:[0,0],' ':[0,0]}[ev.key]
  if(next){ev.preventDefault();oLook(e,...next);keepVisit()}
 }
 for(const [sel,key] of [['#oLightKnob','light'],['#oMagKnob','zoom']]){
  const input=$(sel)
  input.oninput=()=>{e[key]=Number(input.value);$('#oMag').textContent=e.zoom.toFixed(1).replace('.',',')+'×';opticLighting(e)}
  input.onchange=keepVisit
 }
 opticLighting(e);oFocusLabel(c,e)
}
function bindScope(c,e){
 if(oScanning(e))oBindLens(c,e)
 else if(e.phase==='ear')oBindGrip(c,e,$('.oEar'))
 else oBindAim(c,e,$('.oEar'))
}
function oResult(v){
 const e=v.exam
 if(e?.dx==null)return ''
 return `<details class="vRow"><summary><span class="${e.dx===0?'win':'missed'}">${I(e.dx===0?'check':'reset',17)}Hypothèse</span>${e.dx===0?'Réussi':'À revoir'}</summary><p>${earCases[v.id].choices[0]}</p><p>${entretiens[v.id].reason}</p></details>`
}
function oAdmission(c){
 return ({
  9:'46 jours. Température rectale de 38,1 °C. Le nourrisson boit encore.',
  27:'67 ans. Diabète et otalgie profonde nocturne depuis une semaine, sans fièvre.',
  28:'49 ans. Pavillon enflé, rougeur qui gagne la joue et fièvre malgré des gouttes.',
  46:'30 ans. Chute auditive brutale avec acouphène après équilibrage forcé en plongée.',
  47:'47 ans. Vertige et marche instable après la remontée de plongées successives.',
  49:'61 ans. Écoulement clair par l’oreille après une chute avec traumatisme crânien.'
 })[c.id]||c.q
}
// Comparaisons accessibles après l'hypothèse. Les portraits illustrent des
// situations indépendantes et ne décrivent pas l'évolution d'un même patient.
const oCompareButton=()=>oButton('Compare',I('compare',17)+'Comparer les aspects','textlink oCompareBtn',-1)
function oCompareSet(id){
 if([7,15,22,24].includes(id))return ['Ce qui limite la vue',[[20,'Conduit ouvert'],[7,'Cérumen'],[21,'Œdème partiel'],[22,'Œdème obstructif'],[24,'Dépôts']]]
 if([5,6,14,18,23,45,48].includes(id))return ['Ouverture, tube ou poche ?',[[6,'Tube et sécrétions'],[5,'Perforation infectieuse'],[45,'Petite déchirure'],[48,'Traumatisme'],[18,'Poche haute']]]
 if(id<10)return ['Couleur et bombement',[[0,'Rouge sans bombement'],[1,'Bombement discret'],[2,'Bombement net'],[4,'Symptômes sévères']]]
 if(id<20||id===37)return ['Relief et liquide',[[40,'Normal'],[12,'Rétraction'],[10,'Ménisque'],[11,'Bulles'],[17,'Épanchement persistant']]]
 if(id<30||id===38)return ['Ouverture du conduit',[[20,'Légère'],[21,'Œdème partiel'],[22,'Obstruction sévère'],[25,'Dépôts cotonneux'],[27,'Granulations']]]
 if(id<40)return ['Peau du pavillon et du méat',[[30,'Lobes'],[31,'Plaque de contact'],[32,'Squames'],[36,'Atteinte étendue'],[38,'Surinfection possible']]]
 return ['Effets d’une variation de pression',[[40,'Aspect normal'],[41,'Rétraction'],[42,'Saignement'],[43,'Ecchymose'],[44,'Hémotympan'],[45,'Déchirure']]]
}
function comparePresentations(c,index){
 const [title,items]=oCompareSet(c.id)
 const j=items[index]?index:Math.max(0,items.findIndex(([id])=>id===c.id))
 const [id,label]=items[j],p=earCases[id],e={side:p.side==='B'?'D':p.side}
 const surface=exteriorCase(id)||id===30
 const figure=surface?`<div class="oSkin"><img class="scene ${e.side==='D'?'reverse':''}" src="${oPicture(p)}" alt="">${externalSigns(p,e)}</div>`:opticField(p,e)
 const unique=figure.replace(/id="o/g,'id="sampleO').replace(/url\(#o/g,'url(#sampleO')
 const specimen=clinicalPhoto(id,e.side)
 const key=id===30?'D13':specimen.code
 const context=id===4?'Douleur empêchant le sommeil depuis trois jours et fièvre à 39,4 °C.':surface?p.outside:p.wall
 show(`<div class="oExamples"><div class="vLabel">Comparaison pédagogique</div><h2>${title}</h2>
 <p>Ces cas sont distincts. L’aspect seul ne détermine ni la gravité ni l’urgence.</p>
 <div class="oChoice">${items.map(([,name],n)=>`<button class="secondary" data-act="scopeCompare" data-id="${n}" aria-pressed="${n===j}">${name}</button>`).join('')}</div>
 <div class="oCompareViews">
  <div><div class="oCompareHeading">Photo clinique · ${key}</div>
   ${id===30?'<img class="oUncut" src="'+lensSources[key][0]+'" alt="Lésion du pavillon">':'<div id="oCompareLens"></div>'}
   ${id===30?'':`<div class="oSeek"><button class="textlink" type="button" id="oSeekTarget">${I('aim',17)} Cibler</button><button class="textlink" type="button" id="oSeekCenter">Recentrer</button></div>`}
  </div>
  <div><div class="oCompareHeading">Schéma du cas</div><div class="oSample" aria-hidden="true">${unique}</div></div>
 </div>
 <div class="oCompareText" aria-live="polite"><h3>${label}</h3><p>${context} ${p.deep}</p><b>${p.choices[0]}</b><p>${id===30?'Exemple de dermatite du pavillon. L’allergène ne peut pas être identifié sur la photo.':specimen.note}</p>
  ${clinicalCredit(key)}</div>
 <button data-act="close" class="primary">Revenir au cas</button></div>`,'wide')
 if(id!==30){
  const area=$('#oCompareLens',modal)
  const mirror=mountLens(area,{c:p,e},s=>{
   if(s.failed)$('.oCompareHeading',modal).textContent='Photo indisponible · schéma'
   else $('.oCompareHeading',modal).textContent=s.hit?s.label:'Photo clinique · '+key
  })
  mirror.updateHandling({ready:true,snap:true})
  $('#oSeekTarget',modal).onclick=()=>mirror.focusDetail()
  $('#oSeekCenter',modal).onclick=()=>mirror.set({x:0,y:0,zoom:1})
 }
 if(index>=0)$('.oChoice [aria-pressed="true"]')?.focus({preventScroll:true})
}
