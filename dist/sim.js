const sim={baby:false,right:false,step:0,sel:null,hint:false,labels:false,feedback:null,pos:null,large:false}
const steps=['Traction du pavillon','Stabilisation de la main','Approche du conduit','Lecture du tympan']
const handText='Choisissez le plus grand spéculum propre qui entre confortablement. Tenez l’otoscope comme un crayon. Gardez un doigt ou le dos de la main en appui sur la joue pour suivre les mouvements de la tête.'
const labelText=[
 ['Hélix','Rebord externe de l’oreille. Chez le grand enfant et l’adulte, saisir la partie supérieure du pavillon, sans pincer la peau.',62,12],
 ['Tragus','Petite saillie devant le conduit. Une douleur à la pression évoque une inflammation du conduit, à confronter à l’examen.',35,49],
 ['Méat','Entrée du conduit auditif externe. Vérifier son ouverture avant toute approche du spéculum.',41,46],
 ['Lobule','Partie souple du pavillon. Chez le nourrisson, mobiliser doucement le bas du pavillon vers l’arrière et le bas.',43,80],
 ['Conque','Creux qui mène au conduit. Regardez la peau, les squames et tout écoulement visible.',54,52]
]
const sideName=()=>sim.right?'droite':'gauche'
const mirror=x=>sim.right?100-x:x
function config(){
 const b=sim.baby,r=sim.right,side=sideName()
 return [
 {desc:'Faites glisser le point sur l’oreille pour redresser le conduit auditif, ou choisissez une direction.',opts:['Vers le haut et l’arrière','Vers le bas et l’arrière','Vers l’avant'],correct:b?1:0,
 hint:b?'Chez le nourrisson, saisissez le bas du pavillon. L’arrière de la tête est du côté des cheveux.':'Saisissez la partie haute du pavillon et éloignez-la doucement de la joue, vers le sommet de la tête.',
 win:b?'Chez le nourrisson, tirez doucement le bas du pavillon vers le bas et l’arrière. Adaptez la traction à la vue obtenue.':'Chez l’adulte, tirez doucement le haut du pavillon vers le haut et l’arrière. Maintenez cette traction avec la main libre.',
 miss:['Cette direction convient généralement à l’adulte. Ici, le patient est un nourrisson.','Cette traction convient davantage au nourrisson. Prenez la partie supérieure du pavillon adulte.','Éloignez le pavillon du visage. Repérez le côté de la nuque.']},
 {desc:'Touchez la zone où appuyer votre main pour sécuriser l’otoscope, ou choisissez une réponse.',opts:['Sur le pavillon','Sur la joue','Sans point d’appui'],correct:1,
 hint:'Le point d’appui doit suivre un mouvement inattendu de la tête, sans empêcher de maintenir la traction.',
 win:'Pour cette oreille, tenez l’otoscope de la main '+side+'. '+handText,
 miss:['Gardez le pavillon libre pour la traction de l’autre main.','', 'Si la tête tourne, une main sans appui risque de pousser le spéculum dans le conduit.']},
 {desc:'Touchez l’entrée du conduit sur l’illustration. Quel geste est le plus sûr pour commencer l’examen ?',opts:['Avancer sous contrôle visuel','Viser le fond avant de regarder','Forcer si le passage est étroit'],correct:0,
 hint:'Cherchez l’ouverture juste derrière le tragus. L’axe du conduit varie. Regardez dans l’otoscope avant d’avancer.',
 win:'Introduisez seulement la pointe du spéculum dans la portion cartilagineuse, sous contrôle visuel. Ajustez plutôt la traction et l’angle. Retirez immédiatement si la personne bouge, si la douleur est vive ou en cas de résistance.',
 miss:['','Il faut voir la lumière du conduit avant toute progression.','Ne forcez jamais. Retirez le spéculum et réinstallez le patient.']},
 {desc:'Sur ce cliché de référence, touchez le reflet lumineux ou indiquez où il se trouve.',opts:['En bas à gauche','En haut au centre','En bas à droite'],correct:r?2:0,hint:'Le reflet se trouve souvent dans la partie antérieure et inférieure du tympan, en dessous de l’ombilic.',
 win:'Le reflet est ici vers '+(r?'5 h':'7 h')+'. Le manche du marteau est visible. L’angle peut modifier le reflet, et son absence isolée ne confirme pas une otite. Une photo fixe ne renseigne pas sur la mobilité.',
 miss:['Cherchez la plage claire sous le marteau du côté opposé.','Distinguez le manche du marteau du reflet en forme de petit cône.','Le reflet est du côté antérieur, ici à gauche.']}
 ][sim.step]
}
function cleanStep(){Object.assign(sim,{feedback:null,sel:null,hint:false,pos:null,labels:false})}
function resetSim(){sim.step=0;cleanStep();simulation()}
function target(){return sim.baby?[mirror(45),76]:[mirror(64),16]}
function earView(){
 let {step,baby,right,labels,sel,feedback}=sim
 const pic=right?'N01':'N02',four=step===3,[x,y]=target()
 let overlay=''
 if(!four&&labels){
  overlay=labelText.map(([n,t,l,h],j)=>'<button class="pointLabel" style="left:'+mirror(l)+'%;top:'+h+'%" data-act="repere" data-id="'+j+'" aria-label="'+n+'">'+(j+1)+'</button>').join('')
 }else if(step===0){
  overlay='<div class="canal '+(baby?'upper':'')+'" hidden></div><svg class="trace" preserveAspectRatio="none" viewBox="0 0 100 75" aria-hidden="true"><path class="vectorShadow"/><path class="vector"/></svg><button class="drag" style="left:'+x+'%;top:'+y+'%" data-act="drag" aria-label="Traction du pavillon. Glissez ou utilisez les choix de direction.">'+I('hand',26)+'</button>'
 }
 if(step!==0&&sim.pos&&!labels){
  overlay+='<span class="touched '+(feedback?(feedback.ok?'yes':'no'):'')+'" style="left:'+sim.pos[0]+'%;top:'+sim.pos[1]+'%"></span>'
 }
 return '<div style="--ear:url('+(baby?'bebe.png':'adulte.png')+')" class="visual '+(four?'scope':'')+'"><div class="earbox '+(four?'photoFrame':'')+'"><img class="scene '+(!four&&right?'reverse':'')+'" draggable="false" alt="'+(four?'Cliché otoscopique à examiner':'Illustration de l’oreille '+sideName()+' '+(baby?'du nourrisson':'de l’adulte'))+'" src="'+(four?atlas[pic][0]:baby?'bebe.png':'adulte.png')+'">'+overlay+'</div><div class="toptools"><button class="glass side" data-act="side" title="Changer de côté">'+I('ear',17)+'Oreille '+sideName()+I('down',15)+'</button><div>'+headControls()+'</div></div><div class="bottomtools">'+(four?'<button data-act="inspect" class="blackglass">'+I('search',17)+'Agrandir le cliché</button>':'<button data-act="labels" class="blackglass" aria-pressed="'+labels+'">'+I('pin',18)+(labels?'Masquer les repères':'Repères anatomiques')+'</button>')+'<span>'+(four?'Photo clinique':'Illustration')+'</span></div></div>'
}
function simulateContent(){
 const {step,baby,feedback,hint,sel}=sim, c=config(),ok=feedback?.ok
 return earView()+'<div class="lesson"><div class="steprow"><b>Étape '+(step+1)+' sur 4</b><div class="bars">'+steps.map((a,i)=>'<span class="'+(i<=step?'active':'')+'"></span>').join('')+'</div></div><h2>'+steps[step]+'</h2><p>'+c.desc+'</p>'+
 (ok?'<div role="status" class="feedback good"><strong>'+I('check')+'Geste validé</strong>'+c.win+'</div>':'<div class="options">'+c.opts.map((o,i)=>'<button class="option" data-act="option" data-id="'+i+'" aria-pressed="'+(sel===i)+'"><span class="radio"></span>'+o+'</button>').join('')+'</div>'+
 (feedback?'<div class="feedback wrong" role="alert">'+feedback.text+'</div>':'')+(hint?'<div class="feedback hint">'+c.hint+'</div>':''))+
 '<div class="actions">'+(ok?'<button class="quiet" data-act="redo">'+I('reset',17)+'Refaire</button>':'<button class="quiet" data-act="hint" aria-expanded="'+hint+'">'+I('bulb',19)+(hint?'Masquer l’indice':'Indice')+'</button>')+
 '<button class="primary" data-act="validate">'+(ok?(step===3?'Terminer la capsule':'Étape suivante'):step===3?'Valider ma réponse':'Valider le geste')+'</button></div></div>'
}
function simulation(){
 app.innerHTML='<div class="heading"><h1>Simulateur d’otoscopie</h1><div class="segmented">'+[['person','Adulte'],['baby','Nourrisson']].map(([k,t],i)=>'<button data-act="patient" data-id="'+i+'" aria-pressed="'+(!!i===sim.baby)+'">'+I(k,18)+t+'</button>').join('')+'</div></div><section class="trainer"></section><div class="below"><button data-act="method">'+I('book',17)+'Voir la technique en photos</button><button data-act="safety">'+I('shield',17)+'Précautions avant l’examen</button></div>'+featured()
 redraw()
}
function redraw(){
 const panel=$('.trainer')
 panel.innerHTML=simulateContent()
 const box=$('.earbox')
 if(sim.step===0&&!sim.labels)bindDrag(box)
 else if(!sim.labels)box.onclick=e=>{
  if(sim.feedback?.ok)return
  const [x,y]=relative(box,e);sim.pos=[x,y];sim.feedback=null
  const a=mirror(x)
  if(sim.step===1)sim.sel=a<34&&y>32&&y<90?1:0
  if(sim.step===3){sim.sel=(y<39)?1:x<50?0:2;sim.precise=true}
  if(sim.step===2&&sim.sel===null)toast('Indiquez maintenant comment avancer.')
  redraw()
 }
 if(sim.step===0&&sim.sel!==null&&!sim.labels)showVector()
 if(sim.step===2&&!sim.labels&&!sim.feedback?.ok){
   box.onpointermove=e=>{if(e.pointerType==='mouse'){
    const [x,y]=relative(box,e);box.style.setProperty('--x',x+'%');box.style.setProperty('--y',y+'%');box.classList.add('aim')
   }}
   box.onpointerleave=()=>box.classList.remove('aim')
 }
}
function relative(el,e){let r=el.getBoundingClientRect();return [100*(e.clientX-r.left)/r.width,100*(e.clientY-r.top)/r.height]}
function showVector(dest){
 const [x,y]=target(),sel=sim.sel,r=sim.right?-1:1
 const [a,b]=dest||[x+r*(sel===2?-14:10),y+(sel===2?0:sel===0?-9:9)]
 const preview=$('.canal')
 if(preview){preview.hidden=false;preview.innerHTML=canalSketch(Math.min(1,Math.max(0,Math.min((a-x)*r,(b-y)*(sim.baby?1:-1))/9)))}
 const path='M'+x+' '+y*.75+'L'+a+' '+b*.75
 $$('.trace path').forEach(p=>p.setAttribute('d',path))
 const v=$('.drag');v.style.left=a+'%';v.style.top=b+'%';v.classList.add('moved')
}
function bindDrag(box){
 const btn=$('.drag')
 let dragging=false,origin,dx,dy
 btn.onpointerdown=e=>{
  if(sim.feedback?.ok)return
  e.preventDefault();dragging=true;origin=relative(box,e);btn.setPointerCapture(e.pointerId);btn.classList.add('moving');dx=dy=0
 }
 btn.onpointermove=e=>{
  if(!dragging)return
  let [a,b]=relative(box,e);dx=a-origin[0];dy=b-origin[1]
  let [x,y]=target(),s=Math.max(1,Math.hypot(dx,dy)/18)
  showVector([Math.max(6,Math.min(94,x+dx/s)),Math.max(7,Math.min(94,y+dy/s))])
 }
 btn.onpointerup=()=>{
  dragging=false
  if(Math.hypot(dx,dy)<3){redraw();toast('Maintenez le point et faites-le glisser.');return}
  sim.feedback=null
  if(Math.abs(dx)<1.5||Math.abs(dy)<1.5){sim.sel=null;sim.feedback={text:'Précisez la direction en diagonale. Quel mouvement associer à la traction ?'}}
  else sim.sel=dx*(sim.right?-1:1)<0?2:dy<0?0:1
  redraw()
 }
 btn.onpointercancel=()=>{dragging=false;redraw()}
 btn.onkeydown=e=>{if(['Enter',' '].includes(e.key))$('.option')?.focus()}
}
function chooseOpt(i){
 sim.sel=i;sim.feedback=null;sim.precise=false
 if(sim.step===1)sim.pos=i===2?null:[mirror(i===1?24:63),i===1?62:50]
 if(sim.step===3)sim.pos=[[31,51],[50,18],[70,75]][i]
 redraw();$$('.option')[i]?.focus({preventScroll:true})
}
function validate(){
 const c=config()
 if(sim.feedback?.ok){
  if(sim.step===3){
   state.sim[keyForSim()]=true;save();sim.large=false;document.body.classList.remove('large')
   show('<div class="overline">Capsule terminée</div><h2>Les quatre étapes sont validées</h2><p>Vous avez travaillé la traction, l’appui, l’approche et le reflet lumineux. Poursuivez avec des cas de sévérité variable ou changez de patient.</p><div class="callout">Un exercice sur écran ne mesure ni la force appliquée ni la profondeur. Complétez avec une pratique supervisée.</div><div class="flex"><button class="secondary" data-act="switch">'+(sim.baby?'Adulte':'Nourrisson')+'</button><button data-go="cas" class="primary">Pratiquer les cas</button></div>');return
  }
  sim.step++;cleanStep();redraw()
  if(innerWidth<800)window.scrollTo({top:0,behavior:'smooth'})
  return
 }
 if(sim.labels){sim.labels=false}
 if(sim.sel===null)sim.feedback={text:'Choisissez une réponse pour valider cette étape.'}
 else if(sim.step===2&&sim.sel===0&&!sim.pos)sim.feedback={text:'Touchez aussi le méat sur la vue ou utilisez le bouton ci-dessous.<button class="textlink" data-act="assist">Localiser le méat</button>'}
 else if(sim.step===2&&sim.sel===0&&Math.hypot(mirror(sim.pos[0])-40,sim.pos[1]-48)>10)sim.feedback={text:'Le geste est prudent, mais la position est à revoir. Cherchez l’orifice sombre derrière le tragus.'}
 else if(sim.step===3&&sim.precise&&Math.hypot(sim.pos[0]-(sim.right?70:31),sim.pos[1]-(sim.right?75:50))>10)sim.feedback={text:'Visez précisément la petite plage lumineuse en dessous du manche du marteau. Vous pouvez aussi utiliser les choix.'}
 else if(sim.sel===c.correct)sim.feedback={ok:true}
 else sim.feedback={text:c.miss[sim.sel]}
 redraw()
}
function technique(){
 show('<div class="overline">Avant la consultation</div><h2>Prise en main de l’otoscope</h2><div class="method">'+['Stabilisez la tête de l’enfant contre le thorax du parent. Le parent soutient doucement le front et les bras. Ne forcez jamais.','Tenez le manche près de la tête de l’instrument, comme un crayon. Utilisez la main du côté examiné.','Gardez le dos de la main ou un doigt en appui sur la joue. Mobilisez le pavillon avec l’autre main.','Pour une otoscopie pneumatique, la poire tient dans la paume. Le geste requiert une formation, une vue adéquate et un tympan intact.'].map((s,i)=>'<figure><img alt="Démonstration du geste" src="photos/T'+(i+1)+'.jpg"><figcaption>'+s+'</figcaption></figure>').join('')+'</div><p class="credit"><a href="'+sources[6].url+'" target="_blank">T. Harris, figures 5, 6, 7 et 4</a> · <a target="_blank" href="https://creativecommons.org/licenses/by-nc/3.0/">CC BY-NC 3.0</a></p>','wide')
}
function safety(){
 show('<h2>Avant de commencer</h2><ol><li>Vérifier l’état général, la douleur, la fièvre, la baisse auditive, les vertiges et les signes d’urgence. Obtenir le consentement et expliquer le geste.</li><li>Se laver les mains, vérifier l’éclairage et choisir le plus grand embout propre confortable. Changer d’embout entre les oreilles.</li><li>Examiner le pavillon et la mastoïde. Tester doucement la sensibilité du tragus. Commencer du côté le moins douloureux.</li><li>Arrêter si douleur vive, résistance ou mouvement. Un tympan masqué reste non évalué. Ne pas irriguer ni insuffler en cas de perforation possible.</li></ol><div class="callout">En pharmacie, respecter le champ d’exercice, les protocoles applicables et les limites de sa formation. Les signes inquiétants priment sur la poursuite de l’examen.</div>'+sourcePanel([1,2,7,8,19,28,37,43])+'<button class="primary" data-go="ressources">Consulter les signaux d’alarme</button>')
}
// Le dessin compare une ligne de visée et le trajet courbe du conduit.
// Il ne quantifie aucune force et ne recommande pas de profondeur.
function canalSketch(fraction){
 const amplitude=23*(1-fraction)
 const path='M9 34 C46 '+(34-amplitude*2.3)+' 68 '+(34+amplitude*2.4)+' 111 34 S154 34 162 34'
 return '<svg viewBox="0 0 186 70" aria-hidden="true"><path fill="none" d="'+path+'" stroke="#d5977d" stroke-width="32"/><path fill="none" d="'+path+'" stroke="#fff1e5" stroke-width="23"/><path d="M156 17 Q150 33 165 51" stroke="#657b91" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M4 34H154" stroke="'+(fraction>.72?'#00796d':'#b1512c')+'" stroke-width="3" stroke-dasharray="6 4"/></svg><span>Axe du conduit · schéma</span>'
}
