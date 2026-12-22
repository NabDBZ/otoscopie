// Une scène partagée par les gestes libres et guidés. Les coordonnées
// correspondent au rectangle visible, jamais à une profondeur d'insertion.
function mountHandling(root,config,onChange=()=>{}){
 const {c,e,baby=false,child=false}=config
 const right=e.side==='D',sign=right?-1:1,mirror=x=>right?100-x:x
 const locked=!!config.locked||!!(c&&(noTouchCase(c.id)||exteriorCase(c.id)))
 const grip=[mirror(baby?45:63),baby?76:16],cheek=[mirror(20),60],target=[mirror(40),48]
 const direction=baby?1:child?-.2:-1
 const neutral={pullX:0,pullY:0,brace:false,tipX:mirror(61),tipY:53,axisX:0,axisY:0}
 const motion={...neutral},owners=new Map()
 const picture=baby?'bebe.png':'adulte.png',label='Oreille '+(right?'droite':'gauche')
 const button=(part,name,icon)=>`<button type="button" class="mhPoint mh${part}" data-hold="${part}" aria-label="${name}" title="${name}" aria-pressed="false">${icon}</button>`
 const touchIcon='<svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round"><path d="M5 9a7 7 0 0 1 14-1M2.5 13C1 5 7 1 12 1s10 4 9.5 12M8 14V9a4 4 0 0 1 8 0c0 5 1 7 3 9M12 9c0 6 .5 10 3.5 12M5 13c0 2-.8 4.5-1.5 5m5.2-1c0 2 .6 3 1.5 5"/></svg>'
 const pinIcon='<svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 8l.2-3a2 2 0 0 1 4 0v8-2a2 2 0 0 1 4 0v2.5a1.7 1.7 0 0 1 3.4 0v1.8c0 4.1-2.2 6.7-6.2 6.7h-2.9c-3.6 0-5.1-1.9-6.8-4.2L3 14a2 2 0 0 1 3-2.5L10 15V8Z"/></svg>'
 const manual=locked?'':[
  button('Pull','Mobiliser le pavillon. Glisser, utiliser les flèches ou activer pour appliquer ou relâcher la traction.',pinIcon),
  button('Brace','Appuyer la main sur la joue. Toucher ou déplacer le point d’appui.',touchIcon),
  '<button type="button" class="mhTip" data-hold="Aim" aria-label="Pointe de l’otoscope. Glisser ou utiliser les flèches pour viser. Après alignement, orienter le manche. Échap pour retirer."></button>'
 ].join('')
 root.innerHTML=`<div class="mhStage earbox${locked?' mhLocked':''}" role="group" aria-label="${label} · ${locked?'inspection sans contact':'gestes d’otoscopie'}">
 <img draggable="false" class="scene${right?' reverse':''}" src="${picture}" alt="${label}, illustration pédagogique">
 ${c?externalSigns(c,e):''}<div class="mhShade"></div>
 <svg class="mhLines" viewBox="0 0 100 75" aria-hidden="true">
  <path class="mhPullLine"/><circle class="mhRest" r="1.15"/>
  <g class="mhEntry" transform="translate(${target[0]} 36)"><circle r="4.4"/><path d="M-5 0h1.7M5 0h-1.7M0 -5v1.7M0 5v-1.7"/></g>
  <g class="mhPulse"><circle r="5"/><circle r="7"/></g>
 </svg>
 ${instrument(right)}
 ${manual}</div>`
 const q=selector=>root.querySelector(selector)
 const box=q('.mhStage'),tool=q('.instrument'),knob=q('.mhTip'),lift=q('.mhPull'),base=q('.mhBrace')
 const line=q('.mhPullLine'),rest=q('.mhRest'),pulse=q('.mhPulse'),face=q('.instrument svg')
 const img=q('img.scene'),glass=q('.instrument svg ellipse[fill="url(#lens)"]')
 const glint=q('.instrument svg path[fill="#cffbff"]')
 const coordinate=(el,x,y)=>{el.style.left=x+'%';el.style.top=y+'%'}
 const at=(svg,x,y)=>svg.setAttribute('transform',`translate(${x} ${y*.75})`)
 const dist=(x,y,u,v)=>Math.hypot(x-u,(y-v)*.75)
 const bounded=x=>clamp(x,-1,1)
 const rawKeys=Object.keys(neutral)
 let alive=true,tween=null,frame=0,drawX=0,drawY=0
 let bx=cheek[0],by=cheek[1],previous=null
 const snapshot=()=>({...motion})
 const midpoint=(x,y)=>[grip[0]+sign*x*5,grip[1]+y*4.1]
 function derive(){
  const m=motion
  const backward=ease((m.pullX-.04)/.8)
  const vertical=!baby&&child?1-.32*ease((Math.abs(m.pullY)-.7)/.3):ease((m.pullY*direction-.03)/.65)
  m.traction=locked?0:backward*vertical
  m.alignment=locked?0:1-ease((dist(m.tipX,m.tipY,...target)-1.3)/12)
  m.ready=!locked&&m.brace&&m.traction>=.72&&m.alignment>=.72
 }
 function deform(){
  frame=0
  if(!alive||locked||!img.isConnected)return
  if(drawX===motion.pullX&&drawY===motion.pullY)return
  drawX=motion.pullX;drawY=motion.pullY
  if(!drawX&&!drawY)restEar()
  else pullEar(drawX,drawY,true,{baby,right})
 }
 function mark(el,status){
  if(el&&el.getAttribute?.('aria-pressed')!==String(status))el.setAttribute('aria-pressed',String(status))
 }
 function draw(source,emit=true){
  derive()
  const m=motion,[gx,gy]=midpoint(m.pullX,m.pullY)
  if(!locked){
   if(!frame&&(m.pullX!==drawX||m.pullY!==drawY))frame=requestAnimationFrame(deform)
   coordinate(lift,gx,gy);coordinate(base,bx,by);coordinate(knob,m.tipX,m.tipY)
   mark(lift,m.traction>=.72);mark(base,m.brace)
   const dragging=box.classList.contains('mhPulling')
   const [endX,endY]=dragging?[gx,gy]:[grip[0]+sign*9,grip[1]+direction*8]
   const [startX,startY]=dragging?grip:[gx,gy]
   line.setAttribute('d',`M${startX} ${startY*.75}L${endX} ${endY*.75}`)
   at(rest,endX,endY);at(pulse,bx,by)
   box.classList.toggle('mhPulled',m.traction>=.72)
   box.classList.toggle('mhBraced',m.brace)
   box.classList.toggle('mhAligned',m.alignment>=.72)
   box.classList.toggle('mhReady',m.ready)
   box.style.setProperty('--mh-light',(.14+.32*m.alignment).toFixed(2))
   box.style.setProperty('--mh-x',(m.tipX+m.axisX*1.2)+'%')
   box.style.setProperty('--mh-y',(m.tipY+m.axisY*1.8)+'%')
  }
  coordinate(tool,m.tipX,m.tipY)
  // Le changement d'angle pivote autour de la pointe fixe. Le manche
  // pivote à l'opposé du champ regardé et raccourcit en perspective.
  const tilt=clamp(10*(1-m.alignment)+.35*(m.tipY-neutral.tipY)-sign*m.axisY*17,-23,22)
  const foreshorten=1-.11*Math.abs(m.axisX)-.035*m.axisX*sign
  face.style.transform=`rotate(${tilt}deg) scaleX(${foreshorten}) skewY(${2*m.axisX}deg)`
  // Décalage de l'oculaire dans son cerclage et reflet sur le verre.
  glass?.setAttribute('cx',177-sign*m.axisX*3)
  glass?.setAttribute('rx',23-3*Math.abs(m.axisX))
  glint?.setAttribute('transform',`translate(${-sign*m.axisX*4} ${m.axisY*5})`)
  if(emit&&(!previous||rawKeys.some(k=>previous[k]!==m[k]))){
   previous=snapshot()
   onChange(snapshot(),source)
  }
 }
 function apply(patch,source='api',emit=true){
  if(!alive)return snapshot()
  if(!locked)for(const key of rawKeys){
   const v=patch[key]
   if(key==='brace'){if(typeof v==='boolean')motion.brace=v}
   else if(Number.isFinite(v))motion[key]=key.startsWith('tip')?clamp(v,0,100):bounded(v)
  }
  draw(source,emit)
  return snapshot()
 }
 function stop(){
  if(!tween)return
  const active=tween;tween=null
  cancelAnimationFrame(active.id)
  active.finish(false)
 }
 function glide(patch,source,duration){
  stop()
  if(!alive||locked)return Promise.resolve(false)
  const start=snapshot()
  if(quietMotion()||!duration){apply(patch,source);return Promise.resolve(true)}
  return new Promise(finish=>{
   const now=performance.now(),player={finish,id:0}
   tween=player
   function tick(t){
    if(!alive||tween!==player)return
    const progress=clamp((t-now)/duration)
    const f=progress*progress*progress*(10+progress*(6*progress-15))
    const next={}
    for(const [key,dest] of Object.entries(patch)){
     next[key]=progress===1?dest:typeof dest==='boolean'?(progress>.52?dest:start[key]):start[key]+f*(dest-start[key])
    }
    if(patch.tipY!=null)next.tipY-=2.1*Math.sin(Math.PI*f)
    if(progress===1)Object.assign(next,patch)
    apply(next,source)
    if(tween!==player)return
    if(progress===1){tween=null;finish(true)}
    else player.id=requestAnimationFrame(tick)
   }
   player.id=requestAnimationFrame(tick)
  })
 }
 function assist(action,source='api'){
  if(!alive||locked)return Promise.resolve(false)
  if(action==='pull')return glide({pullX:1,pullY:direction},source,540)
  if(action==='brace'){
   bx=cheek[0];by=cheek[1]
   return glide({brace:true},source,370)
  }
  if(action==='aim')return glide({tipX:target[0],tipY:target[1],axisX:0,axisY:0},source,630)
  if(action==='withdraw')return glide({tipX:neutral.tipX,tipY:neutral.tipY,axisX:0,axisY:0},source,440)
  return Promise.resolve(false)
 }
 function releaseGrip(){
  return glide({pullX:0,pullY:0},'user',330)
 }
 function toggle(part){
  if(part==='Pull')return motion.traction>=.72?releaseGrip():assist('pull','user')
  if(part==='Brace')return motion.brace?apply({brace:false},'user'):assist('brace','user')
  return assist(motion.alignment>=.72?'withdraw':'aim','user')
 }
 function validCheek(x,y){const u=mirror(x);return u>=4&&u<=31&&y>=34&&y<=88}
 function pointerPosition(ev){
  const r=box.getBoundingClientRect()
  return [100*(ev.clientX-r.left)/Math.max(1,r.width),100*(ev.clientY-r.top)/Math.max(1,r.height)]
 }
 function contact(ev,x,y){
  const direct=ev.target.closest('[data-hold]')?.dataset.hold
  if(direct)return direct
  if(ev.target.closest('.instrument'))return motion.ready?'Pivot':'Aim'
  const [gx,gy]=midpoint(motion.pullX,motion.pullY)
  if(dist(x,y,gx,gy)<10)return 'Pull'
  if(validCheek(x,y))return 'Brace'
  if(dist(x,y,...target)<11)return 'Aim'
  if(mirror(x)>=40&&mirror(x)<=69&&y>=8&&y<=83)return 'Pull'
  return null
 }
 function down(ev){
  if(!alive||locked||ev.button>0)return
  const [x,y]=pointerPosition(ev),part=contact(ev,x,y)
  if(!part)return
  const key=part==='Pivot'?'Aim':part
  if([...owners.values()].some(entry=>entry.key===key))return
  ev.preventDefault()
  stop()
  const p={key,part,x,y,initial:snapshot(),moved:false,base:[bx,by],handle:!!ev.target.closest('[data-hold]'),tool:!!ev.target.closest('.instrument')}
  owners.set(ev.pointerId,p)
  box.setPointerCapture(ev.pointerId)
  box.classList.add('mhDragging')
  if(part==='Pull')box.classList.add('mhPulling')
  if(part==='Brace')box.classList.add('mhBracing')
  if(part==='Pivot')box.classList.add('mhPivoting')
  if(part==='Brace'&&!p.handle){bx=x;by=y;apply({brace:true},'user')}
 }
 function updatePointer(p,x,y){
  const dx=x-p.x,dy=y-p.y,a=p.initial
  if(!p.moved&&Math.hypot(dx,dy)<.8)return
  p.moved=true
  if(p.part==='Pull')apply({pullX:a.pullX+sign*dx/8,pullY:a.pullY+dy/7},'user')
  else if(p.part==='Brace'){
   bx=clamp(x,5,95);by=clamp(y,7,93)
   apply({brace:validCheek(bx,by)},'user')
  }else if(p.part==='Pivot'){
   apply({axisX:a.axisX-dx/14,axisY:a.axisY-dy/16},'user')
  }else{
   // La pointe reste visible, même si le pointeur sort de la scène.
   const holding=p.tool||p.handle
   const u=clamp(mirror(holding?a.tipX+dx:x),6,72)
   apply({tipX:mirror(u),tipY:clamp(holding?a.tipY+dy:y,13,79),axisX:0,axisY:0},'user')
  }
 }
 function move(ev){
  const p=owners.get(ev.pointerId)
  if(p)updatePointer(p,...pointerPosition(ev))
 }
 function release(ev){
  const p=owners.get(ev.pointerId)
  if(!p)return
  const cancelled=ev.type!=='pointerup'
  if(!cancelled)move(ev)
  owners.delete(ev.pointerId)
  if(p.part==='Pull')box.classList.remove('mhPulling')
  if(p.part==='Brace')box.classList.remove('mhBracing')
  if(p.part==='Pivot')box.classList.remove('mhPivoting')
  if(!owners.size)box.classList.remove('mhDragging')
  if(cancelled){
   if(p.part==='Brace'){[bx,by]=p.base;apply({brace:p.initial.brace},'user')}
   else if(p.part==='Pull')apply({pullX:p.initial.pullX,pullY:p.initial.pullY},'user')
   else apply({tipX:p.initial.tipX,tipY:p.initial.tipY,axisX:p.initial.axisX,axisY:p.initial.axisY},'user')
   return
  }
  if(!p.moved){
   if(p.handle)toggle(p.part)
   else if(p.part==='Aim'&&(p.tool||dist(p.x,p.y,...target)<9))assist('aim','user')
   else if(p.part==='Pull')assist('pull','user')
   else if(p.part==='Pivot')glide({axisX:0,axisY:0},'user',260)
   return
  }
  if(p.part==='Brace'&&!motion.brace){[bx,by]=cheek;draw('user')}
  if(p.part==='Pull')draw('user')
  if(p.part==='Aim'&&motion.alignment>=.72)glide({tipX:target[0],tipY:target[1]},'user',160)
 }
 function keydown(ev){
  const part=ev.target?.dataset?.hold
  if(!part)return
  if(ev.key==='Escape'){
   ev.preventDefault();assist('withdraw','user');return
  }
  const step=ev.shiftKey?.4:1
  const delta={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]}[ev.key]
  if(!delta)return
  ev.preventDefault();stop()
  const [x,y]=delta,m=motion
  if(part==='Pull')apply({pullX:m.pullX+sign*x*.22,pullY:m.pullY+y*.22},'user')
  if(part==='Brace'){
   bx=mirror(clamp(mirror(bx)+x*sign*3,6,30));by=clamp(by+3*y,35,84)
   apply({brace:true},'user')
  }
  if(part==='Aim'){
   if(m.ready&&!ev.altKey)apply({axisX:m.axisX+.2*x,axisY:m.axisY+.2*y},'user')
   else apply({tipX:mirror(clamp(mirror(m.tipX)+3*sign*x,6,72)),tipY:clamp(m.tipY+3*y,13,79)},'user')
  }
 }
 if(!locked){
  box.onpointerdown=down;box.onpointermove=move
  box.onpointerup=box.onpointercancel=box.onlostpointercapture=release
  box.onkeydown=keydown
  box.onclick=ev=>{if(ev.detail===0&&ev.target.closest('[data-hold]'))toggle(ev.target.closest('[data-hold]').dataset.hold)}
 }
 function reset(){
  if(!alive)return snapshot()
  stop()
  owners.clear();box.classList.remove('mhDragging','mhPulling','mhBracing','mhPivoting')
  bx=cheek[0];by=cheek[1]
  return apply(neutral)
 }
 function destroy(){
  if(!alive)return
  alive=false;stop()
  if(frame)cancelAnimationFrame(frame)
  owners.clear()
  if(root.contains(box)){restEar();box.remove()}
 }
 apply(config.initial||{},'api',false)
 previous=snapshot()
 return {set(patch){stop();return apply(patch)},reset,destroy,snapshot,assist}
}
