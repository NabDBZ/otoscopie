const assert=require('node:assert/strict'),open=require('./open.cjs')
const {w,run,one,live,input,click,advance,errors,closed}=open('#cas')
const next=()=>new Promise(resolve=>setTimeout(resolve,8))
async function check(){
 assert.equal(w.document.querySelectorAll('article.card').length,50)
 click('[data-act=shuffle]');await next()
 const seq=run('seq.slice()')
 let completed=0
 for(const id of seq){
  assert.equal(run('studio.id'),id)
  if(run("studio.waiting"))live('urgent')
  live('ask',0);live('ask',1)
  for(let i=0;i<(run('studio.both')?2:1);i++){
   if(i)live('side','G')
   if(!run('studio.noTouch')){live('pull');live('brace');live('aim')}
   live('center');live('rim')
  }
  if(completed===0){
   w.location.hash='#cas';await next()
   click('.vResume button');await next()
   assert.equal(run('studio.id'),id);assert.equal(run('seq.length'),5)
   assert(run('studio.examined'))
  }
  live('evidence',0);input('#stDx',completed===1?1:0);live('verify')
  if(!run('studio.urgent'))for(const a of ['item1','item0','test'])click('[data-care="'+a+'"]')
  click('[data-care="reply0"]');completed++;live('next');await next()
 }
 assert(one('#modal').open&&one('#modal').textContent.includes('4 / 5'))
 click('[data-act=visitErrors]');await next()
 assert.equal(run('seq.length'),1)
 assert.equal(run('studio.d.complete'),false);assert.equal(run('studio.id'),seq[1])
 for(const hash of ['#progres','#atlas','#technique','#ressources','#simulateur','#cas/11']){
  w.location.hash=hash;await next();advance(2)
  assert(!one('#app').innerHTML.match(/undefined|NaN/),hash)
 }
 live('ask',0);live('ask',1);live('how');click('[data-act=close]')
 assert.equal(errors.length,0)
 console.log('Série de 5, reprise du brouillon, bilan, nouvelle tentative ciblée, routage et technique en photos OK')
 closed()
}
check().catch(e=>{console.error(e);process.exit(1)})
