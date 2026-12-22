// Repères visuels sur des clichés indépendants de la vignette. Les coordonnées
// délimitent une zone de tolérance pour le pointage, pas une lésion.
const visitPhotos=Object.fromEntries([...spotPhotos,
 ['A06','Pointez la petite zone pâle en haut à droite.','Cherchez une tache presque ronde au-dessus de la ligne médiane.',[[73,33,8,8]]],
 ['A02','Repérez les vaisseaux en éventail dans la moitié inférieure.','Suivez les lignes rouges qui descendent vers le bord inférieur.',[[54,67,15,17],[40,76,15,10]]],
 ['A01','Montrez le relief pâle dans la moitié gauche.','Cherchez la grande zone convexe à gauche du centre.',[[35,42,21,28]]],
 ['A03','Trouvez la zone crème en bas à droite.','Regardez le quadrant inférieur droit, près du centre.',[[60,67,14,15]]],
 ['X09','Repérez les débris brun foncé près du centre.','Partez du centre et décalez-vous un peu vers la droite.',[[57,46,9,12]]],
 ['X01','Pointez la partie la plus sombre du bouchon.','Cherchez la masse brun foncé à gauche du centre.',[[30,41,21,28]]],
 ['A08','Localisez le reflet lumineux près du centre.','Cherchez le point très clair juste à droite et au-dessus du centre.',[[60,43,7,7]]],
 ['M01','Localisez le fin niveau de liquide oblique.','Suivez la ligne sous le centre, qui remonte vers la droite.',[[62,58,9,6],[54,64,6,5],[72,54,6,5]]],
 ['M02','Montrez la bulle ronde sous le reflet.','Elle est dans la moitié inférieure, un peu à droite du centre.',[[58,65,10,9]]],
 ['X07','Repérez le creux arrondi dans la moitié inférieure.','Descendez dans l’axe du centre de l’image.',[[52,73,12,15]]],
 ['M05','Repérez le manche du marteau.','Suivez la ligne oblique claire en haut à droite du centre.',[[58,36,11,12]]],
 ['M07','Montrez le manche du marteau.','Dans la moitié supérieure, cherchez le relief blanchâtre oblique.',[[42,36,9,16]]],
 ['X11','Repérez les débris blancs en haut à droite.','Cherchez la zone blanchâtre au-dessus et à droite du centre.',[[71,26,12,15]]],
 ['M04','Repérez le reflet nacré à gauche du centre.','Cherchez le point lumineux à mi-hauteur.',[[37,51,7,10]]],
 ['E02','Repérez la paroi rouge sombre en haut à gauche.','Cherchez la bande rouge violacée au bord du conduit.',[[27,24,20,13],[17,34,11,11]]],
 ['E06','Montrez l’ouverture sombre à droite du centre.','Suivez le bord orangé jusqu’au creux foncé.',[[63,44,11,12]]],
 ['E10','Où reste-t-il un passage visible entre les parois ?','Cherchez la fente sombre à gauche du centre.',[[36,49,10,20],[44,68,11,12]]],
 ['X03','Trouvez les petits dépôts blancs dispersés près du centre.','Cherchez les points blancs en haut, sur le fond brun.',[[44,36,16,17],[52,44,9,10]]],
 ['E08','Repérez la petite saillie arrondie en bas à gauche.','Cherchez un relief cuivré sous les poils.',[[28,64,10,12]]],
 ['E14','Pointez le tissu rouge vif sous l’ouverture du conduit.','Cherchez la partie charnue entre le centre et le bord inférieur.',[[55,71,17,15]]],
 ['E03','Montrez les petits dépôts clairs sur la paroi droite.','À mi-hauteur, suivez le bord droit de l’ouverture.',[[74,49,9,11]]],
 ['D09','Repérez la rougeur derrière le pavillon.','Examinez la peau entre les cheveux et le bord postérieur de l’oreille.',[[52,49,7,17],[58,63,10,8]]],
 ['D02','Dans le panneau B, repérez la grosse squame blanche à droite.','Regardez le bord droit de l’ouverture dans la deuxième vue.',[[85,42,5,16]]],
 ['D03','Localisez l’entrée du conduit.','Cherchez la petite ouverture sombre dans la moitié inférieure droite.',[[65,71,7,9]]],
 ['D10','Pointez le lobe rouge et gonflé.','Visez le bas du pavillon, sous la conque.',[[52,76,18,12]]],
 ['D05','Repérez l’entrée du conduit auditif.','Cherchez la fente noire juste au-dessus du centre.',[[52,44,6,10]]],
 ['B04','Pointez le croissant violacé inférieur.','Suivez le bord inférieur du tympan, sous le reflet blanc.',[[42,77,16,8],[30,70,9,10],[56,77,10,6]]],
 ['B06','Montrez le réseau rouge ramifié en haut à droite.','Suivez le tracé en Y au-dessus du milieu de l’image.',[[66,34,12,14],[73,27,10,9]]],
 ['B01','Localisez le réseau vasculaire à gauche.','Suivez les fins vaisseaux rouges sur la zone pâle.',[[26,49,13,14]]],
 ['B10','Repérez le bord irrégulier de la déchirure.','Suivez la grande ouverture centrale vers sa limite rouge à gauche ou à droite.',[[35,61,6,23],[55,54,7,21],[59,80,8,13],[47,88,11,8],[44,40,9,9]]],
 ['B09','Repérez la région très sombre au centre du cliché.','Visez l’intérieur du pourtour jaune.',[[47,47,21,23]]]
].map(q=>[q[0],q]))
function photoForCase(c){
 const substitutes={D13:'D09',D15:'D01',B07:'B04',E11:'E03',E12:'E14'}
 return visitPhotos[substitutes[c.img]||c.img]
}
function visitHunt(c){
 hunt={list:[photoForCase(c)],index:0,first:0,found:0,missed:[],done:false,caseId:c.id}
 huntPage()
}
