const {run,closed}=require('./open.cjs')('#gorge')
const assert=require('node:assert/strict')
const quote=s=>/[;"\r\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s
const rows=[['Module','Cas fictif','Titre','Âge simulé','Conclusion pédagogique','Justification','Suivi','Sources cliniques','Liens','Date de la revue documentaire']]
for(const [k,n] of Object.entries({oreille:50,gorge:30,sinus:9,poumons:9,urines:10})){
 const list=run('rxIndex("'+k+'")')
 assert.equal(list.length,n,k)
 for(const c of list){
  assert.ok(c.title&&c.age&&c.conclusion&&c.explanation&&c.follow&&c.refs.length,k+' '+c.n)
  for(const r of c.refs)assert.ok(r.title&&new URL(r.url).protocol==='https:',k+' '+c.n)

  rows.push([k[0].toUpperCase()+k.slice(1),String(c.n),c.title,c.age,c.conclusion,c.explanation,c.follow,c.refs.map(r=>r.title).join(' | '),c.refs.map(r=>r.url).join(' | '),'2026-12-24'])
 }
}
require('fs').writeFileSync('clinique/renvois.csv','\ufeff'+rows.map(row=>row.map(quote).join(';')).join('\n')+'\n')
closed()
