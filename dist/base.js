const shapes={
ear:'M4 10a8 8 0 1 1 16 0c0 5-5 6-6 9a4 4 0 0 1-8-1 M8 10a4 4 0 1 1 8 0c0 3-4 4-4 6 M8 11q4-2 4 1',
case:'M9 5H5a1 1 0 0 0-1 1v15h16V6a1 1 0 0 0-1-1h-4 M9 3h6v4H9z M9 14h6m-3-3v6',
photo:'M5 3h15q1 0 1 1v13q0 1-1 1H6q-1 0-1-1zM5 15l5-5 4 4 3-3 4 4M2 7v14h15 M16 7a1 1 0 1 0 2 0a1 1 0 1 0-2 0',
book:'M12 6q-4-3-10-2v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
person:'M16 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0M4.5 21v-2a7.5 5 0 0 1 15 0v2',
baby:'M21 11c2 0 2 5 0 5-4 8-14 8-18 0-2 0-2-5 0-5a9 9 0 0 1 18 0M9 11v1m6-1v1m-5 4q2 2 4 0M12 3q4 3 0 4',
reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
expand:'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5',
check:'M4 13l5 5L20 6',close:'M5 5l14 14M19 5 5 19',down:'M6 9l6 6 6-6',clock:'M12 3a9 9 0 1 0 .01 0M12 7v5l4 2',
bookmark:'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4z',bulb:'M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9H9ZM10 21h4',
pin:'M21 12A9 9 0 1 1 3 12a9 9 0 0 1 18 0ZM12 1v5m0 12v5M1 12h5m12 0h5M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
hand:'M8 12V4a1.65 1.65 0 0 1 3.3 0v7-5a1.65 1.65 0 0 1 3.3 0v5-4a1.65 1.65 0 0 1 3.3 0v5-2a1.65 1.65 0 0 1 3.3 0v5a7 7 0 0 1-7 7h-1q-4 0-6-3l-4-6c-1-2 1-3 2.5-2l2.3 2',
move:'M12 2v20m-4-4 4 4 4-4M8 6l4-4 4 4M2 12h20M6 8l-4 4 4 4m12-8 4 4-4 4',
eye:'M2 12Q12-4 22 12Q12 28 2 12ZM9 12a3 3 0 1 1 6 0a3 3 0 1 1-6 0',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
plus:'M4 12h16M12 4v16',minus:'M4 12h16',search:'M18 10A8 8 0 1 1 2 10a8 8 0 1 1 16 0Zm-2 6 6 6',
info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v6m0-10v.5',compare:'M2 5h8v14H2zM14 5h8v14h-8z',
bars:'M5 19V9M12 19V4m7 15v-6',shuffle:'M3 5h3q3 0 6 7t6 7h3M3 19h3q2 0 4-3m4-8q2-3 4-3h3M18 2l3 3-3 3m0 8 3 3-3 3',
play:'M6 4l13 8-13 8z',shield:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM9 12l2 2 4-5'
}
const I=(k,w=20)=>'<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+shapes[k]+'"/></svg>'
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>Array.from(e.querySelectorAll(s))
const app=$('#app'),modal=$('#modal')
const groupNames={N:'Tympan normal',A:'Otite moyenne aiguë',M:'Épanchement',E:'Otite externe',D:'Dermatite et allergie',B:'Barotraumatisme',X:'Autres diagnostics'}
const levels=['Tous les niveaux','Débutant','Intermédiaire','Avancé']
const tag=(n)=>'<span class="tag l'+n+'">'+levels[n]+'</span>'
const storage='otopratique-v1'
let state={cases:{},saved:[],sim:{},photos:[]},disk=true,timer
try{Object.assign(state,JSON.parse(localStorage.getItem(storage)||'{}'))}catch{disk=false}
function save(){try{localStorage.setItem(storage,JSON.stringify(state))}catch{disk=false}header()}
function jump(to){if(location.hash==='#'+to)render();else location.hash=to}
function toast(s){const t=$('#toast');t.textContent=s;t.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('show'),3000)}
function show(content,cls=''){modal.className=cls;modal.innerHTML='<button class="close icon" aria-label="Fermer" data-act="close">'+I('close')+'</button>'+content;if(!modal.open)modal.showModal();modal.scrollTop=0}
function modalImg(id){return '<img class="previewPic" alt="Vue clinique '+id+'" src="'+atlas[id][0]+'">'}
function credit(id){const [,cap,url,name,lic]=atlas[id];return '<div class="credit"><a href="'+url+'" target="_blank" rel="noopener">'+name+'</a> · <a target="_blank" rel="noopener" href="'+lic+'">Licence</a></div>'}
function compactPhoto(id){return '<img loading="lazy" alt="" src="'+atlas[id][0]+'">'}
function pageTitle(title,desc=''){return '<div class="heading"><h1>'+title+'</h1></div>'+(desc?'<p class="lede">'+desc+'</p>':'')}
function links(indices){return indices.map(n=>'<a class="ref" href="'+sources[n-1].url+'" rel="noopener" target="_blank">'+sources[n-1].title+'</a>').join('')}
function sourcePanel(ns){return '<details><summary>Références cliniques</summary>'+links(ns)+'</details>'}
function headControls(){return '<button class="icon glass" title="Recommencer cette étape" aria-label="Recommencer cette étape" data-act="redo">'+I('reset')+'</button><button class="icon glass" aria-label="Agrandir la vue" title="Agrandir la vue" data-act="large">'+I('expand')+'</button>'}
const keyForSim=()=>[sim.baby?'b':'a',sim.right?'d':'g'].join('')
function header(){
 const key=(location.hash.slice(1)||'simulateur').split('/')[0]
 const throat=key==='gorge'
 document.body.classList.toggle('throat',throat)
 const clinic=Object.hasOwn(rxLibrary,key)
 document.body.classList.toggle('clinic',clinic)
 const active=clinic||throat?key:'simulateur'
 $$('.modules a').forEach(el=>el.setAttribute('aria-current',String(el.hash==='#'+active)))
 if(clinic)return rxHeader(key)
 $('.progress').dataset.go=throat?'gorge/progres':'progres'
 $('footer button').dataset.go=throat?'gorge/ressources':'ressources'
 document.title='OtoPratique · '+(throat?'Gorge et test du streptocoque A':'Simulateur d’otoscopie')
 if(throat)return gHeader()
 $('nav').innerHTML=[['simulateur','ear','Simulateur'],['cas','case','Cas cliniques'],['atlas','photo','Atlas photo'],['ressources','book','Ressources']].map(([link,ic,label])=>'<a href="#'+link+'" '+(link===key?'aria-current="page"':'')+'>'+I(ic,19)+label+'</a>').join('')
 const n=Object.keys(state.cases).length
 $('.progress').innerHTML='<span class="ring" style="--v:'+n*2+'%">'+I('bars',16)+'</span><span>Ma progression<small>'+n+' / 50 cas</small></span>'
 $('.progress').ariaLabel='Ma progression, '+n+' cas sur 50'
}
const smallCard=(c)=>'<article class="card"><button class="access" data-go="cas/'+c.id+'" aria-label="Pratiquer le cas · '+visitTitle(c)+'"></button><div class="thumb">'+visitPortrait(c.id,false)+'</div><div class="ctext">'+tag(c.level)+'<h3>'+visitTitle(c)+'</h3><div class="muted">'+c.age+' <span>·</span> '+(state.cases[c.id]?(state.cases[c.id].ok?'Réussi':'À revoir'):(''+(1+c.level)+' min'))+'</div></div>'+bookmark(c.id)+'</article>'
function bookmark(i){let on=state.saved.includes(i);return '<button data-act="mark" data-id="'+i+'" aria-pressed="'+on+'" title="'+(on?'Retirer des favoris':'Ajouter aux favoris')+'" class="mark icon '+(on?'on':'')+'" aria-label="Favori">'+I('bookmark',19)+'</button>'}
function featured(){return '<div class="sectiontitle"><h2>Cas à pratiquer</h2><a href="#cas">Voir les 50 cas</a></div><div class="cards">'+[20,2,46].map(i=>smallCard(exercises[i])).join('')+'</div>'}
