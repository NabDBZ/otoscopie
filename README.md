# OtoPratique

**Simulations cliniques pour les pharmaciens du Québec**

108 consultations fictives · 5 modules · 5 atlas · Utilisable hors ligne

Un enfant pleure pendant l’examen et son tympan paraît rouge. Quels autres signes faut-il chercher avant de retenir une otite moyenne aiguë ? Et si un bouchon empêche de voir le tympan, que peut-on encore conclure ?

OtoPratique permet de travailler ces questions en consultation simulée. Vous interrogez le patient ou son parent, manipulez le pavillon et l’otoscope, puis reliez vos observations aux symptômes pour proposer une conduite et un suivi.

Dans le module **Gorge**, vous décidez si un mal de gorge nécessite un prélèvement ou une orientation urgente. Comparez des exsudats dans une pharyngite à streptocoque du groupe A (SGA) et une mononucléose, puis entraînez-vous à interpréter des résultats de tests simulés.

**[Télécharger la formation complète (ZIP)](https://github.com/NabDBZ/otoscopie/archive/refs/heads/main.zip)** · [Guide d’otoscopie de 55 pages](dist/guide.pdf) · [Aide-mémoire de l’oreille](dist/fiche.pdf) · [Animer un atelier en équipe](docs/ATELIER.md)

> [!IMPORTANT]
> Formation indépendante, non accréditée et sans validation clinique externe. Les consultations sont fictives. L’outil ne remplace ni la pratique supervisée ni l’évaluation clinique d’une personne. Les décisions réelles demeurent soumises aux compétences du professionnel, à son champ d’exercice et aux protocoles en vigueur.

## Démarrer hors ligne

1. Téléchargez le ZIP ci-dessus ou choisissez **Code → Download ZIP** sur GitHub.
2. Extrayez toute l’archive. Dans le dossier `otoscopie-main`, ouvrez **`dist/index.html`** avec un navigateur récent.
3. Gardez les fichiers du dossier `dist` ensemble. Les images, les exercices et les PDF fonctionnent hors ligne. Les publications externes nécessitent une connexion.

Aucun compte ni logiciel de développement n’est nécessaire. Sur GitHub, cliquer sur `index.html` affiche son code. Pour utiliser le simulateur, ouvrez le fichier extrait sur votre appareil.

## Choisir un module

Utilisez le sélecteur **Oreille / Gorge / Sinus / Poumons / Urines** dans l’en-tête. Les onglets, les sources, les cas et la progression suivent le module choisi. La progression reste sur l’appareil. Les dossiers sont fictifs et aucune alerte ne contacte un service réel.

| Module | Cas | Exercice proposé |
| --- | ---: | --- |
| Oreille | 50 | Stabiliser l’otoscope et examiner les repères du tympan. |
| Gorge | 30 | Examiner et prélever sur les clichés compatibles avec le geste. |
| Sinus | 9 | Faire varier la chronologie et repérer une complication orbitaire. |
| Poumons | 9 | Comparer les rythmes respiratoires et distinguer une toux simple d’une situation urgente. |
| Urines | 10 | Lire quatre plages d’une bandelette simulée et exploiter un rapport de culture avec antibiogramme. |

[Guide des nouveaux ateliers](docs/CLINIQUE.md) · [Grille des corrections et des sources pour 108 cas](dist/clinique/renvois.csv)

### Gorge · 30 cas pédiatriques et adultes

- **Simulateur** propose 11 aspects de la gorge. Faites dire « aaa », déplacez la lumière et identifiez les structures. En mode de prélèvement, déplacez directement l’écouvillon sur la photo et relâchez sur chaque cible. La loupe accompagne le déplacement. Il faut couvrir les deux amygdales et la paroi pharyngée postérieure. Les boutons de zone permettent aussi de participer au clavier.
- **Cas cliniques** commence par le triage. Demandez les symptômes et les antécédents, décidez si le test est indiqué et organisez le suivi. Dans les cas urgents, les instruments sont bloqués.
- **Atlas photo** rassemble 52 photographies et documents d’imagerie indépendants des scénarios. Comparez les clichés, masquez les légendes ou entraînez-vous sur 10 repères cliquables.
- **Ressources** présente un guide imprimable et 40 fiches de référence commentées. Les cas utilisent le PMN de l’INESSS de juin 2025 comme référence pédagogique. Les conditions d’exercice du pharmacien sont traitées séparément.

[Atelier Gorge, cas suggérés et bibliographie](docs/GORGE.md) · [Crédits des photos](docs/CREDITS.md#gorge)

### Sinus, Poumons et Urines · 28 cas

Commencez par **Atelier** ou **Labo**, puis ouvrez **Cas cliniques**. Les gestes de simulation et les choix de triage ne constituent pas des mesures médicales. Le laboratoire propose une reconstitution qualitative de quatre résultats d’intérêt, sans reproduire le nuancier original. La notice de la trousse exacte et les procédures locales priment.

Dans chaque module, **Sources** ou **Ressources** présente les repères et la correction de chaque cas, avec les liens vers les documents officiels. Les crédits des photos et les sources cliniques sont séparés. Les photographies et les examens spécialisés sont indépendants des patients fictifs. La gravité s’apprécie dans le dossier.

## Oreille · Prendre en main le viseur

Dans **Simulateur**, commencez par la présentation **Normal**. Choisissez l’âge du modèle et le côté à examiner. Regardez la **Démo** ou prenez la main à tout moment.

| Pour travailler… | Geste dans le simulateur |
| --- | --- |
| L’alignement | Faites glisser le pavillon, placez l’appui sur la joue et dirigez la pointe vers l’entrée du conduit. Les commandes **Traction**, **Appui** et **Visée** peuvent guider chaque geste. |
| L’exploration | Orientez le manche ou balayez le viseur du doigt ou à la souris. Examinez le **Centre**, puis le **Bord** du champ. Faites varier l’éclairage et le zoom. |
| Les repères | Décrivez d’abord ce que vous voyez. Utilisez ensuite **Cibler**, passez de **Photo clinique** à **Schéma** ou ouvrez **Cliché entier** pour situer le détail dans l’image d’origine. |
| La comparaison | Choisissez **Mémoriser** deux fois à des angles différents, puis comparez les deux vues. L’atelier conserve jusqu’à cinq cadrages. |
| La sécurité | Activez **Le patient bouge**. Observez le retrait de l’instrument et reprenez après avoir réinstallé le patient simulé. |

Au clavier, utilisez **Tab** pour sélectionner une commande et les **flèches** pour ajuster le geste. Dans le viseur, **Entrée** recentre l’image et les touches **+** et **−** règlent le zoom.

## Oreille · Explorer les 50 consultations

Les cinq thèmes comptent chacun dix cas. Les niveaux **Débutant**, **Intermédiaire** et **Avancé** indiquent la difficulté de l’exercice. La gravité clinique s’apprécie séparément.

| Thème | Cas à essayer | Question à discuter |
| --- | --- | --- |
| Otite moyenne aiguë | *Rhume et pleurs* | La couleur du tympan suffit-elle pour conclure ? |
| Épanchement de l’oreille moyenne | *Résultat à interpréter* | Comment relier les contours visibles au bilan rapporté ? |
| Otite externe | *Après la baignade* | L’inflammation prédomine-t-elle dans le conduit ou derrière le tympan ? |
| Dermatite et allergie | *Nouvelles boucles* | Que suggèrent l’emplacement des lésions et le moment de leur apparition ? |
| Barotraumatisme | *Vertige à la remontée* | Quels symptômes doivent guider l’orientation, même si le tympan paraît normal ? |

Dans **Cas cliniques**, choisissez une vignette ou lancez une **Série de 5**. Posez les questions proposées et explorez les deux oreilles si la consultation est bilatérale. Choisissez ensuite l’indice déterminant et votre hypothèse, composez le plan de soins et répondez au patient lors du suivi.

**Certains cas imposent d’orienter avant d’examiner.** Les gestes restent alors bloqués jusqu’à la mise en sécurité simulée. D’autres situations permettent seulement une inspection externe ou la consultation d’un cliché du dossier. Aucune alerte ne déclenche d’appel réel.

Le bilan sur quatre points évalue **l’hypothèse, l’indice, l’orientation et le suivi**. Dans **Ma progression**, retrouvez les favoris et les cas à revoir. Le dernier essai de chaque cas compte.

## Oreille · Comprendre les images

- **25 présentations en pratique libre** permettent de comparer, par exemple, une rougeur, un bombement discret et un bombement net.
- **45 clichés de référence dans le viseur** illustrent les signes des cas. La traction, l’angle et la lumière modifient le cadrage, la netteté et le champ visible sur une photographie fixe.
- **80 planches dans l’Atlas photo** peuvent être filtrées, agrandies et comparées avec ou sans légendes. Le **Quiz photo** comprend 12 questions et le **Repérage** propose 10 cibles à trouver.

Le viseur réutilise une partie de l’atlas. Plusieurs cas peuvent partager un même cliché. Les photographies publiées proviennent d’autres patients. L’âge, le côté, la cause ou l’intensité des signes peuvent différer du scénario. Le schéma et les observations du dossier précisent les éléments propres au cas.

Une image fixe ne mesure ni la mobilité du tympan ni la pression dans l’oreille moyenne. La simulation ne reproduit pas la résistance des tissus ni la profondeur d’insertion. Si le tympan est masqué, son état reste inconnu.

## Confidentialité et sources

Le navigateur conserve localement la progression, les favoris et les consultations en cours lorsque le stockage est disponible. Ces données ne se synchronisent pas entre appareils. Sur un poste partagé, utilisez **Ma progression → Effacer mes résultats sur cet appareil** en fin de séance. Ne saisissez aucune donnée de patient réel.

Dans le module Oreille, **Ressources** rassemble 47 entrées, dont celles de l’INESSS, de la Société canadienne de pédiatrie et de sociétés savantes américaines. Consultez les versions à jour et vérifiez les populations visées avant toute utilisation clinique.

- [Bibliographie de la gorge](docs/GORGE.md#bibliographie-annotée)
- [Bibliographie de l’oreille](docs/REFERENCES.md)
- [Crédits des photographies et conditions de réutilisation](docs/CREDITS.md)
- [Installation technique, structure du projet et contributions](CONTRIBUTING.md)

L’ensemble est destiné à un usage pédagogique non commercial. Les licences varient selon les fichiers. Conservez les attributions et les filigranes. La [licence de la police DM Sans](dist/OFL.txt) s’applique uniquement à cette police.
