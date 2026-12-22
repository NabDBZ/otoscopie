// Chaque ellipse de tolérance est exprimée en pourcentage du cliché entier.
// Les cibles sont des repères pédagogiques, sans prétention de segmentation diagnostique.
const spotPhotos=[
 ['X06','Visez le tube transtympanique.','Repérez un anneau blanc à bord régulier, vers le bas de la photo.',[[67,67,11,17]]],
 ['N02','Situez le reflet lumineux sous le marteau.','Cherchez une petite plage blanche triangulaire sous le manche du marteau.',[[31,48,6,9]]],
 ['E05','Trouvez les dépôts jaunes sur la paroi supérieure.','Regardez le bord supérieur de l’ouverture, près du centre de la photo.',[[36,24,13,14],[50,30,8,9]]],
 ['X04','Pointez la grande cloque en relief.','Elle est bombée, avec un bord luisant. Cherchez-la à droite du centre.',[[60,54,19,34]]],
 ['D01','Repérez les squames blanches au bord du conduit.','Suivez les poils au bord supérieur de l’ouverture. Cherchez les lamelles blanches.',[[42,34,13,13],[74,24,6,12],[78,48,5,10]]],
 ['N01','Repérez le manche du marteau.','Suivez la fine ligne oblique qui descend depuis la droite vers le centre.',[[74,40,7,11],[68,52,7,11],[63,61,6,8]]],
 ['M03','Trouvez une bulle derrière le tympan.','Cherchez un fin liseré ambré arrondi de part et d’autre du marteau.',[[32,40,10,14],[33,24,8,10],[70,46,12,15],[42,53,9,11]]],
 ['X02','Localisez le corps étranger dans le conduit.','Observez le petit objet aux facettes brillantes, à côté du sang.',[[35,64,13,22]]],
 ['A05','Trouvez le réseau de vaisseaux ramifiés à gauche.','Regardez les fines lignes rouges sur la paroi à gauche, à mi-hauteur.',[[24,51,20,13],[31,61,11,12],[35,75,11,12]]],
 ['B08','Pointez la petite perforation tympanique.','Cherchez un petit orifice noir bordé de lumière dans la moitié inférieure.',[[27,66,6.4,9.6]]]
]
let hunt=null
function huntProgress(){
 const p=state.spot||{},n=spotPhotos.filter(([id])=>p[id]===true).length
 return '<div class="resource"><h2>Repérage sur photo</h2><p>'+n+' / '+spotPhotos.length+' signes trouvés dès le premier essai lors du dernier passage de chaque cliché.</p><button data-act="hunt" class="primary">'+I('aim',18)+'S’entraîner</button></div>'
}
function startHunt(replay=false){
 if(demo)pauseDemo()
 const list=replay&&hunt?.missed.length?hunt.missed.slice():spotPhotos.slice()
 hunt={list,index:0,first:0,found:0,missed:[],done:false}
 huntPage()
}
function huntPage(){
 const {index,list}=hunt
 if(index>=list.length){
  const score=hunt.first,repeat=hunt.missed.length
  show('<div class="huntEnd"><div class="scoreArc" style="--part:'+score/list.length*100+'%"><b>'+score+' / '+list.length+'</b></div><div class="overline">Repérage sur photo</div><h2>'+ (repeat?'Votre bilan':'Tous les signes repérés au premier essai')+'</h2><p>'+score+' au premier essai · '+(hunt.found-score)+' avec indice · '+(list.length-hunt.found)+' avec correction</p><div class="flex">'+(repeat?'<button class="primary" data-act="huntRepeat">'+I('reset',16)+'Revoir les clichés à travailler ('+repeat+')</button>':'<button class="primary" data-go="cas">Pratiquer les cas</button>')+'<button class="secondary" data-act="hunt">Recommencer la série</button></div></div>')
  return
 }
 const [id,prompt]=list[index]
 hunt.done=false;hunt.tries=0;hunt.position=[50,50]
 const len=list.length
 show('<div class="overline">'+(hunt.caseId!=null?'Photo de comparaison · autre patient':'Repérage sur photo · '+(index+1)+' sur '+len)+'</div><h2 id="spotQuestion">'+prompt+'</h2><div class="huntBody"><div class="board"><div class="spotImg" tabindex="0" role="group" aria-label="Déplacez la cible avec les flèches et validez avec Entrée" aria-describedby="spotQuestion"><img draggable="false" alt="Photo clinique à explorer" src="'+atlas[id][0]+'"><div class="markers"></div><div hidden class="loupe" style="background-image:url('+atlas[id][0]+')"></div><div class="focusPin" hidden></div></div></div><div class="huntCopy"><div class="huntCount">'+I('aim',19)+'<b>'+(hunt.caseId!=null?'Exercice facultatif':hunt.first+' / '+len+' au premier essai')+'</b></div><progress value="'+index+'" max="'+len+'"></progress><div class="huntMsg" aria-live="polite"><p>Touchez le signe ou faites glisser la cible. Relâchez pour vérifier votre réponse.</p><small>Au clavier, utilisez les flèches puis Entrée. Vous avez deux essais.</small></div><button class="secondary" data-act="huntReveal">'+I('eye',17)+'Voir la correction</button><details><summary>Crédit du cliché</summary>'+credit(id)+'</details></div></div>','wide huntDialog')
 const box=$('.spotImg'),lens=$('.spotImg .loupe'),pin=$('.spotImg .focusPin')
 let pointer=null
 const move=p=>{
  hunt.position=p.map(v=>clamp(v,0,100));magnify(box,...hunt.position)
  pin.hidden=false;place(pin,...hunt.position)
 }
 const clear=()=>{pin.hidden=true;lens.hidden=true}
 box.onpointerdown=e=>{
  if(hunt.done||e.button>0||e.isPrimary===false)return
  pointer=e.pointerId;box.setPointerCapture(pointer);move(relative(box,e))
 }
 box.onpointermove=e=>{if(!hunt.done&&(pointer===e.pointerId||e.pointerType==='mouse'))move(relative(box,e))}
 box.onpointerleave=()=>{if(pointer===null)clear()}
 box.onpointercancel=()=>{pointer=null;clear()}
 box.onpointerup=e=>{
  if(pointer!==e.pointerId||hunt.done)return
  pointer=null;clear();markHunt(relative(box,e))
 }
 box.onkeydown=e=>{
  if(hunt.done)return
  const [x,y]=hunt.position,d=e.shiftKey?1:4
  const pos={ArrowUp:[x,y-d],ArrowDown:[x,y+d],ArrowLeft:[x-d,y],ArrowRight:[x+d,y]}[e.key]
  if(pos){e.preventDefault();move(pos)}
  if(e.key==='Enter'||e.key===' '){e.preventDefault();clear();markHunt(hunt.position)}
 }
 box.onblur=clear
 box.focus({preventScroll:true})
}
function nextHunt(){
 if(!hunt?.done)return
 hunt.index++;huntPage()
}
const inZone=([x,y],[u,v,w,h])=>((x-u)/w)**2+((y-v)/h)**2<=1
function markHunt(p){
 if(hunt.done)return
 const q=hunt.list[hunt.index],[id,prompt,hint,zones]=q
 const hit=p&&zones.find(z=>inZone(p,z))
 const badge=([x,y],cls)=>'<div class="huntPin '+cls+'" style="left:'+x+'%;top:'+y+'%">'+(cls==='miss'?I('close',14):'')+'</div>'
 const msg=$('.huntMsg'),marks=$('.spotImg .markers')
 hunt.tries++
 if(p&&!hit&&hunt.tries===1){
  marks.innerHTML=badge(p,'miss')
  msg.innerHTML='<div class="feedback hint"><strong>'+I('bulb',17)+'Encore un essai</strong>'+hint+'</div>'
  return
 }
 hunt.done=true
 const first=!!hit&&hunt.tries===1
 if(first)hunt.first++
 else hunt.missed.push(q)
 if(hit)hunt.found++
 if(hunt.caseId!=null){
  state.caseImages=state.caseImages||{}
  state.caseImages[hunt.caseId]=first
  if(visit?.id===hunt.caseId){visit.photo=first;if(state.pending?.id===visit.id)state.pending.photo=first;paintVisit('photo')}
 }else{
  state.spot=state.spot||{}
  state.spot[id]=first
 }
 save()
 const correct=hit||zones[0]
 marks.innerHTML=(p&&!hit?badge(p,'miss'):'')+badge(correct,'target')
 $('.spotImg .loupe').hidden=true;$('.spotImg .focusPin').hidden=true
 $('.huntCount b').textContent=hunt.caseId!=null?'Photo de comparaison':hunt.first+' / '+hunt.list.length+' au premier essai'
 $('.huntCopy progress').value=hunt.index+1
 msg.innerHTML='<div class="feedback '+(hit?'good':'hint')+'"><strong>'+I(hit?'check':'aim',17)+(hit?(first?'Bien repéré':'Trouvé avec l’indice'):'Le cercle vert indique le repère')+'</strong>'+atlas[id][1]+'</div>'
 if(hunt.caseId!=null){
  $('[data-act="huntReveal"]').outerHTML='<button class="primary" data-act="visitReturn">Reprendre la consultation</button>'
  $('[data-act="visitReturn"]').focus({preventScroll:true})
  msg.scrollIntoView({block:'nearest'})
  return
 }
 const last=hunt.index===hunt.list.length-1
 $('[data-act="huntReveal"]').outerHTML='<button class="primary" data-act="huntNext">'+(last?'Voir mon bilan':'Photo suivante')+'</button>'
 $('[data-act="huntNext"]').focus({preventScroll:true})
}
