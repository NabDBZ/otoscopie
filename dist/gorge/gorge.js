const gKey='otopratique-gorge-v1'
let gStats={},gDisk=true,gState,gAge='all',gStatus='all',gGroup='all',gPair=[],gBlind=false
try{gStats=JSON.parse(localStorage.getItem(gKey)||'{}')||{}}catch{gDisk=false}
function gSave(){
 try{localStorage.setItem(gKey,JSON.stringify(gStats))}catch{gDisk=false}
 gHeader()
}
const gBtn=(cmd,txt,cls='gChoice',value='',off=false)=>`<button class="${cls}" data-g="${cmd}" data-val="${value}" ${off?'disabled':''}>${txt}</button>`
const gNav=(url,txt,cls='primary')=>`<button class="${cls}" data-go="gorge${url}">${txt}</button>`
const gTop=(title,act='',k='Formation en pharmacie')=>`<div class="gTop"><div><small>Gorge &nbsp; / &nbsp; ${k}</small><h1>${title}</h1></div><div class="gRow">${act}</div></div>`
const gSelect=(id,labels,val,name)=>`<label class="gSelect">${name}<select id="${id}" aria-label="${name}">${Object.entries(labels).map(([key,label])=>opt(key,label,key===val)).join('')}</select></label>`
const gNum=n=>String(n).padStart(2,'0')
function gHeader(){
 const page=location.hash.split('/')[1]||''
 $('nav').innerHTML=[['','hand','Simulateur'],['cas','case','Cas cliniques'],['atlas','photo','Atlas photo'],['ressources','book','Ressources']].map(([url,icon,name])=>`<a href="#gorge${url?'/'+url:''}" ${page===url?'aria-current="page"':''}>${I(icon,18)}${name}</a>`).join('')
 const n=Object.keys(gStats).length
 $('.progress').innerHTML=`<span class="ring" style="--v:${n/30*100}%">${I('bars',16)}</span><span>Ma progression<small>${n} / 30 cas</small></span>`
 $('.progress').ariaLabel='Progression gorge, '+n+' cas sur 30'
}
function gRoute(part,n){
 gState=null
 if(part==='cas')return gCases[+n-1]?gStart(gCases[+n-1]):gList()
 if(part==='atlas')return gAtlas()
 if(part==='ressources')return gGuide()
 if(part==='progres')return gProgress()
 gStart(null,'white')
}
function gFiltered(){
 return gCases.filter(c=>(gAge==='all'||(gAge==='child'?c.age<12:gAge==='teen'?c.age>=12&&c.age<18:c.age>=18))&&(gStatus==='all'||(gStatus==='urgent'?c.urgent:gStatus==='fresh'?!gStats[c.id]:gStatus==='test'?c.action==='test':gStats[c.id]?.errors>0)))
}
function gList(){
 const list=gFiltered()
 app.innerHTML=gTop('Cas cliniques',gBtn('random',I('shuffle')+' Cas au hasard','primary','',!list.length),'30 consultations')+
 `<p class="gIntro">Décidez d’abord si l’examen est sécuritaire. Questionnez la personne, inspectez la gorge, puis choisissez quand tester et comment intervenir. Situations fictives selon le PMN de l’INESSS.</p>
 <div class="gRow gFilters">${gSelect('gAge',{all:'Tous les âges',child:'Enfants · 2 à 11 ans',teen:'Adolescents · 12 à 17 ans',adult:'Adultes · 18 ans et plus'},gAge,'Population')}${gSelect('gStatus',{all:'Tous les cas',fresh:'À découvrir',retry:'À revoir',urgent:'Urgences',test:'Technique de test'},gStatus,'Parcours')}<strong>${list.length} cas</strong></div>
 <div class="gGrid">${list.map(c=>`<button class="gCase" data-go="gorge/cas/${c.id+1}"><span class="gCaseInfo"><span>${I(c.age<12?'baby':'person',18)} ${c.age} ans</span><small>CAS ${gNum(c.id+1)}</small></span><strong>${c.title}</strong><span>« ${c.opening} »</span><em>${gStats[c.id]?(gStats[c.id].errors?'À revoir':'Terminé sans erreur'):'Ouvrir le dossier'} ↗</em></button>`).join('')||'<p>Aucun cas pour ces filtres.</p>'}</div>`
}
function gProgress(){
 const n=Object.keys(gStats).length,redo=gCases.filter(c=>gStats[c.id]?.errors)
 app.innerHTML=gTop('Ma progression',gNav('/cas','Voir les cas'))+
 `<div class="gDocs"><section><h2>${n} / 30 consultations terminées</h2><progress value="${n}" max="30"></progress><p>${n-redo.length} sans erreur · ${redo.length} à revoir. Seule la dernière tentative terminée de chaque cas est retenue. ${gDisk?'Résultats enregistrés sur ce navigateur uniquement.':'Stockage indisponible. Les résultats seront perdus à la fermeture.'} La progression de l’oreille est indépendante.</p>
 ${redo.map(c=>gNav('/cas/'+(c.id+1),c.title+' · '+gStats[c.id].errors+' erreur(s)','gChoice')).join('')}
 ${n?gBtn('reset','Effacer la progression de la gorge','textlink'):''}</section></div>`
}
const gGroupsPhoto={all:'Toutes les photos',normal:'Repères',strep:'SGA et scarlatine',mono:'Mononucléose',viral:'Autres virus',absces:'Abcès',autre:'Autres présentations',urgences:'Imagerie des complications',variations:'Variations anatomiques'}
function gAtlas(){
 app.innerHTML=gTop('Atlas photographique',gBtn('locate',I('pin',18)+' Repérage photo','secondary')+gBtn('blind',I('eye',17)+(gBlind?'Afficher':'Masquer')+' les légendes','secondary')+gBtn('compare',I('compare',17)+'Comparer · '+gPair.length+'/2','primary','',gPair.length!==2),'52 clichés cliniques')+
 `<p class="gIntro">Repérez l’emplacement et l’étendue des lésions. Sélectionnez deux photos pour les comparer. Les clichés proviennent de personnes différentes des cas simulés. Les métadonnées techniques de certains fichiers ont été retirées sans modification des pixels. Un aspect isolé ne confirme pas l’étiologie.</p>
 <div class="gFilters gRow">${gSelect('gGroup',gGroupsPhoto,gGroup,'Aspect')}${gPair.length?gBtn('unpair','Vider la sélection','textlink'):''}</div>
 <div class="gGrid gGallery">${gPhotos.map((p,i)=>gGroup==='all'||p.group===gGroup?`<article><button data-g="pic" data-val="${i}"><img src="gorge/photos/${p.file}" alt="Cliché clinique ${i+1}" loading="lazy"><b>${gBlind?'Cliché '+gNum(i+1):p.title}</b></button>
 <div class="gRow">${gBtn('pair',gPair.includes(i)?'✓ Sélectionné':'+ Comparer','textlink',i)}<a target="_blank" rel="noopener" href="${p.url}">Crédit · ${p.license}</a></div></article>`:'').join('')}</div>`
}
function gZoom(ids,hide=false){
 show(`<h2>${ids.length===1?'Cliché de référence':'Comparaison clinique'}</h2><div class="gPics">${ids.map(i=>{
 const p=gPhotos[i]
 return `<figure><img src="gorge/photos/${p.file}" alt="Photographie clinique ${i+1}">${hide?gBtn('reveal','Révéler la légende','secondary',i):`<h3>${p.title}</h3><p>${p.caption}</p>`}
 <figcaption><a href="${p.url}" target="_blank" rel="noopener">${p.credit}</a> · <a href="${p.licenseUrl}" target="_blank" rel="noopener">${p.license}</a></figcaption></figure>`
 }).join('')}</div><p>Photographies documentaires indépendantes des cas. L’aspect seul ne permet pas de conclure.</p>`,'wide')
}
const gFreePhotos={normal:1,red:10,big:2,white:5,dense:9,dots:4,scarlet:8,sores:11,yeast:15,stone:14,asym:13}
const gQuestions=c=>[
 ['Comment respirez-vous et arrivez-vous à boire ?',c.story],
 ['Depuis quand ? Fièvre, toux, ganglions ?',`Symptômes depuis ${c.days} jour${c.days>1?'s':''} · ${c.temp.toFixed(1).replace('.',',')} °C · ${c.cough?'toux':'sans toux'}. Ganglions cervicaux antérieurs ${c.nodes?'sensibles ou enflés.':'sans anomalie signalée.'}`],
 ['Antécédents, exposition, traitements et contexte ?',c.risk]]
