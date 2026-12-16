import type { LearningModule } from "../types";

export const generalModules: LearningModule[] = [
  {
    id: "opt259",
    code: "259",
    title: "Développer des solutions ICT avec le Machine Learning",
    tagline: "Faire apprendre une machine à partir de données, sans perdre de vue l'éthique.",
    year: 3,
    branch: "innovation",
    kind: "option",
    periods: "40 périodes",
    description:
      "Le machine learning permet à un programme de repérer des régularités dans des données et de faire des prédictions, sans qu'on ait écrit chaque règle à la main. Tu apprends à formuler un problème, à préparer et évaluer un modèle, puis à mesurer ses limites avant de le mettre en production.",
    objectives: [
      "Distinguer apprentissage supervisé, non supervisé et par renforcement, et reconnaître les tâches adaptées.",
      "Découper les données en ensembles d'entraînement, de validation et de test pour évaluer honnêtement un modèle.",
      "Choisir des métriques utiles (exactitude, précision, rappel, F1) et repérer le surapprentissage.",
      "Intégrer les enjeux de qualité des données, de vie privée, de biais et de dérive en production.",
    ],
    lessons: [
      {
        id: "opt259-l1",
        title: "Comment une machine « apprend » à partir de données",
        duration: 9,
        summary:
          "Comprendre la différence entre règles écrites à la main et modèle appris, puis savoir évaluer ce modèle sans se raconter d'histoires.",
        blocks: [
          {
            type: "p",
            text: "Un programme classique applique des règles que tu as écrites : `si montant > 1000 alors alerte`. Un modèle de machine learning, lui, reçoit des exemples et ajuste ses paramètres pour trouver la règle qui explique le mieux ces exemples. On ne lui donne pas la formule ; on lui donne des données et un objectif. C'est utile quand la règle est trop complexe à écrire à la main, par exemple reconnaître un spam ou estimer le prix d'un appartement.",
          },
          {
            type: "list",
            items: [
              "**Feature** (variable, caractéristique) : une information donnée au modèle, par exemple la surface et le nombre de pièces d'un logement.",
              "**Label** (étiquette, cible) : la réponse attendue pendant l'entraînement, par exemple le prix réel ou la classe « spam / non spam ».",
              "**Modèle** : une fonction paramétrable qui transforme les features en prédiction. L'entraînement ajuste les paramètres pour réduire les erreurs.",
              "**Prédiction** : la sortie du modèle sur de nouvelles données, jamais vues pendant l'entraînement.",
            ],
          },
          {
            type: "table",
            headers: ["Type d'apprentissage", "Ce que le modèle reçoit", "Exemples de tâches"],
            rows: [
              ["Supervisé", "Des données avec labels (la bonne réponse est connue).", "Prédire un prix (régression), détecter un spam (classification)."],
              ["Non supervisé", "Des données sans labels.", "Regrouper des clients similaires (clustering), réduire les dimensions."],
              ["Par renforcement", "Un environnement et des récompenses après chaque action.", "Apprendre à jouer, piloter un robot, optimiser une tournée."],
            ],
          },
          {
            type: "callout",
            variant: "key",
            title: "Classification ou régression ?",
            text: "Si la sortie est une catégorie (spam / non spam, fraude / normale), c'est de la classification. Si la sortie est un nombre continu (prix, température, durée), c'est de la régression. Le choix de la tâche détermine la métrique et le type de modèle.",
          },
          {
            type: "code",
            lang: "python",
            title: "Le squelette d'un apprentissage supervisé",
            code: `from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\n# X = features (une ligne par exemple), y = labels\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, random_state=42, stratify=y\n)\n\nmodele = LogisticRegression()\nmodele.fit(X_train, y_train)        # apprentissage\n\npredictions = modele.predict(X_test) # évaluation sur des données jamais vues\nprint(accuracy_score(y_test, predictions))`,
          },
          {
            type: "p",
            text: "Séparer les données est la règle la plus importante. Le jeu d'entraînement sert à ajuster le modèle. Le jeu de validation sert à comparer plusieurs modèles et régler leurs hyperparamètres. Le jeu de test reste fermé jusqu'à la fin : il donne une estimation honnête de la performance sur de nouvelles données. Si tu évalues sur les données qui ont servi à entraîner, tu mesures surtout la capacité du modèle à se souvenir.",
          },
          {
            type: "table",
            headers: ["Métrique", "Question à laquelle elle répond", "Quand la regarder"],
            rows: [
              ["Exactitude (accuracy)", "Sur toutes les prédictions, quelle part est correcte ?", "Quand les classes sont équilibrées."],
              ["Précision", "Parmi les cas prédits positifs, combien le sont vraiment ?", "Quand un faux positif coûte cher (bloquer un client honnête)."],
              ["Rappel (recall)", "Parmi les cas réellement positifs, combien sont détectés ?", "Quand un faux négatif coûte cher (rater une tumeur, une fraude)."],
              ["F1", "Moyenne harmonique de la précision et du rappel.", "Quand on veut équilibrer les deux, avec des classes déséquilibrées."],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Le surapprentissage (overfitting)",
            text: "Un modèle qui obtient 99 % sur l'entraînement mais 62 % sur le test a mémorisé les exemples au lieu d'apprendre une règle générale. Signes : écart important entraînement / test, modèle trop complexe, peu de données. Remèdes : plus de données, un modèle plus simple, de la régularisation, ou une validation croisée.",
          },
        ],
        takeaways: [
          "Le machine learning apprend des régularités à partir d'exemples ; il ne devine pas une règle écrite à la main.",
          "On sépare toujours entraînement, validation et test : le test reste fermé jusqu'à l'évaluation finale.",
          "Avec des classes déséquilibrées, l'exactitude ment : regarde précision, rappel et F1.",
        ],
      },
      {
        id: "opt259-l2",
        title: "Du jeu de données au modèle en production",
        duration: 9,
        summary:
          "Suivre le pipeline complet, repérer les fuites de données et les biais, et garder un œil critique une fois le modèle déployé.",
        blocks: [
          {
            type: "p",
            text: "Un modèle n'est que la dernière étape d'une chaîne. La qualité du résultat dépend d'abord de la question posée et des données collectées. Un pipeline de machine learning se déroule toujours dans le même ordre : comprendre le besoin, collecter et préparer les données, entraîner et évaluer, puis déployer et surveiller. Sauter une étape se paie plus tard, souvent en production.",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "**Cadrer le problème** : quelle décision le modèle doit-il éclairer ? Quelle erreur est acceptable ? Une règle simple suffirait-elle ?",
              "**Collecter et nettoyer** : valeurs manquantes, doublons, erreurs de saisie, unités incohérentes, déséquilibre des classes.",
              "**Construire les features** : encoder les catégories, normaliser les échelles, créer des variables utiles sans fuite d'information.",
              "**Entraîner et comparer** : plusieurs modèles, validation croisée, métriques choisies selon le coût réel des erreurs.",
              "**Évaluer sur le test** : une seule fois, avec les mêmes métriques et le même découpage que prévu.",
              "**Déployer et surveiller** : versionner le modèle et les données, mesurer les performances réelles, détecter la dérive.",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "La fuite de données (data leakage)",
            text: "Une fuite arrive quand une information du futur ou de la cible entre dans les features. Exemple : prédire si un patient aura une complication, en utilisant la dose d'un médicament administré après le diagnostic. Le modèle obtient un score parfait en test, puis échoue en vrai. Règle : au moment de la prédiction, chaque feature doit être disponible avec la même définition qu'à l'entraînement.",
          },
          {
            type: "table",
            headers: ["Étape du pipeline", "Risque fréquent", "Bonne pratique"],
            rows: [
              ["Collecte", "Échantillon non représentatif, biais de sélection.", "Documenter l'origine et la période des données ; vérifier la couverture."],
              ["Préparation", "Fuite de données, encodage incohérent entre entraînement et production.", "Apprendre les transformations sur l'entraînement seulement, puis les réutiliser telles quelles."],
              ["Évaluation", "Optimiser la mauvaise métrique, classes rares ignorées.", "Choisir la métrique selon le coût des erreurs ; regarder par sous-groupe."],
              ["Production", "Dérive des données ou du comportement des utilisateurs.", "Surveiller les distributions, les performances et les plaintes ; prévoir un réentraînement."],
            ],
          },
          {
            type: "p",
            text: "Un modèle peut être techniquement performant et socialement problématique. S'il apprend sur des données historiques qui reflètent des discriminations, il les reproduit et les amplifie parfois. Il faut donc regarder les performances par sous-groupe (âge, région, langue), documenter les limites et prévoir une intervention humaine pour les décisions sensibles. La vie privée compte aussi : on ne collecte que les données nécessaires, on les minimise, on les protège et on informe les personnes concernées, conformément à la LPD suisse et au RGPD lorsque celui-ci s'applique.",
          },
          {
            type: "code",
            lang: "yaml",
            title: "Une fiche modèle (model card) minimale",
            code: `modele: detection_fraude_v3\nobjectif: Signaler les transactions a risque eleve\nentrainement: 2025-01 a 2025-12, 480 000 transactions\ndonnees_exclues: Clients de moins de 18 ans\nmetriques:\n  rappel: 0.81\n  precision: 0.44\nlimites:\n  - Peu de donnees pour les petits commerces\n  - Derive attendue si les habitudes changent\nrevue_humaine: Obligatoire avant blocage definitif`,
          },
          {
            type: "callout",
            variant: "key",
            title: "Un modèle est un composant, pas une vérité",
            text: "Pose toujours trois questions : sur quelles données a-t-il appris ? Quelle erreur coûte le plus cher ? Que se passe-t-il quand les données changent ? Un bon projet de machine learning commence par un problème bien défini et se termine par une surveillance dans le temps.",
          },
        ],
        takeaways: [
          "La qualité du modèle dépend d'abord du cadrage, des données et de la métrique choisie.",
          "Une fuite de données donne des scores parfaits en test et des échecs en production.",
          "Après le déploiement, on surveille la dérive, les performances par sous-groupe et on garde l'humain sur les décisions sensibles.",
        ],
      },
    ],
    flashcards: [
      {
        id: "opt259-f1",
        moduleId: "opt259",
        front: "Que sont les features et les labels ?",
        back: "Les features sont les variables données au modèle (entrées). Le label est la réponse attendue pendant l'entraînement supervisé (sortie).",
      },
      {
        id: "opt259-f2",
        moduleId: "opt259",
        front: "Quelle métrique privilégier pour détecter une maladie rare ?",
        back: "Le rappel, car il mesure la part des vrais malades détectés. Un faux négatif est ici plus grave qu'une fausse alerte.",
      },
      {
        id: "opt259-f3",
        moduleId: "opt259",
        front: "Qu'est-ce que le surapprentissage ?",
        back: "Le modèle mémorise les exemples d'entraînement et généralise mal. Il a un excellent score en entraînement et un score faible en test.",
      },
      {
        id: "opt259-f4",
        moduleId: "opt259",
        front: "À quoi sert le jeu de test, par rapport au jeu de validation ?",
        back: "La validation sert à comparer les modèles et régler les hyperparamètres. Le test reste fermé et sert à estimer la performance finale sur des données jamais vues.",
      },
      {
        id: "opt259-f5",
        moduleId: "opt259",
        front: "Qu'est-ce que la dérive (drift) d'un modèle ?",
        back: "La dégradation des performances quand les données réelles changent par rapport à celles de l'entraînement. On la surveille et on réentraîne si nécessaire.",
      },
    ],
    exercises: [
      {
        id: "opt259-e1",
        moduleId: "opt259",
        type: "qcm",
        difficulty: "facile",
        title: "Reconnaître l'apprentissage supervisé",
        prompt: "Quel problème relève clairement de l'apprentissage supervisé ?",
        options: [
          "Regrouper des clients en segments homogènes sans connaître les segments à l'avance.",
          "Prédire si une transaction est frauduleuse à partir d'exemples déjà étiquetés « fraude » ou « normale ».",
          "Apprendre à un robot à marcher grâce à des récompenses.",
          "Compresser une image en supprimant les détails peu visibles.",
        ],
        correct: 1,
        hint: "Supervisé signifie que la bonne réponse est connue pour chaque exemple d'entraînement.",
        explanation:
          "La fraude est un problème de classification supervisée : on dispose d'historique étiqueté et on prédit une catégorie. Le regroupement est non supervisé (pas de labels), le robot relève du renforcement, et la compression n'est pas du machine learning.",
      },
      {
        id: "opt259-e2",
        moduleId: "opt259",
        type: "match",
        difficulty: "facile",
        title: "Associer tâche et définition",
        prompt: "Associe chaque terme à sa définition.",
        pairs: [
          { left: "Classification", right: "Prédire une catégorie parmi plusieurs (spam / non spam)." },
          { left: "Régression", right: "Prédire une valeur numérique continue (un prix, une durée)." },
          { left: "Clustering", right: "Regrouper des données similaires sans labels." },
          { left: "Apprentissage par renforcement", right: "Apprendre par essais et récompenses dans un environnement." },
        ],
        explanation:
          "La classification et la régression sont supervisées : la première prédit une classe, la seconde un nombre. Le clustering cherche des groupes sans réponse connue. Le renforcement repose sur un agent qui agit et reçoit des récompenses.",
      },
      {
        id: "opt259-e3",
        moduleId: "opt259",
        type: "multi",
        difficulty: "moyen",
        title: "Diagnostiquer le surapprentissage",
        prompt: "Quels signes ou remèdes correspondent au surapprentissage ? Coche toutes les bonnes réponses.",
        options: [
          "Le score d'entraînement est très élevé et le score de test nettement plus faible.",
          "Le modèle est très complexe et apprend le bruit des exemples.",
          "Ajouter des données, simplifier le modèle ou ajouter de la régularisation peut aider.",
          "Le modèle obtient exactement le même score faible sur l'entraînement et sur le test.",
          "Supprimer le jeu de test pour améliorer le score.",
        ],
        correct: [0, 1, 2],
        hint: "Surapprendre, c'est réussir l'entraînement sans généraliser.",
        explanation:
          "Un écart fort entraînement/test, un modèle trop complexe et une mémorisation du bruit caractérisent le surapprentissage. Plus de données ou de la régularisation réduisent l'écart. Un score faible partout évoque plutôt du sous-apprentissage, et supprimer le test ne fait que masquer le problème.",
      },
      {
        id: "opt259-e4",
        moduleId: "opt259",
        type: "truefalse",
        difficulty: "facile",
        title: "Évaluer sur les données d'entraînement",
        prompt: "Vrai ou faux : pour évaluer honnêtement un modèle, on peut le tester sur les mêmes données que celles utilisées pour l'entraîner.",
        correct: false,
        explanation:
          "Faux. Le modèle a déjà vu ces exemples : son score mesure en partie sa capacité à les mémoriser. Il faut évaluer sur un jeu de test jamais utilisé pendant l'entraînement.",
      },
      {
        id: "opt259-e5",
        moduleId: "opt259",
        type: "fill",
        difficulty: "moyen",
        title: "Précision, rappel et F1",
        prompt: "Complète les définitions avec les bons termes.",
        text: "La [[1]] mesure la part de vrais positifs parmi tous les cas prédits positifs. Le [[2]] mesure la part de positifs détectés parmi tous les positifs réels. Le score [[3]] est leur moyenne harmonique.",
        blanks: [
          { accept: ["précision", "precision"], placeholder: "…" },
          { accept: ["rappel", "recall"], placeholder: "…" },
          { accept: ["f1", "score f1", "f1-score", "f-mesure", "fmesure"], placeholder: "…" },
        ],
        bank: ["précision", "rappel", "F1", "exactitude", "spécificité"],
        hint: "Pense au coût d'un faux positif (précision) et d'un faux négatif (rappel).",
        explanation:
          "La précision = VP / (VP + FP) : quand le modèle dit « positif », a-t-il raison ? Le rappel = VP / (VP + FN) : a-t-il retrouvé tous les positifs ? Le F1 = 2 × (précision × rappel) / (précision + rappel) les équilibre. L'exactitude compte aussi les vrais négatifs, la spécificité mesure les vrais négatifs parmi les négatifs réels.",
      },
      {
        id: "opt259-e6",
        moduleId: "opt259",
        type: "open",
        difficulty: "difficile",
        title: "Une exactitude de 99,2 % est-elle bonne ?",
        prompt: "Un modèle de détection de fraude affiche 99,2 % d'exactitude sur un jeu où seulement 0,5 % des transactions sont frauduleuses. Peut-on conclure qu'il est bon ? Explique et propose une meilleure évaluation.",
        hint: "Que se passe-t-il si le modèle répond « pas de fraude » à chaque transaction ?",
        modelAnswer:
          "Non, pas forcément. Avec 0,5 % de fraudes, un modèle qui répond toujours « pas de fraude » obtient déjà 99,5 % d'exactitude sans détecter la moindre fraude. L'exactitude est trompeuse quand les classes sont très déséquilibrées. Il faut regarder la matrice de confusion, le rappel (part des fraudes détectées), la précision (part des alertes qui sont de vraies fraudes) et le F1. On peut aussi tracer une courbe précision-rappel et choisir le seuil selon le coût d'une fraude manquée et d'une fausse alerte. Enfin, on évalue sur un jeu de test représentatif et on sépare les résultats par type de transaction.",
        explanation:
          "Avec 0,5 % de positifs, prédire « non » partout donne 99,5 % d'exactitude. Il faut donc regarder le rappel, la précision, le F1 et la matrice de confusion, puis choisir le seuil selon le coût réel des erreurs.",
      },
    ],
  },
  {
    id: "gen-math",
    code: "MATH",
    title: "Mathématiques pour l'informatique",
    tagline: "Les outils mathématiques qui rendent le code plus clair, plus juste et plus rapide.",
    year: 1,
    branch: "general",
    kind: "general",
    periods: "120 périodes",
    description:
      "Les mathématiques du programme servent tous les jours en développement : numération et logique pour comprendre les machines, fonctions et proportions pour modéliser, statistiques et probabilités pour interpréter des données. Ce module privilégie le sens et les applications concrètes.",
    objectives: [
      "Convertir entre décimal, binaire et hexadécimal, et simplifier des expressions booléennes.",
      "Utiliser fonctions, pourcentages et suites pour modéliser un problème et comparer des ordres de grandeur.",
      "Calculer et interpréter moyenne, médiane, écart-type et probabilités simples.",
      "Relier ces outils à la complexité algorithmique et à l'analyse de données.",
    ],
    lessons: [
      {
        id: "gen-math-l1",
        title: "Logique, ensembles et numération",
        duration: 9,
        summary:
          "Passer d'une idée logique à une expression booléenne, et d'un nombre décimal à sa représentation binaire ou hexadécimale.",
        blocks: [
          {
            type: "p",
            text: "Un ordinateur ne manipule que des bits, mais les humains préfèrent le décimal et l'hexadécimal. Savoir passer d'une base à l'autre aide à comprendre les masques réseau, les couleurs, les permissions de fichiers ou les tailles mémoire. En programmation, la logique booléenne permet d'écrire des conditions lisibles et de repérer les erreurs de raisonnement.",
          },
          {
            type: "table",
            headers: ["Base", "Chiffres utilisés", "Exemple", "Usage fréquent"],
            rows: [
              ["Décimale (base 10)", "0 à 9", "45", "Calcul courant, affichage pour l'utilisateur."],
              ["Binaire (base 2)", "0 et 1", "101101₂", "Bits, drapeaux, adresses réseau."],
              ["Hexadécimale (base 16)", "0-9 et A-F", "2D₁₆", "Couleurs, adresses MAC, mémoire, débogage."],
              ["Octale (base 8)", "0 à 7", "55₈", "Permissions Unix, quelques contextes techniques."],
            ],
          },
          {
            type: "p",
            text: "Pour convertir un décimal en binaire, on divise successivement par 2 et on lit les restes de bas en haut. Pour 45 : 45 = 22 × 2 + 1, 22 = 11 × 2 + 0, 11 = 5 × 2 + 1, 5 = 2 × 2 + 1, 2 = 1 × 2 + 0, 1 = 0 × 2 + 1. Les restes lus à l'envers donnent `101101`. Pour l'hexadécimal, on regroupe les bits par 4 depuis la droite : `0010 1101` donne `2` et `13` (D), soit `0x2D`.",
          },
          {
            type: "list",
            items: [
              "Chaque position binaire vaut une puissance de 2 : 1, 2, 4, 8, 16, 32…",
              "4 bits = 1 chiffre hexadécimal ; 8 bits = 1 octet (de 0 à 255).",
              "Binaire vers décimal : additionne les puissances de 2 correspondant aux bits à 1.",
              "Hexadécimal vers décimal : 2D₁₆ = 2 × 16 + 13 = 45.",
            ],
          },
          {
            type: "table",
            headers: ["Opérateur", "Symbole", "Vrai quand…", "Exemple vrai"],
            rows: [
              ["ET (AND)", "∧ ou &&", "les deux propositions sont vraies.", "Il pleut ET j'ai un parapluie."],
              ["OU (OR)", "∨ ou ||", "au moins une proposition est vraie.", "Le feu est vert OU je tourne à droite."],
              ["NON (NOT)", "¬ ou !", "la proposition est fausse.", "NON (il pleut)."],
              ["XOR (ou exclusif)", "⊕", "exactement une des deux propositions est vraie.", "L'un des deux boutons est activé, pas les deux."],
            ],
          },
          {
            type: "code",
            lang: "javascript",
            title: "Lois de De Morgan en code",
            code: `// Ces deux expressions sont équivalentes :\n// !(a && b)  <=>  !a || !b\n// !(a || b)  <=>  !a && !b\n\nconst age = 17;\nconst aAutorisation = true;\n\n// Refusé si mineur ET sans autorisation :\nconst refuse = age < 18 && !aAutorisation;\n\n// Même condition écrite avec OU :\nconst refuseBis = !(age >= 18 || aAutorisation);\n\nconsole.log(refuse === refuseBis); // true`,
          },
          {
            type: "callout",
            variant: "tip",
            title: "Simplifier avant de coder",
            text: "De Morgan permet de transformer une condition négative en condition positive plus lisible. `!(age >= 18 && aSigne)` devient `age < 18 || !aSigne`. Écris la condition dans la langue naturelle d'abord, puis traduis-la : tu éviteras la plupart des erreurs de priorité entre ET et OU.",
          },
        ],
        takeaways: [
          "Binaire vers décimal : somme des puissances de 2 ; décimal vers binaire : divisions par 2 et restes lus à l'envers.",
          "Un chiffre hexadécimal représente exactement 4 bits (0 à F).",
          "NON est prioritaire sur ET, qui est prioritaire sur OU ; les lois de De Morgan permettent de simplifier les négations.",
        ],
      },
      {
        id: "gen-math-l2",
        title: "Fonctions, proportions et complexité",
        duration: 9,
        summary:
          "Modéliser une évolution avec une fonction ou une suite, comparer des pourcentages et estimer le coût d'un algorithme.",
        blocks: [
          {
            type: "p",
            text: "Une fonction associe à chaque entrée une sortie unique. En développement, elle sert à modéliser un prix, un temps de traitement ou une taille de données. Une suite est une fonction définie sur les entiers : elle décrit par exemple le nombre d'opérations à l'étape n d'une boucle.",
          },
          {
            type: "table",
            headers: ["Forme", "Expression", "Évolution", "Exemple concret"],
            rows: [
              ["Linéaire", "f(n) = a·n + b", "Croissance constante.", "Parcourir une liste une fois : coût en O(n)."],
              ["Quadratique", "f(n) = a·n² + b·n + c", "Quand n double, le coût est multiplié par 4.", "Deux boucles imbriquées : coût en O(n²)."],
              ["Logarithmique", "f(n) = log₂(n)", "Croît très lentement.", "Recherche dichotomique : 1024 éléments → 10 étapes."],
              ["Exponentielle", "f(n) = 2ⁿ", "Explose très vite.", "Parcourir tous les sous-ensembles de n éléments."],
            ],
          },
          {
            type: "p",
            text: "Un pourcentage s'applique avec un coefficient multiplicateur. Augmenter de 20 % revient à multiplier par 1,20 ; diminuer de 15 % revient à multiplier par 0,85. Deux évolutions successives se multiplient : +20 % puis −20 % donne ×1,20 × 0,80 = ×0,96, soit une baisse globale de 4 %. Une suite arithmétique ajoute toujours la même quantité (uₙ₊₁ = uₙ + r) ; une suite géométrique multiplie toujours par le même facteur (uₙ₊₁ = q × uₙ).",
          },
          {
            type: "code",
            lang: "javascript",
            title: "Compter les opérations de deux algorithmes",
            code: `// Recherche linéaire : au pire n comparaisons -> O(n)\nfunction rechercheLineaire(tableau, cible) {\n  let operations = 0;\n  for (let i = 0; i < tableau.length; i++) {\n    operations++;\n    if (tableau[i] === cible) return { trouve: true, operations };\n  }\n  return { trouve: false, operations };\n}\n\n// Recherche dichotomique sur un tableau trié : O(log2 n)\nfunction rechercheDichotomique(tableau, cible) {\n  let debut = 0, fin = tableau.length - 1, operations = 0;\n  while (debut <= fin) {\n    operations++;\n    const milieu = Math.floor((debut + fin) / 2);\n    if (tableau[milieu] === cible) return { trouve: true, operations };\n    if (tableau[milieu] < cible) debut = milieu + 1;\n    else fin = milieu - 1;\n  }\n  return { trouve: false, operations };\n}\n\n// Sur 1024 elements tries, la dichotomie fait au plus 10 comparaisons.`,
          },
          {
            type: "callout",
            variant: "key",
            title: "La notation O(...) ignore les détails",
            text: "O(n) ne dit pas le nombre exact d'opérations, mais comment le coût évolue quand la taille des données augmente. Un algorithme en O(n²) peut être plus rapide qu'un O(n log n) pour de toutes petites entrées, mais il perdra vite. En entretien comme en cours, on regarde d'abord l'ordre de grandeur.",
          },
          {
            type: "callout",
            variant: "warning",
            title: "Piège des pourcentages",
            text: "On n'additionne pas les pourcentages de hausses et de baisses : on multiplie les coefficients. Et une hausse de 50 % suivie d'une baisse de 50 % ne ramène pas au point de départ : ×1,5 ×0,5 = ×0,75.",
          },
        ],
        takeaways: [
          "Une hausse de p % multiplie par (1 + p/100) ; une baisse de p % multiplie par (1 − p/100).",
          "Suite arithmétique : on ajoute r ; suite géométrique : on multiplie par q.",
          "La complexité décrit l'évolution du coût : O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).",
        ],
      },
      {
        id: "gen-math-l3",
        title: "Statistiques et probabilités utiles",
        duration: 8,
        summary:
          "Résumer un jeu de données sans se laisser tromper, et estimer la chance qu'un événement se produise.",
        blocks: [
          {
            type: "p",
            text: "Les statistiques descriptives résument des données : moyenne, médiane, écart-type. La moyenne est la somme divisée par l'effectif. La médiane est la valeur qui coupe les données triées en deux moitiés. L'écart-type mesure la dispersion autour de la moyenne : plus il est grand, plus les valeurs sont étalées.",
          },
          {
            type: "table",
            headers: ["Indicateur", "Formule ou définition", "Quand l'utiliser"],
            rows: [
              ["Moyenne", "somme des valeurs / effectif", "Données sans valeur extrême aberrante."],
              ["Médiane", "valeur centrale après tri", "Salaires, prix, durées : résiste aux extrêmes."],
              ["Étendue", "valeur max − valeur min", "Vue rapide de l'amplitude."],
              ["Écart-type", "racine de la moyenne des carrés des écarts à la moyenne", "Comparer la dispersion de deux séries."],
            ],
          },
          {
            type: "p",
            text: "Exemple : les notes 6, 8, 10, 12, 100 ont pour somme 136, donc une moyenne de 27,2. La médiane est 10. La moyenne est tirée vers le haut par la valeur 100 ; la médiane décrit mieux le groupe typique. Toujours regarder les données avant de choisir un indicateur.",
          },
          {
            type: "code",
            lang: "javascript",
            title: "Moyenne, médiane et écart-type en JavaScript",
            code: `function statistiques(valeurs) {\n  const n = valeurs.length;\n  const moyenne = valeurs.reduce((s, v) => s + v, 0) / n;\n  const triees = [...valeurs].sort((a, b) => a - b);\n  const milieu = Math.floor(n / 2);\n  const mediane = n % 2 === 1\n    ? triees[milieu]\n    : (triees[milieu - 1] + triees[milieu]) / 2;\n  const variance = valeurs.reduce((s, v) => s + (v - moyenne) ** 2, 0) / n;\n  return { moyenne, mediane, ecartType: Math.sqrt(variance) };\n}\n\nconsole.log(statistiques([6, 8, 10, 12, 100]));\n// moyenne ~ 27.2, mediane 10, ecart-type ~ 36.5`,
          },
          {
            type: "p",
            text: "En probabilités, la probabilité d'un événement A est le nombre de cas favorables divisé par le nombre de cas possibles, quand ils sont équiprobables. P(A) est compris entre 0 et 1. Pour deux événements indépendants, P(A et B) = P(A) × P(B) : deux lancers de dé, par exemple, P(6 puis 6) = 1/6 × 1/6 = 1/36. La probabilité de l'événement contraire est 1 − P(A).",
          },
          {
            type: "callout",
            variant: "warning",
            title: "Corrélation n'est pas causalité",
            text: "Deux données qui évoluent ensemble ne se causent pas forcément l'une l'autre. Les ventes de glaces et les noyades augmentent toutes deux en été, à cause de la chaleur. Avant de conclure, demande-toi s'il existe une explication commune ou un biais d'échantillon.",
          },
          {
            type: "callout",
            variant: "key",
            title: "Choisir le bon résumé",
            text: "Moyenne + écart-type pour des données à peu près symétriques ; médiane + étendue ou quartiles quand il y a des valeurs extrêmes. Et montre toujours la distribution : un seul chiffre peut cacher deux populations très différentes.",
          },
        ],
        takeaways: [
          "La médiane résiste aux valeurs extrêmes ; la moyenne s'y laisse tirer.",
          "L'écart-type mesure la dispersion autour de la moyenne.",
          "P(A et B) = P(A) × P(B) seulement si A et B sont indépendants ; une corrélation ne prouve pas une causalité.",
        ],
      },
    ],
    flashcards: [
      {
        id: "gen-math-f1",
        moduleId: "gen-math",
        front: "Combien vaut 0x2D en décimal ?",
        back: "45 : 2 × 16 + 13 = 32 + 13 = 45. En binaire : 0010 1101.",
      },
      {
        id: "gen-math-f2",
        moduleId: "gen-math",
        front: "Comment convertir un pourcentage de hausse en coefficient ?",
        back: "Hausse de p % : ×(1 + p/100). Baisse de p % : ×(1 − p/100). Exemple : +20 % → ×1,20 ; −15 % → ×0,85.",
      },
      {
        id: "gen-math-f3",
        moduleId: "gen-math",
        front: "Quelle est la complexité d'une recherche dichotomique ?",
        back: "O(log₂ n). Sur 1024 éléments triés, au plus 10 comparaisons.",
      },
      {
        id: "gen-math-f4",
        moduleId: "gen-math",
        front: "Moyenne ou médiane pour des salaires ?",
        back: "La médiane, car quelques salaires très élevés tirent la moyenne vers le haut. Montrer les deux est encore mieux.",
      },
      {
        id: "gen-math-f5",
        moduleId: "gen-math",
        front: "Que dit la loi de De Morgan pour ¬(A ∧ B) ?",
        back: "¬(A ∧ B) = ¬A ∨ ¬B. Le NON d'un ET devient un OU des NON ; le NON d'un OU devient un ET des NON.",
      },
    ],
    exercises: [
      {
        id: "gen-math-e1",
        moduleId: "gen-math",
        type: "qcm",
        difficulty: "facile",
        title: "Nier une condition composée",
        prompt: "Quelle expression est équivalente à `!(estConnecte && estAdmin)` ?",
        options: [
          "`!estConnecte && !estAdmin`",
          "`!estConnecte || !estAdmin`",
          "`estConnecte || estAdmin`",
          "`!estConnecte && estAdmin`",
        ],
        correct: 1,
        hint: "Applique la loi de De Morgan : le NON d'un ET devient un OU des NON.",
        explanation:
          "De Morgan : ¬(A ∧ B) = ¬A ∨ ¬B. Donc la négation de « connecté ET admin » est « pas connecté OU pas admin ». L'option 0 serait vraie seulement si la négation d'un ET était un ET, ce qui est faux : il suffit qu'une des deux conditions manque pour que le ET échoue.",
      },
      {
        id: "gen-math-e2",
        moduleId: "gen-math",
        type: "fill",
        difficulty: "facile",
        title: "Conversions de bases",
        prompt: "Complète les conversions.",
        text: "45 en décimal s'écrit [[1]] en binaire et [[2]] en hexadécimal. À l'inverse, `0x2D` vaut [[3]] en décimal.",
        blanks: [
          { accept: ["101101"], placeholder: "bits" },
          { accept: ["2d", "0x2d"], placeholder: "hex" },
          { accept: ["45"], placeholder: "décimal" },
        ],
        hint: "45 = 32 + 8 + 4 + 1. Regroupe ensuite les bits par 4 depuis la droite.",
        explanation:
          "45 = 32 + 8 + 4 + 1 = 101101₂. En regroupant par 4 bits : 0010 1101 = 2D₁₆. Et 2D₁₆ = 2 × 16 + 13 = 45.",
      },
      {
        id: "gen-math-e3",
        moduleId: "gen-math",
        type: "truefalse",
        difficulty: "facile",
        title: "Logarithme et dichotomie",
        prompt: "Vrai ou faux : une recherche dichotomique sur un tableau trié de 1024 éléments effectue au plus 10 comparaisons.",
        correct: true,
        explanation:
          "Vrai. Chaque comparaison divise l'intervalle de recherche par 2 : 1024 → 512 → 256 → … → 1. Or 1024 = 2¹⁰, donc au plus 10 divisions, soit un coût en O(log₂ n).",
      },
      {
        id: "gen-math-e4",
        moduleId: "gen-math",
        type: "multi",
        difficulty: "moyen",
        title: "Affirmations vraies",
        prompt: "Coche toutes les affirmations correctes.",
        options: [
          "La médiane est moins sensible aux valeurs extrêmes que la moyenne.",
          "Un algorithme en O(n²) est toujours plus lent qu'un algorithme en O(n log n), quelle que soit la taille des données.",
          "Si A et B sont indépendants, alors P(A et B) = P(A) × P(B).",
          "L'écart-type mesure la dispersion des valeurs autour de la moyenne.",
          "Une suite géométrique de raison 2 augmente linéairement.",
        ],
        correct: [0, 2, 3],
        hint: "Cherche le mot « toujours » : il rend souvent une affirmation fausse.",
        explanation:
          "La médiane dépend seulement du rang central, donc résiste aux extrêmes. L'indépendance donne P(A∩B) = P(A)×P(B). L'écart-type quantifie la dispersion. En revanche, « toujours » est faux pour la complexité : sur de très petites entrées, un O(n²) peut gagner. Et une suite géométrique de raison 2 double à chaque pas : sa croissance est exponentielle, pas linéaire.",
      },
      {
        id: "gen-math-e5",
        moduleId: "gen-math",
        type: "match",
        difficulty: "moyen",
        title: "Coefficients multiplicateurs",
        prompt: "Associe chaque évolution à son coefficient multiplicateur global.",
        pairs: [
          { left: "Augmenter de 20 %", right: "× 1,20" },
          { left: "Diminuer de 15 %", right: "× 0,85" },
          { left: "Augmenter de 20 % puis diminuer de 20 %", right: "× 0,96" },
          { left: "Augmenter de 100 %", right: "× 2" },
        ],
        explanation:
          "Une hausse de 20 % donne ×1,20 ; une baisse de 15 % donne ×0,85. Deux évolutions se multiplient : 1,20 × 0,80 = 0,96, soit −4 % au total. +100 % double la valeur (×2).",
      },
      {
        id: "gen-math-e6",
        moduleId: "gen-math",
        type: "order",
        difficulty: "facile",
        title: "Classer les croissances",
        prompt: "Range ces fonctions de la croissance la plus lente à la plus rapide quand n devient grand.",
        items: ["1 (constante)", "log₂(n)", "n", "n log₂(n)", "n²", "2ⁿ"],
        explanation:
          "Ordre classique de complexité : O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ). L'exponentielle dépasse tout le reste très vite : pour n = 20, 2²⁰ ≈ un million, alors que n² = 400.",
      },
      {
        id: "gen-math-e7",
        moduleId: "gen-math",
        type: "open",
        difficulty: "moyen",
        title: "Calcul d'échecs restants",
        prompt: "Un service traite 1 200 requêtes par jour. 35 % échouent. Après une correction, 92 % de ces échecs disparaissent. Combien d'échecs reste-t-il par jour ? Détaille le calcul.",
        hint: "Calcule d'abord le nombre d'échecs, puis la part qui subsiste.",
        modelAnswer:
          "Échecs avant correction : 1 200 × 0,35 = 420 requêtes. La correction supprime 92 % des échecs, il en reste donc 8 % : 420 × 0,08 = 33,6. Comme on parle de requêtes entières, cela représente environ 34 échecs par jour (ou 33,6 en moyenne). Nouveau taux d'échec : 34 / 1 200 ≈ 2,8 %. On peut vérifier autrement : 0,35 × 0,08 = 0,028, soit 2,8 % de 1 200 = 33,6.",
        explanation:
          "On enchaîne deux coefficients : ×0,35 puis ×0,08 (car il reste 8 % des échecs). 1 200 × 0,35 × 0,08 = 33,6, soit environ 34 échecs par jour, et un taux d'échec ramené à environ 2,8 %.",
      },
    ],
  },
  {
    id: "gen-anglais",
    code: "ANG",
    title: "Anglais technique",
    tagline: "Lire, comprendre et répondre en anglais dans un contexte de développement.",
    year: 1,
    branch: "general",
    kind: "general",
    periods: "200 périodes",
    description:
      "La documentation, les messages d'erreur, les tickets et les échanges avec des collègues sont souvent en anglais. Ce module t'entraîne à comprendre le vocabulaire du développeur, à lire une documentation efficacement et à écrire des messages clairs, courts et utiles.",
    objectives: [
      "Comprendre le vocabulaire courant du développement, des tickets et de la vie de projet.",
      "Lire un message d'erreur ou une documentation en repérant l'essentiel.",
      "Rédiger un e-mail, une demande de revue ou un rapport de bug concis en anglais.",
      "Poser une question technique précise et reformuler pour vérifier la compréhension.",
    ],
    lessons: [
      {
        id: "gen-anglais-l1",
        title: "Le vocabulaire du développeur",
        duration: 8,
        summary:
          "Mémoriser les termes que tu rencontres chaque semaine dans Git, les tickets, les réunions et la documentation.",
        blocks: [
          {
            type: "p",
            text: "Tu n'as pas besoin d'un anglais parfait pour travailler dans le développement : tu as besoin d'un anglais précis. Les mêmes mots reviennent dans les tickets, les messages de commit, les revues de code et les réunions. Les reconnaître assez vite te fait gagner du temps et évite les malentendus.",
          },
          {
            type: "table",
            headers: ["Anglais", "Français", "Exemple d'usage"],
            rows: [
              ["requirement", "exigence, besoin", "The client added a new requirement."],
              ["feature", "fonctionnalité", "This feature lets users export a PDF."],
              ["bug / issue", "bogue / problème signalé", "I opened an issue for the login bug."],
              ["pull request (PR)", "demande de fusion de code", "Can you review my pull request?"],
              ["to deploy", "déployer, mettre en production", "We deploy every Thursday afternoon."],
              ["release", "version publiée", "The next release is planned for Friday."],
              ["deadline", "date limite", "The deadline is too tight for this sprint."],
              ["to troubleshoot", "diagnostiquer, dépanner", "I'm troubleshooting the build failure."],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Faux amis à connaître",
            text: "`actually` signifie « en fait », pas « actuellement » (currently). `eventually` signifie « finalement », pas « éventuellement » (possibly). `library` désigne une bibliothèque de code, pas un bâtiment. `to attend` veut dire « assister à », pas « attendre » (to wait).",
          },
          {
            type: "code",
            lang: "text",
            title: "Notes de stand-up",
            code: `Yesterday: I worked on the payment form and fixed two validation bugs.\nToday: I'm going to review the pull request for the search API.\nBlockers: I'm blocked by the missing test credentials.\n\nUseful phrases:\n- I'm working on...\n- I'm going to...\n- I'm blocked by...\n- I need help with...\n- Could you clarify...?`,
          },
          {
            type: "list",
            items: [
              "Pour parler de ton travail : `I'm working on…`, `I fixed…`, `I finished…`, `I started…`.",
              "Pour parler de la suite : `I'm going to…`, `Next, I will…`, `I plan to…`.",
              "Pour signaler un blocage : `I'm blocked by…`, `I'm waiting for…`, `I can't move forward until…`.",
              "Pour demander de l'aide : `Could you help me with…?`, `Do you have five minutes to look at…?`",
            ],
          },
          {
            type: "callout",
            variant: "tip",
            title: "Apprends par blocs de phrases",
            text: "Retiens des expressions complètes plutôt que des mots isolés. `I'm blocked by the database migration` se réutilise tel quel en remplaçant seulement le nom du problème. Tu parles plus vite et tu fais moins d'erreurs de grammaire.",
          },
        ],
        takeaways: [
          "Les termes de projet (requirement, issue, pull request, release, deadline) reviennent dans presque tous les échanges.",
          "Attention aux faux amis : actually = en fait, eventually = finalement, attend = assister à.",
          "Retiens des phrases prêtes à l'emploi pour décrire ton travail, annoncer la suite et signaler un blocage.",
        ],
      },
      {
        id: "gen-anglais-l2",
        title: "Lire, écrire et demander de l'aide",
        duration: 9,
        summary:
          "Décoder un message d'erreur, trouver l'information dans une documentation et écrire un message professionnel court.",
        blocks: [
          {
            type: "p",
            text: "Devant un message d'erreur en anglais, ne traduis pas chaque mot. Repère d'abord le type d'erreur, le fichier et la ligne, puis ce qui était attendu et ce qui a été reçu. Cette méthode marche pour presque tous les langages et te permet de formuler une recherche ou une question précise.",
          },
          {
            type: "code",
            lang: "text",
            title: "Lire un message d'erreur",
            code: `TypeError: Cannot read properties of undefined (reading 'name')\n    at afficherProfil (profil.js:42:18)\n\n1. Type d'erreur : TypeError\n2. Fichier et ligne : profil.js, ligne 42\n3. Message : impossible de lire 'name' sur une valeur undefined\n4. Reformulation : utilisateur est probablement undefined quand on appelle utilisateur.name`,
          },
          {
            type: "table",
            headers: ["Partie d'un e-mail", "Rôle", "Exemple court"],
            rows: [
              ["Subject", "Résumer la demande en quelques mots.", "Review request: PR #42 (login validation)"],
              ["Greeting", "Saluer simplement.", "Hi Léa,"],
              ["Context", "Une phrase de contexte utile.", "I opened PR #42 to fix the login validation."],
              ["Ask", "Une demande claire et actionnable.", "Could you review it before Thursday?"],
              ["Next step", "Dire ce que tu feras ensuite.", "I'll update the tests once you've left your comments."],
              ["Closing", "Terminer poliment.", "Thanks a lot!"],
            ],
          },
          {
            type: "p",
            text: "Dans un rapport de bug ou une question technique, les anglophones attendent souvent quatre éléments : ce que tu essayais de faire, ce que tu attendais, ce qui s'est produit, et les étapes pour reproduire le problème. Ajoute le message d'erreur complet et ce que tu as déjà essayé. C'est plus utile qu'une longue explication.",
          },
          {
            type: "list",
            items: [
              "`I expected… but instead…` : parfait pour décrire l'écart entre le résultat attendu et le résultat observé.",
              "`To reproduce the issue:` : introduit la liste des étapes de reproduction.",
              "`I already tried…` : évite qu'on te propose une piste que tu as déjà testée.",
              "`Could you clarify what you mean by…?` : demande une précision sans être agressif.",
              "`Just to make sure I understand: …` : reformule pour vérifier que tu as bien compris.",
            ],
          },
          {
            type: "callout",
            variant: "key",
            title: "Un bon message de commit en anglais",
            text: "Écris à l'impératif, au présent, en une ligne courte qui dit ce que fait le changement : `Fix password reset validation`, `Add CSV export to reports`, `Remove unused API endpoint`. Si le changement est complexe, ajoute un corps de message qui explique le pourquoi, puis une ligne `Closes #42`.",
          },
          {
            type: "callout",
            variant: "warning",
            title: "Évite la traduction mot à mot",
            text: "« Je suis intéressé à… » ne se dit pas `I am interested to…` mais `I'm interested in…`. « Est-ce que tu peux me dire… ? » se rend mieux par `Could you tell me…?` que par `Can you say me…?`. En cas de doute, utilise une formulation simple que tu maîtrises.",
          },
        ],
        takeaways: [
          "Dans un message d'erreur, repère le type, le fichier:ligne et l'écart entre attendu et observé.",
          "Un e-mail professionnel court contient : objet, contexte, demande précise, prochaine étape.",
          "Un rapport de bug utile dit comment reproduire, ce qui était attendu, ce qui s'est passé et ce qui a déjà été essayé.",
        ],
      },
    ],
    flashcards: [
      {
        id: "gen-anglais-f1",
        moduleId: "gen-anglais",
        front: "Traduis « ouvrir une pull request » en anglais.",
        back: "To open a pull request (PR). On demande ensuite à un collègue de la relire : to review a pull request.",
      },
      {
        id: "gen-anglais-f2",
        moduleId: "gen-anglais",
        front: "Que signifie « I'm blocked by… » ?",
        back: "« Je suis bloqué par… » : quelque chose ou quelqu'un m'empêche d'avancer. Exemple : I'm blocked by the missing API key.",
      },
      {
        id: "gen-anglais-f3",
        moduleId: "gen-anglais",
        front: "Traduis « déployer en production » et « publier une version ».",
        back: "To deploy to production ; to release a new version. Le nom associé : a release.",
      },
      {
        id: "gen-anglais-f4",
        moduleId: "gen-anglais",
        front: "Que signifient actually et eventually ?",
        back: "Actually = en fait (pas « actuellement » = currently). Eventually = finalement (pas « éventuellement » = possibly).",
      },
      {
        id: "gen-anglais-f5",
        moduleId: "gen-anglais",
        front: "Structure typique d'un rapport de bug en anglais ?",
        back: "What I was trying to do → What I expected → What happened instead → Steps to reproduce → Error message → What I already tried.",
      },
    ],
    exercises: [
      {
        id: "gen-anglais-e1",
        moduleId: "gen-anglais",
        type: "qcm",
        difficulty: "facile",
        title: "Comprendre un stand-up",
        prompt: "En stand-up, un collègue dit : « I'm blocked by the staging credentials. » Que veut-il dire ?",
        options: [
          "Il a perdu ses identifiants de staging et il est en colère.",
          "Il ne peut pas avancer tant qu'il n'a pas les identifiants de l'environnement de staging.",
          "Il a terminé le déploiement de la staging.",
          "Il demande qu'on supprime les identifiants de staging.",
        ],
        correct: 1,
        hint: "`Blocked by` = bloqué par quelque chose qui empêche d'avancer.",
        explanation:
          "`I'm blocked by X` signifie « je suis bloqué par X » : X empêche la progression. Ici, sans les identifiants de staging, il ne peut pas tester ni avancer. Rien ne dit qu'il est en colère, et « staging credentials » ne sont pas supprimés.",
      },
      {
        id: "gen-anglais-e2",
        moduleId: "gen-anglais",
        type: "match",
        difficulty: "facile",
        title: "Vocabulaire de projet",
        prompt: "Associe chaque terme anglais à sa traduction française.",
        pairs: [
          { left: "deadline", right: "date limite" },
          { left: "issue", right: "problème signalé dans le suivi" },
          { left: "pull request", right: "demande de fusion de code" },
          { left: "release", right: "version publiée" },
        ],
        explanation:
          "Une issue est un ticket de suivi (bogue, tâche, question). Une pull request demande à intégrer une branche dans une autre. Une release est une version livrée. La deadline est la date limite.",
      },
      {
        id: "gen-anglais-e3",
        moduleId: "gen-anglais",
        type: "fill",
        difficulty: "facile",
        title: "Compléter un stand-up",
        prompt: "Complète avec les mots de la banque.",
        text: "Yesterday I [[1]] on the payment API. Today I'm going to [[2]] the tests. I'm [[3]] by a missing access token.",
        blanks: [
          { accept: ["worked"], placeholder: "verbe au passé" },
          { accept: ["write", "fix", "run", "add", "update"], placeholder: "verbe" },
          { accept: ["blocked"], placeholder: "participe passé" },
        ],
        bank: ["worked", "write", "blocked", "deployed", "review"],
        hint: "Hier → passé ; aujourd'hui → `going to` + verbe ; bloqué → `blocked by`.",
        explanation:
          "`Yesterday I worked on…` : worked est le passé de work. `I'm going to write the tests` : après `going to`, on met le verbe à l'infinitif (write, fix, run…). `I'm blocked by…` : blocked est le participe passé de block.",
      },
      {
        id: "gen-anglais-e4",
        moduleId: "gen-anglais",
        type: "order",
        difficulty: "moyen",
        title: "Remettre un stand-up dans l'ordre",
        prompt: "Remets les morceaux dans l'ordre pour former un stand-up correct : hier, aujourd'hui, blocage.",
        items: [
          "Yesterday, I worked on the login page.",
          "Today, I'm going to fix the password reset bug.",
          "After that, I'll review the pull request for the search API.",
          "I'm blocked by the missing test credentials.",
        ],
        explanation:
          "Un stand-up suit un ordre simple et prévisible : ce qui a été fait hier, ce qui est prévu aujourd'hui, puis les blocages. Les marqueurs de temps (Yesterday, Today, After that) aident tout le monde à suivre.",
      },
      {
        id: "gen-anglais-e5",
        moduleId: "gen-anglais",
        type: "truefalse",
        difficulty: "facile",
        title: "Faux ami",
        prompt: "Vrai ou faux : en anglais courant, « actually » signifie généralement « actuellement ».",
        correct: false,
        explanation:
          "Faux. `Actually` signifie « en fait » ou « en réalité ». Pour dire « actuellement », on emploie `currently` ou `at the moment`. De même, `eventually` = finalement, et non « éventuellement ».",
      },
      {
        id: "gen-anglais-e6",
        moduleId: "gen-anglais",
        type: "open",
        difficulty: "moyen",
        title: "Demander une revue de code",
        prompt: "Écris un e-mail court en anglais à un collègue, Sam, pour lui demander de relire ta pull request #42 (validation du formulaire de connexion) avant vendredi. Utilise un objet clair, une demande précise et une formule de politesse.",
        hint: "Structure : Subject → Hi Sam → contexte → demande → prochaine étape → Thanks.",
        modelAnswer:
          "Subject: Review request: PR #42 (login form validation)\n\nHi Sam,\n\nI've opened PR #42 to fix the validation on the login form and add tests for empty fields. Could you review it before Friday? The main change is in auth/validation.js.\n\nI'll update the documentation once you've left your comments. Tell me if anything is unclear or if you'd prefer a quick call.\n\nThanks a lot!\n",
        explanation:
          "Un bon e-mail est court et actionnable : un objet qui identifie la demande, le contexte en une phrase, une demande explicite avec une échéance, et une prochaine étape. Les formules `Could you…?` et `Thanks a lot!` gardent un ton professionnel et cordial.",
      },
    ],
  },
  {
    id: "gen-culture",
    code: "CG",
    title: "Culture générale & communication",
    tagline: "Comprendre le monde numérique et défendre ses idées avec clarté.",
    year: 1,
    branch: "general",
    kind: "general",
    periods: "480 périodes",
    description:
      "Un développeur ne travaille pas dans un vide : ses choix techniques ont des effets sur les personnes, les entreprises et la société. Ce module t'aide à comprendre les grands enjeux du numérique, à situer tes responsabilités et à structurer tes idées à l'écrit comme à l'oral.",
    objectives: [
      "Comprendre les principes de base de la protection des données et les appliquer dans un projet.",
      "Repérer les enjeux éthiques et sociaux du numérique (IA, biais, fracture numérique).",
      "Structurer un texte ou une présentation argumentée avec des arguments et des exemples pertinents.",
      "Utiliser des sources fiables, citer correctement et répondre à une objection sans attaquer la personne.",
    ],
    lessons: [
      {
        id: "gen-culture-l1",
        title: "Numérique, société et droit",
        duration: 9,
        summary:
          "Situer les responsabilités d'un développeur face aux données personnelles, aux algorithmes et aux usages du numérique.",
        blocks: [
          {
            type: "p",
            text: "Une donnée personnelle est une information qui permet d'identifier une personne, directement ou indirectement : nom, adresse e-mail, adresse IP, photo, numéro de client, mais aussi combinaison de plusieurs indices. Dès qu'un programme collecte, stocke ou utilise ces données, il doit respecter des règles : finalité claire, quantité limitée au nécessaire, sécurité, information des personnes et respect de leurs droits.",
          },
          {
            type: "table",
            headers: ["Principe", "Ce que cela veut dire", "Exemple dans un projet"],
            rows: [
              ["Finalité", "On ne collecte des données que pour un but précis et annoncé.", "Une app de covoiturage ne demande pas le numéro AVS pour créer un profil."],
              ["Minimisation", "On limite les données à ce qui est nécessaire.", "Un formulaire de contact demande un e-mail, pas la date de naissance."],
              ["Sécurité", "On protège les données contre la perte et l'accès non autorisé.", "Droits d'accès limités, HTTPS, sauvegardes chiffrées, mots de passe hachés."],
              ["Transparence", "Les personnes savent qui traite leurs données et pourquoi.", "Une page « Confidentialité » claire et accessible."],
              ["Droits des personnes", "Accès, correction, suppression, opposition selon le cas.", "Un bouton « Supprimer mon compte » qui efface réellement les données."],
            ],
          },
          {
            type: "p",
            text: "En Suisse, la Loi fédérale sur la protection des données (LPD) a été révisée et est entrée en vigueur le 1er septembre 2023. Le RGPD est le règlement européen sur le même sujet : il s'applique notamment lorsqu'une entreprise suisse traite les données de personnes situées dans l'Union européenne. Dans les deux cas, les grands principes se ressemblent : finalité, proportionnalité, sécurité et transparence. Les détails et les obligations de documentation peuvent varier selon le projet et le pays : en cas de doute, on demande conseil.",
          },
          {
            type: "list",
            items: [
              "**Biais algorithmique** : un système reproduit ou amplifie une injustice présente dans ses données ou ses règles. Exemple : un tri de CV entraîné sur des recrutements historiques défavorables à certains groupes.",
              "**Fracture numérique** : inégalités d'accès, de compétences ou d'équipement face aux outils numériques (connexion, âge, langue, handicap, budget).",
              "**Éthique** : ce qui est légal n'est pas toujours ce qui est juste. Pense à l'impact sur les personnes qui n'ont pas été consultées.",
              "**Intelligence artificielle** : un outil qui produit des sorties utiles mais faillibles. Elle ne dégage pas la responsabilité de ceux qui la conçoivent et l'utilisent.",
            ],
          },
          {
            type: "callout",
            variant: "key",
            title: "Trois questions avant de coder",
            text: "1) Quelles données est-ce que je collecte vraiment, et pourquoi ? 2) Qui peut y accéder, et que se passe-t-il en cas de fuite ? 3) Qui subit les conséquences d'une erreur du système ? Poser ces questions tôt coûte beaucoup moins cher que réparer après.",
          },
          {
            type: "callout",
            variant: "tip",
            title: "Privacy by design",
            text: "La protection des données se pense dès la conception, pas à la fin. Par exemple : stocker un identifiant plutôt qu'un nom dans les journaux techniques, anonymiser un jeu de données de test, limiter la durée de conservation et supprimer les exports inutiles.",
          },
        ],
        takeaways: [
          "Une donnée personnelle est toute information permettant d'identifier une personne, directement ou indirectement.",
          "Les principes clés : finalité, minimisation, sécurité, transparence et respect des droits des personnes.",
          "Un développeur a une responsabilité éthique : biais, fracture numérique et impact humain se pensent dès la conception.",
        ],
      },
      {
        id: "gen-culture-l2",
        title: "Communiquer, argumenter et convaincre",
        duration: 9,
        summary:
          "Construire un message clair, appuyé sur des sources fiables, et le présenter à un public précis.",
        blocks: [
          {
            type: "p",
            text: "Savoir écrire et parler clairement est une compétence technique. Un bon rapport, une présentation de projet ou une réponse à un client suit une structure prévisible : on annonce l'idée principale, on la soutient par des arguments et des exemples, on traite les objections et on conclut. Le lecteur pressé doit comprendre l'essentiel dès le début.",
          },
          {
            type: "table",
            headers: ["Étape", "Rôle", "Exemple pour défendre un passage aux logiciels libres"],
            rows: [
              ["Accroche", "Capte l'attention avec un fait ou une question.", "« Notre budget logiciels a doublé en trois ans. »"],
              ["Thèse", "Annonce clairement la position défendue.", "« Passer aux logiciels libres réduirait nos coûts et augmenterait notre autonomie. »"],
              ["Arguments", "Deux ou trois raisons distinctes, hiérarchisées.", "Pas de licence par poste ; accès au code ; communauté et support."],
              ["Exemples et preuves", "Un fait précis, une source, un chiffre, un retour d'expérience.", "Le coût total sur trois ans d'une migration testée sur dix postes."],
              ["Objection et réponse", "Reconnaît la difficulté principale et y répond.", "« La formation demande du temps, mais elle est compensée par… »"],
              ["Conclusion", "Résume la thèse et propose une action concrète.", "« Proposons un pilote de trois mois sur un service. »"],
            ],
          },
          {
            type: "list",
            items: [
              "**Adapter le message au public** : un collègue développeur attend des détails techniques ; une direction attend des coûts, des risques et des délais.",
              "**Une idée par paragraphe**, une phrase d'introduction qui annonce l'idée, des phrases courtes.",
              "**Citer ses sources** : auteur ou organisation, date, titre, lien. Vérifie la source primaire plutôt qu'un résumé de réseau social.",
              "**Distingue fait et opinion** : « le temps de chargement est de 4,2 s » est un fait mesuré ; « l'interface est lente » est un jugement.",
              "**Réfuter sans attaquer** : critique l'argument, pas la personne. « Je comprends ta crainte sur le coût, mais… »",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Évaluer une source",
            text: "Un contenu partagé des milliers de fois n'est pas forcément vrai. Demande-toi : qui en est l'auteur ? Quelle est sa compétence ? Quelle est la date ? La source cite-t-elle ses propres preuves ? Existe-t-il un autre média fiable qui confirme l'information ? Un chiffre sans méthode ni contexte ne prouve rien.",
          },
          {
            type: "code",
            lang: "text",
            title: "Trame de présentation orale en 5 minutes",
            code: `0:00  Accroche (question ou chiffre) + annonce du plan\n0:45  Problème et public concerné\n1:30  Solution proposée (1 idée claire, pas 5)\n2:45  Preuves : test, chiffre, retour d'expérience\n3:45  Risques et objection principale, avec réponse\n4:30  Conclusion : ce que tu demandes précisément\n\nAstuce : termine par une action concrète (valider un pilote, allouer un budget, planifier un test).`,
          },
          {
            type: "callout",
            variant: "key",
            title: "La clarté avant l'élégance",
            text: "Une présentation réussie n'est pas celle où tu as tout dit, mais celle où le public retient l'essentiel et sait quoi faire ensuite. Coupe les détails inutiles, garde un message principal et une action finale.",
          },
        ],
        takeaways: [
          "Structure argumentative : accroche, thèse, arguments, exemples, objection traitée, conclusion avec action.",
          "Adapte le niveau de détail et le vocabulaire à ton public ; cite des sources fiables et vérifiables.",
          "Réfute les arguments sans attaquer les personnes, et termine par une demande ou une action claire.",
        ],
      },
    ],
    flashcards: [
      {
        id: "gen-culture-f1",
        moduleId: "gen-culture",
        front: "Qu'est-ce qu'une donnée personnelle ?",
        back: "Toute information permettant d'identifier une personne directement ou indirectement : nom, e-mail, adresse IP, photo, identifiant, ou combinaison d'indices.",
      },
      {
        id: "gen-culture-f2",
        moduleId: "gen-culture",
        front: "Que signifie le principe de minimisation ?",
        back: "Ne collecter et ne conserver que les données réellement nécessaires à la finalité annoncée.",
      },
      {
        id: "gen-culture-f3",
        moduleId: "gen-culture",
        front: "LPD ou RGPD : que retenir ?",
        back: "La LPD est la loi suisse sur la protection des données (révisée, en vigueur depuis le 1er septembre 2023). Le RGPD est le règlement européen, applicable notamment aux traitements de personnes situées dans l'UE. Les deux reposent sur finalité, proportionnalité, sécurité et transparence.",
      },
      {
        id: "gen-culture-f4",
        moduleId: "gen-culture",
        front: "Quelle est la structure d'un texte argumenté ?",
        back: "Accroche → thèse → arguments → exemples et preuves → objection et réponse → conclusion avec action concrète.",
      },
      {
        id: "gen-culture-f5",
        moduleId: "gen-culture",
        front: "Comment citer une source correctement ?",
        back: "Indiquer auteur ou organisation, date, titre et lien, assez précisément pour que le lecteur retrouve le document. Préférer la source primaire.",
      },
    ],
    exercises: [
      {
        id: "gen-culture-e1",
        moduleId: "gen-culture",
        type: "qcm",
        difficulty: "facile",
        title: "Principe de minimisation",
        prompt: "Une application de réservation de terrains de sport demande le nom, l'e-mail, le numéro de téléphone et la date de naissance pour réserver un créneau. Quel principe de protection des données interroge surtout la date de naissance ?",
        options: ["La minimisation des données", "La portabilité des données", "Le droit d'auteur", "La neutralité du net"],
        correct: 0,
        hint: "La date de naissance est-elle vraiment nécessaire pour réserver un terrain ?",
        explanation:
          "La minimisation impose de ne collecter que les données nécessaires à la finalité. Réserver un terrain ne demande pas la date de naissance : elle devrait être supprimée du formulaire, sauf raison précise et documentée. La portabilité concerne la récupération de ses données, le droit d'auteur n'a aucun rapport, et la neutralité du net concerne le transport des données sur Internet.",
      },
      {
        id: "gen-culture-e2",
        moduleId: "gen-culture",
        type: "multi",
        difficulty: "facile",
        title: "Bonnes pratiques de protection des données",
        prompt: "Quelles pratiques respectent la protection des données ? Coche toutes les bonnes réponses.",
        options: [
          "Ne demander dans un formulaire que les champs utiles au service.",
          "Expliquer à l'utilisateur pourquoi ses données sont collectées et combien de temps elles sont conservées.",
          "Limiter l'accès aux données aux seules personnes qui en ont besoin.",
          "Conserver toutes les données indéfiniment, au cas où elles serviraient plus tard.",
          "Publier la liste des clients avec leurs e-mails pour prouver que le site fonctionne.",
        ],
        correct: [0, 1, 2],
        hint: "Trois pratiques sont conformes aux principes de minimisation, de transparence et de sécurité.",
        explanation:
          "Demander seulement l'utile (minimisation), informer sur la finalité et la durée (transparence), restreindre l'accès (sécurité) sont trois principes de base. Conserver indéfiniment viole la limitation de la conservation, et publier des e-mails viole la confidentialité et la sécurité.",
      },
      {
        id: "gen-culture-e3",
        moduleId: "gen-culture",
        type: "match",
        difficulty: "facile",
        title: "Les briques d'un argument",
        prompt: "Associe chaque terme à son rôle dans un texte argumenté.",
        pairs: [
          { left: "Thèse", right: "Idée principale que l'auteur défend." },
          { left: "Argument", right: "Raison qui soutient la thèse." },
          { left: "Exemple", right: "Cas concret ou fait précis qui illustre un argument." },
          { left: "Objection", right: "Contre-argument que l'auteur doit reconnaître et traiter." },
        ],
        explanation:
          "La thèse est la position défendue. Les arguments sont les raisons qui la justifient ; les exemples les rendent concrets et vérifiables. Anticiper une objection et y répondre renforce la démonstration au lieu de la fragiliser.",
      },
      {
        id: "gen-culture-e4",
        moduleId: "gen-culture",
        type: "order",
        difficulty: "moyen",
        title: "Plan d'une présentation argumentée",
        prompt: "Remets les étapes dans l'ordre d'une présentation efficace.",
        items: [
          "Accroche : une question ou un chiffre qui capte l'attention.",
          "Thèse : l'idée principale, annoncée clairement.",
          "Arguments et exemples : les raisons, appuyées par des faits précis.",
          "Objection principale et réponse : reconnaître la difficulté et y répondre.",
          "Conclusion : résumé et action concrète proposée.",
        ],
        explanation:
          "On capte l'attention, on annonce la thèse, on la soutient, on traite la principale objection, puis on conclut par une action. Mettre la conclusion avant les preuves affaiblit l'argumentation ; ignorer l'objection donne l'impression de ne pas maîtriser le sujet.",
      },
      {
        id: "gen-culture-e5",
        moduleId: "gen-culture",
        type: "truefalse",
        difficulty: "facile",
        title: "Fiabilité d'une source",
        prompt: "Vrai ou faux : une information publiée sur un réseau social est aussi fiable qu'un rapport officiel dès qu'elle a été partagée des milliers de fois.",
        correct: false,
        explanation:
          "Faux. Le nombre de partages mesure la popularité, pas la fiabilité. Il faut vérifier l'auteur, sa compétence, la date, la méthode et chercher une confirmation auprès d'une source primaire ou d'un média reconnu.",
      },
      {
        id: "gen-culture-e6",
        moduleId: "gen-culture",
        type: "open",
        difficulty: "moyen",
        title: "Répondre à un argument sur les biais",
        prompt: "Un camarade affirme : « Les algorithmes ne peuvent pas être biaisés, ils calculent simplement des chiffres. » Rédige une réponse argumentée en 5 à 8 lignes : une thèse claire, au moins deux arguments avec exemple, et une conclusion.",
        hint: "D'où viennent les chiffres ? Qui les a produits ? Que se passe-t-il si un groupe est sous-représenté dans les données ?",
        modelAnswer:
          "Ton affirmation confond calcul et neutralité : un algorithme traite les données qu'on lui donne, et ces données viennent d'êtres humains et de décisions passées. D'abord, un modèle apprend sur des données historiques : s'il a été entraîné sur des candidatures où un groupe était peu représenté, il peut reproduire ce déséquilibre, comme un outil de tri de CV qui défavorise certaines écoles ou certains prénoms. Ensuite, le choix même des variables est un choix humain : décider de ne pas prendre en compte le quartier dans une décision de prêt peut sembler neutre, mais ce quartier peut refléter des inégalités réelles. Enfin, les résultats doivent être testés par sous-groupe et surveillés : des chiffres faux ou incomplets produisent des prédictions fausses, même si le calcul est mathématiquement correct. Les algorithmes ne sont donc pas neutres par nature ; ils sont neutres seulement si l'on vérifie les données, les objectifs et les effets sur les personnes.",
        explanation:
          "Une bonne réponse distingue le calcul (qui peut être juste) des données et des choix humains (qui peuvent être biaisés). Elle donne des exemples concrets (données historiques déséquilibrées, choix des variables) et conclut que la vigilance est nécessaire.",
      },
    ],
  },
];
