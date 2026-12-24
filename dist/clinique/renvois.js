// Une seule correspondance pour les pages des formateurs et les exports.
function rxIndex(key){
 if(key==='oreille')return exercises.map(c=>{
  const t=entretiens[c.id]
  return {n:c.id+1,title:c.title,age:c.age,conclusion:c.choices[0],explanation:c.a+' '+t.reason,
   follow:t.change+' → '+t.plans[0]+' '+t.why,refs:earRefs[c.id].map(n=>sources[n-1]),photos:[]}
 })
 const throat=key==='gorge',mod=rxLibrary[key],cases=throat?gCases:mod.cases,library=throat?gSources:mod.refs
 return cases.map((c,id)=>{
  let indices=c.refs.slice()
  if(throat){
   if(c.action==='test')indices.push(16,17,6,...(c.test==='naan'?[]:[15]))
   if(c.urgent)indices.push(16)
   if(c.follow==='treat')indices.push(23,24)
  }else{
   if(c.dip!=='-')indices.push(7,19,20,...(c.child?[8,9]:[1,11]))
   if(c.report!=='-')indices.push(15,...(c.child?[9]:[3,18]))
  }
  return {n:id+1,title:c.title,age:throat?c.age+' ans':c.age,conclusion:throat?gDx[c.dx[0]]:c.dx,
   explanation:throat?c.reason:c.why,follow:throat?gFollow[c.follow][0]:c.follow,
   refs:[...new Set(indices)].sort((a,b)=>rxPriority(library[a])-rxPriority(library[b])).map(i=>library[i]),
   photos:throat?gDossiers[id].map(n=>gPhotos[n-1].file):[]}
 })
}
function rxPriority(r){
 const h=new URL(r.url).hostname
 return /qc[.]ca$|quebec[.]ca$|urgencehsj[.]ca$/.test(h)?0:h.endsWith('.ca')||h==='choisiravecsoin.org'||h==='canadiantaskforce.ca'||h==='www.rochecanada.com'?1:2
}
function rxTrace(key){
 const list=rxIndex(key)
 return `<section class="rxTrace"><h2>Retrouver la source d’un cas</h2>
 <p>Les âges, les symptômes et les résultats servent à l’exercice. La correction s’appuie sur les documents ci-dessous. Les décisions de triage sont des applications pédagogiques à une situation fictive.</p>
 <details><summary>Afficher les ${list.length} corrections</summary>${list.map(c=>`<details><summary>${gNum(c.n)} · ${c.title} · ${c.age}</summary>
 <h3>${c.conclusion}</h3><p>${c.explanation}</p><p><b>Suivi</b> · ${c.follow}</p>
 ${c.refs.map(r=>`<a href="${r.url}" target="_blank" rel="noopener">${r.title} ↗</a>`).join('')}
 <a href="#${key==='oreille'?'cas/'+(c.n-1):key+'/cas/'+c.n}">Refaire cette consultation →</a></details>`).join('')}</details>
 <a href="clinique/renvois.csv" download>Télécharger la grille des 108 cas (CSV)</a></section>`
}

function rxMemo(){
 const topics={
 sinus:[
 ['Chronologie chez l’adulte','Vérifier douleur faciale ou dentaire unilatérale, congestion et écoulement coloré. Au moins deux de ces symptômes sont recherchés. La persistance sans amélioration de 10 à 14 jours ou une rechute après amélioration vers le 5ᵉ au 7ᵉ jour évoquent une cause bactérienne. Évaluer l’impact sur les activités et le sommeil.',[0,1]],
 ['Particularités de l’enfant','Préciser la durée de la toux diurne et de la rhinorrhée purulente, puis rechercher une amélioration suivie d’une rechute. Une autre présentation associe d’emblée fièvre ≥ 39 °C et rhinorrhée purulente pendant au moins trois jours consécutifs.',[2,3]],
 ['Quand orienter sans attendre','Un œdème ou une rougeur autour de l’œil en contexte de rhinosinusite nécessite une orientation hospitalière urgente. Rechercher aussi atteinte de l’état général et signes neurologiques. Ne pas attendre une radiographie de routine.',[1,2,4,10]]],
 poumons:[
 ['Toux et bronchite','Vérifier durée, dyspnée, douleur pleurale, température, pouls, fréquence respiratoire et signes focaux. Une bronchite aiguë simple chez une personne en santé ne justifie habituellement ni radiographie ni antibiotique. Quintes, vomissements après la toux et exposition font envisager la coqueluche.',[0,1,6,11]],
 ['Pneumonie possible','Une évaluation médicale est nécessaire en présence de dyspnée ou de douleur à la respiration. Rechercher confusion et détresse respiratoire. Chez l’adulte, si le diagnostic reste incertain ou une complication est suspectée, la radiographie est fortement recommandée. Le CRB65 intervient après le diagnostic et ne remplace pas le jugement clinique.',[1,12]],
 ['Compter chez l’enfant','Au calme, compter pendant 60 secondes. Les limites supérieures du tableau de la SCP sont de 60/min avant 2 mois, 50/min de 2 à 12 mois, 40/min de 1 à 5 ans et 30/min après 5 ans. Vérifier aussi le tirage, les apports, la saturation et l’état général. Une détresse respiratoire ou une respiration accélérée avec fièvre impose une évaluation urgente.',[2,3,13]]],
 urines:[
 ['Avant de tester','Vérifier symptômes, fièvre, douleur au flanc, facteurs de complication et exclusions du protocole. Quand le laboratoire est facilement accessible, l’INESSS privilégie son analyse. Si une culture est indiquée, joindre si possible une analyse urinaire de laboratoire, même après bandelette. Ne pas attendre les résultats en cas de suspicion de pyélonéphrite.',[0,1,2,4]],
 ['Bandelette et dépistage','Les nitrites négatifs n’excluent pas une infection. Les leucocytes ne précisent pas la cause de l’inflammation. Chez l’enfant, une culture sur sac ne confirme pas une infection. Un nourrisson de 90 jours ou moins avec température rectale ≥ 38 °C doit être évalué immédiatement dans un milieu équipé.',[1,8,9,10,11]],
 ['À la réception du rapport','Vérifier identité, dates, mode de collecte, prise antérieure d’antibiotique, nom et nombre d’espèces, quantité, unités et commentaires. Comparer le traitement en cours à la légende du laboratoire. Une mention S ne garantit pas que le médicament convient au foyer infectieux. Ne pas classer des antibiotiques d’après la seule valeur numérique de leurs CMI.',[3,9,11,15,16,18]],
 ['Fermer la boucle du suivi','Recontacter la personne, réévaluer symptômes et tolérance, transmettre le résultat à l’équipe responsable, consigner la décision et vérifier qu’elle a été mise en œuvre. Une absence d’amélioration à 48 h, une aggravation, une résistance ou une culture négative discordante nécessitent une réévaluation selon le contexte.',[3,5,13,17,23]]]
 }
 return '<section><h2>Repères pratiques</h2>'+topics[rxKey].map(([t,p,refs])=>`<h3>${t}</h3><p>${p}</p>${rxSources(refs)}`).join('')+'</section>'
}
