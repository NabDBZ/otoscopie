function rxHome(){
 const k=rxKey,lab=k==='urines'
 app.innerHTML=rxTop(rxActive.title,rxGo('/cas',I('case',17)+' '+rxActive.cases.length+' cas cliniques'),'Pratique guidée · Enfant et adulte')+
 `<div class="gBench"><div class="gLeft" id="rxModel"></div><section class="gPanel"><h2>${rxActive.lead}</h2><p>${rxActive.sub}</p><div id="rxNote"></div></section></div>`+rxFoot()
 if(lab){
  $('#rxModel').innerHTML=`<div class="rxDarkLab"><div class="rxKicker">${I('grid')} Laboratoire · Pratique libre</div><h2>Chemstrip®</h2><p>Choisissez un dossier pour comparer les plages d’une bandelette simulée ou ouvrir une culture déjà reçue.</p>
  ${[[1,'Lecture des couleurs','Deux marqueurs'],[2,'Résultat discordant','Symptômes persistants'],[8,'Retour de laboratoire','Traitement en cours'],[6,'Collecte chez l’enfant','Rapport sur sac']].map(([id,t,u])=>rxGo('/labo/'+id,`<span>${t}<small>${u}</small></span>${I('play',17)}`,'rxLabLink')).join('')}</div>`
  $('#rxNote').innerHTML=`<div class="rxPair">${rxPic('dstrip',false)}${rxPic('py',false)}</div><p class="gHint">Les quatre plages schématiques ne remplacent pas le nuancier du flacon. Consultez le dossier complet pour vérifier l’indication du test.</p>${rxGo('/labo/8','Interpréter un antibiogramme','primary')}${rxSources([1,3,7,15,18,20])}`
 }else if(k==='sinus')rxCurve(0)
 else rxBreath(1)
}
function rxCurve(n){
 const model=[
  ['Amélioration',[1,3,5,6,5,4,3,2,1,1,0,0,0,0],'Des sécrétions colorées durant un rhume qui s’améliore ne suffisent pas à retenir une cause bactérienne.',1],
  ['Persistance',[1,3,5,5,5,5,5,5,5,5,5,5,5,5],'Chez l’adulte, examiner les symptômes principaux et leur retentissement. Une persistance de 10 à 14 jours sans amélioration fait envisager une composante bactérienne.',3],
  ['Rechute',[1,4,5,4,3,2,4,6,7,7,7,7,7,7],'Après une amélioration, une aggravation après 5 à 7 jours évoque une évolution biphasique. Rechercher les complications et évaluer le retentissement.',4]
 ][n]
 $('#rxModel').innerHTML=`<div class="rxDarkLab"><div class="rxKicker">${I('clock')} Adulte · Évolution sur 14 jours</div>
 <h2>${model[0]}</h2><p>Gêne ressentie au fil des jours · tracé fictif</p>
 <div id="rxBars" aria-hidden="true">${model[1].map((h,i)=>`<i style="height:${h*12+5}%"><span>${i+1}</span></i>`).join('')}</div>
 <label class="rxSlider">Jour <output id="rxDay">14</output><input id="rxPeriod" type="range" min="1" max="14" value="14"></label>
 <div class="gRow">${['Amélioration','Persistance','Rechute'].map((t,i)=>rxBtn('curve',t,i,'gGlass '+(i===n?'isTick':''))).join('')}</div></div>`
 const move=()=>{
  const d=+$('#rxPeriod').value
  $$('#rxBars i').forEach((el,i)=>el.style.opacity=i<d?1:.13)
  $('#rxDay').value=d
  $('#rxNote').innerHTML=`<div class="gNote" aria-live="polite"><b>Jour ${d}</b><br>${d<(n===2?7:n===1?10:5)?'À ce stade, reconstituez la trajectoire et vérifiez les signaux d’alarme. Le nombre de jours seul ne suffit pas.':model[2]}</div><p>Œdème ou rougeur autour de l’œil, céphalée intense, fièvre mesurée persistante au-dessus de 38 °C ou atteinte importante de l’état général chez l’adulte justifient une orientation hospitalière urgente.</p>${rxGo('/cas/'+model[3],'Essayer ce cas')}${rxSources([0,1])}`
 }
 $('#rxPeriod').oninput=move;move()
}
function rxBreath(i){
 const c=rxActive.cases[i-1],d=i===1?16:i===5?46:25
 $('#rxModel').innerHTML=`<div class="rxDarkLab"><div class="rxKicker">${I('clock')} Respiration simulée · ${c.age}</div>
 <div class="rxRate"><div class="rxLungs" style="--period:${60/d}s"><svg viewBox="0 0 240 170" width="100%" role="img" aria-label="Illustration du rythme respiratoire">
 <path fill="none" stroke="#cdeceb" stroke-width="10" stroke-linecap="round" d="M120 12v51L76 93m44-30 44 30"/>
 <path fill="#7bcec2" d="M106 46Q96 11 58 44Q17 83 20 139Q22 166 57 150L94 136Q106 126 106 111Z"/>
 <path fill="#7bcec2" d="M134 46Q144 11 182 44Q223 83 220 139Q218 166 183 150L146 136Q134 126 134 111Z"/>
 <path fill="none" stroke="#e6fffb" stroke-width="4" stroke-linecap="round" d="M105 75L63 105M81 92l-16-14m16 14v25M135 75l42 30m-18-13 16-14m-16 14v25"/></svg></div></div>
 <h2>${d} respirations / minute</h2><p>Rythme illustratif, sans mesure clinique. ${c.exam}</p>
 <div class="gRow">${[[1,'34 ans'],[4,'42 ans'],[5,'4 ans']].map(([j,t])=>rxBtn('breath',t,j,'gGlass '+(i===j?'isTick':''))).join('')}${rxBtn('pause','Pause','','gGlass')}</div></div>`
 $('#rxNote').innerHTML=`<div class="gNote">${c.why}</div>
 <p>${c.child?'Chez l’enfant, compter les respirations au calme sur 60 secondes et utiliser les repères de son âge.':'Chez l’adulte par ailleurs sain, les CDC invitent à vérifier notamment un pouls ≥ 100/min, une fréquence respiratoire ≥ 24/min, une température orale ≥ 38 °C et les signes pulmonaires focaux. Aucune valeur isolée ne pose le diagnostic.'}</p>
 ${rxGo('/cas/'+i,'Explorer la consultation')}${rxSources(c.refs.concat(c.child?[3]:[6]))}`
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-rx]');if(!b)return
 if(b.dataset.rx==='curve')rxCurve(+b.dataset.v)
 if(b.dataset.rx==='breath')rxBreath(+b.dataset.v)
 if(b.dataset.rx==='pause'){
  const el=$('.rxLungs'),pause=el.style.animationPlayState!=='paused'
  el.style.animationPlayState=pause?'paused':'running';b.textContent=pause?'Reprendre':'Pause'
 }
})
