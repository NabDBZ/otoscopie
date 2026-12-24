const gSources=[
 {
  "title": "Société canadienne de pédiatrie · 29 juillet 2021 · Pharyngite à SGA",
  "note": "Centre la décision pédiatrique sur la probabilité prétest et le risque de rhumatisme articulaire aigu (RAA). Chez les 3 à 14 ans, Centor pédiatrique non modifié à partir de 3 comme exemple de seuil de prélèvement. Ne pas confondre avec le McIsaac du Québec. Moins de 3 ans, test rare, exceptions éclosion ou suspicion de scarlatine. Une présentation virale avec résultat positif peut refléter un portage. Sensibilité du TDR antigénique autour de 86 % dans la littérature citée, spécificité >95 %. Si le fardeau de RAA est élevé, confirmer le test négatif par culture. En milieu à faible risque, cette confirmation n’est pas systématiquement exigée dans ce guide.",
  "url": "https://cps.ca/fr/documents/position/la-pharyngite-a-streptocoque"
 },
 {
  "title": "Agence de la santé publique du Canada · SGA pour les professionnels de la santé",
  "note": "Distinction portage asymptomatique, pharyngite et scarlatine courantes, infections invasives possibles. Page de contexte publique, ne fournit pas de seuil décisionnel ambulatoire.",
  "url": "https://www.canada.ca/fr/sante-publique/services/maladies/maladies-streptocoque-groupe-a/professionnels-sante.html"
 },
 {
  "title": "CDC · 18 novembre 2025 · Pharyngite à SGA",
  "note": "Début soudain, fièvre, odynophagie, ganglions cervicaux antérieurs douloureux, pétéchies palatines, amygdales gonflées avec ou sans exsudats. Toux, coryza, dysphonie, ulcères buccaux ou conjonctivite en contexte viral franc écartent d’ordinaire le besoin de dépistage. L’examen isolé ne tranche pas en l’absence de signes viraux francs. SGA estimé dans 20 à 30 % des pharyngites pédiatriques et 5 à 15 % des adultes. Si test rapide antigénique négatif, les points clés des CDC visent les enfants symptomatiques de 3 ans ou plus, le corps du texte ceux de plus de 3 ans. Prévoir une culture et le rappel de la famille selon le protocole applicable. Chez l’adulte habituel, pas de culture de routine. Ce point de comparaison américain ne doit pas remplacer le protocole québécois et ne s’applique pas automatiquement aux tests moléculaires.",
  "url": "https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/strep-throat.html"
 },
 {
  "title": "IDSA · 14 octobre 2025 · Partie 1 de la mise à jour",
  "note": "Suggestion conditionnelle de score clinique chez l’enfant et l’adulte pour choisir qui tester, niveau de certitude très faible. Utile surtout pour identifier les faibles risques. Pas de score avant 3 ans. Forte exposition à la maison, antécédent de RAA ou suspicion de complication justifient de considérer un test même si le score est bas. Les urgences passent avant le test. Cette mise à jour traite de la sélection des personnes à tester.",
  "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
 },
 {
  "title": "CDC · 20 février 2026 · Scarlatine",
  "note": "Fièvre et pharyngite avec éruption rugueuse comme du papier sablé qui blanchit à la pression, début au tronc et accentuation aux plis, langue framboisée possible. Un exanthème viral peut imiter ce tableau. Confirmer le SGA. Ne pas négliger le contexte avant 3 ans, en particulier si symptômes compatibles et exposition.",
  "url": "https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/scarlet-fever.html"
 },
 {
  "title": "American Family Physician · avril 2024 · Pharyngite streptococcique",
  "note": "Synthèse sur le score, la confirmation microbiologique et les limites des signes cliniques.",
  "url": "https://www.aafp.org/afp/2024/0400/streptococcal-pharyngitis"
 },
 {
  "title": "MSD professionnel · novembre 2025 · Prélèvement de gorge",
  "note": "Chez une personne stable si indiqué, éclairage et visibilité, bouche ouverte, langue relâchée, « aaa ». Repères entre les piliers au fond de chaque côté. Couvrir en douceur les deux amygdales et la paroi pharyngée postérieure. Éviter la langue et les joues. Les erreurs fréquentes comprennent le contact avec la muqueuse buccale et l’omission d’un des trois sites. Ne pas imposer d’ordre ni de durée universels. Respecter le dispositif, la formation et les règles locales.",
  "url": "https://www.msdmanuals.com/fr/professional/troubles-orl/comment-effectuer-des-proc%C3%A9dures-au-niveau-de-la-gorge/comment-%C3%A9couvillonner-une-gorge-pour-des-tests"
 },
 {
  "title": "MSD professionnel · mai 2025 · Maux de gorge",
  "note": "Détecter une menace respiratoire avant d’approcher la gorge. Un abcès périamygdalien peut associer douleur intense unilatérale, voix étouffée, trismus, tuméfaction focale et déviation de la luette vers le côté opposé. Orientation hospitalière urgente, sans attendre de TDR. Autres causes non infectieuses possibles, rhinite allergique avec écoulement postérieur ou reflux.",
  "url": "https://www.msdmanuals.com/fr/professional/troubles-orl/prise-en-charge-du-patient-qui-pr%C3%A9sente-des-sympt%C3%B4mes-nasaux-et-pharyng%C3%A9s/maux-de-gorge"
 },
 {
  "title": "MSD professionnel · juin 2026 · Épiglottite",
  "note": "Douleur et dysphagie intenses, sialorrhée, fièvre, dyspnée, stridor ou position de trépied. Pharynx parfois banal chez l’enfant comme chez l’adulte. En cas de suspicion en pharmacie, 911 et aucune manœuvre d’inspection, ni abaisse-langue, ni prélèvement. Chez l’enfant une inspection peut précipiter l’obstruction.",
  "url": "https://www.msdmanuals.com/fr/professional/troubles-orl/pathologies-de-la-cavit%C3%A9-orale-et-du-pharynx/%C3%A9piglottite"
 },
 {
  "title": "MSD professionnel · juin 2026 · Abcès rétropharyngé",
  "note": "Surtout jeune enfant, fièvre, douleur ou difficulté à avaler, raideur marquée de la nuque, stridor ou dyspnée. Évaluation hospitalière urgente immédiate, 911 si menace respiratoire ou instabilité.",
  "url": "https://www.msdmanuals.com/fr/professional/troubles-orl/pathologies-de-la-cavit%C3%A9-orale-et-du-pharynx/abc%C3%A8s-r%C3%A9tropharyng%C3%A9"
 },
 {
  "title": "MSD professionnel · septembre 2024 · Herpangine",
  "note": "Vésicules puis petits ulcères, surtout piliers, voile du palais et arrière-bouche. Évaluer l’hydratation et la capacité à avaler. Ne pas confondre lésions ulcérées et simples exsudats.",
  "url": "https://www.msdmanuals.com/fr/professional/maladies-infectieuses/ent%C3%A9rovirus/herpangine"
 },
 {
  "title": "American Family Physician · janvier 2023 · Mononucléose infectieuse",
  "note": "Fatigue importante, fièvre, pharyngite parfois exsudative et adénopathies cervicales postérieures, surtout adolescents et jeunes adultes. Un test hétérophile précoce négatif n’exclut pas la mononucléose, surtout la première semaine et avant 5 ans. Une douleur abdominale aiguë ou qui augmente impose de faire évaluer en urgence une atteinte splénique. En présence d’une mononucléose, suspendre l’activité sportive pendant les trois premières semaines suivant le début des symptômes, puis reprise graduelle sans contact si apyrétique et cliniquement rétabli, décision médicale individualisée avant sport de contact. Aucun retour automatique à J21.",
  "url": "https://www.aafp.org/afp/2023/0100/infectious-mononucleosis"
 },
 {
  "title": "CDC · 10 avril 2024 · Diagnostic EBV",
  "note": "Les CDC ne recommandent pas le Monospot en usage général. Faux positifs et faux négatifs, surtout chez le jeune enfant. Il ne confirme pas l’étiologie EBV. Une évaluation médicale avec sérologie spécifique peut être indiquée. Un test SGA négatif ne confirme pas une mononucléose.",
  "url": "https://www.cdc.gov/epstein-barr/php/laboratories/index.html"
 },
 {
  "title": "CDC · 9 mai 2024 · Mononucléose",
  "note": "Fatigue pouvant persister, splénomégalie possible. Éviter les sports de contact jusqu’à récupération complète.",
  "url": "https://www.cdc.gov/epstein-barr/about/mononucleosis.html"
 },
 {
  "title": "Association canadienne des médecins d’urgence et Choisir avec soin Canada · septembre 2024",
  "url": "https://choisiravecsoin.org/recommendation/medecine-durgence/",
  "note": "La recommandation sur les maux de gorge concerne les adultes et les enfants. Dans le tableau habituel, réserver les antibiotiques aux probabilités cliniques intermédiaires ou élevées avec SGA confirmé. Les risques incluent effets indésirables et résistance."
 },
 {
  "title": "Fisher Healthcare · Sure-Vue Signature Strep A · Notice illustrative américaine, date non précisée",
  "url": "https://www.fishersci.com/content/dam/fssite/north-america/us/documents/healthcare-products/selection-guides/fisher-healthcare-sure-vue-kits/fisher-healthcare-sure-vue-signature-strep-a-test-instruction-sheet.pdf.coredownload.pdf",
  "note": "Exemple de lecture visuelle, propre à ce modèle. Dans la fenêtre de lecture de la notice, une ligne témoin et une ligne de test même pâle signifient que la cible est détectée. Témoin seul, non détectée. Sans témoin ou si le fond rend la lecture impossible, résultat invalide. Les couleurs, temps et la conduite de reprise dépendent du produit local. Le témoin ne garantit pas la qualité du prélèvement."
 },
 {
  "title": "INESSS, protocole médical national nº 888054, juin 2025, p. 1–4 et 7",
  "url": "https://www.inesss.qc.ca/fileadmin/doc/INESSS/Ordonnances_collectives/Pharyngite-amygdalite/Symptomes_pharyngite_amygdalite_PMN_INESSS.pdf",
  "note": "Critères d’entrée, contre-indications, score de Centor modifié, tests, conduite et cas de consultation obligatoire. Les pages 1 et 2 indiquent > 38,0 °C. Le schéma de la page 7 inclut 38,0 °C à l’entrée. Les exercices suivent le texte principal. Ce protocole destiné notamment aux infirmières ne définit pas les habilitations du pharmacien."
 },
 {
  "title": "INESSS, rapport d’appui, juin 2025, p. 7–8 et 13–14",
  "url": "https://www.inesss.qc.ca/fileadmin/doc/INESSS/Ordonnances_collectives/Pharyngite-amygdalite/Symptomes_pharyngite_amygdalite_GN_INESSS.pdf",
  "note": "Les cibles sont les amygdales et la paroi pharyngée postérieure. Le rapport distingue le test antigénique et le test d’amplification des acides nucléiques (TAAN). La confirmation d’un résultat négatif ne vise pas systématiquement le TAAN. Respecter la notice et les règles locales. Page 8, le comité souligne qu’un antécédent de rhumatisme articulaire aigu impose de ne pas attendre la culture pour obtenir un avis ou décider du traitement, surtout en cas de séquelles cardiaques."
 },
 {
  "title": "INESSS, guide d’usage optimal, mars 2016, mise à jour de septembre 2017, p. 1–2",
  "url": "https://www.inesss.qc.ca/fileadmin/doc/CDM/UsageOptimal/Guides-serieI/Guide-PharyngiteAmygdalite.pdf",
  "note": "Symptômes suggestifs, enfant et adulte. La toux, la rhinorrhée, la conjonctivite et l’enrouement orientent vers une infection virale. Une fièvre, une douleur de gorge d’apparition brusque, des ganglions cervicaux antérieurs sensibles, des exsudats ou des pétéchies palatines orientent vers le SGA, sans suffire à le confirmer. Les pétéchies palatines et les pétéchies cutanées n’ont pas le même rôle dans l’algorithme. Le score aide à sélectionner les patients à tester, même un score élevé ne confirme pas le diagnostic."
 },
 {
  "title": "INESSS, projet de révision du guide, nº 10256",
  "url": "https://www.inesss.qc.ca/projets/projets-en-cours/fiche-projet/pharyngite-amygdalite-adulte-et-enfant.html",
  "note": "État en cours, fin prévue au printemps 2027. Cette fiche n’est pas un nouveau guide publié."
 },
 {
  "title": "INESSS, accès aux outils du PMN",
  "url": "https://www.inesss.qc.ca/thematiques/medicaments/protocoles-medicaux-nationaux-et-ordonnances-associees/protocoles-medicaux-nationaux-et-ordonnances-associees/pharyngite-amygdalite-bacterienne.html",
  "note": "Protocole, modèle d’ordonnance, formulaire de liaison, rapport, FAQ."
 },
 {
  "title": "CHU Sainte-Justine, protocole d’urgence pédiatrique « Pharyngite », août 2025",
  "url": "https://www.urgencehsj.ca/protocoles/pharyngite/",
  "note": "Dans ce parcours pédiatrique, une pharyngite à SGA jugée probable avec test antigénique négatif exige une confirmation. Le PMN fixe ses propres seuils. En cas de différence, notamment chez les adolescents, indiquer le référentiel choisi et vérifier le protocole local."
 },
 {
  "title": "Québec.ca, pharyngite ou amygdalite à streptocoque A, 22 avril 2024",
  "url": "https://www.quebec.ca/sante/problemes-de-sante/a-z/pharyngite-ou-amygdalite-a-streptocoque-a",
  "note": "Ressource patient. Le SGA est en cause dans environ 20 à 30 % des pharyngites/amygdalites de l’enfant et 5 à 15 % de celles de l’adulte. Consultation si symptômes persistants au-delà de 72 heures, urgence en cas de difficulté respiratoire."
 },
 {
  "title": "Ordre des pharmaciens du Québec, Les activités professionnelles du pharmacien, 2e édition, 2026, p. 10, 11, 13 et 16",
  "url": "https://www.opq.org/wp-content/uploads/2020/12/Guide_act_prof_ph_VF.pdf",
  "note": "Le fichier est hébergé sous un chemin daté de 2020 mais sa page de titre indique la 2e édition de 2026. Le prélèvement pharyngé et la prescription d’un test relèvent de la compétence et du champ d’exercice. Pour un problème de santé courant, vérifier tous les critères de la p. 13, notamment présentation typique, état stable, faible risque et suivi limité dans le temps. La pharyngite à SGA figure parmi les exemples de la p. 16. Documenter et assurer le suivi des résultats."
 },
 {
  "title": "Ordre des pharmaciens du Québec, question de pratique, page modifiée le 8 décembre 2026",
  "url": "https://www.opq.org/pratique-professionnelle/questions-de-pratique/dans-quelle-circonstance-puis-je-prescrire-un-test-de-depistage-de-streptocoque-a-streptest/",
  "note": "Un pharmacien peut pratiquer le test sur demande d’un professionnel habilité ou à la suite de sa propre évaluation. Un résultat positif permet d’envisager un traitement dans les conditions prévues."
 },
 {
  "title": "Québec.ca, Services offerts par les pharmaciens, 8 décembre 2026",
  "url": "https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/pharmaciens",
  "note": "Élargissement du rôle depuis le 9 décembre 2026. Les services disponibles dépendent notamment du milieu."
 },
 {
  "title": "INSPQ, CINQ, septembre 2018, Hygiène des mains, p. 2",
  "url": "https://www.inspq.qc.ca/sites/default/files/publications/2438_prevention_controle_infections_hygiene_mains.pdf",
  "note": "Hygiène avant tout contact, avant une intervention propre ou aseptique, après exposition possible aux liquides biologiques et après contact avec la personne ou son environnement."
 },
 {
  "title": "INSPQ, CINQ, septembre 2018, Équipements de protection individuelle, p. 1, 4 et 5",
  "url": "https://www.inspq.qc.ca/sites/default/files/publications/2442_prevention_controle_infection_equipement_protection_individuel.pdf",
  "note": "Adapter l’équipement au risque de contact avec les muqueuses, les sécrétions et les projections. Appliquer les consignes de prévention locales. Ces fiches établissent des principes de prévention, elles ne définissent pas l’indication d’un test SGA."
 },
 {
  "title": "Loi sur la pharmacie, RLRQ, chapitre P-10, art. 17, version officielle au 9 décembre 2026",
  "url": "https://www.legisquebec.gouv.qc.ca/fr/pdf/cs/P-10.pdf",
  "note": "L’alinéa 2 inclut l’évaluation physique et mentale, les prélèvements, la prescription et l’interprétation des tests et la prescription de médicaments selon les modalités applicables."
 },
 {
  "title": "Québec, décret 1340-2026 du 19 août 2026, Gazette officielle du Québec, partie 2, 2 septembre 2026, p. 5398–5401",
  "url": "https://www.publicationsduquebec.gouv.qc.ca/fileadmin/gazette/pdf_encrypte/lois_reglements/2026F/88947.pdf",
  "note": "Règlement sur l’exercice de certaines activités professionnelles visées à l’article 17 de la Loi sur la pharmacie. Transmission pertinente au professionnel responsable ou au prescripteur (art. 1), conditions cumulatives de prescription pour problème de santé courant (art. 2, 1°), prélèvement pharyngé permis (art. 12), entrée en vigueur le 9 décembre 2026 (art. 19)."
 },
 {
  "title": "CDC · Syndrome pieds-mains-bouche",
  "url": "https://www.cdc.gov/hand-foot-mouth/about/index.html",
  "note": "Ulcérations buccales, éruption sur les mains et les pieds et risque de déshydratation."
 },
 {
  "title": "Merck Manual · Tonsillopharyngitis",
  "url": "https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/oral-and-pharyngeal-disorders/tonsillopharyngitis",
  "note": "Orientation clinique, étiologies et otalgie projetée."
 },
 {
  "title": "INESSS · Comparaison des tests rapides, rapport de juin 2025, p. 13–14",
  "url": "https://www.inesss.qc.ca/fileadmin/doc/INESSS/Ordonnances_collectives/Pharyngite-amygdalite/Symptomes_pharyngite_amygdalite_GN_INESSS.pdf#page=14",
  "note": "Les auteurs rapportent une sensibilité de l’ordre de 85 % pour les tests antigéniques contre environ 98 % pour les TAAN. Ces estimations ne garantissent pas la performance d’une trousse donnée."
 },
 {
  "title": "CDC · Signes de candidose",
  "url": "https://www.cdc.gov/candidiasis/signs-symptoms/",
  "note": "Plaques blanches, douleur buccale, atteinte de la langue et des joues."
 },
 {
  "title": "American Family Physician · Amygdalite et tonsillolithes, 2023",
  "url": "https://www.aafp.org/afp/2023/0100/tonsillitis-tonsilloliths",
  "note": "Cryptes, petits dépôts et prise en charge conservatrice."
 },
 {
  "title": "IDSA · Guide de pratique de 2012, tableau 3 et discussion des autres causes bactériennes",
  "url": "https://academic.oup.com/cid/article/55/10/e86/321183",
  "note": "Le guide associe le syndrome de Lemierre à une complication grave pouvant suivre une pharyngite. Pour les signaux d’alarme du cou et l’exclusion du parcours de test, se référer au PMN de l’INESSS de 2025, p. 1. Pour la décision de tester le SGA, consulter aussi la mise à jour IDSA de 2025."
 },
 {
  "title": "CDC · Diphtérie, présentation clinique",
  "url": "https://www.cdc.gov/diphtheria/hcp/clinical-signs/index.html",
  "note": "Pseudomembrane adhérente et risque d’obstruction. Situation urgente et distincte du parcours de dépistage du SGA."
 },
 {
  "title": "CDC · Facteurs de risque de candidose",
  "url": "https://www.cdc.gov/candidiasis/risk-factors/index.html",
  "note": "La prise d’antibiotiques et l’usage de corticostéroïdes, surtout en inhalation, augmentent le risque de candidose buccopharyngée."
 },
 {
  "title": "CDC · Diphtérie, conduite clinique",
  "url": "https://www.cdc.gov/diphtheria/hcp/clinical-guidance/index.html",
  "note": "Précautions contre les gouttelettes pour une diphtérie respiratoire et coordination avec les autorités de santé publique."
 },
 {
  "title": "CDC · Pink Book, chapitre 7, diphtérie",
  "url": "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-7-diphtheria.html",
  "note": "La pseudomembrane adhère aux tissus. Une tentative de retrait forcé la fait saigner. Une atteinte étendue peut obstruer les voies respiratoires."
 }
]
