// Les deux premières propositions sont complémentaires. Les lignes urgentes
// déclenchent directement la prise en charge simulée, sans activité préalable.
// La dernière colonne est la reformulation fictive après un conseil sûr.
const careScripts=`
Apaiser l’enfant et revoir le tympan|Chercher une autre cause d’inconfort|Traiter une OMA sur la rougeur|Attribuer les pleurs à une otite externe|Je comprends que pleurer peut rendre le tympan rouge. On va chercher ce qui le gêne.
Soulager la douleur|Prévoir un contrôle sous 24 à 48 h si observation|Écarter l’otite à cause de la température|Attendre une forte fièvre pour revoir l’enfant|Si la douleur augmente, on fera réévaluer notre enfant sans attendre le rendez-vous.
Vérifier le risque et l’accès au suivi|Discuter des recommandations avec la famille et le clinicien|Surveiller sans possibilité de contrôle|Présenter les recommandations comme identiques partout|Puisqu’on part demain, on va revoir le plan avec le clinicien avant le départ.
Faire évaluer ce nourrisson sans délai|Vérifier son état général et les complications|Attendre deux jours avant d’évaluer|Conditionner l’évaluation à la présence de fièvre|On fait évaluer notre bébé maintenant, même sans fièvre.
Organiser une évaluation et un traitement sans attendre|Soulager et rechercher une complication|Attendre un écoulement avant d’agir|Prévoir uniquement un contrôle de l’audition|Nous partons à l’urgence maintenant. Je signalerai la fièvre et le gonflement.
Orienter le jour même pour le traitement initial|Garder l’oreille au sec et contrôler la fermeture|Conclure à la guérison dès la baisse de douleur|Limiter le suivi à l’aspect du conduit|On gardera l’oreille au sec. On fera aussi vérifier le tympan et l’audition.
Faire évaluer les gouttes adaptées au tube|Contrôler la réponse et la perméabilité du tube|Prescrire systématiquement un antibiotique oral|Écarter une infection du fait du tube|Je fais vérifier que ces gouttes conviennent au tube avant de les utiliser.
Évaluer la fièvre et le terrain|Organiser un dégagement sûr et un nouvel examen|Inscrire un tympan normal au dossier|Confirmer une OMA sur les pleurs|Dossier mis à jour. Tympan non visible et cause de la fièvre à préciser.
Orienter immédiatement à l’urgence pédiatrique|Signaler la fièvre et le pavillon décollé|||L’équipe de triage est informée de l’otite récente, de la fièvre et du gonflement.
Orienter immédiatement à l’hôpital|Préciser l’âge et la température rectale|||L’équipe a reçu les deux données prioritaires, 46 jours et 38,1 °C par voie rectale.
Documenter la durée de l’épanchement|Vérifier le retentissement sur l’audition|Renouveler un antibiotique sur le liquide seul|Retenir une perforation sur le ménisque|Je note depuis quand mon enfant entend moins bien et ce qui le gêne.
Préciser la durée des symptômes|Rechercher une gêne auditive au quotidien|Traiter une infection aiguë sur les bulles|Suivre seulement la couleur du liquide|Je demanderai à son enseignant si les consignes doivent être répétées.
Relier le tracé à la rétraction et aux symptômes|Prévoir un contrôle selon l’évolution|Conclure à une OMA sur le type C|Consigner une perforation certaine|Je comprends que le tracé montre une pression négative. Il faut aussi tenir compte des symptômes.
Organiser une évaluation auditive|Documenter les difficultés et planifier le suivi|Classer la courbe plate comme normale|Confirmer une infection sur la courbe seule|On va prendre rendez-vous pour son audition et parler des difficultés à l’école.
Vérifier la perméabilité du tube|Contrôler l’intégrité de la membrane|Consigner un épanchement certain|Attribuer le volume à une erreur de côté|On vérifiera le tube et le tympan avant d’interpréter le résultat.
Faire vérifier l’obstacle et la position de la sonde|Refaire la mesure après correction sécuritaire|Retenir une perforation sur le petit volume|Conclure à une otite sur le tracé|La mesure sera reprise une fois l’obstacle vérifié et la sonde repositionnée.
Demander un bilan auditif dès maintenant|Coordonner le suivi pédiatrique ou ORL|Attendre six mois pour mesurer l’audition|Traiter l’épanchement par antihistaminique|On va faire vérifier son audition dès maintenant, compte tenu du retard de langage.
Orienter en ORL pour discuter des tubes|Faciliter l’écoute en classe dès maintenant|Reporter le suivi d’un an|Prescrire systématiquement un décongestionnant|Je demanderai une place proche de l’enseignant et moins de bruit autour de mon enfant.
Demander rapidement un avis ORL|Protéger la poche de toute instrumentation|Prévoir le suivi seulement en cas de fièvre|Attribuer le dépôt à du cérumen banal|Avec ce nouveau vertige, on va à l’urgence sans toucher à l’oreille.
Organiser une évaluation ORL rapide|Faire explorer une obstruction du rhinopharynx|Attribuer le liquide aux allergies d’emblée|Prévoir uniquement un contrôle dans six mois|Je maintiens la consultation en ORL pour faire vérifier l’obstruction du même côté.
Vérifier le tympan et les options de traitement local|Soulager et garder l’oreille au sec|Traiter une OMA sur la douleur du tragus|Attribuer la gêne à une variation de pression|Je suspends la baignade pour garder mon oreille au sec.
Vérifier le tympan et le passage des gouttes|Expliquer le geste et prévoir un contrôle si aucun mieux sous 48 à 72 h|Limiter le bilan aux dents|Écarter une otite externe en l’absence de fièvre|Après trois jours sans amélioration, je fais revoir l’oreille et la façon de mettre les gouttes.
Faire évaluer rapidement le besoin de nettoyage ou de mèche|Éviter l’irrigation et vérifier la sécurité des gouttes|Augmenter uniquement la quantité de gouttes|Attendre une semaine que le conduit s’ouvre|Je garde l’oreille au sec et je laisse une personne formée évaluer le conduit.
Vérifier si l’écoulement vient du conduit ou du tube|Choisir un produit non ototoxique si indiqué|Supposer que le tube protège de tout produit|Exclure une atteinte de la caisse après la baignade|On vérifiera d’où vient le liquide et si les gouttes conviennent au tube.
Revoir le diagnostic et la perméabilité du conduit|Faire montrer le geste et corriger l’application|Présumer une résistance au traitement|Arrêter le suivi après 72 heures|Je garde l’oreille vers le haut plusieurs minutes, selon les consignes du produit.
Faire confirmer la cause et vérifier le tympan|Organiser un nettoyage adapté|Reprendre automatiquement l’antibiotique précédent|Traiter un épanchement sur l’aspect des dépôts|Je fais vérifier les dépôts et le tympan avant de reprendre un traitement.
Faire rechercher un abcès et une extension|Éviter toute pression ou incision à l’aveugle|Attribuer la tuméfaction à une OMA|Conclure à une allergie au shampooing|Je laisse la bosse intacte et je la fais examiner.
Orienter immédiatement à l’hôpital avec avis ORL|Signaler le diabète et la douleur nocturne profonde|||L’équipe hospitalière connaît maintenant le terrain, l’évolution nocturne et les granulations rapportées.
Faire évaluer en urgence l’extension cutanée|Signaler la fièvre et la rougeur qui gagne la joue|||L’équipe est informée de l’extension vers la joue et du risque d’infection des tissus voisins.
Activer les secours immédiatement|Transmettre la faiblesse faciale et l’immunosuppression|||Le début et le côté de la faiblesse faciale sont signalés avec l’otorrhée et l’immunosuppression.
Retirer les bijoux suspects|Envisager des tests épicutanés si besoin|Confirmer le nickel sur le seul aspect|Traiter une OMA bilatérale|J’enlève les boucles suspectes. Des tests pourront aider à identifier le métal.
Suspendre l’exposition au casque|Documenter l’évolution après le retrait|Identifier l’allergène précis à l’œil|Attribuer la plaque à l’oreille moyenne|Je suspends le casque et je note comment la peau évolue.
Examiner les autres sites d’eczéma|Limiter le grattage et adapter les soins locaux|Confirmer une infection invasive sur les squames|Traiter une OMA sur la peau sèche|Je vous montre les autres zones qui me démangent pour adapter les soins.
Comparer la conque, les sourcils et le cuir chevelu|Rechercher les expositions cutanées pertinentes|Confirmer une allergie au nickel d’emblée|Retenir un épanchement sur les squames|Je préciserai où j’ai des pellicules et les produits en contact avec ma peau.
Vérifier la friction et l’humidité avec l’audioprothésiste|Revoir les matériaux et envisager un bilan si persistance|Remplacer tout l’appareil sans vérifier l’embout|Exclure le matériau sans l’examiner|Je ferai vérifier le nouvel embout, ses matériaux et les points de frottement.
Faire réévaluer rapidement le produit et l’infection initiale|Suspendre le suspect et revoir la prescription avec le prescripteur|Augmenter la fréquence du produit suspect|Traiter une récidive d’OMA sur la plaque|Je fais réévaluer mes gouttes et l’infection avec le prescripteur sans augmenter les doses.
Évaluer rapidement l’étendue et rechercher une surinfection|Écarter le produit et surveiller visage, langue et respiration|Limiter l’examen au tympan|Attendre une semaine avant toute évaluation|Le 911 est activé dans la simulation. Si un auto-injecteur d’épinéphrine est disponible, on l’utilise immédiatement.
Évaluer la rhinite et les symptômes de l’oreille séparément|Rechercher un épanchement si la gêne persiste|Identifier le pollen sur le tympan|Conclure à une OMA sur les éternuements|Même si les éternuements cessent, je fais revoir l’oreille si mon enfant entend mal.
Rechercher une surinfection après grattage|Vérifier l’extension et l’intégrité du tympan|Reconduire les soins habituels sans examen|Attendre une baisse d’audition avant d’évaluer|La douleur et le pus sont nouveaux. Nous ferons vérifier l’oreille.
Demander un avis ORL ou dermatologique rapide|Faire explorer la lésion qui persiste et saigne|Retenir une allergie certaine|Multiplier les essais d’écouteurs avant de consulter|Je garde le rendez-vous pour qu’on examine la plaie qui ne guérit pas.
Expliquer le lien possible avec la descente|Préciser les symptômes qui imposent de reconsulter|Confirmer une OMA sur la gêne passée|Conclure à une perforation sur le vol|Je reconsulte si la douleur persiste ou revient, ou si mon audition change.
Soulager l’enfant|Prévoir un nouvel examen si fièvre ou douleur persistante|Conclure à une infection sur la rougeur seule|Traiter une mycose liée au vol|Avec la fièvre et la douleur qui persiste, je fais examiner mon enfant de nouveau.
Avertir immédiatement le personnel du caisson|Signaler la douleur pendant la compression|||Le personnel a été averti immédiatement. La compression douloureuse nécessite une évaluation.
Arrêter la plongée et demander un examen médical|Évaluer l’audition et vérifier la guérison avant la reprise|Autoriser une reprise sur la seule baisse de douleur|Écarter une lésion en l’absence de vertige|Je ne replonge pas cet après-midi. J’attends la guérison et la vérification de l’équilibrage.
Rechercher un traumatisme et la prise d’anticoagulants|Vérifier l’audition et faire évaluer le saignement possible|Retenir une infection sur le bombement seul|Limiter l’évaluation à la température|Je vais préciser mes médicaments et tout traumatisme, puis faire vérifier mon audition.
Garder l’oreille sèche, sans lavage ni pression|Organiser une évaluation rapide avec bilan auditif et suivi ORL|Autoriser la plongée dès que la douleur cesse|Retenir un simple bouchon après le claquement|Je demande une évaluation urgente pour le vertige. Je n’essaie ni lavage ni équilibrage.
Organiser l’évaluation urgente ORL et en médecine de plongée|Cesser toute manœuvre d’équilibrage|||Le contexte de plongée et la baisse soudaine d’audition sont transmis. Les manœuvres cessent.
Activer le 911 et joindre le centre de médecine de plongée|Signaler la remontée, le vertige et la marche instable|||Le 911 est activé dans la simulation. Le centre de médecine de plongée est joint. L’oxygène est réservé au personnel formé.
Faire évaluer sans délai le traumatisme et l’audition|Protéger l’oreille, sans irrigation ni insufflation|Traiter une infection sans signe de pus|Attribuer la baisse auditive à un épanchement banal|Je protège mon oreille sans la rincer et je fais vérifier mon audition sans attendre.
Activer les secours pour traumatisme crânien|Signaler le liquide clair et éviter toute manipulation|||Les secours sont informés du choc crânien et du liquide clair. Le conduit reste intact.
`.trim().split('\n').map(line=>line.split('|'))

