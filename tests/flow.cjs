const open=require('./open.cjs'),assert=require('node:assert/strict')
const {w,doc,run,advance,one,click,input,live,closed,errors}=open('#cas/20')
const care=op=>click('[data-care="'+op+'"]')
const shape=()=>{
 const ids=Array.from(doc.querySelectorAll('[id]'),el=>el.id)
 assert(ids.every((id,i)=>!id||i===ids.indexOf(id)),'duplicate: '+ids.filter((id,i)=>id&&i!==ids.indexOf(id)))
 assert(!one('#app').innerHTML.match(/undefined|NaN|\[object Object\]/),'invalid HTML')
 assert(!one('button button'))
}
async function go(){
 for(let i=0;i<50;i++){
  run('closeStudio();openStudio('+i+')')
  for(const fail of [false,true]){
   if(fail)live('restart')
   const urgent=run('studio.urgent')
   if(urgent){
    assert(!run('studio.ready'));assert(!one('[data-live="pull"]'));assert(one('[data-live="ask"]').disabled)
    live('urgent');assert(!run('studio.waiting'))
   }
   const stage=one('.stWorkbench')
   live('ask',1);live('ask',0)
   assert(one('#stReply0').textContent)
   const sides=run('studio.both')?['D','G']:[run('studio.d.side')]
   for(const side of sides){
    if(side==='G'&&sides.length>1)live('side','G')
    if(!run('studio.noTouch')){
     assert(!run('studio.ready'))
     live('aim');live('brace');assert(!run('studio.ready'))
     live('pull');await Promise.resolve();advance(2)
    }else assert(!one('[data-live="aim"]'))
    assert.equal(run('studio.ready'),true,'ready '+i)
    input('#stLight',115);input('#stZoom',1.4)
    live('rim');live('center');live('target');live('capture')
    assert.equal(run('studio.opt.hit'),true)
    assert(run('studio.d.exam[studio.d.side]===3'))
   }
   assert.equal(stage,one('.stWorkbench'))
   shape()
   if(i%7===0&&!fail){
    run('closeStudio();openStudio('+i+')')
    assert(run('studio.examined'))
    live('recall',0)
   }
   live('evidence',fail?1:0);input('#stDx',fail?2:0)
   live('verify');assert(run('studio.d.checked'))
   live('compare');click('[data-act="scopeCompare"]');click('[data-act="close"]')
   live('real');click('[data-act="close"]')
   if(!fail&&i%4===0){live('hunt');click('[data-act="huntReveal"]');click('[data-act="visitReturn"]')}
   if(!urgent){
    if(fail){care('item2');care('item3');care('test');assert(!one('[data-care="reply0"]'));care('clear')}
    care('item0');care('item1');care('test')
   }
   if(fail)care('reply1')
   care('reply0')
   assert(run('studio.d.complete'))
   assert.equal(run('state.cases['+i+'].ok'),!fail)
   care('again');care('reply0');shape();assert.equal(errors.length,0)
  }
  if(i%10===9)console.log('Parcours vérifiés '+(i+1))
 }
 run('closeStudio();progressPage()');shape()
 console.log('100 parcours, 50 corrections, comparaisons, relecture, photos et reprise OK')
 run('casesPage()');shape()
 run('closeStudio();openStudio()');shape()
 for(let g=0;g<5;g++){
  input('#stFamily',g)
  for(let v of run('practiceBank['+g+'][1].map(x=>x[0])')){
   live('example',v)
   if(!run('studio.noTouch')){
    input('#stTrack',9600);assert(run('studio.ready'));live('motion');assert(!run('studio.ready'));live('motion')
    live('pull');live('brace');live('aim');await Promise.resolve()
   }
   live('target');live('capture');live('recall',0)
   live('expand');live('expand');live('labels');live('labels')
   live('side','D');live('age',1);live('age',0);live('side','G');shape()
  }
 }
 assert.equal(errors.length,0)
 console.log('25 présentations, âge, côté, pause de sécurité et zoom OK')
 run('closeStudio()');closed()
}
go().catch(err=>{console.error(run('[studio?.id,studio?.d?.side]'));console.error(err);process.exit(1)})
