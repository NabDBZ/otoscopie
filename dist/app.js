let filter={group:'',level:0,status:''},af='',search='',answer=null,seq=[],zoom=1,photoIndex=0,compare=[],isPair=false,focusCase=null
const caseRefs={A:[1,2,3,5,12,30],M:[4,5,6,31,33],E:[15,16,17,18,19,20],D:[19,20,21,22,23],B:[25,26,27,28,29,35]}
const shuffle=arr=>{let a=arr.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[j],a[i]]=[a[i],a[j]]}return a}
const opt=(val,label,active)=>'<option value="'+val+'" '+(active?'selected':'')+'>'+label+'</option>'
const choose=(name,title,opts)=>'<label class="select"><select name="'+name+'" aria-label="'+title+'">'+opts+'</select>'+I('down',15)+'</label>'
const resetEmpty='<div class="empty">Aucun résultat pour ces filtres. <button class="textlink" data-act="all">Tout afficher</button></div>'
function filteredCases(){return exercises.filter(c=>(!filter.level||filter.level===c.level)&&(!filter.group||filter.group===c.group)&&(!filter.status||(filter.status==='u'?alerts.includes(c.id):filter.status==='r'?rapid.includes(c.id):filter.status==='s'?state.saved.includes(c.id):filter.status==='w'?state.cases[c.id]?.ok===false:!state.cases[c.id])))}
function casesPage(){
 let list=filteredCases()
 seq=list.map(c=>c.id)
 app.innerHTML=pageTitle('Cas cliniques','Choisissez une situation ou lancez une série aléatoire. Chaque vignette est fictive. Les photos de comparaison sont indépendantes du patient décrit.')+
 '<div class="filters">'+choose('group','Thème',opt('','Tous les thèmes',!filter.group)+[...'AMEDB'].map(k=>opt(k,groupNames[k],filter.group===k)).join(''))+
 choose('level','Niveau',levels.map((a,i)=>opt(i,a,filter.level===i)).join(''))+
 choose('status','État',Object.entries({'':'Tous les cas',s:'Favoris',w:'À revoir',n:'Non pratiqués',u:'Urgences',r:'Évaluation prioritaire'}).map(([k,v])=>opt(k,v,filter.status===k)).join(''))+
 '<button class="primary" data-act="shuffle" '+(!list.length?'disabled':'')+'>'+I('shuffle')+'Série de '+Math.min(5,list.length)+'</button></div><div class="sectiontitle"><h2>'+list.length+' cas</h2><button class="textlink" data-act="all">Réinitialiser les filtres</button></div><div class="cards">'+(list.map(smallCard).join('')||resetEmpty)+'</div>'
}
function casePage(id){
 const c=exercises[id]
 if(!c){jump('cas');return}
 if(!seq.includes(id))seq=exercises.map(a=>a.id)
 focusCase=id
 const order=shuffle([0,1,2]);answer=null
 const idx=seq.indexOf(id)
 app.innerHTML='<div class="sectiontitle"><a href="#cas">Tous les cas</a><span class="muted">Cas '+(idx+1)+' sur '+seq.length+'</span></div><article class="casepanel"><div class="caseleft"><div class="visualcase"><img alt="Exemple photographique indépendant" src="'+atlas[c.img][0]+'"><button class="blackglass" data-act="study" data-code="'+c.img+'">'+I('search')+'Examiner la photo</button></div><div class="photoText"><b>Photo de comparaison</b><p>Ce cliché provient d’un autre patient. Fondez votre décision sur la vignette. La gravité clinique ne se lit pas sur la photo seule.</p><details><summary>Qu’observez-vous ?</summary><p>'+atlas[c.img][1]+'</p>'+credit(c.img)+'</details></div></div><div class="quiz"><div class="apart">'+tag(c.level)+bookmark(id)+'</div><h1>'+c.title+'</h1><p class="vignette">'+c.q+'</p><h3>Quelle orientation privilégier ?</h3><div class="options">'+order.map(i=>'<button class="option" data-act="answer" data-id="'+i+'"><span class="radio"></span>'+c.choices[i]+'</button>').join('')+'</div><div id="explain" aria-live="polite"></div><div class="actions"><button class="quiet" data-act="prev" '+(!idx?'disabled':'')+'>Précédent</button><button class="primary" data-act="casenext" disabled>'+(idx===seq.length-1?'Voir le bilan':'Cas suivant')+'</button></div></div></article>'
}
function respond(i){
 if(answer!==null)return
 const c=exercises[focusCase],ok=i===0
 answer=i
 state.cases[c.id]={ok,attempts:(state.cases[c.id]?.attempts||0)+1}
 save()
 $$('.quiz .option').forEach(b=>{let val=+b.dataset.id
 b.disabled=true
 if(val===0)b.classList.add('right')
 if(val===i&&!ok)b.classList.add('incorrect')
 if(val===0||val===i)b.querySelector('span').outerHTML=I(val===0?'check':'close',18)})
 const box=$('#explain')
 box.innerHTML='<p class="severity">'+severity(c.id)+'</p><div class="feedback '+(ok?'good':'wrong')+'"><strong>'+(ok?'Bonne orientation':'À revoir')+'</strong>'+c.a+'</div>'+sourcePanel(caseRefs[c.group])
 $('[data-act="casenext"]').disabled=false
 if(box.getBoundingClientRect().bottom>innerHeight-50)box.scrollIntoView({block:'center',behavior:'smooth'})
}
const plain=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
function photoList(){return Object.keys(atlas).filter(k=>(!af||k[0]===af)&&plain(k+' '+groupNames[k[0]]+' '+atlas[k][1]).includes(plain(search)))}
function atlasPage(){
 app.innerHTML=pageTitle('Atlas photographique','80 planches cliniques. Agrandissez une vue, comparez deux images ou masquez les légendes pour vous entraîner.')+
 '<div class="filters"><button class="primary vision" data-act="vision">'+I('play',16)+'Quiz photo</button><button class="secondary" data-act="hunt">'+I('aim',17)+'Repérage</button><label class="search">'+I('search')+'<input id="search" aria-label="Rechercher un signe" placeholder="Rechercher un signe…"></label>'+
 choose('af','Catégorie',opt('','Toutes les catégories',!af)+Object.entries(groupNames).map(([k,v])=>opt(k,v,af===k)).join(''))+
 '<button class="secondary" data-act="hide">'+I('eye')+'<span>'+(state.hide?'Afficher':'Masquer')+' les légendes</span></button><button class="primary" data-act="pair">'+I('compare')+'<span id="pairlabel"></span></button></div><div id="gallery"></div>'
 $('#search').value=search;$('#search').oninput=e=>{search=e.target.value;gallery()};gallery()
}
function gallery(){
 let list=photoList()
 $('#pairlabel').textContent=isPair?'Annuler ('+compare.length+'/2)':'Comparer'
 $('#gallery').innerHTML=(isPair?'<div class="callout">Sélectionnez deux photos. '+(compare[0]?'Première vue retenue · '+compare[0]:'Vous pouvez changer de filtre entre les deux choix.')+'</div>':'')+'<p class="muted">'+list.length+' vue'+(list.length===1?'':'s')+'</p><div class="gallery">'+(list.map(k=>'<button data-act="view" data-code="'+k+'" class="tile '+(compare.includes(k)?'selected':'')+'">'+compactPhoto(k)+'<div class="caption"><strong>'+k+(state.hide?' · Observer':' · '+groupNames[k[0]])+'</strong>'+(!state.hide?'<p>'+atlas[k][1]+'</p>':'')+'</div></button>').join('')||resetEmpty)+'</div>'
}
function slide(k){
 let list=photoList();if(!list.includes(k))list=[k]
 photoIndex=list.indexOf(k);zoom=1
 show('<h2>Vue '+k+'</h2><div class="lens">'+modalImg(k)+'</div><div class="apart"><div class="flex"><button class="icon" data-act="zoomout" aria-label="Réduire">'+I('minus')+'</button><span id="zoom">100 %</span><button class="icon" data-act="zoomin" aria-label="Agrandir">'+I('plus')+'</button></div>'+(location.hash==='#atlas'?'<div class="flex"><button class="quiet" data-act="backphoto" '+(!photoIndex?'disabled':'')+'>Précédente</button><button class="quiet" data-act="nextphoto" '+(photoIndex>=list.length-1?'disabled':'')+'>Suivante</button></div>':'')+'</div><details '+(!state.hide||location.hash!=='#atlas'?'open':'')+'><summary>Lire l’observation</summary><b>'+groupNames[k[0]]+'</b><p>'+atlas[k][1]+'</p></details>'+credit(k),'wide')
}
function zoomPhoto(v){
 zoom=Math.max(1,Math.min(4,zoom+v))
 let box=$('.lens'),im=$('img',box),cx=(box.scrollLeft+box.clientWidth/2)/box.scrollWidth,cy=(box.scrollTop+box.clientHeight/2)/box.scrollHeight
 im.style.width=im.style.height=zoom*100+'%'
 box.scrollLeft=box.scrollWidth*cx-box.clientWidth/2
 box.scrollTop=box.scrollHeight*cy-box.clientHeight/2
 $('#zoom').textContent=zoom*100+' %'
}
function pair(k){
 if(compare.includes(k))compare=[];else compare.push(k)
 if(compare.length===2){
  show('<h2>Comparaison</h2><div class="method">'+compare.map(code=>'<div>'+modalImg(code)+'<h3>'+groupNames[code[0]]+'</h3><p>'+atlas[code][1]+'</p>'+credit(code)+'</div>').join('')+'</div><div class="callout">Comparez le calibre du conduit, la position du tympan, ses repères, sa transparence et son contenu. La mobilité nécessite un examen dynamique.</div>','wide')
  compare=[];isPair=false
 }
 gallery()
}
function progressPage(){
 const count=Object.keys(state.cases).length,score=Object.values(state.cases).filter(c=>c.ok).length
 app.innerHTML=pageTitle('Ma progression',disk?'Vos résultats sont enregistrés dans ce navigateur, sur cet appareil. Le dernier essai de chaque cas compte.':'Le stockage local est indisponible. Vos résultats seront perdus en quittant la page.')+
 '<div class="stats">'+[[count+'/50','Cas pratiqués'],[score,'Derniers essais réussis'],[count-score,'Cas à revoir'],[Object.keys(state.sim).length+'/4','Simulations terminées']].map(([a,b])=>'<div><h2>'+a+'</h2>'+b+'</div>').join('')+'</div><div class="resource"><h2>Par thème</h2>'+[...'AMEDB'].map(k=>{
 const l=exercises.filter(c=>c.group===k&&state.cases[c.id]?.ok)
 return '<div class="barline"><b>'+groupNames[k]+'</b><progress max="10" value="'+l.length+'"></progress><span>'+l.length+' / 10 réussis</span><button class="textlink" data-act="group" data-code="'+k+'">Pratiquer</button></div>'}).join('')+
 '<div class="flex"><button class="primary" data-act="review" '+(count===score?'disabled':'')+'>Revoir mes erreurs</button><button data-act="saved" class="secondary">Mes favoris ('+state.saved.length+')</button></div></div>'+huntProgress()+'<div class="resource"><h2>Simulations</h2>'+['ag','ad','bg','bd'].map(k=>'<div class="apart"><span>'+(k[0]==='a'?'Adulte':'Nourrisson')+' · oreille '+(k[1]==='d'?'droite':'gauche')+'</span><button class="textlink" data-act="version" data-code="'+k+'">'+(state.sim[k]?'Validé · refaire':'Commencer')+'</button></div>').join('')+'</div><button class="quiet" data-act="clear">Effacer mes résultats sur cet appareil</button>'
}
function resources(){
 app.innerHTML=pageTitle('Ressources','Aide à l’apprentissage pour les pharmaciens du Québec. Aucun renseignement sur un patient réel ne doit être saisi.')+
 '<div class="resource"><h2>Outils de consultation</h2><div class="flex"><button class="primary" data-act="method">Technique en photos</button><a class="secondary" href="fiche.pdf" target="_blank">Aide-mémoire · PDF</a><a class="secondary" href="guide.pdf" target="_blank">Guide illustré · PDF</a></div></div>'+
 '<div class="resource red"><h2>Quand orienter sans délai</h2><ul><li><b>Urgence hospitalière</b> en cas de tuméfaction rétroauriculaire douloureuse, pavillon décollé avec fièvre, paralysie faciale nouvelle, état toxique ou signes neurologiques. Activer le 911 si nécessaire.</li><li>Nourrisson de 90 jours ou moins avec température rectale ≥ 38 °C, même si le tympan paraît rouge. Évaluation hospitalière urgente.</li><li>Douleur profonde ou disproportionnée avec granulations, surtout en cas de diabète ou d’immunodépression. Suspecter une otite externe nécrosante et orienter à l’urgence.</li><li>Surdité soudaine inexpliquée, même avec un tympan normal. Évaluation ORL le jour même ou urgence si accès impossible.</li><li>Vertige ou perte auditive après la plongée. Urgence, sans manœuvre de pression. Appeler le 911 et joindre le Centre de médecine de plongée du Québec au <b>1 888 835-7121</b>.</li></ul>'+sourcePanel([1,18,26,27,29,30,40,41])+'</div>'+
 '<div class="resource"><h2>Utilisation et limites</h2><p>Formation indépendante non accréditée, sans validation clinique externe. Le simulateur enseigne une direction et des repères. Il ne reproduit ni la résistance du conduit ni la profondeur d’insertion. Pratiquez sous supervision avant tout examen réel.</p><p>Les décisions thérapeutiques évoquées dans les corrigés résument les guides cliniques. Elles ne confèrent aucune autorisation de diagnostic ou de prescription. Vérifiez votre champ d’exercice, vos compétences, les conditions en vigueur et vos protocoles locaux.</p><p>Les vignettes sont fictives. Les niveaux indiquent la difficulté de l’exercice, indépendamment de la gravité clinique. Les deux modèles externes sont des illustrations générées. Les 80 planches de l’atlas sont des photographies publiées, dont certaines présentent plusieurs vues ou le suivi d’un même patient. Les légendes décrivent la source et les constatations visibles.</p><p>Usage pédagogique non commercial. Conserver les crédits et liens de licence sur chaque vue agrandie. Ne pas modifier les planches ND ni retirer les filigranes. Voir les <a href="https://dermnetnz.org/image-licence" target="_blank">conditions de DermNet</a>.</p></div><div class="resource"><h2>Références</h2><p>Recherche documentaire du 21 décembre 2026. Consulter les versions courantes avant toute décision clinique.</p>'+sources.map((s,i)=>'<details><summary>'+s.title+'</summary><p>'+s.note+'</p><a class="textlink" target="_blank" rel="noopener" href="'+s.url+'">Consulter la source</a></details>').join('')+'</div>'
}
function render(){
 stopDemo();restEar();lastVisual=''
 if(modal.open)modal.close()
 sim.large=false;document.body.classList.remove('large');header()
 const [page,id]=location.hash.slice(1).split('/')
 if(page==='cas'&&id!==undefined)casePage(Number(id))
 else ({atlas:atlasPage,cas:casesPage,progres:progressPage,ressources:resources}[page]||simulation)()
 window.scrollTo(0,0)
}
function largeMode(){sim.large=!sim.large;document.body.classList.toggle('large',sim.large);$('.trainer').scrollTop=0}
window.addEventListener('hashchange',render)
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open){if(demo)redraw();else if(sim.large)largeMode()}})
modal.onclick=e=>{if(e.target===modal&&e.offsetX<0)modal.close()}
document.onchange=e=>{
 const t=e.target
 if(t.name==='af'){af=t.value;gallery()}
 else if(['level','group','status'].includes(t.name)){filter[t.name]=t.name==='level'?+t.value:t.value;casesPage()}
}
document.onclick=e=>{
 const b=e.target.closest('[data-go],[data-act]');if(!b)return
 if(b.dataset.go){if(modal.open)modal.close();jump(b.dataset.go);return}
 const {act,code}=b.dataset,i=Number(b.dataset.id)
 switch(act){
 case 'handPhoto':pauseDemo();technique();break
 case 'demo':startDemo();break
 case 'practice':redraw();$('.option,.lesson .primary')?.focus({preventScroll:true});break
 case 'toggleDemo':if(demo.playing)pauseDemo();else playDemo();break
 case 'speed':playRate=playRate===1?.5:1;b.textContent=speedText();break
 case 'restart':demo.t=0;drawDemo();playDemo();break
 case 'beat':pauseDemo();demo.t=i*4000+3000;drawDemo();break
 case 'revisit':if(i<sim.step){sim.step=i;cleanStep();redraw()}break
 case 'hunt':startHunt();break
 case 'huntNext':nextHunt();break
 case 'huntReveal':markHunt(null);break
 case 'huntRepeat':startHunt(true);break
 case 'vision':startQuiz();break
 case 'photoreply':photoReply(i);break
 case 'photoNext':trial++;quizPhoto();break
 case 'close':modal.close();break
 case 'switch':modal.close();sim.baby=!sim.baby;resetSim();break
 case 'patient':if(sim.baby!==!!i){sim.baby=!!i;resetSim()}break
 case 'option':chooseOpt(i);break
 case 'hint':sim.hint=!sim.hint;redraw();break
 case 'validate':validate();break
 case 'assist':sim.pos=[mirror(40),48];sim.feedback=null;redraw();break
 case 'labels':sim.labels=!sim.labels;redraw();break
 case 'repere':show('<div class="overline">Repère anatomique</div><h2>'+labelText[i][0]+'</h2><p>'+labelText[i][1]+'</p><button class="primary" data-act="close">Revenir à l’oreille</button>');break
 case 'redo':cleanStep();redraw();break
 case 'large':largeMode();break
 case 'side':sim.right=!sim.right;cleanStep();redraw();break
 case 'safety':if(demo)pauseDemo();safety();break
 case 'method':if(demo)pauseDemo();technique();break
 case 'inspect':slide(sim.right?'N01':'N02');break
 case 'mark':state.saved=state.saved.includes(i)?state.saved.filter(x=>x!==i):[...state.saved,i];save();b.outerHTML=bookmark(i);if(location.hash==='#cas'&&filter.status==='s')casesPage();toast(state.saved.includes(i)?'Cas ajouté aux favoris':'Cas retiré des favoris');break
 case 'all':filter={group:'',level:0,status:''};search='';af='';render();break
 case 'shuffle':seq=shuffle(seq).slice(0,5);jump('cas/'+seq[0]);break
 case 'answer':respond(i);break
 case 'prev':jump('cas/'+seq[seq.indexOf(focusCase)-1]);break
 case 'casenext':{const next=seq[seq.indexOf(focusCase)+1];if(next===undefined)jump('progres');else jump('cas/'+next);break}
 case 'study':slide(code);break
 case 'view':if(isPair)pair(code);else slide(code);break
 case 'hide':state.hide=!state.hide;save();atlasPage();break
 case 'pair':compare=[];isPair=!isPair;gallery();break
 case 'nextphoto':slide(photoList()[photoIndex+1]);break
 case 'backphoto':slide(photoList()[photoIndex-1]);break
 case 'zoomout':zoomPhoto(-.5);break
 case 'zoomin':zoomPhoto(.5);break
 case 'review':caseFilter('w');break
 case 'saved':caseFilter('s');break
 case 'group':caseFilter('',code);break
 case 'version':sim.right=code[1]==='d';sim.baby=code[0]==='b';sim.step=0;cleanStep();jump('simulateur');break
 case 'clear':show('<h2>Effacer votre progression ?</h2><p>Les résultats et favoris enregistrés sur cet appareil seront supprimés.</p><div class="flex"><button class="secondary" data-act="close">Annuler</button><button class="primary" data-act="confirm">Effacer</button></div>');break
 case 'confirm':state={cases:{},saved:[],sim:{}};sim.step=0;cleanStep();save();modal.close();progressPage();break
 }
}
function caseFilter(status,group=''){filter={status,group,level:0};jump('cas')}
render()