const gSteps={tri:'Entretien',exam:'Examen',prep:'Préparation',swab:'Prélèvement',lab:'Analyse',read:'Lecture',invalid:'Reprise',dx:'Interprétation',care:'Suivi',end:'Bilan'}
const gPrep=['Confirmer l’identité, l’indication, le consentement et la capacité à coopérer.','Faire l’hygiène des mains et choisir les protections adaptées au risque de projection.','Vérifier la notice, le lot, la péremption, les contrôles et le matériel compatible.']
function gStart(c,t){
 const type=c?.type||t
 gState={c,type,phase:c?'tri':'exam',asked:[],seen:[],taken:[],prep:[],open:false,pins:!c,dirty:false,errors:0,tip:'',last:null,dx:c&&shuffle(c.dx),care:shuffle([0,1,2]),test:c?.test||shuffle(['pos','faint','neg','invalid','late'])[0]}
 gVisualInit(gState)
 app.innerHTML=gTop(c?c.title:'Examen de la gorge',c?gNav('/cas',I('grid',16)+' Tous les cas','secondary'):gSelect('gAspect',Object.fromEntries(Object.entries(gVariants).map(([key,v])=>[key,v[0]])),type,'Aspect simulé')+gNav('/cas',I('case',18)+' Cas cliniques'),c?`Cas ${gNum(c.id+1)} sur 30 · ${c.age} ans`:'Pratique libre')+
 `<div class="gBench"><div class="gLeft"><div class="gDark"><div class="gTools" id="gTools"></div><div id="gScene"></div><div id="gBar"></div></div><div id="gBelow"></div></div>
 <section class="gPanel"><div class="gRow gStage"><span id="gStage"></span>${gBtn('again',I('reset',16)+' Recommencer','textlink')}</div><div id="gPanel"></div><div id="gError" role="alert"></div></section></div>
 <div class="gRow gHelp">${gBtn('alarm',I('shield',17)+' Signaux d’alarme','textlink')}${gBtn('rules',I('book',17)+' Critères de test','textlink')}${gBtn('tech',I('hand',17)+' Technique détaillée','textlink')}${gBtn('locate',I('pin',17)+' Repérage photo','textlink')}${gNav('/ressources','Guide et références ↗','textlink')}</div>
 <p class="gDisclaimer">Module de formation · Streptocoque du groupe A (SGA) · PMN de l’INESSS, juin 2025. Les gestes et tests sont simulés. Utiliser la procédure du milieu et la notice de la trousse en pratique.</p>`
 gUpdate()
}
function gScore(c){
 if(c.urgent||c.age<3||c.days>=9)return '<b>Hors du parcours de calcul.</b> Évaluer la situation clinique.'
 const t=+(c.temp>38),n=+c.nodes,a=+['white','dense','big','scarlet','dots'].includes(c.type),k=+!c.cough,age=c.age<15?1:c.age>=45?-1:0
 if(!t&&!n&&!a)return 'Aucun des trois critères d’entrée. Ne pas utiliser le score isolément.'
 if(c.scarlet)return 'Signes évocateurs de scarlatine. Le PMN prévoit une voie sans calcul du score.'
 return `<b>Centor modifié · ${t+n+a+k+age}</b><br>Fièvre &gt; 38 °C +${t} · Absence de toux +${k} · Ganglions antérieurs +${n} · Amygdales +${a} · Âge ${age>=0?'+':''}${age}.<br>Vérifier les exceptions et tests déjà faits.`
}
function gHistory(s){
 const c=s.c
 return `<div class="gPatient"><div>${I(c.age<12?'baby':'person',26)} Patient simulé · ${c.age} ans</div><blockquote>« ${c.opening} »</blockquote>${gQuestions(c).map(([q,a],i)=>s.asked.includes(i)?`<div class="gAnswer"><small>${q}</small>${a}</div>`:gBtn('ask',I('plus',16)+q,'gAsk',i)).join('')}</div>`
}
function gUpdate(){
 const s=gState,{phase:p,c,type}=s,scene=$('#gScene')
 const tri=p==='tri'||c?.urgent,live=['exam','prep','swab'].includes(p)
 const before=scene.querySelector('svg.gOral')
 $('#gError').textContent=''
 $('#gStage').textContent=gSteps[p]
 $('#gTools').innerHTML=`<span>${I(tri?'case':'eye',18)} ${tri?'Dossier de consultation':'Vue de face · Schéma'}</span>`+(!tri&&live?gBtn('pins',I('pin',16)+(s.pins?'Masquer':'Repères'),'gGlass'):gBtn('alarm',I('shield',16)+' Alarmes','gGlass'))
 if(c?.urgent&&p==='end'){
  const pic=gViewIndex(s.view)
  $('#gTools').innerHTML='<span>Après orientation · Document de référence</span>'
  scene.innerHTML=`<button class="gAfter" data-g="pic" data-val="${s.view-1}"><img src="gorge/photos/${pic.file}" alt="${pic.title}"></button>`
  $('#gBar').textContent=pic.title
  $('#gBelow').innerHTML=`<p>${pic.caption} Document indépendant du cas, présenté après l’orientation.</p>${gFilm(s)}<div class="gCredit"><a href="${pic.url}" target="_blank" rel="noopener">${pic.credit}</a> · <a href="${pic.licenseUrl}" target="_blank" rel="noopener">${pic.license}</a></div>`
 }else if(tri){
  scene.innerHTML=gHistory(s)
  $('#gBar').innerHTML='Données fictives · Évaluez la sécurité avant le geste'
  $('#gBelow').innerHTML=''
 }else if(s.photoMode){
  gPhotoRender(s)
 }else{
  $('#gTools').insertAdjacentHTML('beforeend','<button data-lens="switch" class="gGlass">Photo</button>')
  if(!before){scene.innerHTML=gMouth(type);gPointer(scene.querySelector('.gOral'))}
  scene.className=(s.open?'gOpen ':'')+(p==='swab'?'gSwabbing ':'')+(type==='asym'?'gAsym':'')
  $('#gStick').setAttribute('visibility',p==='swab'&&!s.dirty?'visible':'hidden')
  const marked=p==='swab'?s.taken:s.seen
  $('#gPins').innerHTML=gZones.map(([x,y],i)=>{
   const hit=marked.includes(i)
   if(!s.open||!live||!hit&&!s.pins)return ''
   return `<g transform="translate(${x+(type==='asym'&&i===3?45:0)} ${y})"><circle r="19" fill="${hit?'#076656':'#122d44'}" stroke="white" stroke-width="2.5"/><text text-anchor="middle" y="7" fill="white" font-size="20" font-weight="bold">${hit?'✓':i+1}</text></g>`
  }).join('')
  $('#gBar').innerHTML=p==='exam'?gBtn('open',I('hand',18)+(s.open?'Relâcher la langue':'Faire dire « aaa » et dégager la vue'),'gGlass')+(s.open?'<span>Touchez un repère</span>':''):p==='swab'?`<b>${s.dirty?'Écouvillon à jeter':s.taken.length+' / 3 zones prélevées'}</b>${gBtn('fresh',I('reset',15)+' Nouvel écouvillon','gGlass')}`:gSteps[p]+' · '+(s.result||'Observation du pharynx')
  $('#gBelow').innerHTML=`<div id="gStatus" role="status">${s.tip||(!s.open?'Installez la personne assise et stable. Éclairez la bouche sans forcer.':'Glissez sur le schéma pour déplacer la lumière.')}</div>`+
  (s.open&&live&&p!=='prep'&&!s.dirty?`<div class="gPad ${s.pins?'':'gNoPins'}">${gZones.map(([, ,name],i)=>gBtn('hit',`<span>${marked.includes(i)?'✓':i+1}</span>${name}`,marked.includes(i)?'isHit':'',i)).join('')}</div>`:'')+
  (c?`<details><summary>Relire l’entretien</summary>${gQuestions(c).map(([q,a])=>`<p><b>${q}</b><br>${a}</p>`).join('')}</details>`:'')+
  (!c?gBtn('pic',I('photo',18)+' Voir un cliché de comparaison','textlink',gFreePhotos[type]-1):'')
 }
 $('#gPanel').innerHTML=gPanel(s)
}

