// Planches supplémentaires du viseur. Les fichiers source restent intacts.
const lensExtras={
 V38:["references/V38.jpg","Panneau B, otite externe bactérienne avec dépôts blanchâtres. Les autres vues illustrent les diagnostics différentiels. Le viseur présente la vue en lumière blanche.","https://pmc.ncbi.nlm.nih.gov/articles/PMC9988719/#Fig3","Federica Pollastri, Luca Giovanni Locatello, Chiara Bruno, Giandomenico Maggiore, Oreste Gallo, Rudi Pecci et Beatrice Giannoni, Otoendoscopy in the era of narrow-band imaging: a pictorial review, fig. 3, 2022 (publication en ligne) · CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"],
 "V06": [
  "references/V06.jpg",
  "Tube de tympanostomie blanc, sécrétion mucopurulente adjacente, en avant du tube, et tympan très rouge. L’auteur décrit une myringite granuleuse associée à une otite moyenne. L’image ne montre pas du liquide traversant la lumière du tube.",
  "https://www.cmdlteditorial.org/pdfs/Atlas-de-Otoscopia.pdf#page=111",
  "Juan Lorenzo Emmanuelli Chiossone, Atlas de Otoscopia, CMDLT, 2022, p. 104 · CC BY-NC 4.0",
  "https://creativecommons.org/licenses/by-nc/4.0/"
 ],
 "V05": [
  "references/V05.jpg",
  "Perforations après une otite moyenne aiguë, panneau E, vue en lumière blanche. Repérer l’ouverture sombre en bas et la seconde plus petite à sa gauche. L’image fixe ne démontre pas de jet de pus.",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC9988719/#Fig1",
  "Federica Pollastri, Luca Giovanni Locatello, Chiara Bruno, Giandomenico Maggiore, Oreste Gallo, Rudi Pecci et Beatrice Giannoni, Otoendoscopy in the era of narrow-band imaging: a pictorial review, fig. 1E, 2022 · CC BY 4.0",
  "https://creativecommons.org/licenses/by/4.0/"
 ],
 "V08": [
  "references/V08.jpg",
  "Inspection externe. Tuméfaction érythémateuse rétroauriculaire avec décollement du pavillon. Mastoïdite avec abcès sous-périosté dans la source. Cette image ne montre pas le tympan.",
  "https://commons.wikimedia.org/wiki/File:Mastoiditis1.jpg",
  "B. Welleschik, Mastoiditis1, Wikimedia Commons · CC BY-SA 2.5",
  "https://creativecommons.org/licenses/by-sa/2.5/"
 ],
 "V39": [
  "references/V39.jpg",
  "Inspection externe. Lésion de l’anthélix gauche avec croûte sombre. La persistance doit être recherchée à l’anamnèse. Le carcinome épidermoïde rapporté dans la publication ne peut pas être affirmé à partir de l’image seule.",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC4573886/figure/fig1/",
  "Stephanie Nemir, Lindsey Hunter-Ellul, Vlad Codrea et Richard Wagner, Case Reports in Dermatological Medicine, 2015, fig. 1 · CC BY 3.0",
  "https://creativecommons.org/licenses/by/3.0/"
 ],
 "V00": [
  "references/V00.jpg",
  "Rougeur focale près du manche du marteau sur une image classée normale dans la base.",
  "https://doi.org/10.6084/m9.figshare.33127385.v1",
  "Z. U. Rehman, OtitisMediaKPJ, 2026, NORMAL/Processed_11325.35.jpg · CC BY 4.0",
  "https://creativecommons.org/licenses/by/4.0/"
 ]
}

