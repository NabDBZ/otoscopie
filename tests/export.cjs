const {run,closed}=require('./open.cjs')('#gorge')
const quote=s=>/[;"\r\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s
const rows=[['Module','Cas fictif','Titre','Âge simulé','Conclusion pédagogique','Justification','Suivi','Sources cliniques','Liens','Date de la revue documentaire']]
for(const k of ['gorge','sinus','poumons','urines']){
 for(const c of run('rxIndex("'+k+'")')){
  rows.push([k[0].toUpperCase()+k.slice(1),String(c.n),c.title,c.age,c.conclusion,c.explanation,c.follow,c.refs.map(r=>r.title).join(' | '),c.refs.map(r=>r.url).join(' | '),'2026-12-24'])
 }
}
require('fs').writeFileSync('clinique/renvois.csv','\ufeff'+rows.map(row=>row.map(quote).join(';')).join('\n')+'\n')
closed()