function mountCare(root,config,onChange=()=>{}){
 const id=Number(config.id), c=exercises[id], t=entretiens[id], script=careScripts[id]
 const urgent=alerts.includes(id)||id===42
 const alarm=[4,18,36,45].includes(id)
 const initial=config.initial?.id===id?config.initial:{}
 const bool=x=>typeof x==='boolean'?x:null
 const order=(key,items)=>{
  const list=initial[key]
  return Array.isArray(list)&&list.length===items.length&&items.every(n=>list.includes(n))?list.slice():shuffle(items)
 }
 const first=order('order',[0,1,2,3]),second=order('replyOrder',[0,1])
 const picks=Array.isArray(initial.selected)?[...new Set(initial.selected.filter(i=>first.includes(i)))].slice(0,2):[]
 const state={
  id,order:first,replyOrder:second,selected:picks,orientation:bool(initial.orientation),
  oriented:initial.oriented===true,follow:bool(initial.follow),done:initial.done===true&&initial.oriented===true
 }
 if(state.oriented)state.selected=[0,1]
 const heading=urgent?'Transmission':alarm?'Nouvelle alerte':'Retour en consultation'
 let unlocked=urgent||!!config.unlocked, disposed=false, dragging=null, replay=false
 const message=c.a.replace(/^Non\. /,'')
 const snapshot=()=>({...state,selected:state.selected.slice(),order:first.slice(),replyOrder:second.slice()})
 const emit=name=>{if(!disposed)onChange(snapshot(),name)}
 const select=sel=>root.querySelector(sel)
 const button=(key,label,style='ccAction',extra='')=>`<button type="button" data-care="${key}" class="${style}" ${extra}>${label}</button>`
 const feedback=(title,detail,bad=false)=>`<div class="ccFeedback${bad?' ccWarn':''}" role="status" tabindex="-1">${I(bad?'bulb':'check',20)}<div><b>${title}</b><p>${detail}</p></div></div>`
 const icon=(n)=>n===0?'case':'shield'
 const focus=(el,scroll=false)=>{
  if(!el)return
  el.focus({preventScroll:true})
  if(scroll)el.scrollIntoView?.({block:'nearest',behavior:quietMotion()?'auto':'smooth'})
 }
 const status=()=>!unlocked?'En attente de l’hypothèse':state.done?'Plan complété':state.oriented?'Orientation validée':urgent?'Sans délai':state.selected.length+' / 2 actions'
 root.innerHTML=`<section class="ccPanel" aria-label="Plan de soins simulé">
 <div class="ccHeading"><div class="ccTitle">${I('case',23)}<h2>Plan de soins</h2></div><span class="ccStatus" role="status"></span></div>
 <div class="ccLayout"><div class="ccBuild"></div><div class="ccLive"></div></div>
 </section>`
 const layout=select('.ccLayout'),bank=select('.ccBuild'),plan=select('.ccLive')
 function row(i){
  const chosen=state.selected.includes(i),full=state.selected.length===2
  const invalid=state.orientation===false&&chosen&&i>1
  return button('item'+i,`<span class="ccCheck">${I(invalid?'close':chosen?'check':'plus',17)}</span><span>${script[i]}</span>`,'ccOption'+(invalid?' ccInvalid':''),`aria-pressed="${chosen}" draggable="${!chosen&&!full}" ${!chosen&&full?'disabled':''}`)
 }
 function currentPlan(){
  if(state.oriented){
   return `<h3>${I('check',18)}${urgent?'Orientation activée dans la simulation':'Conduite retenue'}</h3>
   <ul>${[0,1].map(i=>`<li>${I(icon(i),18)}<span>${script[i]}</span></li>`).join('')}</ul>
   <p>${message}</p>`
  }
  return `<div class="ccPlanTop"><h3>Mon plan</h3>${state.selected.length?button('clear',I('reset',15)+'Vider','ccLink'):''}</div>
  <div class="ccTray">${[0,1].map(slot=>{
    const i=state.selected[slot]
    if(i==null)return `<div class="ccEmpty">${I('plus',18)}Ajouter une action</div>`
    return button('remove'+i,`<span>${script[i]}</span>${I('close',19)}`,'ccChosen'+(state.orientation===false&&i>1?' ccInvalid':''),`aria-label="Retirer du plan · ${script[i]}"`)
  }).join('')}</div>
  ${state.orientation===false?feedback('Plan à corriger avant de poursuivre',message,true):''}
  ${button('test',I('shield',18)+(state.orientation===false?'Vérifier la correction':'Valider mon plan'),'primary',state.selected.length===2?'':'disabled')}`
 }
 function exchange(){
  const done=state.done&&!replay
  const alert=alarm?'<b class="ccRedFlag">La nouvelle situation demande une action urgente.</b>':''
  const guide=urgent?'Quelle information transmettre ou quelle mesure ajouter ?':'Comment adaptez-vous le plan ?'
  const summary=urgent||[7,36].includes(id)?'Transmission simulée':(accompanied(id)?'Le parent reformule':'Le patient reformule')
  const prompts=`<h3>${guide}</h3>
  ${state.follow===false&&!replay?feedback('Reprenez votre réponse',t.why,true):''}
  <div class="ccResponses">${second.map(n=>button('reply'+n,`<span>${t.plans[n]}</span>`,'ccSay',state.follow===false&&n===1&&!replay?'disabled':'' )).join('')}</div>`
  const final=`<div class="ccFinal" tabindex="-1" role="status"><h3>${I('check',18)}${summary}</h3><p>${script[4]}</p><p class="ccWhy">${t.why}</p>${button('again',I('reset',15)+'Rejouer la discussion','ccLink')}</div>`
  return `<div class="ccNote"><div class="ccWho">${I(urgent||alarm?'shield':'person',18)}${heading}</div>${alert}<p class="ccQuote" tabindex="-1">${t.change}</p>
  ${done?`<div class="ccSent"><b>Votre réponse</b><p>${t.plans[0]}</p></div>`:''}</div>
  <div class="ccAdvice">${done?final:prompts}${replay?button('dismiss','Revenir au bilan','ccLink'):''}</div>`
 }
 function draw(){
  if(disposed)return
  const ready=state.oriented
  select('.ccStatus').textContent=status()
  layout.className='ccLayout'+(!unlocked?' ccLocked':urgent&&!ready?' ccUrgent':ready?' ccSecured':'')
  if(!unlocked){
   bank.innerHTML='<p>Formulez votre hypothèse pour construire le plan et répondre au patient.</p>'
   plan.innerHTML='';return
  }
  if(urgent&&!ready){
   bank.innerHTML=`<h3>${I('shield',19)}Prise en charge immédiate</h3><p>Ne retardez pas cette action pour l’otoscopie. Le bouton simule la prise en charge et ne contacte aucun service.</p>`
   plan.innerHTML=button('now',script[0],'primary')
   return
  }
  if(ready){
   bank.innerHTML=currentPlan()
   plan.innerHTML=exchange()
   return
  }
  bank.innerHTML=`<h3>Composez votre plan</h3><p>Choisissez les deux actions adaptées à ce cas. Touchez une carte ou glissez-la dans votre plan.</p><div class="ccOptions">${first.map(row).join('')}</div>`
  plan.innerHTML=currentPlan()
 }
 function change(i,byDrag=false){
  if(state.oriented||!unlocked||urgent||!first.includes(i))return
  const current=state.selected.indexOf(i)
  if(current!==-1){if(byDrag)return;state.selected.splice(current,1)}
  else if(state.selected.length<2)state.selected.push(i)
  else return
  draw()
  if(!byDrag)focus(select('[data-care="item'+i+'"]'))
  emit('change')
 }
 function orient(fromButton=false){
  if(disposed||!unlocked||state.oriented||(!urgent&&state.selected.length!==2))return
  const safe=urgent||state.selected.every(i=>i===0||i===1)
  if(state.orientation===null)state.orientation=safe
  state.oriented=safe
  if(safe)state.selected=[0,1]
  draw()
  if(fromButton)focus(safe?select('.ccQuote'):select('.ccFeedback'),true)
  emit(safe?'oriented':'change')
 }
 function answer(n){
  if(!state.oriented||(state.done&&!replay))return
  if(replay){
   if(n===1){
    const advice=select('.ccAdvice')
    if(!advice.querySelector('.ccFeedback'))advice.insertAdjacentHTML('afterbegin',feedback('À revoir',t.why,true))
    focus(advice.querySelector('.ccFeedback'),true)
    return
   }
   replay=false;draw();focus(select('.ccFinal'),true);return
  }
  if(state.follow===null)state.follow=n===0
  state.done=n===0
  draw()
  focus(select(state.done?'.ccFinal':'.ccFeedback'),true)
  emit(state.done?'complete':'change')
 }
 function click(event){
  const b=event.target.closest('[data-care]')
  if(!b||b.disabled||disposed||!unlocked)return
  const key=b.dataset.care
  if(key.startsWith('item')||key.startsWith('remove'))change(Number(key.slice(-1)))
  else if(key==='clear'&&!state.oriented){state.selected=[];draw();focus(select('.ccOption'));emit('change')}
  else if(key==='test'||key==='now')orient(true)
  else if(key==='reply0'||key==='reply1')answer(Number(key.slice(-1)))
  else if(key==='again'||key==='dismiss'){replay=key==='again';draw();focus(select(replay?'.ccSay':'.ccFinal'),true)}
 }
 function dragStart(event){
  const b=event.target.closest('.ccOption')
  if(!b||!b.draggable||b.disabled||state.oriented)return
  dragging=Number(b.dataset.care.slice(-1))
  event.dataTransfer?.setData('text/plain',b.textContent)
  if(event.dataTransfer)event.dataTransfer.effectAllowed='move'
  plan.classList.add('ccReady')
 }
 function dragOver(event){
  if(dragging==null)return
  event.preventDefault()
  plan.classList.add('ccOver')
 }
 function leave(event){
  if(!event.relatedTarget||!plan.contains(event.relatedTarget))plan.classList.remove('ccOver')
 }
 function end(){dragging=null;plan.classList.remove('ccReady','ccOver')}
 function drop(event){
  if(dragging==null)return
  event.preventDefault()
  const i=dragging;end();change(i,true)
 }
 const events=[[root,'click',click],[root,'dragstart',dragStart],[root,'dragend',end],[plan,'dragover',dragOver],[plan,'dragleave',leave],[plan,'drop',drop]]
 for(const [el,name,fn] of events)el.addEventListener(name,fn)
 draw()
 return {
  snapshot,
  unlock(){if(!disposed&&!unlocked){unlocked=true;draw()}},
  orientNow(){if(urgent)orient()},
  destroy(){disposed=true;for(const [el,name,fn] of events)el.removeEventListener(name,fn);root.innerHTML=''}
 }
}