// Point d’intérêt et centre du champ en % de la vue retenue. Le dernier
// tableau facultatif isole un seul panneau, y compris lors du balayage.
const lensLandmarks={
 V38:[39,55,'Dépôts sur le bord du conduit',50,50,[2,414,487,391]],
 V00:[45,39,'Vaisseaux près du marteau',42,50],
 V05:[56,80,'Bord de l’ouverture inférieure',50,59,[1020,2,510,542]],
 V06:[61,69,'Tube blanc et sécrétion adjacente'],
 V08:[61,45,'Tuméfaction rétroauriculaire'],
 V39:[43,38,'Croûte sur l’anthélix'],
 N01:[68,50,'Manche du marteau',61,52],
 N02:[31,48,'Reflet lumineux',42,50],
 N03:[63,43,'Relief du marteau'],
 N04:[33,40,'Relief du marteau'],
 A01:[35,42,'Zone convexe blanchâtre',46,50],
 A02:[54,67,'Vaisseaux en éventail',43,50],
 A03:[60,67,'Contour du relief localisé'],
 A04:[43,59,'Opacité et perte des repères'],
 A08:[55,27,'Rougeur supérieure'],
 X01:[30,41,'Matière brune obstructive',45,50],
 X03:[43,31,'Amas blanchâtres ponctués'],
 X06:[67,67,'Bord de l’anneau blanc',57,51],
 X07:[52,73,'Creux central'],
 X11:[71,26,'Débris au bord supérieur',56,47],
 M01:[62,58,'Ménisque oblique'],
 M02:[58,65,'Contour arrondi d’une bulle'],
 M03:[32,40,'Bulles sous le tympan'],
 M04:[27,34,'Bulles dans la zone ambrée',43,50],
 M05:[46,61,'Teinte ambrée sous le marteau'],
 M07:[42,36,'Reliefs et rétraction'],
 E02:[27,24,'Rougeur de la paroi supérieure'],
 E03:[74,49,'Dépôts sur la paroi'],
 E04:[77,51,'Squames parmi les poils'],
 E05:[36,24,'Dépôts jaunâtres'],
 E06:[63,44,'Lumière partiellement masquée'],
 E08:[28,64,'Saillie arrondie'],
 E10:[36,49,'Passage très étroit'],
 E11:[44,47,'Œdème à l’entrée du conduit'],
 E12:[38,62,'Suintement et croûtes'],
 E14:[52,68,'Reliefs rouges du plancher'],
 D01:[42,34,'Squames blanchâtres'],
 D03:[55,63,'Peau de la conque',54,61],
 D09:[52,51,'Bord de la plaque cutanée',60,48],
 D10:[52,76,'Œdème et érosions du lobe'],
 B01:[33,49,'Trait rouge le long du marteau'],
 B04:[42,77,'Croissant violacé inférieur'],
 B08:[27,66,'Ouverture sombre à bord clair',43,52],
 B09:[47,60,'Teinte violacée',49,48],
 B10:[46,61,'Bord irrégulier de l’ouverture']
}
// Une entrée par consultation, même lorsque deux situations partagent un
// signe. Les variantes G et D sont des exemples indépendants, sans miroir.
const lensCases=[
 ['V00','Une rougeur isolée ne renseigne ni sur la mobilité ni sur la présence de liquide.'],
 ['A03','Observez le relief localisé. L’évaluation de la mobilité provient du dossier.'],
 ['A01','Deux exemples indépendants de bombement. Les images ne constituent pas une paire clinique.', 'A02'],
 ['A02','La teinte dépend aussi de l’éclairage. La mobilité est rapportée dans le cas.'],
 ['A04','L’opacité efface les repères. La gravité s’apprécie aussi avec la fièvre et la douleur.'],
 ['V05','Figure 1E, en lumière blanche. Deux orifices sont visibles. L’écoulement est rapporté dans le cas.'],
 ['V06','Le liquide jouxte le tube. Une image fixe ne permet pas de suivre son trajet.'],
 ['X01','L’obstacle cache le tympan à toutes les inclinaisons.'],
 ['V08','Inspection externe après orientation. Aucun examen du conduit n’est nécessaire.'],
 ['A08','Exemple de rougeur après orientation. La fièvre du très jeune nourrisson prime sur l’aspect local.'],
 ['M01','Suivez le bord du liquide. Le sens de la pente varie avec la position.'],
 ['M02','Suivez les contours arrondis. La mobilité est une donnée du bilan.'],
 ['X07','Exemple de rétraction focale. La pression est mesurée séparément.'],
 ['M05','La teinte et le relief complètent les résultats du test transmis.'],
 ['X06','Le tube est visible, avec un début d’extrusion dans la source. Sa perméabilité ne se juge pas sur cette image.'],
 ['X01','Le tympan reste invisible. Vérifiez aussi le volume mesuré et la position de la sonde.'],
 ['M02','Deux exemples indépendants de bulles dans le liquide.','M03'],
 ['M05','Deux exemples indépendants. La durée et la perte auditive sont documentées dans le cas.','M07'],
 ['X11','Le fond de la poche reste invisible. Ne cherchez pas à l’explorer avec un instrument.'],
 ['M04','La couleur et les petites bulles illustrent le liquide. Sa cause reste à rechercher.'],
 ['E02','Le conduit reste ouvert. La sensibilité du tragus est rapportée dans le cas.'],
 ['E06','La vue est partielle. Ne répétez pas une mobilisation déjà douloureuse.'],
 ['E10','Le cliché montre un passage très étroit. Dans le cas, il est fermé. Aucune insertion.'],
 ['E03','Deux clichés indépendants illustrent la paroi inflammatoire et le tube, séparément.',null,'X06'],
 ['E05','La couleur des dépôts ne permet pas de déterminer le germe.'],
 ['X03','La source signale aussi une perforation. L’intégrité du tympan reste incertaine dans ce cas.'],
 ['E08','Exemple de relief localisé à l’entrée. L’aspect seul ne précise pas sa nature.'],
 ['E14','Granulations chroniques dans la source. La douleur et le terrain déterminent l’urgence du cas.'],
 ['E11','L’œdème du méat et du pavillon est visible. L’extension à la joue est rapportée dans le cas.'],
 ['E12','Le cliché montre le suintement au méat. La faiblesse faciale est signalée dans le cas.'],
 ['N03','Le conduit est dégagé. Examinez aussi les lobes sur la photo externe de comparaison.','N04'],
 ['D09','Une seule vue de référence pour les deux côtés. Vérifiez la distribution de la plaque.'],
 ['D01','Deux exemples indépendants de desquamation du conduit.','E04'],
 ['D03','Une seule conque illustrée. Examinez aussi les autres zones décrites dans le cas.'],
 ['D01','Exemple de peau squameuse. La photo ne désigne aucun matériau responsable.'],
 ['D01','Exemple de desquamation du conduit. Consultez aussi la photo externe du pavillon.'],
 ['D10','Œdème important après port d’un casque dans la source. Le déclencheur diffère dans la vignette.'],
 ['X07','La rétraction focale illustrée est plus profonde que celle du cas. Les symptômes nasaux orientent la suite.'],
 ['V38','Panneau B en lumière blanche. La présence de pus est rapportée dans le cas.'],
 ['V39','Lésion cutanée à examiner sans contact. Sa nature ne peut être établie sur photo.'],
 ['N01','Repérez le manche du marteau et le reflet. L’angle influence leur visibilité.','N02'],
 ['X07','Exemple de rétraction focale plus marquée que dans le cas. La photo ne précise pas la cause.'],
 ['B01','Petit saignement après une plongée dans la source. Le scénario en caisson est fictif.'],
 ['B04','Suivez la coloration périphérique sans la confondre avec une ouverture.'],
 ['B09','Le cliché illustre la teinte violacée après un accouchement. Dans le cas, les symptômes suivent un vol.'],
 ['B08','Ouverture de petite taille dans une zone largement ecchymotique. Aucune pression.'],
 ['N03','Une apparence rassurante ne permet pas d’exclure une atteinte de l’oreille interne.'],
 ['N01','Deux vues d’aspect normal. Elles ne permettent pas d’exclure un accident de plongée.','N02'],
 ['B10','Exemple de déchirure traumatique. La forme ne permet pas de déduire le mécanisme.'],
 ['B09','Cliché comparatif après transfert, pris après un accouchement. Il illustre la teinte rapportée, sans montrer la fuite. Aucun examen local.']
]
const lensSources={...atlas,...lensExtras}
const extraExternal={30:'D13',35:'D15'}

