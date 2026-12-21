// Photo de comparaison, difficulté, titre, réponse attendue, distracteurs.
const exercises = `
A06|1|Un tympan rouge|Revoir l’enfant apaisé et chercher une autre cause|Retenir une OMA sur la seule couleur|Conclure à une otite externe
A05|1|Douleur depuis hier|OMA probable, soulager et assurer un suivi rapproché|Écarter l’OMA en raison de la faible fièvre|Retenir une simple dermatite
A02|2|Les deux oreilles|La conduite dépend du référentiel et du suivi possible|La bilatéralité impose toujours de surveiller seulement|Les recommandations sont identiques partout
A01|2|Otalgie à cinq mois|Faire évaluer sans délai pour traitement initial|Observer seul deux jours sans réévaluation|Attendre l’apparition de fièvre
A03|1|Fièvre et otalgie|Faire évaluer rapidement pour complications et traitement|Attendre un écoulement avant toute évaluation|Conclure à une OME isolée
X09|2|La douleur a cessé|Suspecter une OMA perforée et orienter le jour même|Considérer le soulagement comme une guérison|Retenir une otite externe simple
X06|2|Écoulement sur tube|Faire évaluer pour des gouttes adaptées au tube|Une antibiothérapie orale est systématique|Un tube exclut une otorrhée infectieuse
X01|1|Vue obstruée|Évaluer la fièvre et faire dégager le conduit sous contrôle visuel|Documenter un tympan normal|Confirmer une OMA sur les pleurs
A02|3|Gonflement derrière l’oreille|Urgence hospitalière pour suspicion de mastoïdite|Attendre la fin du traitement avant le contrôle|Attribuer le gonflement à l’oreiller
A08|3|Fièvre du nourrisson|Évaluation hospitalière immédiate|Revoir seulement si la fièvre atteint 39 °C|Se limiter à un contrôle du tympan demain
M01|1|Audition assourdie|Suivre un épanchement résiduel et vérifier l’audition|Reprendre d’emblée un antibiotique|Évoquer en premier une perforation
M02|1|Des bulles bien visibles|Évoquer une OME et évaluer la gêne auditive|Retenir une OMA sévère|Conclure à une myringite bulleuse
X07|2|Pression négative|Dysfonction tubaire possible sans preuve de liquide|Le type C confirme l’OMA|Le type C prouve une perforation
M05|2|Une courbe plate|Épanchement probable, évaluer l’audition|Considérer ce tracé comme normal|Conclure à une infection bactérienne certaine
X06|2|Un volume élevé|Vérifier la perméabilité du tube et l’intégrité de la membrane|Conclure à une OME sur le tracé seul|Évoquer uniquement une erreur de côté
X01|1|Un volume très bas|Contrôler l’obstruction et la position de sonde|Conclure à une perforation|Diagnostiquer une OMA
M03|3|Langage en retard|Bilan auditif et suivi dès maintenant|Attendre six mois sans bilan|Traiter l’épanchement par antihistaminique
M07|2|Difficultés à l’école|Orienter en ORL pour discuter des tubes|Attendre un an sans suivi|Prescrire systématiquement un décongestionnant
X11|3|Écoulement récidivant|Avis ORL rapide pour suspicion de cholestéatome|Simple bouchon à rincer|Attendre une fièvre pour agir
M04|3|Plénitude unilatérale|Évaluation ORL rapide du rhinopharynx|Attribuer le liquide à une allergie sans autre examen|Contrôle isolé dans six mois
E02|1|Après la baignade|Otite externe légère probable|Otite moyenne aiguë certaine|Barotraumatisme moyen
E06|2|Douleur à la mastication|Vérifier le tympan et l’accès du traitement local|Retenir une cause dentaire exclusive|Écarter l’otite externe car il n’y a pas de fièvre
E10|3|Un conduit presque fermé|Évaluation rapide pour désobstruction ou mèche par personnel formé|Augmenter uniquement la quantité de gouttes|Attendre la réouverture spontanée pendant une semaine
X06|2|Piscine et tube|Vérifier l’origine et choisir un traitement non ototoxique si indiqué|Le tube protège la caisse de tous les produits|La baignade prouve que la caisse est indemne
E05|1|Des gouttes sans effet|Réévaluer le diagnostic et montrer la bonne technique|Présumer une résistance sans revoir l’application|Cesser tout suivi
X03|2|Dépôts cotonneux|Rechercher une otomycose et vérifier le tympan|Reprendre automatiquement le même antibiotique|Conclure à une OME
E08|2|Une bosse douloureuse|Faire évaluer un furoncle possible|Retenir une otite moyenne|Conclure à une allergie au shampooing
E14|3|Douleur nocturne intense|Évaluation hospitalière immédiate avec avis ORL|Attendre 72 heures pour vérifier la douleur|Rassurer en l’absence de fièvre
E11|3|Rougeur vers la joue|Évaluation urgente de l’extension cutanée|Se limiter à garder l’oreille sèche|Revoir à la fin des gouttes
E12|3|Faiblesse du visage|Activer la prise en charge urgente|Faire un contrôle téléphonique demain|Attendre un test d’allergie
D13|1|Nouvelles boucles|Retirer le contact suspect et évaluer une dermatite|Conclure à une OMA bilatérale|Rechercher d’abord un barotraumatisme
D09|1|Sous les coussinets|Interrompre le contact et suivre la réaction|Confirmer un allergène précis par l’aspect seul|Retenir une atteinte isolée de l’oreille moyenne
D02|1|Démangeaisons et atopie|Évoquer un eczéma et examiner les autres sites|Retenir une infection invasive|Diagnostiquer une OMA sur les squames
D03|2|Squames du cuir chevelu|Évoquer une dermatite séborrhéique|Confirmer une allergie au nickel|Retenir un épanchement isolé
D01|2|Nouvel embout auditif|Vérifier le matériau, la friction et l’humidité|Conclure à une infection d’emblée|Présumer que tout embout est hypoallergénique
D15|2|Prurit sous traitement|Réévaluer rapidement une sensibilisation aux gouttes|Augmenter la fréquence du produit suspect|Conclure à une récidive d’OMA
D10|3|Réaction après coloration|Évaluer rapidement la gravité et rechercher des signes respiratoires|Attendre une semaine sans autre évaluation|Se limiter à inspecter le tympan
X07|1|Éternuements saisonniers|Évaluer la rhinite et la fonction tubaire séparément|Le tympan identifie le pollen en cause|Conclure à une OMA fébrile
E03|2|Nouvelle douleur sur eczéma|Chercher une surinfection et vérifier le tympan|Retenir le même eczéma sans réévaluation|Attendre une baisse d’audition
D05|3|Plaie persistante|Demander rapidement un avis ORL ou dermatologique|Conclure à une allergie certaine|Attendre un changement de saison
N01|1|Gêne à l’atterrissage|Déséquilibre transitoire probable, donner des consignes de retour|Retenir une OMA sur la douleur passée|Conclure à une perforation
X07|1|Vol avec un rhume|Dysfonction tubaire probable liée à la pression|Diagnostiquer une OMA sur la rougeur|Évoquer une mycose du conduit
B07|2|Douleur en caisson|Prévenir immédiatement le personnel du caisson|Attendre la fin de la séance sans le signaler|Recommander de forcer l’équilibrage
B04|2|Difficulté en descente|Arrêter la plongée et faire évaluer avant reprise|Reprendre si la douleur diminue dans l’heure|Se fier à la seule absence de vertige
B06|2|Oreille pleine après un vol|Évaluer un hémotympan possible et contrôler l’audition|Conclure automatiquement à une OMA|Retenir une otite externe simple
B08|3|Un claquement sous l’eau|Garder au sec, sans pression, et demander une évaluation rapide|Poursuivre la plongée après soulagement|Retenir un simple bouchon
B01|3|Perte auditive en plongée|Urgence et avis de médecine de plongée|Attendre une anomalie du tympan|Conseiller une nouvelle manœuvre forcée
N02|3|Vertige à la remontée|Appeler le 911 et joindre le centre de médecine de plongée|Rassurer sur l’aspect des tympans|Proposer une réimmersion
B10|2|Choc au sport|Évaluer rapidement l’audition et une perforation traumatique|Attendre l’apparition de pus pour adresser|Traiter comme un simple prurit
B09|3|Après une chute|Urgence immédiate pour traumatisme crânien|Attribuer le liquide au dernier vol|Faire uniquement un suivi auditif de routine
`.trim().split('\n').map((line,i)=>{
 const [img,level,title,...choices]=line.split('|'),[q,a]=scenarios[i]
 return {id:i,img,level:+level,title,choices,q,a,group:'AMEDB'[Math.floor(i/10)],age:q.split('.')[0]}
})