const gLabActions=[
 ['Identifier le prélèvement auprès de la personne','Confirmer les identifiants et la concordance avec le dossier immédiatement.'],
 ['Appliquer la notice de la trousse et son système de contrôle','Utiliser les consommables du dispositif, la technique et les conditions de la notice. Démarrer la minuterie au moment prescrit.'],
 ['Vérifier la validité et le délai de lecture','Le témoin et la fenêtre de lecture déterminent si le résultat peut être interprété.'],
 ['Utiliser le délai de l’autre marque','La fenêtre de lecture est propre à la méthode. Ne pas transposer le délai d’une autre trousse.'],
 ['Doser la gravité selon la couleur de la bande','La lecture est qualitative. La couleur ne donne pas la gravité clinique.']
]
function gLab(s){
 const done=s.labCount
 return `<h2>Du prélèvement au résultat</h2><p>Remettez les trois actions utiles dans l’ordre. ${done} sur 3 accomplies.</p><div class="gLab">
 ${gLabActions.slice(0,done).map(([v,h],n)=>`<div class="gNote"><b>${n+1}. ${v}</b><br>${h}</div>`).join('')}
 ${done===3?gBtn('runKit','Afficher le résultat simulé','primary'):s.labOrder.filter(n=>n>=done).map(n=>gBtn('lab',gLabActions[n][0],'gChoice',n)).join('')}</div>
 <p class="gHint">Simulation du circuit d’analyse. Vérifier les exigences de conservation et de manipulation du dispositif utilisé. Éliminer le matériel, désinfecter et refaire l’hygiène des mains selon la procédure du milieu.</p>`
}

