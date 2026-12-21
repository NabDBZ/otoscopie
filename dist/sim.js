const sim={baby:false,right:false,step:0,sel:null,hint:false,labels:false,feedback:null,pos:null,large:false}
const steps=['Traction du pavillon','Stabilisation de la main','Approche du conduit','Lecture du tympan']
const handText='Choisissez le plus grand spéculum propre qui entre confortablement. Tenez l’otoscope comme un crayon. Gardez un doigt ou le dos de la main en appui sur la joue pour suivre les mouvements de la tête.'
const labelText=[
 ['Hélix','Rebord externe de l’oreille. Chez le grand enfant et l’adulte, saisir la partie supérieure du pavillon, sans pincer la peau.',62,12],
 ['Tragus','Petite saillie devant le conduit. Une douleur à la pression évoque une inflammation du conduit, à confronter à l’examen.',35,49],
 ['Méat','Entrée du conduit auditif externe. Vérifier son ouverture avant toute approche du spéculum.',40,48],
 ['Lobule','Partie souple du pavillon. Chez le nourrisson, mobiliser doucement le bas du pavillon vers l’arrière et le bas.',43,80],
 ['Conque','Creux qui mène au conduit. Regardez la peau, les squames et tout écoulement visible.',54,52]
]
const sideName=()=>sim.right?'droite':'gauche'
const mirror=x=>sim.right?100-x:x
function config(){
 const b=sim.baby,r=sim.right,side=sideName()
 return [
 {desc:'Faites glisser le point pour redresser le conduit auditif ou choisissez une direction.',opts:['Vers le haut et l’arrière','Vers le bas et l’arrière','Vers l’avant'],correct:b?1:0,
 hint:b?'Chez le nourrisson, saisissez le bas du pavillon. L’arrière de la tête est du côté des cheveux.':'Saisissez la partie haute du pavillon et éloignez-la doucement de la joue, vers le sommet de la tête.',
 win:b?'Chez le nourrisson, tirez doucement le bas du pavillon vers le bas et l’arrière. Adaptez la traction à la vue obtenue.':'Chez l’adulte, tirez doucement le haut du pavillon vers le haut et l’arrière. Maintenez cette traction avec la main libre.',
 miss:['Cette direction convient généralement à l’adulte. Ici, le patient est un nourrisson.','Cette traction convient davantage au nourrisson. Prenez la partie supérieure du pavillon adulte.','Éloignez le pavillon du visage. Repérez le côté de la nuque.']},
 {desc:'Touchez la zone où appuyer votre main pour sécuriser l’otoscope, ou choisissez une réponse.',opts:['Sur le pavillon','Sur la joue','Sans point d’appui'],correct:1,
 hint:'Le point d’appui doit suivre un mouvement inattendu de la tête, sans empêcher de maintenir la traction.',
 win:'Pour cette oreille, tenez l’otoscope de la main '+side+'. '+handText,
 miss:['Gardez le pavillon libre pour la traction de l’autre main.','', 'Si la tête tourne, une main sans appui risque de pousser le spéculum dans le conduit.']},
 {desc:'Glissez l’otoscope vers l’entrée du conduit ou touchez la cible. Comment commencer l’examen ?',opts:['Avancer sous contrôle visuel','Viser le fond avant de regarder','Forcer si le passage est étroit'],correct:0,
 hint:'Cherchez l’ouverture juste derrière le tragus. L’axe du conduit varie. Regardez dans l’otoscope avant d’avancer.',
 win:'Introduisez seulement la pointe du spéculum dans la portion cartilagineuse, sous contrôle visuel. Ajustez plutôt la traction et l’angle. Retirez immédiatement si la personne bouge, si la douleur est vive ou en cas de résistance.',
 miss:['','Il faut voir la lumière du conduit avant toute progression.','Ne forcez jamais. Retirez le spéculum et réinstallez le patient.']},
 {desc:'Survolez ou glissez le doigt pour agrandir un détail. Visez le reflet lumineux ou indiquez sa position.',opts:['En bas à gauche','En haut au centre','En bas à droite'],correct:r?2:0,hint:'Le reflet se trouve souvent dans la partie antérieure et inférieure du tympan, en dessous de l’ombilic.',
 win:'Le reflet est ici vers '+(r?'5 h':'7 h')+'. Le manche du marteau est visible. L’angle peut modifier le reflet, et son absence isolée ne confirme pas une otite. Une photo fixe ne renseigne pas sur la mobilité.',
 miss:['Cherchez la plage claire sous le marteau du côté opposé.','Distinguez le manche du marteau du reflet en forme de petit cône.','Le reflet est du côté antérieur, ici à gauche.']}
 ][sim.step]
}
function cleanStep(){Object.assign(sim,{feedback:null,sel:null,hint:false,pos:null,labels:false,precise:false})}
function resetSim(){sim.step=0;cleanStep();lastVisual='';simulation()}
function target(){return sim.baby?[mirror(45),76]:[mirror(64),16]}
function earView(){
 let {step,baby,right,labels,sel,feedback}=sim
 const pic=right?'N01':'N02',four=step===3,[x,y]=target()
 let overlay=''
 if(!four&&labels){
  const labelsAt=[[79,29],[17,40],[18,59],[25,73],[80,55]]
  const points=labelText.map(([n,t,l,h],j)=>{
   const [a,b]=labelsAt[j]
   return {n,x:mirror(l),y:h,a:mirror(a),b}
  })
  overlay='<svg class="leaders" viewBox="0 0 100 75" preserveAspectRatio="none" aria-hidden="true">'+points.map(({x,y,a,b})=>'<path pathLength="1" d="M'+x+' '+(y*.75)+' L'+a+' '+(b*.75)+'"/><circle cx="'+x+'" cy="'+(y*.75)+'" r=".87"/>').join('')+'</svg>'+points.map(({n,a,b},j)=>'<button class="named" style="left:'+a+'%;top:'+b+'%;--i:'+j+'" data-act="repere" data-id="'+j+'">'+n+'</button>').join('')
 }else if(step===0){
  overlay='<div class="canal '+(baby?'upper ':'')+(right?'opposite':'')+'" hidden></div><svg class="trace" preserveAspectRatio="none" viewBox="0 0 100 75" aria-hidden="true"><path class="vectorShadow"/><path class="vector"/></svg><button class="drag" style="left:'+x+'%;top:'+y+'%" data-act="drag" aria-label="Traction du pavillon. Glissez ou utilisez les choix de direction.">'+I('hand',26)+'</button>'
 }else{
  overlay='<div class="focusPin" hidden aria-hidden="true">'+(step===1?I('hand',23):'')+'</div>'+(step===2?instrument():four?'<div class="loupe" hidden style="background-image:url('+atlas[pic][0]+')"></div>':'')
 }
 const tools=four?'<button data-act="inspect" class="blackglass">'+I('search',17)+'Agrandir le cliché</button>':'<button data-act="labels" class="blackglass" aria-pressed="'+labels+'">'+I('pin',18)+(labels?'Masquer les repères':'Repères anatomiques')+'</button>'
 return '<div style="--ear:url('+(baby?'bebe.png':'adulte.png')+')" class="visual '+(four?'scope':'')+'"><div class="earbox s'+step+(four?' photoFrame':'')+(baby?' infant':'')+'" '+(four?'style="aspect-ratio:346/'+(right?219:229)+'"':'')+'><img class="scene '+(!four&&right?'reverse':'')+'" draggable="false" alt="'+(four?'Cliché otoscopique à examiner':'Illustration de l’oreille '+sideName()+' '+(baby?'du nourrisson':'de l’adulte'))+'" src="'+(four?atlas[pic][0]:baby?'bebe.png':'adulte.png')+'">'+overlay+'</div><div class="toptools"><button class="glass side" data-short="'+(right?'D':'G')+'" data-act="side" aria-label="Oreille '+sideName()+'. Changer de côté" title="Changer de côté">'+I('ear',17)+'Oreille '+sideName()+I('down',15)+'</button><div>'+headControls()+'</div></div><div class="bottomtools">'+tools+'<button class="watch" data-act="demo">'+I('play',16)+'Voir la démo</button></div></div>'
}
function simulateContent(){
 const {step,baby,feedback,hint,sel}=sim, c=config(),ok=feedback?.ok
 return '<div class="lesson"><div class="steprow"><b>Étape '+(step+1)+' sur 4</b><div class="bars">'+steps.map((a,i)=>'<button data-act="revisit" aria-label="Reprendre à l’étape '+(i+1)+' · '+a+'" title="'+a+'" data-id="'+i+'" '+(i<step?'':'disabled')+' class="'+(i<=step?'active':'')+'"></button>').join('')+'</div></div><h2>'+steps[step]+'</h2><p>'+c.desc+'</p>'+
 (ok?'<div role="status" class="feedback good"><strong>'+I('check')+'Geste validé</strong>'+c.win+'</div>':'<div class="options">'+c.opts.map((o,i)=>'<button class="option" data-act="option" data-id="'+i+'" aria-pressed="'+(sel===i)+'"><span class="radio"></span>'+o+'</button>').join('')+'</div>'+
 (feedback?'<div class="feedback wrong" role="alert">'+feedback.text+'</div>':'')+(hint?'<div class="feedback hint">'+c.hint+'</div>':''))+
 '<div class="actions">'+(ok?'<button class="quiet" data-act="redo">'+I('reset',17)+'Refaire</button>':'<button class="quiet" data-act="hint" aria-expanded="'+hint+'">'+I('bulb',19)+(hint?'Masquer l’indice':'Indice')+'</button>')+
 '<button class="primary" data-act="validate">'+(ok?(step===3?'Terminer la capsule':'Étape suivante'):step===3?'Valider ma réponse':'Valider le geste')+'</button></div></div>'
}
function simulation(){
 app.innerHTML='<div class="heading"><h1>Simulateur d’otoscopie</h1><div class="segmented">'+[['person','Adulte'],['baby','Nourrisson']].map(([k,t],i)=>'<button data-act="patient" data-id="'+i+'" aria-pressed="'+(!!i===sim.baby)+'">'+I(k,18)+t+'</button>').join('')+'</div></div><section class="trainer"></section><div class="below"><button class="practiseLink" data-act="hunt">'+I('aim',18)+'Repérage sur photo</button><button data-act="method">'+I('book',17)+'Voir la technique en photos</button><button data-act="safety">'+I('shield',17)+'Précautions avant l’examen</button></div>'+featured()
 redraw()
}
let lastVisual=''
function redraw(forDemo=false){
 const panel=$('.trainer'),wasDemo=!!demo
 stopDemo()
 const id=[sim.baby,sim.right,sim.step,sim.labels].join('/')
 const rebuild=forDemo||wasDemo||lastVisual!==id||!$('.visual',panel)
 if(rebuild){
  restEar()
  panel.innerHTML=earView()+simulateContent()
  lastVisual=id
 }else $('.lesson').outerHTML=simulateContent()
 const box=$('.earbox')
 if(sim.labels)return
 if(sim.step!==0&&!forDemo){
  box.tabIndex=0;box.setAttribute('role','group')
  box.setAttribute('aria-label',steps[sim.step]+'. Déplacez le curseur avec les flèches et sélectionnez avec Entrée.')
 }
 box.classList.remove('tracking')
 if(sim.step===0){
  bindDrag(box)
  if(!forDemo&&sim.sel!==null)showVector()
  else{
   if(!rebuild&&relief)pullEar(0,0)
   const btn=$('.drag')
   place(btn,...target());btn.classList.remove('moved','moving')
   $$('.trace path').forEach(p=>p.setAttribute('d',''))
   $('.canal').hidden=true
  }
 }else{
  bindAim(box)
  const chosen=!forDemo&&sim.pos
  const pin=$('.focusPin')
  pin.hidden=!chosen
  pin.className='focusPin '+(sim.feedback&&!forDemo?(sim.feedback.ok?'yes':'no'):'')
  if(chosen)aimAt(...sim.pos)
  if(sim.step===3)$('.loupe').hidden=true
  if(sim.step===2)aimScope(...(chosen||[mirror(57),27]))
 }
}
function relative(el,e){let r=el.getBoundingClientRect();return [100*(e.clientX-r.left)/r.width,100*(e.clientY-r.top)/r.height]}
function showVector(dest,snap=false){
 const [x,y]=target(),sel=sim.sel,r=sim.right?-1:1
 const [a,b]=dest||[x+r*(sel===2?-11:9),y+(sel===2?0:sel===0?-8:8)]
 const preview=$('.canal'),t=clamp(Math.min((a-x)*r/9,(b-y)*(sim.baby?1:-1)/8))
 preview.hidden=false;preview.innerHTML=canalSketch(t)
 const path='M'+x+' '+y*.75+'L'+a+' '+b*.75
 $$('.trace path').forEach(p=>p.setAttribute('d',path))
 const v=$('.drag')
 place(v,a,b);v.classList.add('moved')
 pullEar(clamp((a-x)*r/9,-1,1),clamp((b-y)/8,-1,1),snap)
}
function bindDrag(box){
 const btn=$('.drag')
 let dragging=false,origin,dx,dy,offset
 btn.onpointerdown=e=>{
  if(sim.feedback?.ok||demo||e.isPrimary===false||e.button>0)return
  e.preventDefault();dragging=true;origin=relative(box,e);offset=target().map((n,i)=>parseFloat(i?btn.style.top:btn.style.left)-n||0);btn.setPointerCapture(e.pointerId);btn.classList.add('moving');dx=dy=0
 }
 btn.onpointermove=e=>{
  if(!dragging)return
  let [a,b]=relative(box,e);dx=a-origin[0]+offset[0];dy=b-origin[1]+offset[1]
  let [x,y]=target(),s=Math.max(1,Math.hypot(dx,dy)/18)
  showVector([Math.max(6,Math.min(94,x+dx/s)),Math.max(8,Math.min(87,y+dy/s))],true)
 }
 btn.onpointerup=()=>{
  if(!dragging)return
  btn.classList.remove('moving');dragging=false
  if(Math.hypot(dx,dy)<3){redraw();toast('Maintenez le point et faites-le glisser.');return}
  sim.feedback=null
  if(Math.abs(dx)<1.5||Math.abs(dy)<1.5){sim.sel=null;sim.feedback={text:'Précisez la direction en diagonale. Quel mouvement associer à la traction ?'}}
  else sim.sel=dx*(sim.right?-1:1)<0?2:dy<0?0:1
  redraw()
 }
 btn.onpointercancel=()=>{dragging=false;btn.classList.remove('moving');redraw()}
 btn.onkeydown=e=>{if(['Enter',' '].includes(e.key))$('.option')?.focus()}
}
function chooseOpt(i){
 sim.sel=i;sim.feedback=null;sim.precise=false
 if(sim.step===1)sim.pos=i===2?null:[mirror(i===1?24:63),i===1?62:50]
 if(sim.step===3)sim.pos=i===config().correct?reflex():[[31,48],[50,18],[73,81]][i]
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
  if(sim.large)$('.trainer').scrollTop=0
  if(innerWidth<800&&!sim.large)window.scrollTo({top:0,behavior:quietMotion()?'auto':'smooth'})
  return
 }
 if(sim.labels){sim.labels=false}
 if(sim.sel===null)sim.feedback={text:'Choisissez une réponse pour valider cette étape.'}
 else if(sim.step===2&&sim.sel===0&&!sim.pos)sim.feedback={text:'Touchez aussi le méat sur la vue ou utilisez le bouton ci-dessous.<button class="textlink" data-act="assist">Localiser le méat</button>'}
 else if(sim.step===2&&sim.sel===0&&Math.hypot((mirror(sim.pos[0])-40)/4.8,(sim.pos[1]-48)/8)>1)sim.feedback={text:'Le geste est prudent, mais la position est à revoir. Cherchez l’orifice sombre derrière le tragus.'}
 else if(sim.step===3&&sim.precise&&Math.hypot(sim.pos[0]-reflex()[0],sim.pos[1]-reflex()[1])>10)sim.feedback={text:'Visez précisément la petite plage lumineuse en dessous du manche du marteau. Vous pouvez aussi utiliser les choix.'}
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
 const amplitude=21*(1-fraction),good=fraction>.72,end=38+fraction*115
 const path='M7 34 C46 '+(34-amplitude*2.3)+' 68 '+(34+amplitude*2.4)+' 114 34 Q134 33 161 34'
 return '<svg viewBox="0 0 178 68" aria-hidden="true"><path fill="none" d="'+path+'" stroke="#cf9171" stroke-width="31"/><path fill="none" d="'+path+'" stroke="#ffebdc" stroke-width="23"/><path d="M153 17 Q149 35 163 51" stroke="#657b91" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M8 34 L'+end+' 25 V43Z" fill="'+(good?'#79ddc9':'#fac268')+'" opacity=".68"/><path d="M6 34H'+end+'" stroke="'+(good?'#00796d':'#b1512c')+'" stroke-width="2.8" stroke-dasharray="6 4"/></svg><span>'+(good?'Axe dégagé':'Axe du conduit')+' · schéma</span>'
}
