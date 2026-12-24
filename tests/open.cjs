const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),vm=require('vm')
function open(hash='',reduce=true){
 const log=new VirtualConsole()
 const errors=[]
 log.on('jsdomError',e=>{console.error(e.message,e.detail?.stack?.slice(0,240));errors.push(e)});log.sendTo(console,{omitJSDOMErrors:true})
 const dom=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://formation.test/'+hash,runScripts:'outside-only',virtualConsole:log})
 const w=dom.window,doc=w.document
 w.matchMedia=()=>({matches:reduce})
 w.scrollTo=()=>{}
 w.HTMLElement.prototype.scrollIntoView=function(){}
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
 w.HTMLDialogElement.prototype.close=function(){this.open=false}
 w.HTMLElement.prototype.setPointerCapture=function(){}
 w.HTMLElement.prototype.getBoundingClientRect=function(){return {left:0,top:0,bottom:450,width:600,height:450}}
 let stamp=0,queue=new Map(),count=0
 w.requestAnimationFrame=fn=>{queue.set(++count,fn);return count}
 w.cancelAnimationFrame=n=>queue.delete(n)
 w.performance.now=()=>stamp
 function advance(frames=1,period=40){
  for(let k=0;k<frames;k++){stamp+=period;const q=[...queue.values()];queue.clear();for(let f of q)f(stamp)}
 }
 const ctx=dom.getInternalVMContext(),run=s=>vm.runInContext(s,ctx)
 for(const s of doc.scripts)vm.runInContext(fs.readFileSync(s.getAttribute('src'),'utf8'),ctx,{filename:s.getAttribute('src')})
 const one=sel=>doc.querySelector(sel),click=sel=>{let b=one(sel);if(!b)throw Error('Manque '+sel); if(b.disabled)throw Error('Désactivé '+sel);b.click()}
 const input=(sel,value)=>{const b=one(sel);b.value=value;b.dispatchEvent(new w.Event('input',{bubbles:true}))}
 const live=(a,v)=>click('[data-live="'+a+'"]'+(v==null?'':'[data-value="'+v+'"]'))
 const closed=()=>{run('closeStudio()');dom.window.close()}
 return {w,doc,run,advance,one,click,input,live,closed,errors}
}
module.exports=open
