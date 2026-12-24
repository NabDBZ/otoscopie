const open=require('./open.cjs'),assert=require('node:assert/strict'),fs=require('fs')
const {w,doc,errors,run,click,one,closed}=open('#gorge')
const hit=(k,x,sel='g')=>click('[data-'+sel+'="'+k+'"]'+(x===undefined?'':'[data-'+(sel==='g'?'val':'v')+'="'+x+'"]'))
const rx=(k,x)=>hit(k,x,'rx')
const phase=p=>assert.equal(run('gState.phase'),p)
function good(){
 assert(!one('#app').textContent.match(/undefined|NaN|\[object Object\]/),one('#app').textContent.slice(-260))
 for(const im of doc.querySelectorAll('img[src]'))if(!im.getAttribute('src').startsWith('data:'))assert(fs.existsSync(im.getAttribute('src')),im.src)
 assert.equal(errors.length,0)
}
function touch(i){
 const el=one('#gRealPlane')
 el.getBoundingClientRect=()=>({left:11,top:20,width:425,height:311})
 let [x,y]=i===4?[50,99]:run('gRealZones(gState.view)['+i+']')
 let e={button:0,pointerId:1,clientX:11+x*4.25,clientY:20+y*3.11}
 el.onpointerdown(e);el.onpointermove(e);el.onpointerup(e)
}
for(const k of run('Object.keys(gFields)')){
 run('gStart(null,"white");gState.view='+k+';gState.open=true;gUpdate()')
 for(let n of [2,1,0])touch(n)
 assert.equal(run('gState.seen.length'),3,k)
 hit('plan','test')
 for(let j of [0,1,2])hit('prep',j)
 hit('start')
 touch(4);assert(run('gState.dirty'),k);hit('fresh')
 for(let j of [2,1,0])touch(j)
 assert.equal(run('gState.taken.length'),3,k)
 good()
}
console.log('Photos de prélèvement, cibles et reprise après contamination vérifiées')
for(const c of run('gCases')){
 run('gRoute("cas","'+(c.id+1)+'")')
 phase('tri')
 if(c.urgent){
  hit('tri','exam');phase('tri');assert(!one('#gRealPlane'));assert(!one('.gOral'));hit('tri',c.action)
 }else{
  for(let q=0;q<3;q++)hit('ask',q)
  hit('tri','exam');phase('exam');hit('open')
  click('[data-lens=plus]');click('[data-lens=minus]')
  click('[data-lens=switch]');assert(one('.gOral'));click('[data-lens=switch]')
  assert(one('#gRealPlane'))
  assert(run('gRealZones(gState.view).length')>0)
  touch(0)
  if(c.action==='test'&&!run('!!gFields[gState.view]')){click('.gPanel [data-lens=film]');touch(0)}
  if(run('!!gFields[gState.view]')){touch(2);touch(1)}
  good()
  hit('plan',c.action)
  if(c.action==='test'){
   for(let q=0;q<3;q++)hit('prep',q)
   hit('start')
   for(let pass=0;pass<2;pass++){
    phase('swab');touch(1);touch(2);touch(0);hit('withdraw')
    if(run('gState.phase')==='lab'){for(let q=0;q<3;q++)hit('lab',q);hit('runKit')}
    phase('read');hit('read',run('gExpected(gState.test)'))
    if(run('gState.phase')==='invalid')hit('repeat');else break
   }
  }
 }
 phase('dx');hit('dx',c.dx[0]);hit('care',0);phase('end')
 assert(one('img[src*="gorge/photos/"]'),c.title)
 good()
}
console.log('30 visites avec cliché vérifiées, dont 10 tests et 7 urgences')
run("gRoute('atlas')");assert.equal(doc.querySelectorAll('.gGallery img').length,52);good()
run("gRoute('ressources')");assert.equal(doc.querySelectorAll('.gDocs article').length,run('gSources.length'));good()
for(const k of ['sinus','poumons','urines']){
 const rs=run('rxLibrary.'+k)
 run('rxRoute("'+k+'")');good()
 if(k==='poumons'){rx('breath',5);rx('pause')}
 if(k==='sinus')rx('curve',1)
 for(const page of ['atlas','ressources','cas','progres']){
  run('rxRoute("'+k+'","'+page+'")');good()
  if(page==='ressources')assert.equal(doc.querySelectorAll('.gDocs section>article').length,rs.refs.length)
 }
 for(const c of rs.cases){
  assert(c.refs.every(i=>rs.refs[i]),c.title)
  run('rxRoute("'+k+'","cas","'+c.id+'")')
  if(c.work!=='stop')for(let i=0;i<3;i++)rx('ask',i)
  rx('tri',c.level)
  good()
  if(c.work!=='stop')rx('work',c.work)
  if(c.dip!=='-'){
   rx('clock',150);assert(one('[data-rx=pad]').disabled)
   rx('clock',60)
   for(let i=0;i<4;i++)rx('pad',i+c.dip[i])
   good();rx('dipDone')
  }
  if(c.report!=='-'){
   for(let i=0;i<4;i++)rx('row',i)
   good();rx('answer',0)
  }
  assert.equal(run('rxState.step'),'dx')
  rx('dx',c.id);assert.equal(run('rxState.step'),'done')
  good()
 }
 assert.equal(run('Object.keys(rxSaved[rxKey]).length'),rs.cases.length)
 console.log(k,rs.cases.length,'cas et',rs.refs.length,'références OK')
}
for(const link of ['urines/labo/8','urines/labo/6','urines/labo/1','sinus/cas/2','gorge/cas/4','poumons','urines','gorge','simulateur','cas']){
 run("location.hash='#"+link+"';render()")
 assert.equal(doc.querySelectorAll('.modules [aria-current=true]').length,1)
 good()
}
console.log('Navigation OK');closed()