const gReading={pos:'SGA détecté',neg:'SGA non détecté',invalid:'Non interprétable'}
const gExpected=t=>({faint:'pos',naan:'neg',late:'invalid'})[t]||t
const gReadNote=t=>({
 pos:'C et T sont visibles dans le délai.',faint:'Même pâle, une ligne T colorée compte si C est présente dans le délai.',neg:'C seule. Un résultat antigénique négatif peut nécessiter une confirmation selon l’âge et le risque.',naan:'Résultat moléculaire valide. Appliquer la règle du laboratoire pour les TAAN.',invalid:'Le témoin C manque. On ne peut pas interpréter la ligne T.',late:'Une lecture hors délai n’est pas interprétable, même si les deux lignes sont visibles.'
})[t]
function gReader(t){
 const molec=t==='naan'
 return `<h2>Lire le résultat</h2><p>${molec?'Test moléculaire (TAAN)':'Test rapide antigénique'} · Simulation après analyse selon la notice.</p>
 <div class="gKit">${molec?'<div class="gScreen">Contrôle valide<br>Strep A · Non détecté</div>':`<div class="gTest" role="img" aria-label="C ${t==='invalid'?'absente':'visible'}, T ${t==='neg'?'absente':t==='faint'?'pâle':'visible'}">
 <strong>Strep A</strong><div class="gSlot"><span>C</span><span>T</span><i class="${t==='invalid'?'gBlank':''}"></i><i class="${t==='neg'?'gBlank':t==='faint'?'gFaint':''}"></i></div><div class="gWell"></div></div>`}
 <small>${molec?'Analyse terminée':t==='late'?'Délai de lecture dépassé':'Lecture dans le délai indiqué'}</small></div>
 ${Object.entries(gReading).map(([k,v])=>gBtn('read',v,'gChoice',k)).join('')}
 <p class="gHint">${molec?'Vérifier le contrôle et le libellé du résultat.':'C indique le contrôle et T la ligne du test. Exemple inspiré de Sure-Vue Signature. Vérifier la notice exacte de la trousse utilisée.'}</p>`
}
function gPanel(s){
 const {c,phase:p,type:t,open,seen,taken,prep}=s,summary=c?.urgent?gActions[s.by911?'call':c.action]:s.result||'Aucun prélèvement'
 if(p==='tri')return `<h2>Peut-on examiner la gorge ?</h2><p>Repérez d’abord les signes de danger. En cas d’urgence, agissez sans attendre les autres réponses.</p>
 ${gBtn('tri',gActions.call,'gChoice danger','call')}${gBtn('tri',gActions.er,'gChoice danger','er')}${gBtn('tri','Poursuivre avec l’examen de la bouche','gChoice','exam')}
 <p class="gHint">${s.asked.length} / 3 questions posées · Ces choix ne déclenchent aucun appel réel.</p>`
 if(p==='exam'&&s.photoMode)return gPhotoPanel(s)
 if(p==='exam'){
  const ready=open&&[0,1,2].every(i=>seen.includes(i))
  return `<h2>${open?'Repérer les signes':'Dégager le champ'}</h2>
  <p>${open?'Inspectez les deux amygdales et la paroi du fond. Cherchez aussi une déviation de la luette, des ulcères ou des pétéchies sur le palais.':'Après consentement et hygiène des mains, adaptez les protections, éclairez la bouche et demandez « aaa ». Utilisez au besoin un abaisse-langue, sans forcer.'}</p>
  <div class="gTargets">${gZones.slice(0,3).map((v,i)=>`<span class="${seen.includes(i)?'gChecked':''}">${I(seen.includes(i)?'check':'eye',16)} ${v[2]}</span>`).join('')}</div>
  ${!open?gBtn('open','Faire dire « aaa »','primary'):ready?
  (c?`<div class="gNote">${gVariants[t][1]} ${gVariants[t][2]}</div>
  <details><summary>Vérifier mon score de Centor</summary>${gScore(c)}</details><h3>Que proposez-vous ?</h3>
  ${['test','support','review'].map(k=>gBtn('plan',gActions[k],'gChoice',k)).join('')}`:
  `<div class="gNote">${gVariants[t][1]} ${gVariants[t][2]}</div>
  ${['normal','red','big','white','dense','dots','scarlet'].includes(t)?gBtn('plan','Pratiquer le prélèvement','primary','test')+'<p class="gHint">Exercice technique chez une personne stable avec indication déjà vérifiée. L’image seule ne justifie aucun test.</p>':gBtn('again','Changer de modèle','secondary','white')+'<p class="gHint">Observation uniquement. Pour le prélèvement, choisir le modèle « Exsudats localisés ».</p>'}`):
  `<div class="gNote">${s.last!=null?gZones[s.last][3]:'Touchez les zones sur le schéma ou utilisez le clavier de repérage sous l’image.'}</div>${gBtn('pins',s.pins?'Cacher les repères':'Afficher les repères','secondary')}`}
  ${!c?gBtn('kit','Exercice de lecture seul →','textlink'):''}`
 }
 if(p==='prep')return `<h2>Avant le prélèvement</h2><p>Vous avez choisi le test ${s.test==='naan'?'moléculaire':'antigénique'}. Confirmez les préparatifs.</p>
 ${gPrep.map((v,i)=>gBtn('prep',I(prep.includes(i)?'check':'plus',18)+v,'gChoice '+(prep.includes(i)?'gChecked':''),i)).join('')}
 ${gBtn('start','Prendre l’écouvillon','primary','',prep.length!==3)}<p class="gHint">Assise stable. Convenez d’un signal de pause. L’enfant peut rester avec son parent. Interrompre si le geste n’est plus sécuritaire.</p>`
 if(p==='swab')return s.dirty?`<h2>Contact à éviter</h2><div class="gNote danger">${s.tip}</div><p>Dans cet exercice, jetez l’écouvillon et utilisez-en un neuf. Reprendre les trois zones sous contrôle visuel.</p>${gBtn('fresh','Changer d’écouvillon','primary')}`:
 `<h2>Viser les trois zones</h2><p>Guidez la pointe sur l’image et relâchez pour simuler un frottement. Seul le point de relâchement compte. Vous pouvez aussi toucher la cible ou utiliser les boutons sous la bouche.</p>
 <div class="gTargets">${gZones.slice(0,3).map((v,i)=>`<span class="${taken.includes(i)?'gChecked':''}">${I(taken.includes(i)?'check':'pin',17)} ${v[2]}</span>`).join('')}</div>
 <p>Frotter les surfaces amygdaliennes ou leurs loges et la paroi postérieure, en incluant les zones inflammatoires. Éviter les structures voisines à l’aller et au retrait.</p>
 ${gBtn('withdraw','Retirer l’écouvillon','primary','',taken.length!==3)}
 <p class="gHint">Le retrait sans contact parasite est simulé. Les étapes suivantes dépendent de la méthode utilisée.</p>`
 if(p==='lab')return gLab(s)
 if(p==='read')return gReader(s.test)
 if(p==='invalid')return `<h2>Test à reprendre</h2><p>${gReadNote(s.test)} Vérifier la notice, les contrôles et la procédure de reprise. Dans ce cas, un nouveau prélèvement et un nouveau dispositif sont nécessaires.</p>${gBtn('repeat','Refaire le prélèvement','primary')}`
 if(p==='dx')return `<h2>Quelle conclusion retenir ?</h2><div class="gNote">${summary}${s.result?'<br>'+gReadNote(s.test):''}</div>
 ${s.dx.map(k=>gBtn('dx',gDx[k],'gChoice',k)).join('')}`
 if(p==='care')return `<h2>Comment intervenir ?</h2><div class="gNote">${gDx[c.dx[0]]}</div>${s.care.map(i=>gBtn('care',gFollow[c.follow][i],'gChoice',i)).join('')}`
 if(!c)return `<h2>Lecture vérifiée</h2><div class="gNote">${s.result}</div><p>${gReadNote(s.test)} L’intensité de la bande ne mesure pas la gravité. Un contrôle valide ne garantit pas la qualité du prélèvement.</p>
 ${gBtn('kit','Autre test à lire','primary')}${gNav('/cas','Pratiquer sur un cas','secondary')}${gRefs([6,15,16])}`
 const list=gFiltered(),next=list[list.findIndex(v=>v.id===c.id)+1]
 return `<h2>${gDx[c.dx[0]]}</h2><div class="gNote"><b>${summary}</b><br>${gFollow[c.follow][0]}</div><p>${c.reason}</p>
 ${!c.urgent?'<p class="gHint">Réévaluer si persistance ou aggravation. Urgence en cas de détresse respiratoire, d’incapacité à boire ou à gérer la salive.</p>':''}
 <strong>${s.errors?s.errors+' erreur(s) corrigée(s) · à revoir':'Parcours réussi sans erreur'}</strong>

 ${gRefs(c.refs.concat(c.action==='test'?[16,...(s.test==='naan'?[]:[15])]:[]))}
 ${gNav(next?'/cas/'+(next.id+1):'/cas',next?'Cas suivant →':'Retour aux cas')}`
}
function gAim(x,y){
 const lamp=$('#gLight')
 if(!lamp)return
 lamp.setAttribute('cx',x);lamp.setAttribute('cy',y)
 $('#gStick').setAttribute('transform',`translate(${x} ${y})`)
 $('#gAngle').setAttribute('transform',`rotate(${Math.atan2(550-y,720-x)*180/Math.PI})`)
}
function gPointer(el){
 let active=null
 function move(e){
  const b=el.getBoundingClientRect(),x=(e.clientX-b.left)*740/b.width,y=(e.clientY-b.top)*508/b.height
  if(x<0||x>740||y<0||y>508)return
  gAim(x,y)
  if(gState.type==='asym'&&Math.abs(x-415)<23&&Math.abs(y-179)<48)return 3
  if(gState.type==='asym'&&y<212&&x>336&&x<395)return 5
  return gResolve(x,y,gState.type)
 }
 el.onpointerdown=e=>{if(active!==null||e.button!==0)return;active=e.pointerId;el.setPointerCapture?.(active);move(e)}
 el.onpointermove=e=>{if(e.pointerId===active||e.pointerType==='mouse')move(e)}
 el.onpointercancel=()=>{active=null}
 el.onpointerup=e=>{if(e.pointerId!==active)return;active=null;const i=move(e);if(i!=null)gHit(i)}
}
function gHit(i,keyboard=false){
 const s=gState
 if(!s||s.dirty||!['exam','swab'].includes(s.phase)||s.c?.urgent)return
 if(!s.open){s.open=true;s.tip='Vue dégagée. Repérez les amygdales et la paroi postérieure.';gUpdate();return}
 const [x,y,name,lesson]=gZones[i]
 if(s.photoMode&&keyboard){
  const a=gRealZones(s.view)[i]
  if(!gFields[s.view]){if(a)gTouchPhoto(s,a[0],a[1]);return}
  const aim=a?[a[0],a[1]]:[50,Math.min(99,gFields[s.view][4]+5)]
  gAimReal(s,...aim)
 }else if(keyboard)gAim(x,y)
 if(s.phase==='exam'){
  s.last=i
  if(!s.seen.includes(i))s.seen.push(i)
  s.tip=s.photoMode?'<b>'+name+'</b> · '+lesson:'<b>'+name+'</b> · '+(i<2?gVariants[s.type][1]:i===2||i===5||i===4&&['scarlet','yeast'].includes(s.type)?gVariants[s.type][2]:i===3&&s.type==='asym'?'Luette déviée. Orientation urgente.':lesson)
 }else if(i>2){
  s.dirty=true;s.errors++;s.tip=s.photoMode&&i===6?'Contact en dehors des cibles cartographiées. Par précaution, cet exercice demande une reprise.':name+' · '+lesson
 }else{
  if(!s.taken.includes(i))s.taken.push(i)
  s.tip='<b>'+name+'</b> · Frottement simulé.'+(s.taken.length===3?' Les trois zones sont couvertes. Retirez sans toucher la bouche.':'')
  const rub=$('#gRub')
  if(rub&&!matchMedia('(prefers-reduced-motion: reduce)').matches)rub.animate?.([{transform:'translateY(0)'},{transform:'translateY(-10px)'},{transform:'translateY(12px)'},{transform:'translateY(0)'}],{duration:400})
 }
 gUpdate()
 if(keyboard)$('#gBelow [data-g="hit"][data-val="'+i+'"]')?.focus({preventScroll:true})
}


