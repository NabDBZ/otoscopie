// Le degré d'alerte est propre à la vignette fictive.
const alerts=[8,9,27,28,29,46,47,49],rapid=[3,4,5,6,7,16,18,19,22,23,35,36,38,39,42,43,44,45,48]
function severity(id){
 if(alerts.includes(id))return 'Urgence immédiate'
 if(rapid.includes(id))return 'Évaluation prioritaire'
 if(id===20||id===1)return 'Tableau léger'
 if(id===21||id===24)return 'Tableau modéré à réévaluer'
 return 'Évaluation et suivi adaptés'
}
const vision=[
 ['M02','Que délimitent les petits anneaux sous le manche du marteau ?','Des bulles dans un épanchement','Plusieurs perforations','Des tubes transtympaniques'],
 ['N01','Quel repère clair, oblique, descend vers le centre du tympan ?','Le manche du marteau','La limite d’un niveau liquide','Le conduit auditif externe'],
 ['A01','Quel élément visuel appuie le plus une OMA si la douleur est récente ?','Le bombement opaque qui efface les repères','La couleur rouge à elle seule','Un ménisque ambré isolé'],
 ['E10','Que peut-on documenter ici ?','Conduit rétréci, intégrité tympanique inconnue','Tympan intact et mobile','Épanchement moyen confirmé'],
 ['D01','Quel signe invite à questionner le patient sur le prurit ?','Les squames blanches à l’entrée du conduit','Un niveau de liquide derrière la membrane','Une perforation centrale'],
 ['X06','Quelle structure régulière est visible sur le tympan ?','Un tube de ventilation','Une bulle de liquide','Un bouchon de cérumen'],
 ['B04','Après un changement de pression, quel signe retient votre attention ?','Un arc violacé périphérique','Des dépôts cotonneux','Une perforation centrale étendue'],
 ['X04','Comment décrire cette formation arrondie et brillante ?','Une cloque à la surface du tympan','Des squames sèches dans le conduit','Une plaque de tympanosclérose'],
 ['M01','Quel indice faut-il chercher dans la partie basse de la membrane ?','Une interface entre de l’air et du liquide','Une poche supérieure avec kératine','Un tube obstrué'],
 ['X11','En présence d’une otorrhée fétide persistante, que faut-il exclure ?','Un cholestéatome','Une simple réaction au nickel','Une obstruction par cérumen seule'],
 ['X01','Quelle conclusion reste défendable sur cette vue ?','Le tympan est masqué par du cérumen','Le tympan est normal','Le tympan est bombé'],
 ['X12','Quelle précaution prendre devant cette masse violacée ?','Éviter de la toucher et orienter en ORL','Tenter de la retirer comme un bouchon','Conclure à une OME et attendre']
]
let deck=[],trial=0,points=0,revealed=false
function startQuiz(){deck=shuffle(vision);points=trial=0;quizPhoto()}
function quizPhoto(){
 revealed=false
 if(trial===deck.length){show('<div class="overline">Lecture de clichés</div><h2>'+points+' bonnes réponses sur '+deck.length+'</h2><p>Reprenez la série dans un autre ordre ou comparez les photographies dans l’atlas. Ce résultat d’entraînement ne constitue pas une validation de compétence.</p><div class="flex"><button class="primary" data-act="vision">Recommencer</button><button class="secondary" data-act="close">Retour à l’atlas</button></div>');return}
 const [k,q,...opts]=deck[trial]
 show('<div class="overline">Lecture de clichés · '+(trial+1)+' / '+deck.length+'</div><h2>'+q+'</h2><div class="quizimage">'+modalImg(k)+'</div><div class="options">'+shuffle([0,1,2]).map(n=>'<button class="option" data-act="photoreply" data-id="'+n+'"><span class="radio"></span>'+opts[n]+'</button>').join('')+'</div><div id="reply" aria-live="polite"></div>','wide')
}
function photoReply(i){
 if(revealed)return
 revealed=true
 const k=deck[trial][0]
 if(i===0)points++
 $$('.option',modal).forEach(b=>{b.disabled=true
 if(Number(b.dataset.id)===0)b.classList.add('right')
 else if(+b.dataset.id===i)b.classList.add('incorrect')})
 $('#reply').innerHTML='<div class="feedback '+(i===0?'good':'wrong')+'"><strong>'+(i===0?'Bien vu':'À revoir')+'</strong>'+atlas[k][1]+credit(k)+'</div><button class="primary" data-act="photoNext">'+(trial===deck.length-1?'Résultat':'Photo suivante')+'</button>'
 $('#reply').scrollIntoView({block:'nearest'})
}
