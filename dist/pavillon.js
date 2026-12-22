// Surface 3D illustrative du pavillon. Les coordonnées sont en fractions de l'image.
// Pas d’étalonnage de la force, de changement d’échelle clinique ou de mesure anatomique.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
const ease=x=>(x=clamp(x),x*x*(3-2*x))
const quietMotion=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
function earMesh(baby,n=84,m=78){
 const rim=[[.40,.24],[.45,.14],[.5,.09],[.55,.075],[.61,.1],[.665,.185],[.69,.294],[.676,.418],[.648,.536],[.60,.655],[.535,.74]]
 const ridge=[[.52,.174],[.568,.245],[.609,.345],[.617,.43],[.597,.506],[.549,.563],[.477,.601]]
 const arc=[[.428,.26],[.51,.29],[.57,.34]]
 const mesh=[],cols=n+1
 function tube(x,y,line,w){
  let d2=1
  for(let i=1;i<line.length;i++){
   const [a,b]=line[i-1],u=line[i][0]-a,v=.75*(line[i][1]-b),p=x-a,q=.75*(y-b)
   const t=clamp((p*u+q*v)/(u*u+v*v))
   d2=Math.min(d2,(p-u*t)**2+(q-v*t)**2)
  }
  return Math.exp(-d2/(w*w))
 }
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const u=.2+i*.7/n,v=j/m,x=baby?.405+(u-.405)/1.11:u,y=v
  const blob=(a,b,rx,ry)=>Math.exp(-(((x-a)/rx)**2+((y-b)/ry)**2))
  const helix=tube(x,y,rim,.035),crest=tube(x,y,ridge,.039),root=tube(x,y,arc,.031)
  const lobe=blob(.43,.766,.105,.122),concha=blob(.485,.475,.094,.099)
  const base=blob(.539,.402,.166,.36),tragus=blob(.364,.49,.031,.066),canal=blob(.40,.487,.037,.068)
  const z=.085*base+.055*helix+.036*crest+.022*root+.07*lobe+.035*tragus-.058*concha-.047*canal
  const attachment=1-.94*blob(.365,.486,.098,.158)
  const boundary=ease((u-.2)/.13)*ease((.90-u)/.15)*ease(v/.097)*ease((1-v)/.12)
  const grip=baby?blob(.45,.766,.178,.241):blob(.623,.151,.193,.261)
  const tension=clamp(.92*grip+.16*base+.06*helix)*attachment*boundary
  // Perspective inverse au repos, puis rotation autour de la racine du pavillon.
  const rx=(u-.4)*(1-z/1.6),ry=(v-.48)*.75*(1-z/1.6)
  mesh.push({u,v,rx,ry,z,tension,x:u,y:v,h:z,light:1,baseLight:0})
 }
 const tris=[]
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
  let k=j*cols+i;tris.push(k,k+1,k+cols,k+1,k+cols+1,k+cols)
 }
 function project(dx,dy){
  const lift=Math.hypot(dx,dy)
  for(const p of mesh){
   const t=p.tension,theta=t*dx*.085,s=Math.sin(theta),c=Math.cos(theta)
   const x=c*p.rx+s*p.z+t*dx*.031,y=p.ry+t*dy*.018
   p.h=-s*p.rx+c*p.z+t*.033*lift
   const scale=1/(1-p.h/1.6)
   p.x=.4+x*scale;p.y=.48+y*scale/.75
  }
  for(let j=1;j<m;j++)for(let i=1;i<n;i++){
   const k=j*cols+i,p=mesh[k],a=mesh[k-1],b=mesh[k+1],d=mesh[k-cols],e=mesh[k+cols]
   const ax=b.x-a.x,ay=(b.y-a.y)*.75,az=b.h-a.h,bx=e.x-d.x,by=(e.y-d.y)*.75,bz=e.h-d.h
   const nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx
   const lum=(-.33*nx-.44*ny+.83*nz)/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1)
   if(!lift)p.baseLight=lum
   p.light=clamp(1+.35*(lum-p.baseLight)+.025*lift*p.tension,.82,1.14)
  }
 }
 project(0,0)
 return {mesh,tris,project}
}
// Tente le rendu matériel pour conserver la précision du dessin pendant le geste.
// Une seule surface est active à la fois. Le rendu logiciel reste disponible.
function hardwareEar(photo,baby){
 if(!window.WebGLRenderingContext||location.protocol==='file:')return
 const canvas=document.createElement('canvas')
 canvas.width=photo.naturalWidth;canvas.height=photo.naturalHeight
 canvas.setAttribute('aria-hidden','true')
 const gl=canvas.getContext('webgl',{antialias:false,powerPreference:'low-power',depth:false})
 if(!gl)return
 const program=gl.createProgram()
 function stage(type,source){
  const shader=gl.createShader(type)
  gl.shaderSource(shader,source);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error('Shader')
  gl.attachShader(program,shader);gl.deleteShader(shader)
 }
 stage(gl.VERTEX_SHADER,`attribute vec3 position;
 attribute vec3 material;
 varying mediump vec3 texel;
 void main(){
   gl_Position=vec4(position.x*2.0-1.0,1.0-2.0*position.y,-position.z,1.0);
   texel=material;
 }`)
 stage(gl.FRAGMENT_SHADER,`precision mediump float;
 uniform sampler2D ear;
 varying mediump vec3 texel;
 void main(){
   gl_FragColor=vec4(texture2D(ear,texel.xy).rgb*texel.z,1.0);
 }`)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('WebGL')
 gl.useProgram(program)
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 for(const p of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR)
 for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,photo)
 gl.uniform1i(gl.getUniformLocation(program,'ear'),0)
 const {mesh,tris,project}=earMesh(baby)
 const data=new Float32Array(mesh.length*6)
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(tris),gl.STATIC_DRAW)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.DYNAMIC_DRAW)
 for(const [name,offset] of [['position',0],['material',12]]){
  const loc=gl.getAttribLocation(program,name)
  gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,24,offset)
 }
 if(gl.getError()!==gl.NO_ERROR)throw Error('Texture indisponible')
 function render(dx,dy){
  project(dx,dy)
  let i=0
  for(const p of mesh){
   data[i++]=p.x;data[i++]=p.y;data[i++]=p.h
   data[i++]=p.u;data[i++]=p.v;data[i++]=p.light
  }
  gl.bufferSubData(gl.ARRAY_BUFFER,0,data)
  gl.clear(gl.COLOR_BUFFER_BIT)
  gl.drawElements(gl.TRIANGLES,tris.length,gl.UNSIGNED_SHORT,0)
 }
 canvas.addEventListener('webglcontextlost',()=>{
  if(relief?.canvas===canvas){restEar();relief=null}
 })
 return {canvas,render,baby,release:()=>gl.getExtension('WEBGL_lose_context')?.loseContext()}
}