const lensSizes={V38:[2029,1646],"V00":[866,866],"V05":[2029,1646],"V06":[512,340],"V08":[1200,1433],"V39":[573,750],"N01":[346,219],"N02":[346,229],"N03":[882,882],"N04":[1018,1018],"A01":[512,340],"A02":[512,340],"A03":[872,872],"A04":[342,342],"A08":[838,838],"X01":[512,340],"X03":[512,340],"X06":[512,340],"X07":[512,340],"X11":[512,340],"M01":[860,860],"M02":[868,868],"M03":[512,340],"M04":[512,340],"M05":[498,498],"M07":[512,340],"E02":[500,500],"E03":[500,500],"E04":[500,500],"E05":[500,500],"E06":[500,500],"E08":[500,500],"E10":[500,500],"E11":[3648,2736],"E12":[2679,3439],"E14":[512,340],"D01":[512,340],"D03":[340,435],"D09":[661,818],"D10":[661,824],"B01":[165,161],"B04":[512,340],"B08":[512,340],"B09":[257,228],"B10":[512,340]}

function clinicalPhoto(id,side,secondary=false){
 const [primary,note,left,other]=lensCases[id]
 const code=(secondary&&other)||(side==='G'&&left)||primary
 const [w,h]=lensSizes[code]
 const [px,py,label,u=50,v=50,crop=[0,0,w,h]]=lensLandmarks[code]
 const [ox,oy,cw,ch]=crop,small=Math.min(cw,ch),sx=cw/small,sy=ch/small
 const dx=(px-u)*sx/100,dy=(py-v)*sy/100
 const range=Math.max(code==='B09'?.228:.318,Math.hypot(dx,dy)+.032)
 const target=[dx/range,dy/range,label]
 const [src]=lensSources[code]
 // Garder tous les angles dans le même panneau et le même rapport d’aspect.
 const layer=`<div class="vl-real" hidden><div class="vl-aperture">
  <div class="vl-film" style="width:${sx*100}%;height:${sy*100}%">
   <img alt="" draggable="false" src="${src}" style="width:${100*w/cw}%;height:${100*h/ch}%;left:${-100*ox/cw}%;top:${-100*oy/ch}%">
  </div></div></div>`
 return {code,src,layer,note,other,w,h,crop,sx,sy,range,target,u:u/100,v:v/100}
}
function clinicalCredit(code){
 const [, , url,by,lic]=lensSources[code]
 return `<div class="credit"><a href="${url}" target="_blank" rel="noopener">${by}</a> · <a target="_blank" rel="noopener" href="${lic}">Licence</a></div>`
}
function photographicField(id,mode){
 if(mode==='schema')return exteriorCase(id)?'Schéma externe':'Schéma'
 if(id===49)return 'Cliché du dossier après transfert'
 if(exteriorCase(id))return 'Photo externe'
 if(limitCase(id))return 'Photo · champ limité'
 if(mode==='second')return 'Photo complémentaire'
 return 'Photo clinique'
}
// Coordonnées de la mire dans le cliché. Le cône et le diaphragme se
// déplacent séparément du plan photographique. Aucun pixel n’est synthétisé.
// Limiter la dérive en périphérie et inverser la même projection pour
// les commandes « Cibler » et « Cliché entier », y compris en traction partielle.
const driftGain=(x,y)=>1-.9*Math.min(1,x*x+y*y)
function toLensCoordinates(u,v,delta){
 let x=u,y=v
 for(let i=0;i<12;i++){
  const gain=driftGain(x,y)
  x=u-delta[0]*gain
  y=v-delta[1]*gain
 }
 return {x,y}
}
function framePosition(ref,view,offset){
 const gain=driftGain(view.x,view.y)
 const tx=view.x+gain*offset[0],ty=view.y+gain*offset[1]
 const u=ref.u+tx*ref.range/ref.sx,v=ref.v+ty*ref.range/ref.sy
 const factor=ref.code==='B09'?1.46:1.17
 return {u,v,scale:factor*view.zoom,tx,ty}
}
function inspectSource(lens,id,external=false){
 const ref=lens.reference(),code=external?extraExternal[id]:ref.code
 const [src]=lensSources[code]
 const [ox,oy,cw,ch]=ref.crop
 const title=external?'Inspection du pavillon':exteriorCase(id)&&id!==49?'Inspection externe':'Cliché de référence'
 const extra=external?(id===30?'Observez la peau du lobe. L’image ne permet pas d’identifier le métal en cause.':'Comparez l’atteinte du pavillon à la chronologie des symptômes.'):''
 show(`<section class="stOriginal"><h2>${title}</h2>
  <p>${external?extra:ref.note}</p>
  <div class="stPhotoPlate"><div class="stWhole"><img alt="${title} · ${code}" src="${src}" draggable="false">${external?'':'<span aria-hidden="true" class="stSight"></span>'}</div></div>
  ${external?'':`<p>Le cercle indique le champ du viseur. Touchez la photo pour déplacer la mire ou utilisez les flèches du clavier. ${cw!==ref.w?'Seul le panneau encadré est actif.':''}</p>`}
  ${clinicalCredit(code)}
  <details class="stLegend"><summary>Légende de la photo de référence</summary><p>${lensSources[code][1]}</p></details>
  <p class="stFine">Autre patient. ${external?'Photographie présentée intégralement.':'Cadrage, éclairage et mise au point simulés uniquement dans le viseur.'} Le côté, la sévérité et les signes associés peuvent différer du scénario.</p>
  <button class="primary" data-act="close">Retour au viseur</button></section>`,'wide')
 if(external)return
 const film=$('.stWhole',modal),spot=$('.stSight',modal)
 film.style.aspectRatio=ref.w+'/'+ref.h
 film.style.width='min(100%, '+(ref.w/ref.h*49)+'vh)'
 film.classList.add('stAimable')
 film.tabIndex=0
 film.setAttribute('role','group')
 film.setAttribute('aria-label','Déplacer le champ avec les flèches. Entrée pour recentrer.')
 if(cw!==ref.w){
  const box=document.createElement('span')
  box.className='stBounds'
  box.style.cssText=`left:${ox/ref.w*100}%;top:${oy/ref.h*100}%;width:${cw/ref.w*100}%;height:${ch/ref.h*100}%`
  film.append(box)
 }
 const paint=()=>{
  const {u,v,scale}=lens.position()
  spot.style.left=(ox+u*cw)/ref.w*100+'%'
  spot.style.top=(oy+v*ch)/ref.h*100+'%'
  spot.style.width=Math.min(cw,ch)/scale/ref.w*100+'%'
 }
 const aim=ev=>{
  const rect=film.getBoundingClientRect()
  const u=((ev.clientX-rect.left)/rect.width*ref.w-ox)/cw
  const v=((ev.clientY-rect.top)/rect.height*ref.h-oy)/ch
  if(u<0||v<0||u>1||v>1||!lens.snapshot().visible)return
  lens.pointAt(u,v);paint()
 }
 film.onpointerdown=ev=>{if(ev.button===0){film.setPointerCapture?.(ev.pointerId);aim(ev)}}
 film.onpointermove=ev=>{if(film.hasPointerCapture?.(ev.pointerId))aim(ev)}
 film.onkeydown=ev=>{
  const {x,y}=lens.snapshot()
  const move={ArrowLeft:[x-.1,y],ArrowRight:[x+.1,y],ArrowUp:[x,y-.1],ArrowDown:[x,y+.1],Enter:[0,0]}[ev.key]
  if(!move)return
  ev.preventDefault();lens.set({x:move[0],y:move[1]});paint()
 }
 paint()
}
