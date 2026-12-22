// Champ optique de l'atelier. Les distances relatives animent la visée et
// n'indiquent jamais une profondeur d'insertion ou une pression à exercer.
function mountLens(root,config,onChange=()=>{}){
 const {c,e}=config, right=e.side==='D', outside=exteriorCase(c.id)
 const uniq='vl'+(mountLens.nextId=(mountLens.nextId||0)+1)+'_'
 const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)')
 const fit=(v,a=0,b=1)=>Math.max(a,Math.min(b,v))
 const valid=(v,d)=>Number.isFinite(v)?v:d
 const rounded=v=>Math.round(v*1000)/1000
 const local=html=>html.replace(/id="o/g,'id="'+uniq+'o').replace(/url\(#o/g,'url(#'+uniq+'o')
 const byId=name=>root.querySelector('#'+uniq+name)
 const side=right?-1:1,restX=right?39:61
 const externalSpots={
  mastoid:[71,37,'Tuméfaction derrière le pavillon'],
  spread:[25,38,'Rougeur s’étendant à la joue'],
  drain:[40,46,'Écoulement au méat'],
  headset:[72,34,'Contour de la plaque de contact'],
  greasy:[49,36,'Squames grasses de la conque'],
  dye:[60,22,'Érosions et suintement du pavillon'],
  crust:[53,40,'Plaie cutanée croûteuse'],
  skull:[40,49,'Liquide clair à l’oreille']
 }
 const p=externalSpots[c.kind]
 const illustrationTarget=outside&&p?[side*(p[0]-50)/29,(p[1]-37.5)/18,p[2]]:oFocusPoint(c,e)
 const model=typeof config.baby==='boolean'?config.baby:infantCase(c.id)
 const initial=config.initial||{}
 let dead=false,frame=0,last=0,previousAxis=null,pinch=null
 const points=new Map()
 const base=clinicalPhoto(c.id,e.side)
 const alternate=base.other?clinicalPhoto(c.id,e.side,true):null
 const idealY=model?1:config.child?-.2:-1
 const passive=outside||noTouchCase(c.id)
 const state={x:0,y:0,light:100,zoom:1,visible:false,hit:false,label:'',mode:'photo',failed:false}
 const pose={traction:0,brace:0,alignment:0,tipX:restX,tipY:53,open:0,pullX:1,pullY:idealY}
 const reference=()=>state.mode==='second'&&alternate?alternate:base
 // Une traction imparfaite modifie la ligne de visée même si le manche
 // ne bouge pas. L'écart de la pointe est mesuré sur le modèle externe.
 function offset(p){
  if(passive)return [0,0]
  const dx=side*(1-p.pullX)*.31+(p.tipX-(right?60:40))*.018
  const dy=(p.pullY-idealY)*.19+(p.tipY-48)*.016
  const n=Math.max(1,Math.hypot(dx,dy)/.24)
  return [dx/n,dy/n]
 }
 function currentTarget(){
  if(state.mode==='schema')return illustrationTarget
  const [x,y,label]=reference().target
  const pt=toLensCoordinates(x,y,offset(pose))
  return [pt.x,pt.y,label]
 }
 const position=()=>framePosition(reference(),state,offset(pose))
 function pointAt(u,v){
  const {sx,sy,range,u:cx,v:cy}=reference()
  return setState(toLensCoordinates((u-cx)*sx/range,(v-cy)*sy/range,offset(pose)),'user')
 }
 const snapshot=()=>({...state})
 const keys=['x','y','light','zoom','traction','brace','alignment','tipX','tipY','open','pullX','pullY']
 const motion=()=>({...state,...pose})
 function update(data){
  const x=valid(data.x,state.x),y=valid(data.y,state.y),len=Math.max(Math.hypot(x,y),1)
  state.x=x/len;state.y=y/len
  state.light=fit(valid(data.light,state.light),65,135)
  state.zoom=fit(valid(data.zoom,state.zoom),1,2)
  if(data.failed)state.failed=true
  if(state.failed||data.mode==='schema')state.mode='schema'
  else if(data.mode==='second'&&alternate)state.mode='second'
  else if(data.mode==='photo'||data.mode==='second')state.mode='photo'
  const target=currentTarget()
  state.hit=!!(state.visible&&target&&Math.hypot(state.x-target[0],state.y-target[1])<.15)
  state.label=state.hit?target[2]:''
 }
 update(initial)
 const live=motion()

 // Ombres de forme, reflet directionnel et léger modelé de surface.
 // Ces couches restent attachées aux structures qu'elles éclairent.
 function anatomy(){
  if(outside)return ''
  const roundedDrum=['bulge','severe','yellow','blood','mild'].includes(c.kind)
  const recessed=['pressure','pocket','retract','glue'].includes(c.kind)
  const drum=!limitCase(c.id)||c.kind==='narrow'
  const defs=`<radialGradient id="oBore" cx=".5" cy=".5" r=".5">
    <stop stop-color="#482227" stop-opacity="0"/><stop offset=".5" stop-color="#35131b" stop-opacity=".05"/>
    <stop offset=".68" stop-color="#341014" stop-opacity=".3"/><stop offset=".85" stop-color="#fff0cb" stop-opacity=".125"/><stop offset="1" stop-color="#f6b67c" stop-opacity="0"/>
   </radialGradient>
   <radialGradient id="oPolish"><stop stop-color="#fff7e6" stop-opacity="${roundedDrum?.44:.24}"/><stop offset=".55" stop-color="#ffe4cd" stop-opacity=".095"/><stop offset="1" stop-color="#ffcfb4" stop-opacity="0"/></radialGradient>
   <radialGradient id="oCurve">
    <stop stop-color="${recessed?'#39241d':'#f9edda'}" stop-opacity="${recessed?.12:0}"/>
    <stop offset=".74" stop-color="#965849" stop-opacity=".014"/><stop offset="1" stop-color="#361212" stop-opacity="${roundedDrum?.37:.17}"/>
   </radialGradient>`
  const gloss=drum?`<g clip-path="url(#oRim)"><ellipse rx="119" ry="134" transform="rotate(14)" fill="url(#oCurve)"/>
   <g id="oGlint"><ellipse cx="-31" cy="-45" rx="77" ry="65" fill="url(#oPolish)"/></g></g>`:''
  return local(opticField(c,e)
   .replace('</defs>',defs+'</defs>')
   .replace('<g id="oDeep">','<g id="oDepthShadow"><ellipse rx="205" ry="210" fill="url(#oBore)"/></g><g id="oDeep">')
   .replace('</g>\n <g id="oWallLayer">',gloss+'</g>\n <g id="oWallLayer">'))
 }
 const ticks=Array.from({length:72},(_,i)=>`<path transform="rotate(${5*i})" d="M0 -192v${i%6?3:7}" stroke-width="${i%6?.95:1.9}" opacity="${i%6?.43:.9}"/>`).join('')
 root.innerHTML=`<div class="vl-stage">
  <div class="vl-body">
   <svg aria-hidden="true" viewBox="-200 -200 400 400" class="vl-ticks" stroke="#c9dedd">
    ${ticks}<path fill="#83e9d8" stroke="none" d="M-4 -199h8L0 -193Z"/>
   </svg>
   <div class="vl-index"></div>
   <div class="vl-glass" tabindex="0" role="group" aria-label="${outside?'Inspection externe':'Viseur optique'} de l’oreille ${right?'droite':'gauche'}. Glissez ou utilisez les flèches pour explorer. Entrée pour recentrer. Pincez ou utilisez les touches plus et moins pour agrandir ou réduire.">
    <div class="vl-focus">
     <div class="vl-face"><img alt="" draggable="false" class="${right?'vl-flip':''}" src="${model?'bebe':'adulte'}.png">${local(externalSigns(c,e))}</div>
     ${outside?'':`<div class="vl-entry"></div><div class="vl-path">${anatomy()}</div>`}
     ${base.layer}${alternate?.layer||''}
    </div>
    <div class="vl-texture"></div>
    <div class="vl-ambient"></div>
    <div class="vl-shadow"></div>
    <div class="vl-lens"></div>
    <svg class="vl-reticle" viewBox="-200 -200 400 400" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true">
     <path d="M-13 -6a15 15 0 0 1 7 -7M6 -13a15 15 0 0 1 7 7M13 6a15 15 0 0 1 -7 7M-6 13a15 15 0 0 1 -7 -7"/>
     <path d="M0 -21v7M0 21v-7M-21 0h7M21 0h-7"/>
    </svg>
   </div>
  </div>
 </div>`
 const find=n=>root.querySelector('.vl-'+n)
 const host=find('stage'),glass=find('glass'),focus=find('focus'),face=find('face')
 const lens=find('lens'),ambient=find('ambient'),entry=find('entry'),path=find('path'),shadow=find('shadow'),mark=find('index')
 const zoom=byId('oZoom'),glint=byId('oGlint')
 const layers=outside?[]:[['oOuter',28],['oDepthShadow',85],['oDeep',c.kind==='wax'?119:140],['oWallLayer',88],['oNear',65]].map(([n,d])=>[byId(n),d])

 const photos=[...root.querySelectorAll('.vl-real')].map(wrapper=>{
  const img=wrapper.querySelector('img')
  img.onerror=()=>{if(!dead&&img.getAttribute('src')===reference().src)setState({failed:true,snap:true},'api')}
  return {wrapper,img,gate:wrapper.querySelector('.vl-aperture'),film:wrapper.querySelector('.vl-film')}
 })
 function photograph(){
  const chosen=state.mode==='schema'?-1:state.mode==='second'?1:0
  for(let i=0;i<photos.length;i++){
   const hide=chosen!==i||live.open<.001
   if(photos[i].wrapper.hidden!==hide)photos[i].wrapper.hidden=hide
  }
  if(path&&path.hidden!==(chosen!==-1))path.hidden=chosen!==-1
  host.classList.toggle('vl-photo',chosen!==-1&&live.open>.01)
  if(chosen===-1||live.open<.001)return 0
  const {wrapper,film,gate,img}=photos[chosen]
  if(img.complete&&!img.naturalWidth&&img.currentSrc){img.onerror();return 0}
  const {open,traction,alignment,pullX,pullY}=live
  const delta=offset(live)
  const {u,v,scale,tx,ty}=framePosition(reference(),live,delta)
  // Translation dans le plan de la photographie, sans déformation du
  // tympan. L'iris s'ouvre avec le geste et occulte les bords hors axe.
  const strain=passive?0:fit(1.18*(1-traction)+1.14*(1-alignment)+.38*(1-pullX)+.22*Math.abs(pullY-idealY))
  const shiftX=fit(50-22*delta[0]-5.8*tx,28,72),shiftY=fit(50-27*delta[1]-5.8*ty,28,72)
  const rx=rounded((57-22*strain-6*Math.abs(tx))*open)
  const ry=rounded((56-28*strain-6*Math.abs(ty))*open)
  const px=rounded(shiftX),py=rounded(shiftY)
  const k=rounded(scale*(1+.045*(1-open)))
  wrapper.style.clipPath=`ellipse(${rounded(open*55)}% ${rounded(open*53)}% at ${px}% ${py}%)`
  wrapper.style.opacity=String(rounded(fit(open*2)))
  gate.style.setProperty('--aperture',`radial-gradient(ellipse ${rx}% ${ry}% at ${px}% ${py}%, transparent 47%, rgba(4,2,3,.09) 71%,rgba(4,2,3,.50) 88%,#040203 100%)`)
  film.style.transform=`scale(${k}) translate3d(${rounded(-100*u)}%,${rounded(-100*v)}%,0)`
  return strain
 }
 // Projection locale de chaque plan. La paroi et le premier plan se déplacent
 // moins que le fond. La mire reste le centre optique à tous les grossissements.
 function project(x,y,z){
  const dist=x*x+y*y
  zoom.setAttribute('transform','scale('+rounded(z)+')')
  for(const [layer,depth] of layers){
   const k=.055*depth/140,s=depth*(1-dist*k)
   const a=1-k*x*x,b=-k*x*y,d=1-k*y*y
   layer.setAttribute('transform','matrix('+[a,b,b,d,-x*s,-y*s].map(rounded).join(' ')+')')
  }
  if(glint)glint.setAttribute('transform',`translate(${rounded(32*x)} ${rounded(24*y)})`)
 }
 function paint(){
  const {x,y,zoom:z,tipX,tipY,brace,alignment:a,traction:t,open,light}=live
  const aimX=(tipX-(right?60:40))*.065,aimY=(tipY-48)*.05
  const near=outside?open:fit(.14*t+.75*a+.11*brace)
  const spread=outside?open:open*open
  const panX=fit(x*spread+aimX*(1-spread),-1,1)
  const panY=fit(y*spread+aimY*(1-spread),-1,1)
  // À distance, la pointe éclaire le pavillon. Aucun fond du conduit
  // ne s'affiche avant l'alignement et l'appui de la main.
  if(outside||open<.999){
   const scale=outside?2.02*z:1.21+near*.62+open*.32
   const tx=outside?-x*.29:(50-tipX)/100
   const ty=outside?-y*.24:(50-tipY)/100
   const dx=fit(tx*scale,-(scale-.75)/2,(scale-.75)/2)
   const dy=fit(ty*scale,-(scale-1)/2,(scale-1)/2)
   face.style.transform=`translate3d(${rounded(dx*100)}%,${rounded(dy*100)}%,0) scale(${rounded(scale)})`
  }
  const strain=photograph()
  if(!outside){
   const ox=fit(50-aimX*38,0,100),oy=fit(50-aimY*36,0,100)
   entry.style.opacity=String(rounded(a*(1-open)))
   entry.style.transform=`translate(${rounded(ox-50)}%,${rounded(oy-50)}%) scale(${rounded(.31+.69*t)} ${rounded(.24+.6*near)})`
   path.style.clipPath=`circle(${rounded(51*open)}% at ${rounded(ox+(50-ox)*open)}% ${rounded(oy+(50-oy)*open)}%)`
   path.style.opacity=String(rounded(fit(open*2.2)))
   if(open>0&&state.mode==='schema')project(x,y,z)
  }
  const bloom=light/100
  const fuzz=outside?0:fit((1-open)*(.62+.6*a-.48*brace)+.44*strain)
  const brightness=bloom*(1-.16*strain)*(outside?.65+.35*open:.74+.14*near+.12*open)
  focus.style.filter=`brightness(${rounded(brightness)})${fuzz>.005?' blur('+rounded(fuzz*2.5)+'px)':''}`
  ambient.style.transform=`translate(${rounded(-panX*9)}%,${rounded(-panY*9)}%)`
  ambient.style.opacity=String(rounded(fit(.58+.33*(bloom-1)-.12*open)))
  shadow.style.opacity=String(rounded(fit(1-.56*open-(outside?0:a*.11))))
  lens.style.transform=`translate3d(${rounded(2*panX)}%,${rounded(2*panY)}%,0)`
  mark.style.transform='rotate('+rounded(Math.atan2(panX,-panY)*180/Math.PI)+'deg)'
  mark.style.opacity=String(rounded(fit(Math.hypot(panX,panY)*2)*open))
  host.classList.toggle('vl-ready',open>.7)
  host.classList.toggle('vl-found',state.hit&&Math.hypot(x-state.x,y-state.y)<.08)
 }
 function advance(now){
  frame=0
  if(dead)return
  const dt=fit(now-last,1,66)
  last=now
  let moving=false
  const goal=motion()
  for(const key of keys){
   const tau=key==='open'?67:(key==='zoom'||key==='light'?54:28)
   const diff=goal[key]-live[key]
   if(Math.abs(diff)>.001){live[key]+=diff*(1-Math.exp(-dt/tau));moving=true}
   else live[key]=goal[key]
  }
  paint()
  if(moving)frame=requestAnimationFrame(advance)
 }
 function schedule(snap){
  if(snap||reduce?.matches){
   if(frame)cancelAnimationFrame(frame)
   frame=0;Object.assign(live,motion());paint()
  }else if(!frame){
   last=performance.now()-8;frame=requestAnimationFrame(advance)
  }
 }
 function setState(patch,source){
  if(dead)return snapshot()
  const before=snapshot()
  update(patch)
  schedule(patch.snap)
  if(source==='user'||Object.keys(before).some(key=>state[key]!==before[key]))onChange(snapshot(),source)
  return snapshot()
 }
 function updateHandling(m={}){
  if(dead)return snapshot()
  const was=state.visible
  const ready=m.ready===true
  const axis=Number.isFinite(m.axisX)&&Number.isFinite(m.axisY)?[m.axisX,m.axisY]:null
  const changed=axis&&previousAxis&&Math.hypot(axis[0]-previousAxis[0],axis[1]-previousAxis[1])>1e-5
  // Un déplacement autonome du viseur est conservé tant que le geste
  // n'a pas effectivement modifié l'angle de l'otoscope.
  const drive=ready&&axis&&(changed||(!previousAxis&&initial.x==null&&initial.y==null&&Math.hypot(...axis)>1e-5))
  if(axis)previousAxis=axis
  pose.traction=fit(valid(m.traction,ready?1:0))
  pose.alignment=fit(valid(m.alignment,ready?1:0))
  pose.tipX=fit(valid(m.tipX,ready?(right?60:40):restX),0,100)
  pose.tipY=fit(valid(m.tipY,ready?48:53),0,100)
  pose.brace=Number(m.brace??ready)
  pose.pullX=fit(valid(m.pullX,1),-1,1)
  pose.pullY=fit(valid(m.pullY,idealY),-1,1)
  pose.open=Number(ready)
  state.visible=ready
  if(!ready){points.clear();pinch=null}
  glass.setAttribute('aria-disabled',String(!ready))
  glass.classList.toggle('vl-available',ready)
  const prevX=state.x,prevY=state.y,prevHit=state.hit
  update(drive?{x:axis[0],y:axis[1]}:{})
  schedule(m.snap)
  if(was!==ready||prevHit!==state.hit||state.x!==prevX||state.y!==prevY)onChange(snapshot(),'api')
  return snapshot()
 }
 function focusDetail(){
  const target=currentTarget()
  if(dead||!state.visible||!target)return null
  return setState({x:target[0],y:target[1]},'api')
 }
 function move(ev){
  const r=glass.getBoundingClientRect()
  if(r.width<1||r.height<1)return
  setState({x:2*(ev.clientX-r.left)/r.width-1,y:2*(ev.clientY-r.top)/r.height-1},'user')
 }
 function separation(){
  const [a,b]=points.values()
  return Math.max(8,Math.hypot(a[0]-b[0],a[1]-b[1]))
 }
 glass.onpointerdown=ev=>{
  if(!state.visible||ev.button>0||points.size>=2)return
  ev.preventDefault()
  points.set(ev.pointerId,[ev.clientX,ev.clientY])
  glass.setPointerCapture?.(ev.pointerId)
  if(points.size===2)pinch={distance:separation(),zoom:state.zoom}
  else move(ev)
 }
 glass.onpointermove=ev=>{
  if(!points.has(ev.pointerId))return
  points.set(ev.pointerId,[ev.clientX,ev.clientY])
  if(!pinch)move(ev)
  else if(points.size===2)setState({zoom:Math.round(10*pinch.zoom*separation()/pinch.distance)/10},'user')
 }
 glass.onlostpointercapture=glass.onpointercancel=glass.onpointerup=ev=>{
  if(!points.delete(ev.pointerId))return
  if(!pinch&&(!ev.type||ev.type==='pointerup'))move(ev)
  if(!points.size)pinch=null
 }
 glass.onkeydown=ev=>{
  if(!state.visible||ev.altKey||ev.ctrlKey||ev.metaKey)return
  if(ev.key==='+'||ev.key==='-'||ev.key==='='){
   ev.preventDefault()
   setState({zoom:(Math.round(state.zoom*10)+(ev.key==='-'?-1:1))/10},'user')
   return
  }
  const d=ev.shiftKey?.025:.12,{x,y}=state
  const pos={ArrowLeft:[x-d,y],ArrowRight:[x+d,y],ArrowUp:[x,y-d],ArrowDown:[x,y+d],Enter:[0,0],Home:[0,0],' ':[0,0]}[ev.key]
  if(pos){ev.preventDefault();setState({x:pos[0],y:pos[1]},'user')}
 }
 function destroy(){
  if(dead)return
  dead=true
  if(frame)cancelAnimationFrame(frame)
  points.clear()
  host.remove()
 }
 glass.setAttribute('aria-disabled','true')
 paint()
 return {set:patch=>setState(patch||{},'api'),snapshot,updateHandling,focusDetail,pointAt,reference,position,destroy}
}
