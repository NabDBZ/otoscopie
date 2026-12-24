// Les coordonnées sont relatives aux photos intégrales, sans recadrage.
// Chaque ellipse décrit une zone approximative pour le retour pédagogique.
const gFinds=[
 [1,'la surface amygdalienne à gauche de l’image',[[26.7,65,10.3,12.4]],'La surface est délimitée par les piliers. Remarquez les petites cryptes.'],
 [1,'la surface amygdalienne à droite de l’image',[[71.2,66,10,13.5]],'Comparer la taille et l’aspect des deux côtés. Lors du prélèvement, les deux côtés comptent.'],
 [1,'la paroi postérieure du pharynx',[[50,72.2,9.1,6.2],[42,64.6,4,6.5],[57.8,63.8,3.1,6.3]],'Le fond se voit entre les amygdales et sous la luette. Éviter de toucher la luette ou la langue en y accédant.'],
 [0,'la luette',[[38.3,46.6,4.8,5.5]],'Elle pend du voile du palais. On observe sa position, on évite son contact pendant le test.'],
 [0,'la paroi postérieure chez cet enfant',[[36.2,57.7,12.6,6.2]],'La langue cache la partie inférieure. Ne pas chercher à prélever à l’aveugle.'],
 [0,'la langue',[[42,74,19,8.9]],'C’est une surface à éviter à l’entrée et au retrait de l’écouvillon.'],
 [3,'un secteur avec de petits points rouges au palais',[[42.9,27,17,12],[65,32,10,9]],'Ces pétéchies palatines peuvent accompagner le SGA ou une mononucléose. Elles ne sont pas un diagnostic.'],
 [8,'un des deux exsudats amygdaliens',[[38.6,42,8.2,11.1],[58.4,42,9.1,11.1]],'Il s’agit ici d’une mononucléose. La quantité d’exsudat ne permet pas de décider qu’un antibiotique est indiqué.'],
 [10,'une des petites lésions pâles du voile ou de la luette',[[48,24,3.9,9],[53.4,36,4,4],[47.2,34.2,3.5,3.5],[58,33,3,3],[37.3,38,2,3]],'Ces ulcérations sont décrites dans l’herpangine. Vérifier que l’enfant boit et urine.'],
 [13,'le dépôt isolé dans une crypte',[[33.6,43,4.3,3.5]],'Le dépôt localisé est un tonsillolithe. Ne pas chercher à le déloger avec un instrument.']
]
let gFindIndex,gFindHits
function gFind(n=0){
 if(n===0)gFindHits=0
 gFindIndex=n
 if(n>=gFinds.length)return show(`<h2>Repérage terminé</h2><p>${gFindHits} / ${n} repères trouvés sans révéler la correction. Les limites des cibles sont approximatives.</p>${gBtn('locate','Recommencer','primary')} ${gNav('/cas','Passer aux cas','secondary')}`)
 const [id,label,areas,note]=gFinds[n],p=gPhotos[id]
 show(`<div class="gLocate"><small>REPÉRAGE · ${n+1} / ${gFinds.length}</small><h2>Repérez ${label}</h2>
 <div class="gImageMat"><div class="gImage" tabindex="0" role="application" aria-label="Sur la photo, déplacer la mire avec les flèches, valider avec Entrée"><img draggable="false" src="gorge/photos/${p.file}" alt="Photographie de gorge pour le repérage"><i class="gCursor"></i></div></div>
 <p id="gFindTip" role="status">Touchez la photo ou déplacez la mire avec les flèches et validez avec Entrée. Les cibles sont approximatives.</p>
 <div class="gRow" id="gFindActions">${gBtn('solution','Montrer la réponse','secondary')}</div>
 <figcaption><a target="_blank" rel="noopener" href="${p.url}">${p.credit}</a> · <a target="_blank" rel="noopener" href="${p.licenseUrl}">${p.license}</a> · Repères pédagogiques superposés</figcaption></div>`,'wide')
 const frame=$('.gImage',modal),tip=$('#gFindTip'),cursor=$('.gCursor',frame)
 let x=50,y=50,done=false
 function place(){
  cursor.style.left=x+'%';cursor.style.top=y+'%';cursor.hidden=false
 }
 function answer(reveal){
  if(done)return
  const yes=areas.some(([cx,cy,w,h])=>((x-cx)/w)**2+((y-cy)/h)**2<=1)
  if(!yes&&!reveal){tip.textContent='Ce point est hors des zones retenues. Réessayez ou affichez le repère.';return}
  done=true
  if(!reveal)gFindHits++
  cursor.hidden=true
  frame.insertAdjacentHTML('beforeend',areas.map(([cx,cy,w,h])=>`<span class="gTargetPhoto" style="left:${cx-w}%;top:${cy-h}%;width:${w*2}%;height:${h*2}%"></span>`).join(''))
  tip.innerHTML='<b>'+(reveal?'Repère proposé. ':'Bien repéré. ')+'</b>'+note
  $('#gFindActions').innerHTML=gBtn('nextSpot',n===9?'Voir mon bilan':'Repère suivant →','primary')
  $('[data-g="nextSpot"]').focus({preventScroll:true})
 }
 frame.onclick=e=>{
  if(done)return
  const r=frame.getBoundingClientRect()
  x=100*(e.clientX-r.left)/r.width;y=100*(e.clientY-r.top)/r.height;place();answer(false)
 }
 frame.onkeydown=e=>{
  if(done)return
  if(e.key==='Enter'||e.key===' '){e.preventDefault();answer(false);return}
  const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
  if(!d)return
  e.preventDefault();x=Math.min(100,Math.max(0,x+d[0]*2));y=Math.min(100,Math.max(0,y+d[1]*2));place()
 }
 $('[data-g="solution"]').onclick=()=>answer(true)
 frame.focus({preventScroll:true})
}
