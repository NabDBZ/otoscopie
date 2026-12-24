# Contribuer à OtoPratique

[Présentation](README.md) · [Atelier](docs/ATELIER.md) · [Sources](docs/REFERENCES.md) · [Crédits](docs/CREDITS.md)

## Signaler une erreur

Pour signaler un problème, indiquez le titre du cas, le côté sélectionné, la commande utilisée, le résultat observé et le résultat attendu. Précisez le navigateur et le type d’appareil pour un problème d’affichage. Pour une correction clinique, privilégiez les guides québécois, puis les documents canadiens et américains. Réservez les publications iconographiques aux crédits. Joignez le lien vers la recommandation, sa date et la population visée.

**Le dépôt est public.** Utilisez les scénarios fictifs intégrés. N’ajoutez aucune donnée de patient, photo personnelle, capture de dossier médical ou information confidentielle dans une demande ou un fichier.

## Exécuter le site

Le dossier [dist](dist/) contient le site statique et les fichiers sources éditables. L’application utilise HTML, CSS et JavaScript sans étape de compilation. Un navigateur récent suffit pour [l’usage hors ligne](README.md#démarrer-hors-ligne).

Pour travailler avec un serveur local facultatif, lancez ces commandes avec Git et Python 3 disponibles.

```sh
git clone https://github.com/NabDBZ/otoscopie.git
cd otoscopie
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Ouvrez [le simulateur local](http://127.0.0.1:8080/#simulateur). Utilisez **Ctrl+C** dans le terminal pour arrêter le serveur. Pour un hébergement statique, utilisez `dist/` comme racine du site. Conservez les chemins relatifs et l’ordre des scripts de [dist/index.html](dist/index.html).

## Où intervenir

| Fonction | Fichiers sous `dist/` |
| --- | --- |
| Navigation, affichage et progression | [app.js](dist/app.js), [base.js](dist/base.js), [style.css](dist/style.css) |
| Consultation et atelier en continu | [atelier.js](dist/atelier.js), [atelier.css](dist/atelier.css), [consultation.js](dist/consultation.js) |
| Scénarios, questions et observations | [donnees.js](dist/donnees.js), [cas.js](dist/cas.js), [entretiens.js](dist/entretiens.js), [examens.js](dist/examens.js) |
| Mouvement du pavillon et de l’instrument | [pavillon.js](dist/pavillon.js), [manipulation.js](dist/manipulation.js), [gestes.js](dist/gestes.js) |
| Viseur, photos, schémas et comparaison | [viseur.js](dist/viseur.js), [photographie.js](dist/photographie.js), [optique.js](dist/optique.js), [otoscope.js](dist/otoscope.js) |
| Plan de soins et suivi | [conduite.js](dist/conduite.js) |
| Démonstration, quiz et repérage | [sim.js](dist/sim.js), [entrainement.js](dist/entrainement.js), [reperage.js](dist/reperage.js), [cliches.js](dist/cliches.js) |
| Médias | [photos/](dist/photos/), [references/](dist/references/), [guide.pdf](dist/guide.pdf), [fiche.pdf](dist/fiche.pdf) |

### Modifier les ateliers cliniques

Les nouveaux modules partagent [centre.js](dist/clinique/centre.js). Les dossiers et leurs références se trouvent dans [sinus.js](dist/clinique/sinus.js), [poumons.js](dist/clinique/poumons.js), [urines.js](dist/clinique/urines.js) et [references.js](dist/clinique/references.js). Conserver les indices et les liens entre corrections et documents. Le laboratoire, les ateliers et la grille sont gérés par `labo.js`, `ateliers.js` et `renvois.js`. La progression utilise `otopratique-clinique-1`. Les dossiers ont 13 champs, plus deux pour les analyses urinaires.

Pour la vérification automatisée locale avec Node.js et jsdom, installer les dépendances de développement dans `tests/`, puis exécuter `node ../tests/extended.cjs` et `node ../tests/flow.cjs` depuis `dist/`. Ces tests ne remplacent ni la vérification visuelle ni une revue médicale. Le script `node ../tests/export.cjs` exécuté depuis le même dossier régénère la grille CSV après une modification des cas.

### Modifier le module Gorge

Le dossier [dist/gorge](dist/gorge/) contient les scénarios dans `cas.js`, le schéma et ses zones dans `anatomie.js`, les cibles de chaque photo dans `optique.js`, la navigation et les interactions dans `gorge.js`, le guide dans `guide.js` et son corpus dans `sources.js`. Le style du module est dans `gorge.css`. Les photos et le repérage utilisent `photos.js` et `reperage.js`.

Les identifiants internes de cas et les indices de sources commencent à 0. Les liens `#gorge/cas/1` à `#gorge/cas/30` et les codes des clichés commencent à 1. La valeur 0 pour une photo indique son absence. Conserver les indices pour préserver les références et la progression `otopratique-gorge-v1`. Tester une contamination, un résultat invalide, une urgence sans examen et la navigation vers l’oreille. Vérifier les références et leurs populations avant toute modification clinique.

### Modifier un cas d’oreille

Les identifiants des consultations vont de `0` à `49`. Plusieurs listes utilisent le même ordre. La position d’un cas détermine aussi sa famille par groupe de dix. La progression locale est liée à ces identifiants.

1. Repérez le même indice dans `scenarios`, `exercises`, `entretiens`, `earCases`, `lensCases` et `careScripts`. Vérifiez le motif, l’âge, le côté, les réponses et le plan de soins ensemble.
2. Vérifiez les règles d’urgence et de manipulation dans `entrainement.js` et `examens.js`. Distinguez l’inspection externe, la vue limitée et l’examen différé.
3. Reliez la correction clinique à la référence pertinente dans `sources` et vérifiez les renvois de `earRefs`. Précisez ce qui vient de l’entretien, de la photographie ou d’un test rapporté.
4. Pour une nouvelle vignette, vérifiez aussi les regroupements, les compteurs, les filtres et la compatibilité avec les résultats déjà enregistrés.

### Modifier une image

Vérifiez d’abord les [conditions propres au fichier](docs/CREDITS.md). Ajoutez la source, l’auteur, la licence et une légende descriptive. Réservez le viseur aux images dont les droits permettent cette utilisation. Les images assorties de la clause ND restent présentées intégralement.

Dans `photographie.js`, `lensSizes` indique les dimensions d’origine. Les coordonnées de `lensLandmarks` sont en pourcentage de la vue sélectionnée. Un rectangle facultatif exprimé en pixels isole un panneau d’une figure. Contrôlez la cible au zoom minimal et maximal ainsi que les limites du champ. Précisez dans `lensCases` toute différence pertinente entre le cliché et le dossier.

## Vérifier une modification

Depuis la racine du dépôt, démarrez le serveur ci-dessus, puis testez les parcours concernés. Les liens ci-dessous supposent le port 8080.

| Parcours | Résultat à vérifier |
| --- | --- |
| [Pratique libre](http://127.0.0.1:8080/#simulateur) | La démo peut être interrompue. La traction, l’appui et la visée ouvrent le champ. Le retrait le referme. |
| [Examen bilatéral](http://127.0.0.1:8080/#cas/2) | L’exploration du centre et du bord est enregistrée séparément pour chaque oreille. |
| [Champ masqué](http://127.0.0.1:8080/#cas/7) | Le zoom ne fait pas apparaître de tympan derrière le bouchon. |
| [Priorité à l’orientation](http://127.0.0.1:8080/#cas/8) | La manipulation reste bloquée. L’inspection externe devient disponible après l’action de sécurité simulée. |
| [Photographie et repères](http://127.0.0.1:8080/#cas/11) | La mire rejoint la cible. Le cliché entier, le schéma, les crédits et la comparaison des vues restent accessibles. |
| [Progression](http://127.0.0.1:8080/#progres) | Une consultation terminée apparaît dans le bilan. Un nouvel essai met le résultat à jour. |

Vérifiez aussi le clavier, le tactile, un écran étroit et la réduction des animations. Décrivez dans la demande de fusion les cas testés et les limites encore présentes. Une vérification fonctionnelle ne tient pas lieu de validation clinique.
