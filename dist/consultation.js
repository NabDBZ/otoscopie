// Simulation de consultation. Les réponses et l'ordre du dialogue restent sur l'appareil.
let visit=null, series=null
function visitStep(v){
 const work=oActive(v)
 if(v.bypass)return [v.step===2?1:work?2:v.step===3?3:4,['Accueil','Orientation','Otoscope','Suite','Bilan']]
 return [!v.step?0:work?1:v.step+1,['Entretien','Otoscope','Indices','Orientation','Suite','Bilan']]
}
const visitDomains=['Indice clé','Orientation','Suite du cas']
const visitFields=['clue','orientation','follow']
const accompanied=id=>id<19||[23,37,38,41].includes(id)
const isUrgent=c=>alerts.includes(c.id)
const visitBtn=(action,label,style='primary',id='')=>`<button class="${style}" data-act="visit${action}" data-id="${id}">${label}</button>`
const visitMessage=`<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 1-12 8.5L3 22l1.6-5.6A9 9 0 1 1 21 12Z"/><path d="M8 12h.1m3.9 0h.1m3.9 0h.1"/></svg>`
function visitPortrait(id,talk){
 const [skin,hair,top,bg]=[
 ['#f3ba86','#623a36','#106b78','#f8ddae'],['#995839','#223348','#bd623a','#c9e9e8'],
 ['#e4a074','#243144','#347977','#f6d8bf'],['#b97450','#412a32','#4a66a7','#f4d38e'],
 ['#ffcb9f','#8a463a','#266181','#bbe9d3']
 ][id%5]
 const hairStyle=id%3
 return `<svg class="vAvatar${talk?' vTalk':''}" viewBox="0 0 88 88" aria-hidden="true">
 <rect width="88" height="88" fill="${bg}"/>
 <g fill="${hair}">${hairStyle===0?'<path d="M21 38Q17 7 44 7Q70 6 68 43L74 73Q41 81 13 71Z"/>':hairStyle===1?'<circle cx="42" cy="28" r="23"/><circle cx="31" cy="19" r="12"/><circle cx="58" cy="22" r="12"/>':'<path d="M21 40Q14 0 47 9Q66 7 68 24L65 41Z"/>'}</g>
 <path d="M10 92Q13 66 44 66Q75 66 78 92" fill="${top}"/>
 <path d="M35 56v12q9 13 18 0V56" fill="${skin}"/>
 <path d="M35 56v8l18 5V56" opacity=".14"/>
 <g fill="${skin}"><ellipse cx="24" cy="42" rx="5" ry="7"/><ellipse cx="64" cy="42" rx="5" ry="7"/><path d="M24 36Q24 13 44 13T64 36V43Q64 58 44 64Q24 59 24 43Z"/></g>
 <g fill="${hair}">${hairStyle===0?'<path d="M22 38Q44 27 47 19Q50 27 66 37Q65 9 46 10Q20 9 22 38"/>':hairStyle===1?'<circle cx="32" cy="22" r="10"/><circle cx="44" cy="17" r="11"/><circle cx="58" cy="23" r="9"/>':'<path d="M21 37L18 16Q37 23 59 8L66 25Q55 23 52 21Q42 29 25 28Z"/>'}</g>
 <g fill="#282336" class="vEyes"><ellipse cx="35" cy="41" rx="2" ry="2.6"/><ellipse cx="53" cy="41" rx="2" ry="2.6"/></g>
 <g fill="none" stroke-linecap="round" stroke-width="1.7"><path d="M31 36l7-2M50 34l7 2" stroke="${hair}"/><path stroke="#773d37" opacity=".55" d="M44 42l-1 5h3"/><path class="vMouth" d="M40 53q4 -1 8 0" stroke="#593337"/></g></svg>`
}
function startSeries(ids){
 if(!ids.length)return
 series={ids:ids.slice(),results:{},key:Date.now()}
 seq=ids.slice()
 visit=null;delete state.pending;save()
 jump('cas/'+ids[0])
}
function visitResume(){
 if(latestStudio())return latestStudio()
 const v=state.pending,c=exercises[v?.id]
 if(!c||v.step>3)return ''
 return `<div class="vResume"><div>${I('clock')}<span><b>${visitTitle(c)}</b> · ${visitStep(v)[1][visitStep(v)[0]]}${v.run?' · Série en cours':''}</span></div>${visitBtn('Resume','Reprendre','secondary',v.id)}</div>`
}
function casePage(id){
 if(!exercises[id]){jump('cas');return}
 const p=state.pending?.id===id?state.pending:null
 if(p?.run)series=p.run
 if(series&&!series.ids.includes(id))series=null
 if(series)seq=series.ids.slice()
 if(!seq.includes(id))seq=exercises.map(a=>a.id)
 focusCase=id
 if(p) visit={...p,run:undefined}
 else visit=newVisit(id)
 if(!visit.exam){
  visit.exam=newExam(id)
  if(visit.step>1||visit.picks[0]!==null)visit.exam.phase='done'
 }
 paintVisit()
}
function newVisit(id){
 return {id,step:0,exam:newExam(id),asked:[],picks:[null,null,null],order:[shuffle([0,1]),shuffle([0,1,2]),shuffle([0,1])],bypass:false,photo:null}
}
function keepVisit(){
 if(visit.step<4)state.pending={...visit,run:series}
 else if(state.pending?.id===visit.id)delete state.pending
 save()
}
function visitTrail(v){
 const [step,labels]=visitStep(v)
 return `<ol class="vTrail steps${labels.length}" aria-label="Étapes de la consultation" style="--done:${step*100/(labels.length-1)}%">${labels.map((s,i)=>{
 const past=i<step,skip=false
 const num=skip?'–':past?I('check',16):i+1
 return `<li class="${skip?'skipped':past?'past':i===step?'here':''}" ${i===step?'aria-current="step"':''}><span>${num}</span>${s}</li>`
 }).join('')}</ol>`
}
function visitPhotoPanel(c,v){
 const [code]=photoForCase(c)
 const done=v.photo!=null
 return `<aside class="vPhoto"><button class="vThumb" data-act="visitPhoto" aria-label="Exercice de repérage sur un cliché indépendant"><img alt="" src="${atlas[code][0]}"><span>${I('aim',24)}</span></button>
 <div><b>Autre patient · photo réelle</b><small>${done?(v.photo?'Signe trouvé au premier essai':'Repère revu avec aide'):'Facultatif. Fiez-vous au dossier pour décider.'}</small>
 ${visitBtn('Photo',done?'Refaire le repérage':'Pointer un signe','textlink')}<button data-act="study" data-code="${c.img}" class="textlink">${code===c.img?'Voir le cliché':'Autre cliché'}</button></div></aside>`
}
function visitConversation(c,t,v,fresh){
 const n=v.asked.length,urgent=isUrgent(c)
 const talk=fresh==='reply'||!fresh
 const who=accompanied(c.id)?'Parent':'Patient'
 const name=(accompanied(c.id)?'Parent · Enfant de ':'Patient de ')+c.age
 const chat=v.asked.map((j,k)=>`<div class="vExchange${k===n-1&&fresh==='reply'?' newReply':''}"><div class="vAsked"><span class="srVisit">Vous</span>${t.questions[j][0]}</div><div class="vSaid"><span class="srVisit">${who}</span>${t.questions[j][1]}</div></div>`).join('')
 const dialogue=`<div class="vBubbles"><div class="vSaid vOpening">${t.opening}</div>${chat}</div>`
 const notes=`<div class="vRecord"><div class="vLabel">${I('case',18)}Dossier clinique</div><p>${urgent&&v.exam.dx==null?oAdmission(c):c.q}</p>${v.step===1?`<div class="vReport"><b>${I('eye',18)}Constat</b>${t.report}</div>`:''}</div>`
 return `<section class="vPerson" aria-label="Consultation simulée">
 <div class="vIdentity">${visitPortrait(c.id,talk)}<div><div class="vCaption">${v.step===0?'Au comptoir':'Consultation'} · Cas fictif</div><h2>${name}</h2></div></div>
 <div class="vHistory">${v.step===0?dialogue+listenLink()+(urgent?`<div class="vSafety">${I('shield')}<div><b>À l’accueil</b>${oAdmission(c)}</div></div>`:''):notes}
 ${v.step>0&&(!v.bypass||v.picks[1]!==null)?`<details><summary>${v.bypass?'Questions complémentaires':'Relire l’entretien'}</summary>${v.bypass?t.questions.map(([q,r])=>`<p><b>${q}</b><br>${r}</p>`).join(''):dialogue}</details>`:''}
 ${v.exam?.phase==='done'&&v.exam.dx!==null?oButton('Replay',I('eye',17)+'Revoir mon examen','secondary oReplay')+oCompareButton():''}
 ${v.step>0&&(!urgent||v.step===4)?visitPhotoPanel(c,v):''}</div></section>`
}
function visitInterview(c,t,v){
 const n=v.asked.length,urgent=isUrgent(c)
 const done=n===2
 if(c.id===42&&!v.alerted)return `<div class="vLabel">${I('shield')}Sécurité</div><h2 id="vPrompt">Douleur en cours de compression</h2><p>Prévenez immédiatement le personnel du caisson. Les données de l’examen seront reconstituées ensuite.</p>${visitBtn('Alert','Alerter le personnel du caisson','primary vImmediate')}`
 const buttons=t.questions.map(([q],i)=>v.asked.includes(i)?'':visitBtn('Ask',visitMessage+q,'option vAsk',i)).join('')
 return `<div class="vLabel">Entretien <span class="vPips">${[0,1].map(i=>`<i class="${i<n?'filled':''}"></i>`).join('')}${n} / 2</span></div>
 <h2 id="vPrompt">${urgent?'Faut-il agir sans attendre ?':done?'L’entretien est terminé':n?'Que voulez-vous préciser ?':'Quelle question poser en premier ?'}</h2>
 ${urgent?`<p>Ne retardez pas l’orientation pour une otoscopie. Une reconstitution sera disponible après la décision. Les deux questions sont facultatives.</p>${visitBtn('Direct',I('shield')+'Orienter maintenant','primary vImmediate')}`:!n?'<p>Choisissez une question pour découvrir la réponse, puis complétez l’entretien.</p>':''}
 ${done?`<div class="vReady">${I('case',23)}<div><b>${urgent?'Reconstitution pédagogique':'Examen otoscopique'}</b><p>${urgent?'Étudiez les signes une fois le patient pris en charge.':'Examinez le pavillon et explorez le champ visible avant de formuler votre hypothèse.'}</p></div></div>${visitBtn('Next',urgent?'Activer l’urgence et revoir l’examen':I('ear')+'Prendre l’otoscope',urgent?'secondary':'primary')}`:`<div class="options vQuestions">${buttons}</div>`}`
}
function visitDecision(c,t,v){
 if(v.repair)return visitCorrection(c,t,v)
 const j=v.step-1,k=v.picks[j],answered=k!==null,ok=k===0
 const title=['Quel indice pèse le plus dans votre décision ?','Quelle orientation privilégiez-vous ?',t.change][j]
 const list=[t.clues,c.choices,t.plans][j]
 const why=[t.reason,c.a,t.why][j]
 const labels=['Indice déterminant','Décision clinique',isUrgent(c)?'Transmission et sécurité':'La situation évolue']
 const followUp=j===2?`<div class="vRecall">${I('check',17)}<div><b>${v.picks[1]===0?'Conduite retenue':'Orientation corrigée'}</b>${c.choices[0]}</div></div>`:''
 const drop=j===0&&!answered?`<div class="vDrop">${I('pin',18)}<span>Cliquez sur l’indice ou déposez-le ici.</span></div>`:''
 const options=v.order[j].map((i,n)=>{
  const correct=answered&&i===0,wrong=answered&&i===k&&!ok
  const style=correct?'right':wrong?'incorrect':''
  const icon=correct?I('check'):wrong?I('close'):`<span class="vKey">${String.fromCharCode(65+n)}</span>`
  return `<button class="option ${style}" ${answered?'disabled':j===0?'draggable="true"':''} data-act="visitPick" data-id="${i}">${icon}<span>${list[i]}${wrong?'<small>Votre choix</small>':correct?'<small>À retenir</small>':''}</span></button>`
 }).join('')
 const response=answered?`<div class="vReply" tabindex="-1" role="status">
 ${j===1?`<div class="vLevel${isUrgent(c)?' urgent':''}">${I('clock',16)}${severity(c.id)}</div>`:''}
 <div class="feedback ${ok?'good':'wrong'}"><strong>${I(ok?'check':'bulb',18)}${ok?['Bon repérage','Bonne orientation','Bonne décision'][j]:['Un autre indice est plus utile','Orientation à revoir','Conseil à revoir'][j]}</strong>
 ${ok?'':`<b>${list[0]}</b> · `}${why}</div>
 ${j===1?sourcePanel(caseRefs[c.group]):''}
 ${j===1&&!ok?visitBtn('Next','Rectifier mon orientation'):visitBtn('Next',['Choisir l’orientation',v.bypass?'Revoir l’examen après transfert':isUrgent(c)?'Préparer la transmission':'Découvrir la suite','Voir mon bilan'][j])}</div>`:''
 return `<div class="vLabel">${j===2?visitMessage:I(j?'shield':'aim',19)}${labels[j]}</div>${followUp}
 <h2 id="vPrompt" class="${j===2?'vChange':''}">${title}</h2>${drop}
 <div class="options">${options}</div>${response}`
}
function visitResult(c,t,v){
 const idx=seq.indexOf(c.id),last=idx===seq.length-1
 const total=(v.bypass?2:3)+Number(v.exam.dx!=null),points=v.picks.filter(x=>x===0).length+Number(v.exam.dx===0)
 const results=v.picks.map((k,j)=>`<details class="vRow"><summary><span class="${k===null?'skip':k===0?'win':'missed'}">${I(k===null?'info':k===0?'check':'reset',17)}${visitDomains[j]}</span>${k===null?'Non évalué':k===0?'Réussi':'À revoir'}</summary><p><b>${[t.clues,c.choices,t.plans][j][0]}</b></p><p>${[t.reason,c.a,t.why][j]}</p></details>`).join('')
 return `<div class="vScore"><div class="scoreArc" style="--part:${100*points/total}%"><b>${points} / ${total}</b></div><div><div class="vLabel">Bilan du cas</div><h2 id="vPrompt">${points===total?'Consultation réussie':'Points à revoir'}</h2></div></div>
 ${v.bypass?'<p>Orientation directe. Le repérage de l’indice est exclu du score.</p>':''}
 <div class="vScores">${oResult(v)}${results}</div><div class="vTakeaway"><b>${severity(c.id)}</b>${c.a}</div>${sourcePanel(caseRefs[c.group])}
 <div class="vButtons">${visitBtn('Again',I('reset',16)+'Rejouer','secondary')}${visitBtn('Continue',last?(series?'Bilan de la série':'Ma progression'):'Cas suivant')}</div>`
}
function visitFocus(el,block='nearest'){
 if(!el)return
 el.focus({preventScroll:true})
 el.scrollIntoView({behavior:quietMotion()?'auto':'smooth',block})
}
function paintVisit(fresh=''){
 const v=visit,c=exercises[v.id],t=entretiens[v.id],idx=seq.indexOf(c.id)
 const work=oActive(v)
 restEar()
 const body=work?'':v.step===0?visitInterview(c,t,v):v.step<4?visitDecision(c,t,v):visitResult(c,t,v)
 app.innerHTML=`<article class="visit"><div class="vHead">
 <div class="vBack"><a href="#cas">Tous les cas</a><span>${series?'Série':'Cas'} ${idx+1} sur ${seq.length}</span></div>
 <div class="vTitle"><h1>${visitTitle(c)}</h1>${tag(c.level)}${bookmark(c.id)}</div></div>
 ${visitTrail(v)}
 ${work?oWorkspace(earCases[c.id],v.exam):`<div class="vShell">${visitConversation(c,t,v,fresh)}
 <section class="vTask ${fresh==='start'?'vArrive':''}" aria-labelledby="vPrompt">${body}</section></div>`}
 <div class="vFoot">${idx&&!series?'<button class="quiet" data-act="prev">Cas précédent</button>':'<span></span>'}
 ${v.step!==4&&(v.asked.length||v.step)?visitBtn('Restart',I('reset',16)+'Recommencer le cas','quiet'):''}</div></article>`
 if(work)bindScope(earCases[c.id],v.exam)
 else if(v.step===1&&v.picks[0]===null)enableVisitDrag()
 if(!fresh||fresh==='photo')return
 const target=$(fresh==='reply'?'.newReply':fresh==='answer'?'.vReply':work?(['dx','checked'].includes(v.exam.phase)?'.oTask':'.oShell'):v.step===1||v.step===0?'.vShell':'.vTask')
 if(target){
  target.setAttribute('tabindex','-1')
  visitFocus(target,innerWidth>740||fresh==='answer'?'nearest':'start')
 }
}
function enableVisitDrag(){
 const zone=$('.vDrop')
 let index=null
 for(const b of $$('.vTask [draggable]')){
  b.ondragstart=e=>{index=+b.dataset.id;e.dataTransfer.setData('text/plain',b.textContent);e.dataTransfer.effectAllowed='move';zone.classList.add('active')}
  b.ondragend=()=>{index=null;zone.classList.remove('active','over')}
 }
 zone.ondragover=e=>{if(index!=null){e.preventDefault();zone.classList.add('over')}}
 zone.ondragleave=()=>zone.classList.remove('over')
 zone.ondrop=e=>{e.preventDefault();if(index!=null)visitAction('visitPick',index);index=null}
}
function scoreVisit(){
 const v=visit
 const [clue,orientation,follow]=v.picks.map(k=>k===null?null:k===0)
 const diagnosis=v.exam.dx==null?null:v.exam.dx===0
 const ok=clue!==false&&orientation&&follow&&diagnosis!==false
 const record={ok,diagnosis,clue,orientation,follow,attempts:(state.cases[v.id]?.attempts||0)+1}
 state.cases[v.id]=record
 if(series)series.results[v.id]=record
}
function visitAction(act,i){
 if(act==='visitSwitch'){
  $('#waitingRoom').innerHTML=waitingRoom(true)
  $('[data-act="visitSwitch"]')?.focus({preventScroll:true})
  return
 }
 if(act==='visitSpeak'){speakVisit();return}
 endVoice()
 if(act==='visitResume'){jump('capsule/'+i);return}
 if(act==='visitErrors'){modal.close();startSeries(series.ids.filter(id=>series.results[id]?.ok===false));return}
 if(act==='visitMore'){modal.close();startSeries(shuffle(exercises.map(c=>c.id).filter(id=>!series.ids.includes(id))).slice(0,5));return}
 const v=visit
 if(!v)return
 const c=exercises[v.id]
 if(oActive(v)&&!['visitAgain','visitRestart'].includes(act))return
 switch(act){
  case 'visitAlert':
   if(v.step===0&&v.id===42)v.alerted=true
   break
  case 'visitAsk':
   if((c.id===42&&!v.alerted)||v.step||v.asked.includes(i)||![0,1].includes(i))return
   v.asked.push(i);keepVisit();paintVisit('reply');return
  case 'visitDirect':
   if(!isUrgent(c)||v.step)return
   v.step=2;v.bypass=true;break
  case 'visitPhoto':
   if(v.step>0&&(!isUrgent(c)||v.step===4))visitHunt(c)
   return
  case 'visitReturn':
   modal.close();visitFocus($('.vPhoto .textlink'));return
  case 'visitPick':
   if(v.step<1||v.step>3||v.picks[v.step-1]!==null||!v.order[v.step-1].includes(i))return
   v.picks[v.step-1]=i
   if(v.step===3)scoreVisit()
   keepVisit();paintVisit('answer');return
  case 'visitConfirm':
   if(!v.repair||!v.repair.order.includes(i))return
   if(i!==0){v.repair.error=true;keepVisit();paintVisit('answer');return}
   delete v.repair;v.step=3;break
  case 'visitNext':
   if(v.repair)return
   if(v.step===2&&v.picks[1]>0){v.repair={order:shuffle([0,v.picks[1]])};break}
   if(v.step===4||(v.step===0?v.asked.length<2:v.picks[v.step-1]===null))return
   v.step++;break
  case 'visitRestart':
   show(`<h2>Recommencer le cas ?</h2><p>L’entretien et les réponses de cette tentative seront réinitialisés. Les résultats déjà enregistrés restent disponibles.</p><div class="flex"><button class="secondary" data-act="close">Annuler</button>${visitBtn('Again','Recommencer')}</div>`);return
  case 'visitAgain':
   if(modal.open)modal.close()
   visit=newVisit(v.id);break
  case 'visitContinue':
   if(v.step!==4)return
   if(seq.indexOf(v.id)===seq.length-1){
    if(series)seriesReport()
    else jump('progres')
   }else jump('cas/'+seq[seq.indexOf(v.id)+1])
   return
  default:return
 }
 keepVisit();paintVisit('start')
}
function visitProgress(){
 const records=Object.values(state.cases)
 const bars=[...visitDomains,'Hypothèse clinique','Photo au premier essai'].map((title,j)=>{
  const results=(j===4?Object.values(state.caseImages||{}):records.map(r=>r[visitFields[j]||'diagnosis'])).filter(x=>typeof x==='boolean')
  const n=results.filter(Boolean).length
  return `<div class="vMetric"><b>${title}</b><progress aria-label="${title}" max="${results.length||1}" value="${n}"></progress><span>${results.length?n+' / '+results.length:'À faire'}</span></div>`
 }).join('')
 return `<div class="resource"><h2>En consultation</h2><p>Chaque ligne tient compte des étapes réalisées dans les cas interactifs. Le repérage photo est facultatif et indépendant du score clinique.</p>${bars}${visitResume()}</div>`
}
function seriesReport(){
 const list=series.ids,score=list.filter(id=>series.results[id]?.ok).length
 const errors=list.filter(id=>series.results[id]?.ok===false)
 const rows=list.map(id=>{
  const r=series.results[id]
  return `<div class="vSeriesLine"><b>${exercises[id].title}</b><span>${!r?'À terminer':r.ok?'Réussi':[...visitDomains,'Hypothèse'].filter((_,j)=>r[visitFields[j]||'diagnosis']===false).join(' · ')}</span></div>`
 }).join('')
 show(`<div class="vSeries"><div class="vLabel">Bilan de la série</div><h2>${score} / ${list.length} cas réussis</h2>${rows}
 <div class="vButtons">${errors.length?visitBtn('Errors','Revoir mes erreurs ('+errors.length+')'):''}${visitBtn('More','Nouvelle série',errors.length?'secondary':'primary')}</div><button class="textlink" data-go="progres">Ma progression</button></div>`)
}
// Le comptoir propose un cas parmi les filtres actifs, sans en dévoiler la réponse.
let waitingCase=11
function waitingRoom(change=false){
 if(!seq.length)return ''
 if(!seq.includes(waitingCase)||change){
  const alternatives=seq.filter(id=>id!==waitingCase)
  const first=alternatives.filter(id=>!state.cases[id])
  waitingCase=shuffle(first.length?first:alternatives)[0]??seq[0]
 }
 const id=waitingCase,c=exercises[id]
 return `<section class="vLobby">
 <div class="vPreview" aria-live="polite">${visitPortrait(id,true)}
 <div><div class="vCaption">Au comptoir · ${accompanied(id)?'Enfant':'Patient'} · ${c.age}</div><h2>« ${entretiens[id].opening} »</h2></div></div>
 <div class="vWelcomeButtons"><button class="primary" data-go="cas/${id}">${visitMessage}${savedStudio(id)&&!savedStudio(id).complete?'Reprendre le cas':'Mener la consultation'}</button>
 ${seq.length>1?visitBtn('Switch',I('shuffle',16)+'Autre situation','quiet'):''}</div></section>`
}
// Lecture facultative réservée à une voix française locale.
let activeVoice=null
function frenchVoice(){
 try{
  const voices=window.speechSynthesis?.getVoices().filter(x=>x.localService&&/^fr([-_]|$)/i.test(x.lang))||[]
  return voices.find(x=>/^fr[-_]ca/i.test(x.lang))||voices[0]
 }catch{return null}
}
function listenLink(){
 return frenchVoice()&&window.SpeechSynthesisUtterance?visitBtn('Speak',I('play',16)+'Écouter la réplique','vListen'):''
}
function endVoice(){
 if(!activeVoice)return
 activeVoice=null
 window.speechSynthesis.cancel()
 const btn=$('.vListen')
 if(btn)btn.innerHTML=I('play',16)+'Écouter la réplique'
}
function speakVisit(){
 if(activeVoice){endVoice();return}
 const voice=frenchVoice(),btn=$('.vListen')
 if(!voice||!btn)return
 const t=entretiens[visit.id],last=visit.asked.at(-1)
 const line=new window.SpeechSynthesisUtterance(last==null?t.opening:t.questions[last][1])
 line.voice=voice;line.lang=voice.lang;line.rate=.97
 activeVoice=line
 const finish=()=>{if(line===activeVoice){activeVoice=null;btn.innerHTML=I('play',16)+'Écouter la réplique'}}
 line.onend=finish
 line.onerror=()=>{if(line===activeVoice){finish();toast('Lecture vocale indisponible sur cet appareil.')}}
 btn.innerHTML='<i class="vWaves"></i>Arrêter la lecture'
 try{window.speechSynthesis.speak(line)}catch{line.onerror()}
}
function visitCorrection(c,t,v){
 const correction=v.repair
 return `<div class="vLabel">${I('shield',18)}Retour sur la décision</div>
 <h2 id="vPrompt">Quelle conduite allez-vous finalement transmettre ?</h2>
 <div class="vReady">${I('bulb',20)}<div><b>${t.clues[0]}</b><p>${t.reason}</p></div></div>
 <div class="options">${correction.order.map((i,n)=>visitBtn('Confirm',`<span class="vKey">${n?'B':'A'}</span>${c.choices[i]}`,'option',i)).join('')}</div>
 ${correction.error?`<div class="vReply" role="status" tabindex="-1"><div class="feedback wrong"><strong>Vérifiez la conduite</strong>${c.a}</div></div>`:''}
 <p class="muted" style="margin-top:14px">Le bilan conserve votre premier choix pour cibler la prochaine révision.</p>`
}
window.speechSynthesis?.addEventListener?.('voiceschanged',()=>{
 const chat=$('.vHistory .vBubbles')
 if(visit?.step===0&&chat&&!$('.vListen'))chat.insertAdjacentHTML('afterend',listenLink())
})
