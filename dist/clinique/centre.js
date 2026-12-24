// Fiches et scénarios fictifs indépendants des personnes photographiées.
function rxParse(rows){
 return rows.trim().split('\n').filter(Boolean).map((line,i)=>{
  const [age,title,voice,time,exam,past,level,work,dx,why,follow,refs,image,dip='-',report='-']=line.split('|')
  return {id:i+1,age,title,voice,time,exam,past,level,work,dx,why,follow,refs:refs.trim().split(/ +/).map(Number),image,dip,report,child:age.includes('mois')||age.includes('semaine')||parseInt(age)<18}
 })
}
const rxLibrary={
 sinus:{title:'Sinusite',lead:'Reconstituer la chronologie',sub:'Distinguer une amélioration lente, une rechute et une atteinte qui exige une orientation urgente.',refs:rxSinus,cases:rxParse(casSinus),pics:['EN1','CT1','MR1','MR2'],quick:[0,1,2,3,4]},
 poumons:{title:'Bronchite et pneumonie',lead:'Évaluer une toux',sub:'Relier les signes vitaux, le travail respiratoire et les signes focaux à la décision de consulter.',refs:rxPoumons,cases:rxParse(casPoumons),pics:['P01','P02','P03','P04','P05','P06','P07'],quick:[0,1,2,3,4,5]},
 urines:{title:'Infections urinaires',lead:'Lire une bandelette et une culture',sub:'Vérifier la pertinence du test, confronter la bandelette aux symptômes et organiser le rappel.',refs:rxUrines,cases:rxParse(casUrines),pics:['dstrip','py','py2','n2','n3'],quick:[0,1,2,3,8,9,10,14,15]}
}
const rxLevel={stable:'Poursuivre en première ligne avec surveillance',avis:'Organiser rapidement une évaluation médicale',urgence:'Orienter immédiatement vers l’urgence',secours:'Activer les secours (911)'}
const rxWork={
 none:'Pas de nouvel examen complémentaire de routine',specific:'Évaluation ciblée pour une autre cause',radio:'Évaluation clinique et radiographie thoracique',stop:'Transfert prioritaire sans attendre de test local',facultatif:'Analyses facultatives si tous les critères de cystite simple sont réunis',strip:'Revoir la bandelette et poursuivre l’évaluation si discordance',culture:'Analyse urinaire et culture adaptées au contexte'
}
const rxSamples={sinus:['EN1'],orbite:['MR2','CT1'],enfant:['CT1','MR1'],bronchite:[],pneumonie:['P03','P04'],n2:['n2','py'],n3:['n3','py2']}
let rxState,rxKey,rxActive,rxFilter='all',rxLocal=true,rxSaved={}
const rxStorage='otopratique-clinique-1'
try{rxSaved=JSON.parse(localStorage.getItem(rxStorage)||'{}')||{}}catch{rxLocal=false}
const rxBtn=(a,t,v='',cls='gChoice',off=false)=>`<button class="${cls}" data-rx="${a}" data-v="${v}" ${off?'disabled':''}>${t}</button>`
const rxGo=(href,t,cls='primary')=>`<button class="${cls}" data-go="${rxKey}${href}">${t}</button>`
function rxHeader(key){
 const module=rxLibrary[key],page=location.hash.split('/')[1]||'',n=Object.keys(rxSaved[key]||{}).length
 document.title='OtoPratique · '+module.title
 $('nav').innerHTML=[['','hand',key==='urines'?'Labo':'Atelier'],['cas','case','Cas cliniques'],['atlas','photo','Atlas'],['ressources','book','Sources']].map(([url,icon,name])=>`<a href="#${key}${url?'/'+url:''}" ${page===url?'aria-current="page"':''}>${I(icon,17)}${name}</a>`).join('')
 $('.progress').dataset.go=key+'/progres'
 $('footer button').dataset.go=key+'/ressources'
 $('.progress').innerHTML=`<span class="ring" style="--v:${100*n/module.cases.length}%">${I('bars',16)}</span><span>Ma progression<small>${n} / ${module.cases.length} cas</small></span>`
 $('.progress').ariaLabel='Progression '+module.title+' · '+n+' cas terminés'
}
function rxRoute(key,part,n){
 if(rxKey!==key)rxFilter='all'
 rxKey=key;rxActive=rxLibrary[key];rxState=null
 if(key==='urines'&&part==='labo'&&[1,2,8,6].includes(+n))return rxStart(+n,true)
 if(part==='cas')return rxActive.cases[n-1]?rxStart(+n):rxList()
 if(part==='progres')return rxList(true)
 if(part==='atlas')return rxAtlas()
 if(part==='ressources')return rxGuide()
 return rxHome()
}
const rxTop=(t,btn='',sub=rxActive.title)=>`<div class="gTop"><div><small>${sub}</small><h1>${t}</h1></div><div class="gRow">${btn}</div></div>`
const rxLink=(r,i)=>`<a href="${r.url}" target="_blank" rel="noopener noreferrer">${i+1} · ${r.title} ↗</a>`
function rxSources(ids,open=false){
 const list=[...new Set(ids)].filter(i=>rxActive.refs[i]).sort((a,b)=>rxPriority(rxActive.refs[a])-rxPriority(rxActive.refs[b]))
 return `<details class="rxSources" ${open?'open':''}><summary>Justification et sources · ${list.length}</summary>${list.map(i=>`<article>${rxLink(rxActive.refs[i],i)}<p>${rxActive.refs[i].note}</p></article>`).join('')}</details>`
}
const rxFoot=()=>`<div class="gHelp gRow">${rxGo('/cas',I('case',16)+' Cas cliniques','textlink')}${rxGo('/atlas',I('photo',16)+' Images de référence','textlink')}${rxGo('/ressources',I('book',16)+' Guide et sources','textlink')}</div><p class="gDisclaimer">Formation en pharmacie au Québec · Cas et résultats fictifs. Les images réelles proviennent d’autres personnes. Aucune alerte ne contacte un service réel. Vérifier le champ d’exercice, la procédure locale et les consignes du laboratoire.</p>`
function rxPic(k,caption=true){
 const p=rxImages[k]
 return `<figure class="rxFigure"><button data-rx="enlarge" data-v="${k}" aria-label="Agrandir · ${p.title}"><img alt="${p.title}" src="clinique/images/${p.file}" loading="lazy">${I('expand',17)}</button><figcaption><b>${p.title}</b>${caption?'<p>'+p.caption+'</p>':''}<div class="gCredit"><a href="${p.url}" target="_blank" rel="noopener">${p.credit}</a> · <a href="${p.licenseUrl}" target="_blank" rel="noopener">${p.license}</a></div></figcaption></figure>`
}
function rxAtlas(){
 app.innerHTML=rxTop('Atlas de référence',rxGo('/cas','Ouvrir un cas'))+`<p class="gIntro">Ces documents illustrent des constatations précises. Les métadonnées techniques de certains fichiers ont été retirées sans modification des pixels. Les indications de test et les décisions de prise en charge sont expliquées dans le guide. ${rxKey==='poumons'?'Les trois derniers examens montrent le même patient à trois moments. La bronchite simple ne requiert pas de radiographie de routine.':rxKey==='sinus'?'L’endoscopie et l’imagerie de complications relèvent d’un contexte spécialisé.':'La photographie de bandelette ne remplace pas la notice du flacon.'}</p><div class="gGrid rxGallery">${rxActive.pics.map(k=>rxPic(k)).join('')}</div>`+rxSources(rxKey==='urines'?[7,11]:rxKey==='sinus'?[1,3]:[0,1])+rxFoot()
}
function rxGuide(){
 const r=rxActive.refs
 app.innerHTML=rxTop('Guide et sources',rxBtn('print','Imprimer','','secondary'))+`<div class="gDocs"><section><h2>${rxActive.title}</h2><p>Fiches de lecture au 24 décembre 2026. Priorité aux recommandations québécoises, complétées par les sources canadiennes puis américaines. Les dates indiquent la version citée si elle est disponible. Chaque fiche peut renvoyer à une section distincte du même guide.</p>
 <p>Ces exercices entraînent à reconnaître, orienter et suivre. Un protocole médical national ne détermine pas à lui seul les activités autorisées du pharmacien. Les illustrations sont créditées dans l’atlas et ne servent pas de preuves thérapeutiques.</p></section>
 ${rxMemo()}${rxTrace(rxKey)}
 ${(rxKey==='urines'?[[0,1,2,3,4,5,6,17,23,24],[7,8,9,10,11,18,22],[12,13,14,15,16,19,20,21]]:null)?.map((arr,i)=>`<section><h2>${['Québec','Canada · Pédiatrie et laboratoire','États-Unis · Vérifications complémentaires'][i]}</h2>${rxArticles(arr)}</section>`).join('')||'<section><h2>Repères documentaires</h2>'+rxArticles(r.map((v,i)=>i))+'</section>'}
 </div>`+rxFoot()
}
function rxArticles(arr){return arr.filter(i=>rxActive.refs[i]).map(i=>`<article>${rxLink(rxActive.refs[i],i)}<p>${rxActive.refs[i].note}</p></article>`).join('')}
function rxList(progress=false){
 const res=rxSaved[rxKey]||{},list=rxActive.cases.filter(c=>progress||rxFilter==='all'||(rxFilter==='child'?c.child:rxFilter==='adult'?!c.child:rxFilter==='again'?res[c.id]?.errors:c.report!=='-'))
 app.innerHTML=rxTop(progress?'Ma progression':'Cas cliniques',progress?rxBtn('reset','Effacer ce module','','secondary'):rxBtn('random',I('shuffle',17)+' Cas au hasard','','primary',!list.length))+
 (progress?`<p>${Object.keys(res).length} / ${list.length} cas terminés. Dernière tentative sur ce navigateur uniquement. ${rxLocal?'':'Stockage local indisponible.'}</p>`:`<div class="gRow gFilters">${Object.entries({all:'Tous',child:'Pédiatrie',adult:'Adultes',again:'À revoir',...(rxKey==='urines'?{lab:'Avec culture'}:{})}).map(([k,t])=>rxBtn('filter',t,k,k===rxFilter?'primary':'secondary')).join('')}</div>`)+
 `<div class="gGrid rxGallery">${list.map(c=>`<button class="gCase" data-go="${rxKey}/cas/${c.id}"><span class="gCaseInfo"><span>${I(c.child?'baby':'person',18)} ${c.age}</span><small>CAS ${gNum(c.id)}</small></span><strong>${c.title}</strong><span>« ${c.voice} »</span><em>${res[c.id]?res[c.id].errors?'À revoir':'Réussi':'Ouvrir le dossier'} ↗</em></button>`).join('')||'<p>Aucun cas à revoir pour le moment.</p>'}</div>`+rxFoot()
}
function rxStart(n,quick=false){
 const c=rxActive.cases[n-1]
 rxState={c,step:'tri',asked:[],errors:0,fields:[],reads:[],seconds:0,confirmed:false,diagnoses:shuffle([c,...shuffle(rxActive.cases.filter(v=>v!==c&&v.level!==c.level)).slice(0,2)])}
 if(quick){
  Object.assign(rxState,{step:[6,8].includes(n)?'report':'dip',asked:[0,1,2],quick:true})
 }
 rxDraw()
}
function rxPair(c){
 if(rxKey==='urines')return c.report==='mixte'?['n3','py2']:c.report!=='-'?['py','py2']:c.dip!=='-'?['dstrip',c.image]:[c.image]
 if(rxKey==='sinus'&&[1,2,5].includes(c.id))return []
 if(rxKey==='poumons'&&c.image==='enfant')return c.dx.includes('neumonie')?['P01','P02']:[]
 return rxSamples[c.image]||[]
}
function rxDraw(){
 const s=rxState,c=s.c,done=s.step==='done',pics=rxPair(c)
 const detail=`<div class="gPatient"><div>${I(c.child?'baby':'person',25)} ${c.age} · Situation fictive</div><blockquote>« ${c.voice} »</blockquote>${['Évolution des symptômes','Signes et observations','Contexte et antécédents'].map((label,i)=>s.asked.includes(i)||done?`<div class="gAnswer"><small>${label}</small>${[c.time,c.exam,c.past][i]}</div>`:rxBtn('ask',I('plus',17)+label,i,'gAsk')).join('')}</div>`
 const med=s.step==='dip'||s.step==='report'
 const left=med?(s.step==='dip'?rxStrip(s):rxReport(s)):`<div class="gDark">${detail}</div>`
 app.innerHTML=rxTop(c.title,rxGo('/cas',I('grid',16)+' Tous les cas','secondary'),rxActive.title+' · Cas '+gNum(c.id))+
 `<div class="gBench rxVisit"><div class="gLeft">${left}${med?'<details class="rxBack"><summary>Relire le dossier</summary><div class="gDark">'+detail+'</div></details>':''}
 ${done&&pics.length?'<div class="rxAside"><b>Documents de comparaison</b><p>Images indépendantes du cas, parfois issues d’examens spécialisés. Leur présence ne constitue pas une indication de test.</p><div class="rxPair">'+pics.map(k=>rxPic(k,false)).join('')+'</div></div>':''}</div>
 <section class="gPanel"><div class="gRow gStage"><span>${({tri:'Orientation',work:'Examens',dip:'Bandelette',report:'Culture',dx:'Interprétation',done:'Bilan'})[s.step]}</span>${rxBtn('retry',I('reset',16)+' Refaire','','textlink')}</div>
 ${rxPanel(s)}<div id="gError" role="alert"></div></section></div>`+rxFoot()
}
function rxPanel(s){
 const c=s.c
 if(s.step==='tri')return `<h2>Quel degré d’urgence ?</h2><p>Ouvrez les trois rubriques du dossier. Si le motif fait craindre une urgence, orientez sans attendre.</p>${Object.entries(rxLevel).reverse().map(([k,v])=>rxBtn('tri',v,k,'gChoice '+(['secours','urgence'].includes(k)?'danger':''))).join('')}`
 if(s.step==='work'){
  const items=rxKey==='urines'?(c.id===2?['none','facultatif','strip','specific']:['none','facultatif','culture','specific']):rxKey==='sinus'?['none','scan','swab']:['none','specific','radio','sputum']
  return `<h2>Quel bilan privilégier ?</h2><p>${rxLevel[c.level]}. Tenez compte des examens déjà réalisés et du contexte.</p>${items.map(k=>rxBtn('work',rxWork[k]||({scan:'Imagerie systématique des sinus',swab:'Test du streptocoque pour toute sinusite',sputum:'Culture systématique des expectorations'})[k],k)).join('')}`
 }
 if(s.step==='dip')return rxDipQuestion(s)
 if(s.step==='report')return rxReportQuestion(s)
 if(s.step==='dx')return `<h2>Que retenir du dossier ?</h2><div class="gNote">${rxLevel[c.level]} · ${rxWork[c.work]}</div>${c.dip!=='-'?'<p>'+rxDipText(c)+'</p>':''}${c.report!=='-'?'<p>'+rxReports[c.report].label+'</p>':''}${s.diagnoses.map(d=>rxBtn('dx',d.dx,d.id)).join('')}`
 return `<h2>${c.dx}</h2><div class="gNote"><b>${rxLevel[c.level]}</b><br>${rxWork[c.work]}</div><p>${c.why}</p><h3>Prise en charge et suivi</h3><p>${c.follow}</p>
 ${c.report!=='-'?'<div class="gNote">'+rxReports[c.report].note+'</div>':''}
 <p><b>${s.errors?s.errors+' erreur(s) corrigée(s) · à revoir':'Terminé sans erreur'}</b></p>
 ${rxSources(c.refs.concat(c.dip!=='-'?[7,11,19,20]:[],c.report!=='-'?c.child?[9,15]:[15,18]:[]))}
 ${s.quick?rxGo('/cas/'+c.id,'Faire le cas complet'):c.id<rxActive.cases.length?rxGo('/cas/'+(c.id+1),'Cas suivant →'):rxGo('/progres','Mon bilan')}`
}
function rxWrong(msg,error=true){
 if(error)rxState.errors++
 $('#gError').textContent=msg
 $('#gError').scrollIntoView({block:'nearest'})
}
function rxKeep(){
 if(!rxSaved[rxKey])rxSaved[rxKey]={}
 if(rxState&&!rxState.quick)rxSaved[rxKey][rxState.c.id]={errors:rxState.errors}
 try{localStorage.setItem(rxStorage,JSON.stringify(rxSaved))}catch{rxLocal=false}
 rxHeader(rxKey)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-rx]');if(!b)return
 const {rx:a,v}=b.dataset,n=+v,s=rxState,c=s?.c,old=s?.step
 switch(a){
 case 'reset':return show('<h2>Effacer la progression de ce module ?</h2>'+rxBtn('clear','Confirmer','','primary'))
 case 'clear':modal.close();delete rxSaved[rxKey];rxKeep();return rxList(true)
 case 'filter':rxFilter=v;return rxList()
 case 'print':return window.print()
 case 'enlarge':return show('<h2>Document de comparaison</h2>'+rxPic(v)+'<p>Image indépendante des exercices. La légende décrit le document original.</p>','wide')
 case 'random':{const opts=$$('.gCase');return shuffle(opts)[0]?.click()}
 case 'retry':rxStart(c.id,s.quick);return
 case 'ask':if(!s.asked.includes(n))s.asked.push(n);break
 case 'tri':
  if(c.work==='stop'){
   if(c.level==='secours'&&v!=='secours'||!['urgence','secours'].includes(v))return rxWrong(c.why+' '+c.follow)
   s.step='dx'
  }else{
   if(s.asked.length<3)return rxWrong('Vérifiez les trois rubriques pour apprécier la gravité de cette vignette.',false)
   if(v!==c.level)return rxWrong('Dans ce cas, revoyez les facteurs de risque et les signes de gravité. '+c.why)
   s.step='work'
  }
  break
 case 'work':
  if(v!==c.work)return rxWrong(c.why+' Reconsidérez le bilan demandé.')
  s.step=c.dip!=='-'?'dip':c.report!=='-'?'report':'dx';break
 case 'dx':
  if(n!==c.id)return rxWrong(c.why)
  s.step='done';rxKeep();break
 default:if(!rxAction(a,v))return
 }
 rxDraw()
 if(old!==s.step)(['dip','report'].includes(s.step)?$('.gLeft'):$('.gPanel')).scrollIntoView({block:'nearest'})
 if(e.detail===0)$(`[data-rx="${a}"][data-v="${v}"]`)?.focus({preventScroll:true})
})
