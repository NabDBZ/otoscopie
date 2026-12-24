// Coordonnées en pourcentage de chaque cliché intégral. Seules les vues à
// trois cibles distinctes peuvent recevoir un écouvillon. Le reste est observé.
const gFields={
 2:[[26.6,65,9,11],[71,66,9,11],[51,72,8,5.9],[50,56,5.4,9],82],
 5:[[41,53,6.8,9.8],[64.8,54,7.9,7.4],[57,62.5,3.8,5.3],[47,45,5.9,7.5],71],
 17:[[37,61,7.7,16],[64,63,8,16],[53,64,6,14],[53,32,5.5,9],88],
 18:[[34,47,9,15],[70,47,9,16],[54,44,8,11],[50,22,3.7,11],68],
 19:[[31,57,8.7,15],[73,62,8,16],[51,61,8.6,16],[49,31,6.4,7.8],87],
 20:[[32.5,58,7.5,9],[61.5,61,6.5,6.5],[47,58,6.2,8.5],[43,38,5.2,10],71],
 21:[[40,52,7,14],[75,54,8,13],[57,59,8.5,12],[56,33,6.2,9.6],76],
 22:[[33,46,8,10],[70,46,8,11],[52,48,8,7],[52,30,4.8,11],63],
 24:[[36,53,6.3,10],[72,51,5.1,9],[55,68,7,4],[52,49,6,11],76],
 25:[[28,60,11,12],[74,64,9,12],[51,62,8.5,10],[57,45,5,6],81],
 28:[[11,52,6,18],[88,54,7,19],[49,56,21,22],[47,9,6,9],96],
 29:[[27,42,6.6,17],[69,50,6.3,19],[48,57,11,15],[45,26,9,7],88],
 47:[[27,66,15,15],[79,62,7,11],[56,72,7,11],[49,45,6,13],92],
 51:[[17,71,10,16],[80,62,9,16],[44,72,12,11],[43,32,8,15],98]
}
// Pour les champs partiels, repères d’observation uniquement.
const gRegions={
 1:[[38,47,5,6,'Luette'],[36,58,10,6,'Paroi visible'],[44,73,19,7,'Langue haute']],
 4:[[47,27,21,12,'Points rouges'],[52,77,24,14,'Langue au premier plan']],
 6:[[20,45,10,12,'Dépôt clair'],[72,66,18,15,'Langue masquant le côté opposé']],
 7:[[34,62,9,7,'Surface rouge'],[70,62,7,7,'Amygdale controlatérale']],
 8:[[36,49,12,10,'Papilles rouges'],[53,30,12,9,'Enduit pâle']],
 9:[[38,42,8,10,'Exsudat étendu'],[58,41,8,10,'Dépôt controlatéral'],[50,76,25,11,'Langue']],
 10:[[51,69,17,11,'Paroi rouge et granuleuse'],[50,45,6,8,'Luette']],
 11:[[48,22,4,8,'Lésions du voile'],[54,36,5,4,'Lésion près de la luette']],
 12:[[48,34,13,7,'Petites lésions pâles'],[48,52,6,5,'Luette']],
 14:[[33,43,4,4,'Dépôt dans une crypte'],[28,72,13,10,'Langue']],
 15:[[51,33,11,10,'Plaques du palais'],[40,48,8,5,'Dépôts plus dispersés']],
 16:[[63,46,14,11,'Dépôts étendus'],[40,46,7,8,'Autre foyer']],
 23:[[31,54,5,8,'Points clairs'],[54,48,9,14,'Paroi centrale']],
 26:[[59,41,4,7,'Zone claire'],[68,70,9,9,'Langue']],
 27:[[43,39,16,10,'Pétéchies du voile'],[46,68,5,6,'Luette']],
 30:[[33,44,10,10,'Dépôts confluents'],[74,47,8,8,'Dépôts plus discrets']],
 31:[[48,27,8,5,'Petits points rouges'],[45,68,15,12,'Papilles et enduit']],
 32:[[52,62,21,14,'Surface de la langue']],
 35:[[36,42,7,7,'Ulcérations du voile'],[62,40,7,7,'Autres lésions']],
 48:[[49,48,9,16,'Luette'],[40,67,6,10,'Paroi irrégulière']],
 49:[[45,31,5,15,'Luette'],[47,64,11,10,'Rougeur du fond']],
 50:[[46,32,4,7,'Luette'],[47,58,5,9,'Paroi sous la luette']],
 52:[[52,54,18,10,'Paroi vascularisée'],[44,85,24,8,'Langue']]
}
const gDossiers=[
 [5,6,19],[25,7,51],[27,21,4],[19,5],[31,18,33,34],[8,22,32,34],[5,30,18],[20,2],[17,49],[2,47,48],
 [10,50],[52,10],[11,12],[35,36,37],[50,1],[51,20],[9,29],[29,9],[9,29],[14,23],[15,16],[22,6],[49,24],
 [13,43],[40],[41,42],[44],[46,45],[12,11,35],[40]
]
const gTraining={normal:[2,20,21,1,50],red:[17,24,28,49,52,10],big:[25,47,51,2],white:[5,19,22,30,6],dense:[18,29,9],dots:[27,4,21],scarlet:[31,8,32,18],sores:[11,12,35],stone:[14],yeast:[15,16],asym:[13]}
function gVisualInit(s){
 s.views=s.c?gDossiers[s.c.id]:gTraining[s.type]
 s.view=s.views[0];s.photoMode=true;s.zoom=1;s.pan=[50,50];s.noted=[];s.cursor=[50,50]
}
function gRealZones(v){
 const m=gFields[v]
 return m?m.slice(0,4).map((a,i)=>[...a,gZones[i][2]]):gRegions[v]||[]
}
function gViewIndex(n){return gPhotos[n-1]}
function gRealHit(v,x,y){
 const i=gRealZones(v).findIndex(([a,b,w,h])=>((x-a)/w)**2+((y-b)/h)**2<=1)
 if(i>=0)return i
 const f=gFields[v]
 if(!f)return -1
 if(y>f[4])return 4
 if(y<f[3][1]&&x>18&&x<82)return 5
 return 6
}
function gFocus(s){
 const m=gRealZones(s.view)
 return m.length?[m.reduce((a,t)=>a+t[0],0)/m.length,m.reduce((a,t)=>a+t[1],0)/m.length]:[50,50]
}
function gLensPos(s){
 const f=$('#gRealPlane');if(!f)return
 const [x,y]=s.pan,z=s.zoom
 f.style.transform=`translate(${Math.max(100-z*100,Math.min(0,50-z*x))}%,${Math.max(100-z*100,Math.min(0,50-z*y))}%) scale(${z})`
 f.style.setProperty('--inverse',1/z)
}
function gAimReal(s,x,y){
 const mat=$('#gRealMat');if(!mat)return
 s.cursor=[x,y]
 const lens=$('#gRealPlane')
 lens.style.setProperty('--xx',x+'%');lens.style.setProperty('--yy',y+'%')
 const photo=gViewIndex(s.view)
 const loupe=$('#gMagnifier',mat)
 if(loupe){
  loupe.style.setProperty('--mx',-x+'%')
  loupe.style.setProperty('--my',-y+'%')
  loupe.classList.toggle('gFar',x<50)
 }
 lens.style.setProperty('--ang',Math.atan2((110-y)*photo.h,(107-x)*photo.w)*180/Math.PI+'deg')
}
function gTouchPhoto(s,x,y){
 if(!s.open){s.open=true;gUpdate();return}
 if(s.dirty||!['exam','swab'].includes(s.phase))return
 const i=gRealHit(s.view,x,y)
 if(gFields[s.view]){
  if(i===6&&s.phase==='exam'){s.tip='Zone périphérique ou hors repère. Recentrez la vue ou affichez les repères.';gUpdate();return}
  if(s.phase==='swab'&&i<3&&!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#gCottonTip')?.animate?.([{transform:'translateY(-4px)'},{transform:'translateY(5px)'},{transform:'translateY(-3px)'}],{duration:320})
  gHit(i);return
 }
 if(s.phase!=='exam')return
 if(i<0){s.tip='Hors des repères proposés. Déplacez la mire ou affichez les repères.';gUpdate();return}
 if(!s.noted.includes(i))s.noted.push(i)
 s.tip='<b>'+gRealZones(s.view)[i][4]+'</b> · La photo ne documente que la partie visible du champ.'
 gUpdate()
}
function gRealEvents(s,el){
 let down=null
 function aim(e){
  const r=el.getBoundingClientRect(),x=(e.clientX-r.left)*100/r.width,y=(e.clientY-r.top)*100/r.height
  if(x<0||y<0||x>100||y>100)return false
  gAimReal(s,x,y);return true
 }
 el.onpointerdown=e=>{
  if(e.button!==0||down!==null)return
  down=e.pointerId;el.setPointerCapture?.(down);aim(e);el.classList.add('gPressed')
 }
 el.onpointermove=e=>{if(e.pointerId===down||e.pointerType==='mouse')aim(e)}
 el.onpointercancel=()=>{down=null;el.classList.remove('gPressed')}
 el.onpointerup=e=>{
  if(e.pointerId!==down)return
  el.onpointercancel()
  if(aim(e))gTouchPhoto(s,...s.cursor)
 }
 el.onkeydown=e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();gTouchPhoto(s,...s.cursor);return}
  const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
  if(!d)return
  e.preventDefault()
  const clamp=x=>Math.max(0,Math.min(100,x))
  gAimReal(s,clamp(s.cursor[0]+d[0]),clamp(s.cursor[1]+d[1]))
  if(s.zoom>1){s.pan=s.cursor;gLensPos(s)}
 }
}
function gFilm(s){
 if(s.views.length<2)return ''
 return '<div class="gFilm">'+s.views.map((n,i)=>`<button data-lens="film" data-v="${n}" aria-pressed="${s.view===n}" aria-label="Cliché ${i+1}"><img src="gorge/photos/${gViewIndex(n).file}" alt=""><span>${i+1}</span></button>`).join('')+'</div>'
}
function gPhotoRender(s){
 const {phase:p,c,view:v}=s,pic=gViewIndex(v),field=gFields[v],live=p==='exam'||p==='swab',exam=p==='exam',sw=p==='swab',z=gRealZones(v)
 const scene=$('#gScene'),marks=sw?s.taken:field?s.seen:s.noted
 $('#gTools').innerHTML=`<span>${I('photo',17)} Photo · ${pic.file.split('.')[0]}</span><div class="gRow">${live?gBtn('pins',I('pin',16)+(s.pins?'Masquer':'Repères'),'gGlass'):''}${!c?.urgent?'<button data-lens="switch" class="gGlass">Schéma</button>':''}</div>`
 scene.className='gPhotograph'+(sw&&!s.dirty?' gSwabbing':'')+(s.open?' gOpen':'')
 if(scene.dataset.img!==String(v)||!$('#gRealPlane')){
  scene.dataset.img=v
  scene.innerHTML=`<div id="gRealMat" style="--ratio:${pic.w/pic.h}"><div id="gRealPlane" tabindex="0" role="application" aria-label="Photo de référence. Déplacez la mire avec les flèches et validez avec Entrée.">
  <img id="gRealPhoto" src="gorge/photos/${pic.file}" draggable="false" alt="Cliché clinique de comparaison ${v}">
  <div id="gRealLight"></div><div id="gSpots"></div><div class="gSight"></div><div id="gProbe" aria-hidden="true"><div id="gCottonTip"></div></div></div><div id="gMagnifier" aria-hidden="true"><img alt="" src="gorge/photos/${pic.file}"></div></div>`
  gRealEvents(s,$('#gRealPlane'))
 }
 gAimReal(s,...s.cursor);gLensPos(s)
 $('#gSpots').innerHTML=(!s.open||!live?'':z.map(([x,y,w,h],i)=>!s.pins&&!marks.includes(i)?'':`<i class="${marks.includes(i)?'gVisited':''}" style="left:${x-w}%;top:${y-h}%;width:${2*w}%;height:${2*h}%"><b>${marks.includes(i)?'✓':i+1}</b></i>`).join(''))
 $('#gBar').innerHTML=`<div class="gZoomCtl"><button data-lens="minus" aria-label="Réduire" ${s.zoom<=1?'disabled':''}>−</button><button data-lens="home" aria-label="Recentrer">${Math.round(s.zoom*100)} %</button><button data-lens="plus" aria-label="Agrandir" ${s.zoom>=2.5?'disabled':''}>+</button></div>`+
  (exam?gBtn('open',s.open?'Relâcher':'Demander « aaa »','gGlass'):sw?gBtn('fresh',I('reset',15)+' Nouvel écouvillon','gGlass'):gSteps[p])
 const pad=field?z.concat([[50,Math.min(99,field[4]+5),0,0,'Langue']]):z
 $('#gBelow').innerHTML=`<div id="gStatus" role="status">${s.tip||(!s.open?'Demandez « aaa » pour examiner les repères. La photo est fixe.':sw?'Positionnez la pointe puis relâchez sur la cible.':'Touchez le cliché ou utilisez les flèches et Entrée.')}</div>`+
  (s.open&&live&&!s.dirty?`<div class="gPad">${pad.map((a,i)=>gBtn('hit',`<span>${marks.includes(i)?'✓':i+1}</span>${a[4]}`,marks.includes(i)?'isHit':'',i)).join('')}</div>`:'')+
  (exam||p==='end'?gFilm(s):'')+`<div class="gCredit">Photo indépendante du cas · <a href="${pic.url}" target="_blank" rel="noopener">${pic.credit}</a> · <a href="${pic.licenseUrl}" target="_blank" rel="noopener">${pic.license}</a></div>`+
  (c?`<details><summary>Relire l’entretien</summary>${gQuestions(c).map(([q,a])=>`<p><b>${q}</b><br>${a}</p>`).join('')}</details>`:'')+
  (p==='end'||!c?gBtn('pic',I('expand',17)+' Légende et source','textlink',v-1):'')
}
function gPhotoPanel(s){
 const c=s.c,field=gFields[s.view],regions=gRealZones(s.view)
 const possible=c?c.action==='test':['normal','red','big','white','dense','dots','scarlet'].includes(s.type)
 const ready=s.open&&(field?[0,1,2].every(i=>s.seen.includes(i)):s.noted.length>=Math.min(1,regions.length))
 const wide=s.views.find(n=>gFields[n])
 const choices=c?`<div class="gNote"><b>Examen du cas fictif</b><br>${gVariants[s.type][1]} ${gVariants[s.type][2]}</div><details><summary>Vérifier mon score de Centor</summary>${gScore(c)}</details><h3>Quelle conduite choisir ?</h3>${['test','support','review'].map(k=>gBtn('plan',gActions[k],'gChoice',k)).join('')}`:possible?gBtn('plan','Pratiquer le prélèvement','primary','test')+'<p class="gHint">Indication et stabilité supposées vérifiées pour cet exercice libre.</p>':'<div class="gNote">Observation uniquement sur ce modèle. Pour le geste, choisissez une présentation avec vue dégagée.</div>'
 return `<h2>${!s.open?'Préparer l’examen':field?'Explorer les trois sites':'Observer les signes'}</h2>
 <p>${!s.open?'Après consentement et hygiène des mains, installez la personne assise, protégez-vous et éclairez le pharynx sans forcer.':field?'Repérez les deux amygdales et le fond de la gorge sur la photo. Utilisez le zoom si une zone est petite.':regions.length?'Repérez une zone visible. Ne prélevez jamais à l’aveugle.':'Photo complémentaire. Le pharynx ne peut pas être examiné sur cette vue.'}</p>
 ${s.open?'<div class="gTargets">'+regions.slice(0,field?3:4).map((a,i)=>`<span class="${(field?s.seen:s.noted).includes(i)?'gChecked':''}">${I((field?s.seen:s.noted).includes(i)?'check':'pin',16)} ${a[4]}</span>`).join('')+'</div>':''}
 ${!s.open?gBtn('open','Faire dire « aaa »','primary'):(!field&&possible&&wide?' <button class="primary" data-lens="film" data-v="'+wide+'">Passer à un champ dégagé</button><p class="gHint">Le champ complet provient d’une autre personne. La décision de tester dépend du dossier fictif.</p>':ready?choices:gBtn('pins',s.pins?'Cacher les repères':'Afficher les repères','secondary'))}
 ${!c?gBtn('kit','Exercice de lecture seul →','textlink'):''}
 <p class="gHint">Les clichés illustrent des signes chez des personnes différentes. L’âge, la cause et la gravité peuvent différer. Le dossier fictif guide la décision.</p>`
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-lens]');if(!b||!gState)return
 const s=gState,a=b.dataset.lens
 if(a==='switch'){if(s.phase==='swab'&&!gFields[s.view])return;s.photoMode=!s.photoMode;s.tip='';$('#gScene').replaceChildren();gUpdate();return}
 if(a==='film'){
  s.view=+b.dataset.v;s.noted=[];s.seen=[];s.tip='';s.zoom=1;s.pan=s.cursor=[50,50];s.photoMode=true
 }else{
  s.zoom=a==='home'?1:Math.min(2.5,Math.max(1,s.zoom+(a==='plus'?.5:-.5)))
  s.pan=gFocus(s)
 }
 gUpdate()
})