// Rasterisation par coordonnées barycentriques. Ne traite que la surface mobile.
function earRenderer(photo,baby){
 try{
  const gpu=hardwareEar(photo,baby)
  if(gpu)return gpu
 }catch{} // Les contextes restreints utilisent la même géométrie sur Canvas 2D.
 const W=innerWidth<780?560:720,H=W*.75
 const canvas=document.createElement('canvas')
 canvas.width=W;canvas.height=H
 canvas.setAttribute('aria-hidden','true')
 const ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
 ctx.drawImage(photo,0,0,W,H)
 let src,dest
 try{src=ctx.getImageData(0,0,W,H).data;dest=ctx.getImageData(0,0,W,H)}
 catch{} // Un fichier ouvert hors ligne peut interdire la lecture des pixels.
 const model=src?earMesh(baby,62,55):earMesh(baby,25,27)
 function render(dx,dy){
  const {mesh,tris,project}=model
  project(dx,dy)
  if(!src)ctx.drawImage(photo,0,0,W,H)
  for(let k=0;k<tris.length;k+=3){
   const a=mesh[tris[k]],b=mesh[tris[k+1]],c=mesh[tris[k+2]]
   const x1=a.x*W,y1=a.y*H,x2=b.x*W,y2=b.y*H,x3=c.x*W,y3=c.y*H
   const U=a.u*W,V=a.v*H,du=(b.u-a.u)*W,dv=(b.v-a.v)*H,eu=(c.u-a.u)*W,ev=(c.v-a.v)*H
   const ax=x2-x1,ay=y2-y1,bx=x3-x1,by=y3-y1,D=ax*by-ay*bx
   if(D<=0)continue
   if(!src){
    if(Math.max(a.tension,b.tension,c.tension)<.019)continue
    const det=du*ev-dv*eu,A=(ax*ev-bx*dv)/det,B=(ay*ev-by*dv)/det,C=(bx*du-ax*eu)/det,F=(by*du-ay*eu)/det
    ctx.save();ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.lineTo(x3,y3);ctx.closePath();ctx.clip()
    ctx.setTransform(A,B,C,F,x1-A*U-C*V,y1-B*U-F*V)
    const u=Math.min(U,U+du,U+eu),v=Math.min(V,V+dv,V+ev)
    const w=Math.max(U,U+du,U+eu)-u,h=Math.max(V,V+dv,V+ev)-v
    const sx=photo.naturalWidth/W,sy=photo.naturalHeight/H
    ctx.drawImage(photo,u*sx,v*sy,w*sx,h*sy,u,v,w,h);ctx.restore()
    continue
   }
   const l=Math.floor(Math.min(x1,x2,x3)),r=Math.ceil(Math.max(x1,x2,x3)),top=Math.floor(Math.min(y1,y2,y3)),bottom=Math.ceil(Math.max(y1,y2,y3))
   const out=dest.data
   for(let y=top;y<bottom;y++){
    const py=y+.5-y1
    for(let x=l;x<r;x++){
     const px=x+.5-x1,s=(px*by-py*bx)/D,t=(ax*py-ay*px)/D
     if(s<-.00001||t<-.00001||s+t>1.00001)continue
     const u=U+s*du+t*eu-.5,v=clamp(V+s*dv+t*ev-.5,0,H-1.001)
     const ix=u|0,iy=v|0,fu=u-ix,fv=v-iy
     const light=a.light+(b.light-a.light)*s+(c.light-a.light)*t
     let f=(ix+W*iy)*4,o=(x+y*W)*4
     for(let j=0;j<3;j++,f++,o++){
      const p=src[f]+fu*(src[f+4]-src[f]),q=src[f+W*4]+fu*(src[f+W*4+4]-src[f+W*4])
      out[o]=(p+fv*(q-p))*light
     }
    }
   }
  }
  if(src)ctx.putImageData(dest,0,0,Math.floor(.2*W),0,Math.ceil(.7*W),H)
 }
 return {canvas,render,baby}
}
let relief=null,skinFrame=0,skinVersion=0,skinX=0,skinY=0
function restEar(){
 skinVersion++
 if(skinFrame)cancelAnimationFrame(skinFrame)
 skinFrame=skinX=skinY=0
 relief?.canvas.remove()
}
function pullEar(x,y,snap=false,model=sim){
 const img=$('img.scene'),baby=model.baby,right=model.right,version=++skinVersion
 if(!img||!img.naturalWidth){
  if(img)img.onload=()=>{if(version===skinVersion)pullEar(x,y,snap,model)}
  return
 }
 if(!relief||relief.baby!==baby){
  relief?.release?.()
  relief=earRenderer(img,baby)
 }
 const {canvas,render}=relief
 if(!canvas.isConnected)img.after(canvas)
 canvas.className='scene relief'+(right?' reverse':'')
 if(skinFrame)cancelAnimationFrame(skinFrame)
 const sx=skinX,sy=skinY,t0=performance.now(),instant=snap||quietMotion()
 function update(now){
  const t=instant?1:clamp((now-t0)/420)
  // Réponse amortie au déplacement, sans oscillation forcée en fin de geste.
  const k=t===1?1:1-Math.exp(-7*t)*(1+7*t)
  skinX=sx+(x-sx)*k;skinY=sy+(y-sy)*k
  render(skinX,skinY)
  skinFrame=t===1?0:requestAnimationFrame(update)
  if(t===1&&!x&&!y)canvas.remove()
 }
 if(instant)update(t0)
 else skinFrame=requestAnimationFrame(update)
}
