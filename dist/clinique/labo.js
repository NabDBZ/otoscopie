const rxPads=['Leucocytes','Nitrites','Sang','Protéines']
const rxSwatches=[['#f6e6c8','#996999'],['#fff6f2','#e57a9b'],['#efc85b','#36857d'],['#e9d768','#7ab78c']]
const rxReports={
 resistant:{label:'E. coli · A résistant',method:'Milieu de jet avant antibiotique',culture:'Escherichia coli seul · ≥ 10⁸ UFC/L',ab:'A · R &nbsp; B · S &nbsp; C · I',note:'La souche est résistante à A, le traitement en cours. Contacter sans délai le professionnel responsable, réévaluer les symptômes et vérifier le foyer. Une mention S ne suffit pas à choisir B.',q:'Quel élément impose une révision du traitement ?',yes:'La résistance de la souche à A, le traitement en cours',no:['La disponibilité du produit B sans autre vérification','Une lettre I équivalant toujours à S']},
 asym:{label:'E. coli seul · ≥ 10⁸ UFC/L',method:'Milieu de jet',culture:'Escherichia coli seul · ≥ 10⁸ UFC/L',ab:'A · S &nbsp; B · S',note:'Les sensibilités indiquent l’activité attendue, sans déterminer à elles seules la nécessité de traiter. Revoir les symptômes, la grossesse et les interventions prévues.',q:'Que faut-il vérifier avant de conclure ?',yes:'Symptômes et indication particulière de dépistage',no:['Seulement le premier antibiotique marqué S','Seulement la couleur de l’urine']},
 enfant:{label:'E. coli · 10⁸ UFC/L à mi-jet',method:'Milieu de jet avant antibiotique',culture:'Escherichia coli seul · 10⁸ UFC/L',ab:'A · S &nbsp; B · R',note:'À mi-jet chez cette enfant symptomatique, cette croissance unique et le dépistage positif concordent. Revoir le choix du traitement à la lumière du résultat.',q:'Qu’est-ce qui soutient la conclusion ?',yes:'Symptômes, analyse positive et croissance unique significative à mi-jet',no:['L’âge seul','La seule présence d’une lettre S']},
 mixte:{label:'Flore mixte · sac collecteur',method:'Sac collecteur · prélèvement initial',culture:'Flore mixte · plusieurs espèces',ab:'Aucun antibiogramme communiqué',note:'Une culture sur sac ne confirme pas l’infection. La flore mixte évoque une contamination. Chez cet enfant fébrile, organiser une évaluation aujourd’hui et un prélèvement fiable pour culture.',q:'Comment utiliser ce rapport ?',yes:'Refaire le prélèvement pour culture par une méthode fiable chez cet enfant fébrile',no:['Conclure à plusieurs infections confirmées','Exclure toute infection malgré la fièvre']}
}
function rxDipText(c){return rxPads.map((p,i)=>p+' '+(c.dip[i]==='+'?'+':'−')).join(' · ')}
function rxStrip(s){
 const c=s.c,read=s.seconds===60,existing=[2,4,6,8].includes(c.id)
 return `<div class="rxDarkLab"><div class="rxKicker">${I('clock')} ${existing?'Résultat antérieur · relecture':'Exercice de lecture'} · ${c.age}</div>
 <h2>${read?'Comparez les plages':'Lecture visuelle'}</h2>
 <p>${existing?'Aucun nouveau test demandé. Reconstitution pédagogique à partir du dossier.':'Quatre paramètres sélectionnés. Couleurs et disposition schématiques.'}</p>
 <div class="rxMeter">
 <div>Paramètre</div><div>Test</div><div>−</div><div>+</div>
 ${rxPads.map((k,i)=>`<span>${k} ${s.reads[i]?'✓':''}</span><div class="rxTape"><b style="--sw:${read?rxSwatches[i][+(c.dip[i]==='+')]:'#ddd'}" aria-label="${read?c.dip[i]==='+'?'Résultat positif sur la plage du test':'Résultat négatif sur la plage du test':'Non lu'}"></b></div>
 ${['-','+'].map((signe,j)=>`<button data-rx="pad" data-v="${i}${signe}" aria-label="${k} · résultat ${j?'positif':'négatif'}" aria-pressed="${s.reads[i]===signe}" ${!read?'disabled':''}><b style="--sw:${rxSwatches[i][j]}"></b></button>`).join('')}`).join('')}</div>
 <div class="rxTicks">${[0,30,60,150].map(t=>rxBtn('clock',t+' s',t,s.seconds===t?'rxTick isTick':'rxTick')).join('')}</div>
 <p aria-live="polite">${read?'Temps de lecture de cet exercice. Choisissez la couleur de référence correspondant à chaque plage.':s.seconds>120?'Après deux minutes, ne pas interpréter le changement de couleur. Rejouez la lecture simulée au délai prévu.':'Temps simulé. Sélectionnez la fenêtre de lecture de cet exercice.'}</p></div>`
}
function rxDipQuestion(s){
 const c=s.c,read=s.reads.filter(Boolean).length===4
 return `<h2>Exercice Chemstrip®</h2><p>Modèle pédagogique inspiré de la lecture visuelle. La procédure citée pour le 10 SG prévoit une lecture à 60 s. La plage « Leucocytes » détecte l’estérase leucocytaire. Dans cette procédure américaine, une trace est relue à 120 s. Aucune trace ambiguë n’est simulée ici.</p>
 <div class="gNote">${s.reads.filter(Boolean).length} / 4 plages relevées. ${read?rxDipText(c):'Réglez le temps et sélectionnez les cases « − » ou « + » qui correspondent à la bande centrale.'}</div>
 ${read?`<p>${c.id===4?'Ce résultat antérieur ne justifie pas de traitement à lui seul. Revoir les symptômes et l’indication du test.':c.id===6?'Le dépistage sur sac est positif. Chez cet enfant fébrile, il faut une culture sur un nouveau prélèvement fiable. Le rapport initial provient du sac.':c.child?'Confrontez le dépistage aux symptômes et au mode de collecte.':c.dip.startsWith('--')?'Les deux marqueurs négatifs diminuent la probabilité. Des symptômes persistants justifient une réévaluation.':'Leucocytes ou nitrites peuvent appuyer une suspicion chez une personne symptomatique. Les nitrites négatifs ne suffisent pas pour exclure une infection.'} ${c.dip[2]==='+'||c.dip[3]==='+'?(c.dip[2]==='+'&&c.dip[3]==='+'?'Le sang et les protéines détectés justifient':c.dip[2]==='+'?'Le sang détecté justifie':'Les protéines détectées justifient')+' une analyse en laboratoire selon le protocole québécois.':''}</p>`:''}
 ${rxBtn('dipDone',c.report!=='-'?'Ouvrir le rapport de culture':'Interpréter le dossier','','primary',!read||s.seconds!==60)}
 <p class="gHint">Ce dessin ne sert jamais à lire un vrai test. Vérifier le modèle, le mode de lecture, la péremption, les contrôles, la notice et le nuancier du flacon. Consigner les degrés et unités réellement lus.</p>
 ${rxSources([...(c.child?[8,9]:[1,11]),7,...(c.id===4?[17]:[]),19,20,21])}`
}
function rxReport(s){
 const c=s.c,r=rxReports[c.report]
 const rows=[['Prélèvement',r.method],['Culture et quantité',r.culture],['Antibiogramme',r.ab],['Contexte à rapprocher',c.past]]
 return `<section class="rxPaper"><div class="rxKicker">${I('case')} Dossier fictif U${gNum(c.id)} · ${c.age}</div><h2>Culture d’urine</h2><p>${c.id===3?'Résultat communiqué après l’évaluation médicale et le début du traitement empirique par A.':c.id===6?'Rapport initial sur sac, déjà transmis à la famille.':'Rapport final simulé · Identité et date à vérifier à réception.'}</p>
 ${rows.map(([k,v],i)=>rxBtn('row',`<span><small>${k}</small>${v}</span>${I(s.fields.includes(i)?'check':'plus',19)}`,i,'rxReportRow'+(s.fields.includes(i)?' checked':''))).join('')}
 <p class="gHint">UFC = unités formant colonie. Les lettres A, B et C sont des codes fictifs d’antibiotiques. Aucune dose ni ordonnance n’est simulée.</p></section>`
}
function rxReportQuestion(s){
 const c=s.c,r=rxReports[c.report],i=s.fields.at(-1)
 if(!s.options)s.options=shuffle([0,1,2])
 const hints=['Vérifiez la personne, les dates et le type de recueil. Une culture sur sac ne confirme pas l’infection chez un enfant. Une prise antérieure d’antibiotique peut modifier les résultats.','Lisez le germe, le nombre d’espèces, la quantité et les unités. 10⁸ UFC/L correspond à 10⁵ UFC/mL. Ce chiffre ne constitue pas un seuil universel.','Selon la légende FDA illustrée, S indique une sensibilité, R une résistance et I une réponse moins certaine. Lire la légende du laboratoire et vérifier le site. Une mention urinaire particulière ne se transpose pas au rein.','Rapprochez les résultats des symptômes actuels, du traitement déjà donné, de la grossesse et des risques. Désignez qui communiquera le résultat et documentez le suivi.']
 if(c.report==='mixte'){
  hints[1]='Plusieurs espèces sur un prélèvement au sac évoquent une contamination. Ce rapport ne permet ni de confirmer ni d’exclure une infection.'
  hints[2]='Aucune sensibilité individuelle n’est communiquée. Ne déduisez ni sensibilité ni résistance et ne choisissez pas d’antibiotique sur cette base.'
  hints[3]='Fièvre sans foyer et dépistage positif chez un enfant de 18 mois. Organiser une évaluation aujourd’hui. La SCP privilégie le prélèvement par cathéter pour culture chez l’enfant incontinent.'
 }else{
  if(c.report==='enfant')hints[1]='Chez cette enfant symptomatique avec analyse positive, la croissance d’un seul uropathogène à 10⁸ UFC/L (10⁵ UFC/mL) atteint le repère pédiatrique à mi-jet. Les repères varient avec le type de prélèvement.'
  if(c.report==='resistant'){
   hints[2]='La souche est résistante à A. Selon la légende illustrée, la souche est sensible à B et de sensibilité intermédiaire à C. Vérifier le site, les allergies, la fonction rénale et les interactions avant de choisir un agent actif.'
   hints[3]=c.id===3?'Une pyélonéphrite possible impose de vérifier sans délai la couverture du foyer rénal. Une concentration élevée dans l’urine ne garantit pas une efficacité dans le tissu rénal.':'Les symptômes persistent après 48 h sous A. Réévaluer aujourd’hui, vérifier l’adhésion, joindre le professionnel responsable, organiser un traitement adapté et consigner le suivi.'
  }
  if(c.report==='asym')hints[3]=c.id===10?'La grossesse est une indication particulière de dépistage. Transmettre rapidement le rapport à l’équipe prénatale pour un traitement adapté à la grossesse et aux sensibilités.':'La personne est asymptomatique et sans indication particulière de dépistage. Une odeur isolée et ce résultat ne justifient ni nouvel examen ni antibiotique.'
 }
 return `<h2>Que vérifier à réception ?</h2><p>Explorez les quatre lignes du rapport. Vérifiez le libellé du laboratoire avant toute interprétation.</p><div class="gNote">${i==null?'Commencez par le mode de prélèvement.':hints[i]}</div>
 ${s.fields.length===4?'<h3>'+r.q+'</h3>'+s.options.map(n=>rxBtn('answer',[r.yes,...r.no][n],n)).join(''):'<b>'+s.fields.length+' / 4 vérifications</b>'}
 ${c.report==='mixte'?'':'<details><summary>Lire les sensibilités du laboratoire</summary><p>Dans le référentiel illustré, S signifie sensible, I intermédiaire, R résistant et SDD sensible selon le schéma posologique. Une mention I avec exposant urinaire demande de lire le commentaire du laboratoire. La CMI est la concentration minimale inhibitrice. Les seuils dépendent de la bactérie et de l’antibiotique. Ne classez pas deux produits selon leurs seules CMI. L’absence de résultat pour un produit ne permet pas de conclure.</p></details>'}
 ${rxSources(c.child?(c.report==='mixte'?[8,9]:[8,9,15,16]):[3,5,6,11,14,15,16,18,...(c.id===10?[22]:[]),...(c.id===3?[2,4,13]:[])])}`
}
function rxAction(a,v){
 const s=rxState,n=Number(v)
 if(a==='clock'){s.seconds=n;if(n!==60)s.reads=[];return true}
 if(a==='pad'){
  const i=+v[0]
  if(s.seconds!==60)return false
  if(s.c.dip[i]!==v[1]){rxWrong('Comparez la couleur de la ligne « '+rxPads[i]+' » aux deux cases de la même ligne.');return false}
  s.reads[i]=v[1];return true
 }
 if(a==='dipDone'){s.step=s.c.report==='-'?'dx':'report';return true}
 if(a==='row'){s.fields=s.fields.filter(i=>i!==n).concat(n);return true}
 if(a==='answer'){
  if(n!==0){rxWrong(rxReports[s.c.report].note);return false}
  s.step='dx';return true
 }
 return false
}
