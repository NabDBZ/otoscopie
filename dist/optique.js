// Modèle optique pédagogique. Les couches du conduit et de la membrane se
// décalent avec l'angle. Il n'y a ni échelle de profondeur ni fonction d'insufflation.
function opticPattern(seed){
 let n=seed+312
 return ()=>{n=n*16807%2147483647;return n/2147483647}
}
function opticDefs(c){
 const {kind:k,id}=c
 const red=['canal','narrow','closed','tubeCanal','pus','granules','drops','spread','boil','fungal','uncertain'].includes(k)
 const palette={
 red:['#ffe2c0','#d89b89','#a95049'],mild:['#fff6cd','#dea986','#a54138'],
 bulge:['#fff6cf','#eab671','#a74332'],severe:['#ffe7a5','#e38a5d','#b0261f'],yellow:['#ffffde','#f3c868','#b46138'],
 dull:['#e9d6a5','#ae9372','#6d4840'],glue:['#ddb884','#a1744c','#714033'],
 pressure:['#eabba5','#ae7874','#633f40'],retract:['#ddd2bc','#a69992','#514346'],
 blood:['#bb8990','#733e56','#30243e'],tear:['#e5b1a5','#a46361','#572f40']
 }[k]||['#efe8d6','#b9afa8','#665656']
 function radial(key,colors,x=.42,y=.4,r=.66){
  return `<radialGradient id="o${key}" cx="${x}" cy="${y}" r="${r}">${colors.map((s,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${s}"/>`).join('')}</radialGradient>`
 }
 return `<defs>
 ${radial('Wall',red?['#471417','#752527','#b53832','#dc5951','#8c302b']:['#3b1b1d','#733f36','#b06b54','#ecaa83','#a86348'],.505,.5,.5)}
 ${radial('Drum',palette)}
 ${radial('Wax',['#cc9949','#8b4c1a','#3a1a13'],.22,.18,.89)}
 ${radial('Shadow',['#312431','#684243','#a9978e'])}
 ${radial('Fold',['#ffd2a8','#e86d62','#922527'],.4,.33,.65)}
 ${radial('Spot',['#faf0c8','#dfb857','#98702e'])}
 ${radial('Bruise',['#57243c','#6b2634','#ae5352'])}
 ${radial('Scale',['#fffde9','#e5d1b1','#b8937e'])}
 <linearGradient id="oFluid" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#f4cc69"/><stop offset=".55" stop-color="#c5903b"/><stop offset="1" stop-color="#835627"/></linearGradient>
 <radialGradient id="oLight" cx=".49" cy=".48" r=".54"><stop stop-color="#ffe7b2" stop-opacity=".11"/><stop offset=".68" stop-color="#ffd8a3" stop-opacity=".015"/><stop offset=".91" stop-color="#170714" stop-opacity=".32"/><stop offset="1" stop-color="#030916" stop-opacity=".88"/></radialGradient>
 <radialGradient id="oIn" cx=".5" cy=".45"><stop stop-color="#553b3a" stop-opacity=".8"/><stop offset=".53" stop-color="#715452" stop-opacity=".6"/><stop offset="1" stop-color="#9e8474" stop-opacity="0"/></radialGradient>
 <radialGradient id="oGlare"><stop stop-color="#fffef2" stop-opacity=".8"/><stop offset="1" stop-color="#ffefd1" stop-opacity="0"/></radialGradient>
 <clipPath id="oRim"><ellipse rx="118" ry="133" transform="rotate(14)"/></clipPath>
 </defs>`
}
function opticVessels(rand,amount,from=117,reach=44,color='#a33631'){
 let paths=''
 for(let i=0;i<amount;i++){
  const a=360*(rand()+i)/amount,l=reach*(.36+.8*rand()),w=(rand()-.5)*27
  paths+=`<path transform="rotate(${a}) translate(0 ${-from})" stroke-width="${.55+rand()*1.3}" d="M0 0q${w} ${l*.3} ${w*.45} ${l*.55}t${w*.6} ${l*.45}m${-w*.4} ${-.4*l}q-8 3 -13 16"/>`
 }
 return `<g stroke="${color}" opacity=".62" stroke-linecap="round" fill="none">${paths}</g>`
}
function opticDebris(rand,x,y,w,h,total,fill,size=8){
 let p=''
 for(let i=0;i<total;i++){
  const a=rand()*2*Math.PI,r=Math.sqrt(rand()),s=size*(rand()+.3)
  if(fill==='url(#oScale)'&&size<=12){
   p+=`<path transform="translate(${x+w*r*Math.cos(a)} ${y+h*r*Math.sin(a)}) rotate(${a*57}) scale(${s})" fill="${fill}" opacity=".92" d="M-1 -.4 Q-.5 -1 1 -.16L.48 .18L.61 .54L-.76 .27Z"/>`
   continue
  }
  p+=`<ellipse cx="${x+w*r*Math.cos(a)}" cy="${y+h*r*Math.sin(a)}" rx="${s}" ry="${s*(rand()*.48+.38)}" fill="${fill}" opacity="${.67+.33*rand()}"/>`
 }
 return p
}
function opticDrum(c,rand){
 const {kind:k}=c,bulge=['bulge','severe','yellow'].includes(k)
 const sunken=['retract','pressure','pocket','glue'].includes(k)
 let fluid='',surface='',bones='',shine=''
 const disk='<ellipse rx="118" ry="133" transform="rotate(14)" fill="url(#oDrum)" stroke="#efd6b6" stroke-width="6" stroke-opacity=".55"/>'
 if(k==='level'||k==='bubbles'){
  const y=k==='level'?32:-40
  fluid=`<path d="M-140 ${y+24} Q-40 ${y+46} 140 ${y-37} V170H-140Z" fill="url(#oFluid)" stroke="#83522a" stroke-width="4" opacity=".87"/><path d="M-140 ${y+29} Q-40 ${y+51} 140 ${y-32}" stroke="#fff0b9" stroke-width="2.3" fill="none"/>`
  if(k==='bubbles')for(const [x,y,r] of [[-61,33,31],[-55,80,14],[1,57,24],[51,40,22],[64,-4,16],[30,-1,12],[41,78,9]]){
   fluid+=`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#edcf91" stroke="#815b31" stroke-width="2"/><circle r="${r-2}" stroke="#fff1c8" fill="none"/><ellipse cx="${r*-.34}" cy="${-r*.52}" rx="${r*.35}" ry="${r*.17}" fill="#fffbea" transform="rotate(-18)"/></g>`
  }
 }
 if(sunken)surface+='<ellipse cy="19" rx="110" ry="120" fill="url(#oIn)"/><path d="M-88 -66 Q-62 -10 18 -39 Q-45 -34 -65 -114" fill="#785044" opacity=".29"/><path d="M-90 28Q-68 96 22 101" fill="none" stroke="#fff3d0" stroke-width="3" opacity=".61"/>'
 if(k==='mild')surface+='<ellipse cx="-36" cy="19" rx="119" ry="146" fill="url(#oGlare)" opacity=".82"/><path d="M-85 34Q-56 81 -10 80" stroke="#fff4db" stroke-width="6" fill="none" opacity=".4"/>'
 if(!bulge){
  const short=sunken?'M42 -81 Q13 -50 -7 -33':'M42 -81 Q19 -36 0 8'
  bones=`<g opacity="${['blood','dull','mild','glue'].includes(k)?.44:.94}" fill="none" stroke-linecap="round">
  <path d="M-85 -78Q-28 -52 42 -81Q74 -75 102 -64" stroke="#80574d" stroke-width="9" opacity=".43"/>
  <path d="${short}" stroke="#775347" stroke-width="21" opacity=".53"/><path d="${short}" stroke="#efcca4" stroke-width="14"/><path d="${short}" stroke="#fff4d2" stroke-width="4"/><ellipse cx="42" cy="-81" rx="14" ry="11" fill="#f8debf"/><path d="M53 -83Q32 -43 19 -25T22 -46" stroke="#a24e45" stroke-width="2.4"/></g>`
  if(['normal','nearNormal','canal','tubeCanal','tube','tubeWet','lobe','red','streak','bruise'].includes(k))shine='<path d="M2 10L74 72L45 89Z" fill="#fffbe2" opacity=".8"/><path d="M8 18L61 76" stroke="#fff" stroke-width="3" opacity=".9"/>'
 }else{
  shine='<ellipse cx="-34" cy="-36" rx="85" ry="80" fill="url(#oGlare)"/><ellipse cx="-48" cy="-50" rx="18" ry="8" fill="#fffaf1" opacity=".82" transform="rotate(-25)"/>'
 }
 surface+=opticVessels(rand,bulge?28:k==='red'?24:k==='mild'?17:9,129,bulge?87:k==='red'?74:36)
 if(k==='red'||k==='streak')surface+=`<path d="M48 -96Q34 -55 24 -40T5 -1 M32 -54L23 -72M35 -62L60 -68" fill="none" stroke="${k==='red'?'#c54338':'#9d1821'}" stroke-width="${k==='red'?4:8}" opacity=".9"/>`
 if(k==='pocket')surface+='<path d="M-86 -54Q-48 -150 16 -127Q43 -87 14 -59Q-48 -29 -86 -54" fill="#3e2222"/>'+opticDebris(rand,-33,-91,34,20,20,'url(#oScale)',15)
 if(k==='tear'||k==='bruise')surface+='<path d="M-110 -6Q-83 114 73 80Q-27 188 -100 55Z" fill="url(#oBruise)" opacity=".93"/>'
 if(['trauma','rupture','tear'].includes(k)){
  const d=k==='trauma'?'M-64 -8Q-30 -31 -4 -12L17 10L2 38L5 62Q-29 88 -70 48L-60 21Z':k==='tear'?'M22 35L51 31L67 59L40 75L26 60Z':'M-66 16Q-52 -4 -33 14Q-25 46 -58 45Q-74 40 -66 16Z'
  surface+=`<path d="${d}" fill="#35191a" stroke="#f4c6ac" stroke-width="9"/><path d="${d}" fill="#321416" stroke="#91281e" stroke-width="4"/>`
  if(k==='rupture')surface+=opticDebris(rand,-47,54,19,22,20,'url(#oSpot)',10)
 }
 if(k.startsWith('tube')){
  surface+='<g transform="translate(50 49) rotate(25)"><ellipse rx="26" ry="29" fill="#634637"/><ellipse rx="24" ry="27" fill="#d9ede7"/><ellipse cy="-3" rx="21" ry="23" fill="#fbfff7"/><ellipse cy="-3" rx="11" ry="14" fill="#314044" stroke="#aac6c3" stroke-width="4"/></g>'
  if(k==='tubeWet')surface+=opticDebris(rand,51,73,17,23,20,'url(#oSpot)',12)
 }
 return `<ellipse rx="127" ry="144" transform="rotate(14)" fill="#512c29" opacity=".7"/>${disk}<g clip-path="url(#oRim)">${fluid}${bones}${shine}${surface}</g>`
}
function opticField(c,e){
 const k=c.kind,rand=opticPattern(c.id*27+(e.side==='D'?0:1))
 let wall='',far='',near=''
 const patch=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#oFold)"/>`
 const debris=(...args)=>opticDebris(rand,...args)
 if(!limitCase(c.id)||k==='narrow')far=opticDrum(c,rand)
 else far='<ellipse rx="155" ry="165" fill="#311717"/>'
 if(k==='wax'){
  far='<ellipse rx="171" ry="160" fill="#613019"/>'+debris(0,0,137,137,83,'url(#oWax)',40)
  near=debris(-24,-10,126,145,30,'#391b0f',8)+'<path fill="#442313" opacity=".77" d="M-137 4Q-27 -194 86 -84L12 -72L27 -29L-80 36L-17 48L-76 98Z"/>'+debris(-91,-10,89,86,32,'#743a14',11)
 }else if(k==='closed'||k==='narrow'){
  const d=k==='closed'?115:176
  wall=patch(-d,10,131,245)+patch(d,-20,143,247)
  if(k==='narrow')near=debris(82,15,41,125,30,'url(#oSpot)',10)+debris(-86,80,43,47,26,'url(#oScale)',12)
 }else if(k==='uncertain'){
  far='<ellipse rx="115" ry="146" fill="#431c1d"/>'+patch(189,0,127,203)
  near=debris(-25,-114,115,48,38,'url(#oSpot)',12)+debris(91,56,26,48,14,'url(#oSpot)',8)
 }else if(k==='boil'){
  wall=patch(-91,81,87,95)+debris(-112,45,16,11,6,'#ffc290',7)
 }else if(k==='granules'){
  wall=debris(-12,96,122,66,54,'url(#oFold)',26)
 }else if(k==='fungal'){
  wall=debris(0,0,128,150,135,'url(#oScale)',29)+debris(0,0,125,142,105,'#35251f',4)
 }else if(['scales','drops','mold','pus'].includes(k)){
  for(let j=0;j<6;j++)wall+=debris(Math.sin(j)*114,Math.cos(j)*112,48,56,20,'url(#oScale)',10)
  if(k==='pus')near=debris(38,50,86,59,52,'url(#oSpot)',25)
 }
 if(['canal','tubeCanal','narrow','closed'].includes(k))wall+=opticVessels(rand,31,201,60,'#95140f')
 for(let j=0;j<24;j++){
  const a=rand()*360,b=rand()*20+24
  near+=`<path transform="rotate(${a})" d="M0 -207q${b} 24 23 ${b+15}" fill="none" stroke="#431f1a" stroke-width="${rand()*1.9+.6}" opacity=".69"/>`
 }
 return `<svg id="oField" viewBox="-200 -200 400 400" aria-hidden="true">${opticDefs(c)}
 <g id="oZoom"><g id="oOuter"><circle r="318" fill="url(#oWall)"/>${opticVessels(rand,43,249,83)}</g>
 <g id="oDeep"><g transform="scale(${e.side==='D'?1:-1} 1)">${far}</g></g>
 <g id="oWallLayer">${wall}</g><g id="oNear">${near}</g></g>
 <circle r="205" fill="url(#oLight)"/></svg>`
}
// Sur le pavillon, la distribution des signes fait partie de l'inspection.
function externalSigns(c,e){
 const k=c.kind,r=opticPattern(c.id)
 const scales=(x,y,radius=5,color='url(#oPeel)')=>opticDebris(r,x,y,radius,radius,19,color,1.15)
 const red=(x,y,w,h)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="url(#oInflame)"/>`
 const drops=(x,y,color)=>`<path d="M${x} ${y}q-2 9 2 14q3 6 -1 7q-5 1 -3 -6Z" fill="${color}" opacity=".9"/><circle cx="${x}" cy="${y+18}" r=".7" fill="white"/>`
 const patch={
  lobe:red(47,59,12,9)+scales(47,60,4,'#c08c3c')+'<circle cx="47" cy="60" r="1" fill="#722323"/>',
  headset:'<path d="M29 14Q42 -1 64 8Q88 27 63 57L54 70" fill="none" stroke="#c73930" stroke-opacity=".47" stroke-width="9"/>',
  greasy:red(50,37,12,14)+scales(49,36,7,'#eac174'),
  scales:red(40,36,9,9)+scales(40,36),
  drops:red(46,39,14,13)+scales(47,40),
  mold:red(40,37,11,9)+scales(41,35,6),
  dye:red(53,34,31,37)+red(70,15,21,18)+scales(60,18,12,'#ca863e')+scales(58,42,9,'#ecd1a2'),
  crust:red(53,41,10,9)+scales(53,40,4,'#6c261e')+scales(55,41,2,'#aa5531'),
  spread:red(51,33,27,37)+red(24,41,28,30),
  mastoid:red(71,34,16,27)+red(71,42,11,19),
  pus:red(42,37,10,10)+scales(42,37)+drops(40,37,'#eace80'),
  wax:scales(40,36,3,'#583315'),
  closed:red(41,37,15,13)+red(40,36,6,6),
  boil:red(43,39,5,6)+'<ellipse cx="42" cy="37" rx="1.5" ry="1" fill="#ffdbc6"/>',
  canal:red(40,36,8,8),narrow:red(40,36,12,10),tubeCanal:red(40,36,8,8),
  drain:drops(40,36,'#e7c679'),tubeWet:drops(40,36,'#e7c679'),
  tear:drops(40,36,'#8f2025'),rupture:drops(40,36,'#dcb760'),skull:drops(40,36,'#e7f9ff94')
 }[k]
 if(!patch)return ''
 return `<svg class="oSigns" viewBox="0 0 100 75" aria-hidden="true"><defs>
 <radialGradient id="oInflame"><stop stop-color="#c91c17" stop-opacity=".74"/><stop offset=".62" stop-color="#d12724" stop-opacity=".52"/><stop offset="1" stop-color="#e42517" stop-opacity="0"/></radialGradient>
 <radialGradient id="oPeel"><stop stop-color="#fef8e1"/><stop offset="1" stop-color="#efddc0"/></radialGradient>
 </defs><g transform="${e.side==='D'?'translate(100 0) scale(-1 1)':''}">${patch}</g></svg>`
}
function opticLighting(e){
 const f=$('#oField')
 if(!f)return
 f.style.filter='brightness('+e.light+'%)'
 const {x,y}=e
 $('#oZoom')?.setAttribute('transform','scale('+e.zoom+')')
 for(const [key,d] of [['Outer',28],['Deep',140],['WallLayer',88],['Near',65]]){
  $('#o'+key)?.setAttribute('transform',`translate(${-x*d} ${-y*d})`)
 }
 const outside=$('.oSkin')
 if(outside)outside.style.transform=`translate(${-x*16}%,${-y*16}%) scale(${1.35*e.zoom})`
 const led=$('.oMarker')
 if(led)place(led,50+x*40,50+y*40)
}
// Coordonnées du détail sous la mire dans le plan de la membrane simulée.
// Les formes de la paroi sont sur un autre plan et ne sont pas inversées.
const oTargets={
 normal:[45,64,'Reflet dans le quadrant antéro-inférieur'],
 nearNormal:[40,62,'Reflet conservé malgré la perte auditive'],
 red:[37,-64,'Rougeur près du manche du marteau'],
 mild:[-46,21,'Opacité localisée et léger relief'],
 bulge:[-31,-27,'Repères effacés par le bombement'],
 severe:[-25,-16,'Surface opaque et bombée'],
 yellow:[-33,0,'Bombement jaune et opaque'],
 rupture:[-49,24,'Petit orifice avec sécrétions'],
 tubeWet:[50,50,'Tube avec sécrétions'],
 level:[53,27,'Ligne de niveau du liquide'],
 bubbles:[-56,34,'Bulle derrière la membrane'],
 retract:[23,-54,'Manche du marteau plus saillant'],
 dull:[-36,12,'Perte de translucidité'],
 tube:[50,49,'Bord régulier du tube'],
 glue:[-30,32,'Liquide ambré et membrane terne'],
 pocket:[-33,-86,'Débris blancs dans la poche supérieure'],
 tubeCanal:[50,49,'Tube visible au-delà du conduit rouge'],
 pressure:[18,-55,'Relief du marteau sur tympan rétracté'],
 streak:[32,-53,'Trait de sang près du marteau'],
 bruise:[-27,99,'Croissant violacé périphérique'],
 blood:[10,58,'Coloration violacée derrière la membrane'],
 tear:[46,51,'Déchirure de la membrane'],
 trauma:[-29,20,'Orifice irrégulier'],
 wax:[-30,16,'Matière brune masquant le tympan',119],
 canal:[-139,0,'Paroi rouge du conduit',140],
 narrow:[70,17,'Œdème et débris sur la paroi',88],
 closed:[12,-9,'Parois en contact, sans passage visible',88],
 boil:[-59,60,'Saillie focale à l’entrée',88],
 granules:[5,79,'Tissu granuleux sur le plancher',88],
 fungal:[-28,-11,'Dépôts blanchâtres ponctués de noir',88],
 pus:[35,34,'Sécrétions sur la peau squameuse',65],
 uncertain:[-12,-60,'Dépôts près de la paroi supérieure',65],
 scales:[12,86,'Squames à l’entrée du conduit',88],
 mold:[-64,45,'Peau desquamée au contact de l’embout',88],
 drops:[12,84,'Desquamation et rougeur locale',88],
 lobe:[38,-77,'Repères du tympan préservés']
}
function oFocusPoint(c,e){
 const p=oTargets[c.kind]
 if(!p)return null
 const [x,y,label,dist]=p,d=dist||140,a=x*(e.side==='G'&&!dist?-1:1)/d,b=y/d
 const norm=Math.max(1,Math.hypot(a,b))
 return [a/norm,b/norm,label]
}
function oFocusLabel(c,e){
 const pos=oFocusPoint(c,e)
 if(!pos)return
 const target=$('.oFocal')
 if(!target)return
 const hit=Math.hypot(e.x-pos[0],e.y-pos[1])<.15
 target.textContent=hit?pos[2]:'Déplacez la mire dans le champ'
 target.classList.toggle('hit',hit)
 $('.oGlass').classList.toggle('onTarget',hit)
}