function gToggle(a,n){const i=a.indexOf(n);if(i<0)a.push(n);else a.splice(i,1)}
document.addEventListener('change',e=>{
 const v=e.target.value
 switch(e.target.id){
 case 'gAspect':gStart(null,v);break
 case 'gAge':gAge=v;gList();break
 case 'gStatus':gStatus=v;gList();break
 case 'gGroup':gGroup=v;gAtlas();break
 }
})
function gFeedback(msg,count=true){
 if(count)gState.errors++
 const el=$('#gError')
 el.textContent=msg
 el.scrollIntoView({block:'nearest'})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-g]')
 if(!b)return
 const {g:k,val:v}=b.dataset,i=+v,s=gState,c=s?.c
 const refresh=()=>{gAtlas();$('[data-g="pair"][data-val="'+i+'"]')?.focus({preventScroll:true})}
 switch(k){
 case 'locate':return gFind()
 case 'nextSpot':return gFind(gFindIndex+1)
 case 'alarm':return show(gAlarm+gRefs([16,8,9,35]),'wide')
 case 'rules':return show(gRules+gInterpret+gRefs([16,21,0,2]),'wide')
 case 'tech':return show(gTechnique+gRefs([6,15,26,27]),'wide')
 case 'print':{
  const els=$$('.gDocs details:not(.rxTrace details):not([open])')
  els.forEach(el=>el.open=true);window.print();els.forEach(el=>el.open=false);return
 }
 case 'reset':return show('<h2>Effacer les résultats de la gorge ?</h2><p>Les résultats des cas de l’oreille seront conservés.</p>'+gBtn('confirm','Effacer mes résultats','primary'))
 case 'confirm':gStats={};gSave();modal.close();return gProgress()
 case 'pair':if(!gPair.includes(i)&&gPair.length===2)gPair.shift();gToggle(gPair,i);return refresh()
 case 'unpair':gPair=[];return gAtlas()
 case 'compare':return gZoom(gPair,gBlind)
 case 'blind':gBlind=!gBlind;return gAtlas()
 case 'pic':return gZoom([i],!s&&gBlind)
 case 'reveal':return gZoom($$('.gPics figure button',modal).map(el=>+el.dataset.val))
 case 'random':return jump('gorge/cas/'+(shuffle(gFiltered())[0].id+1))
 case 'again':return gStart(c,v||s.type)
 case 'ask':if(!s.asked.includes(i))s.asked.push(i);break
 case 'tri':
  if(c.urgent){
   if(v!==c.action){
    if(v==='call'&&c.action==='er'){s.by911=true}
    else return gFeedback(c.action==='call'?'Risque vital. Activez les secours sur place sans inspection ni prélèvement.':'La situation requiert une évaluation hospitalière immédiate. Ne poursuivez pas le geste.')
   }
   s.phase='dx'
  }else if(v!=='exam')return gFeedback('Aucun signe d’urgence dans cette vignette. Revoyez l’état général, la respiration et la capacité à boire.')
  else if(s.asked.length<3)return gFeedback('Complétez les trois questions avant de proposer l’examen.',false)
  else s.phase='exam'
  break
 case 'pins':s.pins=!s.pins;break
 case 'open':s.open=!s.open;s.tip=s.open?'Déplacez la lumière et touchez une zone pour l’inspecter.':'';break
 case 'hit':return gHit(i,true)
 case 'plan':
  if(c&&v!==c.action)return gFeedback(c.action==='test'?'Revoyez les critères du PMN et recherchez les signes de scarlatine.':c.action==='support'?'Vérifiez l’âge, les indices viraux et le seuil du score. Aucun facteur imposant une consultation ici.':'Tenez compte de la durée, des antécédents et des autres causes à faire évaluer.')
  if(v==='test'&&!gFields[s.view]){s.view=s.views.find(n=>gFields[n]);s.zoom=1}
  s.phase=v==='test'?'prep':'dx'
  break
 case 'prep':gToggle(s.prep,i);break
 case 'start':case 'fresh':case 'repeat':
  if(k==='repeat')s.test='pos'
  s.phase='swab';s.taken=[];s.dirty=false;s.tip='Glissez l’écouvillon et relâchez sur une zone. Évitez la langue et la luette.'
  if(s.photoMode){s.cursor=[53,64]}else gAim(554,352)
  break
 case 'withdraw':
  s.tip='Retrait simulé sans contact avec la langue, les lèvres ni les joues.'
  s.result=''
  if(s.test!=='naan'){s.phase='lab';s.labOrder=shuffle([0,1,2,3,4]);s.labCount=0;break}
  s.tip+=' Échantillon identifié et analysé selon la procédure du laboratoire.'
  s.phase='read';break
 case 'lab':
  if(i!==s.labCount)return gFeedback(i>=3?gLabActions[i][1]:'Revoir la séquence. '+gLabActions[s.labCount][1])
  s.labCount++;break
 case 'runKit':s.phase='read';s.tip='Prélèvement simulé terminé. Lisez le test et vérifiez sa validité.';break
 case 'kit':s.test=shuffle(['neg','pos','invalid','faint','late'].filter(t=>t!==s.test))[0];s.phase='read';s.result='';s.tip='Exercice indépendant de l’aspect de la gorge.';break
 case 'read':
  if(v!==gExpected(s.test))return gFeedback(gReadNote(s.test)+' Relisez le résultat.')
  s.result=gReading[v]
  s.phase=c?(v==='invalid'?'invalid':'dx'):'end'
  break
 case 'dx':
  if(v!==c.dx[0])return gFeedback(c.urgent?'Identifiez le danger immédiat indiqué par le motif et les symptômes.':c.action==='test'?'Distinguez résultat du test, risque résiduel et indication de confirmation.':"Réexaminez l’évolution et la répartition des signes. L’aspect isolé ne suffit pas.")
  s.phase='care';break
 case 'care':
  if(i!==0)return gFeedback(c.reason)
  s.phase='end';gStats[c.id]={errors:s.errors};gSave();break
 default:return
 }
 gUpdate()
 const next=$('[data-g="'+k+'"][data-val="'+v+'"]')
 if(next&&e.detail===0)next.focus({preventScroll:true})
 if(['start','fresh','repeat','open'].includes(k)||k==='tri'&&s.phase==='exam')$('.gDark').scrollIntoView({block:'nearest'})
 else if(['tri','plan','withdraw','runKit','kit','read','dx','care'].includes(k))$('.gPanel').scrollIntoView({block:'nearest'})
})
