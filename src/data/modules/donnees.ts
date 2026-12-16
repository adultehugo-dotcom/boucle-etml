import type { LearningModule } from '../types';

export const donneesModules: LearningModule[] = [
  /* ─────────────────────────────────────────────────────────────
     MODULE 162 — Analyser et modéliser des données
     ───────────────────────────────────────────────────────────── */
  {
    id: 'm162',
    code: '162',
    title: 'Analyser et modéliser des données',
    tagline: 'Avant de créer des tables, comprends le monde que tu veux représenter.',
    year: 1,
    branch: 'donnees',
    kind: 'ecole',
    periods: '40 périodes',
    description:
      'Tu apprends à passer d’un besoin métier à un modèle de données fiable : repérer les entités, décrire leurs relations avec des cardinalités justes, puis traduire le tout en tables relationnelles normalisées. C’est la fondation de toute base de données solide.',
    objectives: [
      'Distinguer entités, attributs, identifiants et associations dans un besoin concret.',
      'Lire et écrire des cardinalités 1:1, 1:N et N:M sans inverser le sens.',
      'Traduire un modèle conceptuel en schéma relationnel avec clés primaires et étrangères.',
      'Vérifier les formes normales 1FN, 2FN et 3FN pour éviter redondances et incohérences.',
    ],
    lessons: [
      {
        id: 'm162-l1',
        title: 'Des besoins au modèle conceptuel',
        duration: 8,
        summary:
          'Transforme un énoncé métier en entités, attributs, associations et cardinalités avant de penser aux tables.',
        blocks: [
          {
            type: 'p',
            text: 'Un modèle de données est la carte du domaine que ton application doit gérer. Avant d’écrire la moindre requête SQL, tu dois comprendre quelles informations existent, comment elles se relient et quelles règles de gestion s’appliquent. Un modèle réfléchi t’évite de découvrir une erreur de conception après trois semaines de développement, quand les données sont déjà bien installées.',
          },
          { type: 'h', text: 'Les briques du modèle conceptuel' },
          {
            type: 'list',
            items: [
              'Une entité représente un objet ou un concept du domaine : Élève, Cours, Facture, Produit.',
              'Un attribut est une information portée par une entité : nom, date de naissance, prix unitaire.',
              'Un identifiant est un attribut (ou un groupe d’attributs) qui distingue chaque occurrence : matricule, numéro de facture.',
              'Une association relie deux entités, ou une entité à elle-même : un élève s’inscrit à un cours, un employé encadre d’autres employés.',
            ],
          },
          {
            type: 'table',
            headers: ['Élément', 'Question à se poser', 'Exemple — médiathèque'],
            rows: [
              ['Entité', 'Quels objets l’application manipule-t-elle ?', 'Adhérent, Livre, Auteur'],
              ['Attribut', 'Quelles informations décrivent cet objet ?', 'Adhérent : nom, e-mail, date d’inscription'],
              ['Identifiant', 'Qu’est-ce qui distingue deux occurrences ?', 'Adhérent : num_adhérent'],
              ['Association', 'Quel lien existe entre deux entités ?', 'Emprunter (date_sortie, date_retour_prévue)'],
            ],
          },
          {
            type: 'p',
            text: 'Dans une médiathèque, « Adhérent » et « Livre » sont des entités, et « Emprunter » est une association. Cette association porte ses propres attributs : la date de sortie et la date de retour prévue. Si tu ranges ces dates dans l’entité Livre, tu perds l’historique et tu ne peux plus savoir qui a emprunté quoi. Règle utile : dès qu’une information décrit un lien entre deux objets plutôt qu’un objet seul, elle appartient à l’association. Pour les cardinalités, lis toujours la relation dans les deux sens : « un client passe plusieurs commandes » ne dit pas la même chose que « une commande a plusieurs clients ».',
          },
          {
            type: 'table',
            headers: ['Cardinalité', 'Exemple', 'Traduction précise'],
            rows: [
              ['1:1', 'Une personne possède un seul passeport', 'Chaque personne a au plus un passeport ; chaque passeport appartient à une seule personne.'],
              ['1:N', 'Un client passe plusieurs commandes', 'Un client peut passer zéro, une ou plusieurs commandes ; chaque commande appartient à un seul client.'],
              ['N:M', 'Un élève suit plusieurs cours, un cours accueille plusieurs élèves', 'Les deux côtés sont « plusieurs » : une table de liaison sera nécessaire.'],
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Piège classique : la cardinalité à l’envers',
            text: 'Écris toujours une phrase complète pour chaque sens. « Un livre a un auteur » ne signifie pas « un auteur a un livre » : un auteur peut en écrire plusieurs. Si tu places la clé étrangère du mauvais côté, tu interdiras à un auteur d’avoir plusieurs livres, ou tu dupliqueras ses informations.',
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Test rapide avant de continuer',
            text: 'Relis ton modèle avec trois questions : puis-je nommer chaque entité par un nom commun ? Chaque attribut dépend-il bien de son entité ? Chaque règle de gestion de l’énoncé est-elle représentée par une cardinalité ou une contrainte ? Si une réponse est non, le modèle n’est pas encore prêt.',
          },
        ],
        takeaways: [
          'Une entité est un objet du domaine ; une association est un lien entre entités et peut porter ses propres attributs.',
          'Une cardinalité se lit dans les deux sens : « un client passe plusieurs commandes » est un 1:N vu du client.',
          'Une relation N:M se repère dès que les deux entités peuvent être reliées à plusieurs occurrences l’une de l’autre.',
        ],
      },
      {
        id: 'm162-l2',
        title: 'Du modèle conceptuel au modèle relationnel',
        duration: 9,
        summary:
          'Applique les règles de traduction : entités en tables, identifiants en clés primaires, associations en clés étrangères ou tables de liaison.',
        blocks: [
          {
            type: 'p',
            text: 'Le modèle conceptuel utilise des entités et des associations ; le modèle relationnel, lui, ne connaît que des tables, des colonnes et des clés. La traduction suit des règles simples. Ton objectif est que chaque information soit stockée à un seul endroit logique et que les liens restent garantis par des contraintes.',
          },
          {
            type: 'table',
            headers: ['Élément du modèle conceptuel', 'Traduction relationnelle'],
            rows: [
              ['Entité', 'Une table avec ses attributs en colonnes.'],
              ['Identifiant', 'La clé primaire (PRIMARY KEY) de la table.'],
              ['Association 1:N', 'Une clé étrangère (FOREIGN KEY) dans la table du côté « plusieurs ».'],
              ['Association N:M', 'Une table de liaison qui contient les clés étrangères des deux entités.'],
              ['Association 1:1', 'Une clé étrangère d’un côté, avec une contrainte UNIQUE pour empêcher les doublons.'],
            ],
          },
          {
            type: 'code',
            lang: 'sql',
            title: 'Traduire deux entités et leur relation 1:N',
            code: `CREATE TABLE auteur (
  id_auteur INTEGER PRIMARY KEY,
  nom TEXT NOT NULL,
  nationalite TEXT
);

CREATE TABLE livre (
  id_livre INTEGER PRIMARY KEY,
  titre TEXT NOT NULL,
  annee INTEGER,
  id_auteur INTEGER NOT NULL,
  FOREIGN KEY (id_auteur) REFERENCES auteur(id_auteur)
);`,
          },
          { type: 'h', text: 'Traduire une relation plusieurs-à-plusieurs' },
          {
            type: 'p',
            text: 'Quand un étudiant peut suivre plusieurs cours et qu’un cours accueille plusieurs étudiants, aucune clé étrangère ne suffit : si tu mets id_cours dans la table etudiant, un étudiant ne peut avoir qu’un seul cours. Il faut créer une table de liaison, par exemple inscription, qui contient un lien vers l’étudiant et un lien vers le cours. La clé primaire peut être la paire des deux clés étrangères : elle empêche alors la même inscription en double.',
          },
          {
            type: 'code',
            lang: 'sql',
            title: 'Table de liaison N:M',
            code: `CREATE TABLE inscription (
  id_etudiant INTEGER NOT NULL,
  id_cours INTEGER NOT NULL,
  date_inscription TEXT NOT NULL,
  PRIMARY KEY (id_etudiant, id_cours),
  FOREIGN KEY (id_etudiant) REFERENCES etudiant(id_etudiant),
  FOREIGN KEY (id_cours) REFERENCES cours(id_cours)
);`,
          },
          {
            type: 'callout',
            variant: 'key',
            title: 'La clé étrangère se place toujours du côté « plusieurs »',
            text: 'Dans « un auteur écrit plusieurs livres », chaque livre a un seul auteur. C’est donc la table livre qui reçoit id_auteur. Dans une relation N:M, les deux côtés sont « plusieurs » : la table de liaison reçoit les deux clés étrangères.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Crée une table par entité et choisis une clé primaire stable pour chacune.',
              'Pour chaque association 1:N, ajoute la clé étrangère dans la table du côté « plusieurs ».',
              'Pour chaque association N:M, crée une table de liaison avec les deux clés étrangères.',
              'Vérifie le schéma avec deux ou trois exemples concrets tirés de l’énoncé, puis contrôle qu’aucune règle de gestion ne manque.',
            ],
          },
        ],
        takeaways: [
          'Une entité devient une table et son identifiant devient la clé primaire.',
          'Une association 1:N se traduit par une clé étrangère du côté « plusieurs » ; une association N:M par une table de liaison.',
          'L’intégrité référentielle interdit une clé étrangère qui pointe vers une ligne inexistante.',
        ],
      },
      {
        id: 'm162-l3',
        title: 'Normaliser pour éviter les anomalies',
        duration: 8,
        summary:
          'Comprends les anomalies de redondance et applique les règles 1FN, 2FN et 3FN pour obtenir des tables cohérentes.',
        blocks: [
          {
            type: 'p',
            text: 'Une base mal structurée répète souvent la même information dans plusieurs lignes. Au début, cela semble pratique : tout est au même endroit. Puis un client change d’adresse, il faut modifier trente commandes, et tu en oublies trois. Ces incohérences s’appellent des anomalies de mise à jour, d’insertion ou de suppression. La normalisation est une méthode pour les éviter.',
          },
          { type: 'h', text: 'Les trois formes normales à connaître' },
          {
            type: 'table',
            headers: ['Forme', 'Question de contrôle', 'Ce qu’elle élimine'],
            rows: [
              ['1FN', 'Chaque cellule contient-elle une seule valeur atomique, sans liste ni groupe répété ?', 'Les colonnes comme « téléphones » contenant « 021 111 22 33, 079 444 55 66 ».'],
              ['2FN', 'Chaque attribut non clé dépend-il de toute la clé primaire ?', 'Les dépendances partielles lorsqu’une clé primaire est composée de plusieurs colonnes.'],
              ['3FN', 'Un attribut non clé dépend-il indirectement d’un autre attribut non clé ?', 'Les dépendances transitives, comme num_employe → code_service → nom_service.'],
            ],
          },
          {
            type: 'p',
            text: 'Exemple concret : dans une table commande, tu stockes id_commande, date_commande, email_client et nom_client. Le nom du client dépend de l’email du client, qui dépend de la commande. Tu as une dépendance transitive : la table n’est pas en 3FN. En séparant le client dans sa propre table, tu stockes son nom une seule fois et tu le modifies à un seul endroit.',
          },
          {
            type: 'code',
            lang: 'sql',
            title: 'Avant et après normalisation',
            code: `-- AVANT : nom et e-mail du client répétés dans chaque commande
CREATE TABLE commande (
  id_commande INTEGER PRIMARY KEY,
  date_commande TEXT NOT NULL,
  email_client TEXT NOT NULL,
  nom_client TEXT NOT NULL
);

-- APRÈS : le client existe une seule fois, la commande le référence
CREATE TABLE client (
  id_client INTEGER PRIMARY KEY,
  nom TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE
);

CREATE TABLE commande (
  id_commande INTEGER PRIMARY KEY,
  date_commande TEXT NOT NULL,
  id_client INTEGER NOT NULL,
  FOREIGN KEY (id_client) REFERENCES client(id_client)
);`,
          },
          {
            type: 'callout',
            variant: 'key',
            title: 'Un attribut = une seule place logique',
            text: 'Pour vérifier une table, demande-toi quelles informations dépendent de quoi. Si tu peux déduire une colonne d’une autre colonne non clé (« si je connais code_service, je connais nom_service »), tu as une dépendance transitive à corriger.',
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'La dénormalisation est parfois volontaire',
            text: 'Normaliser ne veut pas dire tout séparer sans réfléchir. Pour accélérer des lectures très fréquentes, on peut parfois dupliquer volontairement une colonne, par exemple un prix au moment de la commande. C’est un choix assumé, documenté, avec une règle claire pour gérer les mises à jour. Ce n’est pas un oubli de normalisation.',
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Le test des trois questions',
            text: 'Pour chaque table : 1) une cellule contient-elle une seule valeur ? 2) chaque attribut dépend-il de toute la clé ? 3) un attribut non clé dépend-il d’un autre attribut non clé ? Si tu réponds « oui, oui, non », ta table respecte les trois premières formes normales.',
          },
        ],
        takeaways: [
          'La 1FN impose des valeurs atomiques ; la 2FN élimine les dépendances partielles ; la 3FN élimine les dépendances transitives.',
          'Séparer une information répétée dans une table dédiée évite les anomalies de mise à jour et de suppression.',
          'Une dénormalisation volontaire se justifie par un besoin de performance et doit être documentée.',
        ],
      },
    ],
    flashcards: [
      {
        id: 'm162-f1',
        moduleId: 'm162',
        front: 'Quelle est la différence entre une entité et une association ?',
        back: 'Une entité représente un objet du domaine (Élève, Livre). Une association représente un lien entre entités (Inscription, Emprunt) et peut porter ses propres attributs, comme une date ou une quantité.',
      },
      {
        id: 'm162-f2',
        moduleId: 'm162',
        front: 'Comment traduit-on une association N:M dans le modèle relationnel ?',
        back: 'Par une table de liaison qui contient les clés étrangères des deux entités. Sa clé primaire est souvent la paire des deux clés étrangères, ou un identifiant propre avec une contrainte d’unicité sur la paire.',
      },
      {
        id: 'm162-f3',
        moduleId: 'm162',
        front: 'Que signifie une cardinalité 1:N, et où place-t-on la clé étrangère ?',
        back: 'Une occurrence de l’entité A peut être liée à plusieurs occurrences de B, mais chaque B n’est lié qu’à une seule A. La clé étrangère se place dans la table B, du côté « plusieurs ».',
      },
      {
        id: 'm162-f4',
        moduleId: 'm162',
        front: 'Quelles conditions faut-il réunir pour être en 3e forme normale (3FN) ?',
        back: 'Respecter la 1FN (valeurs atomiques), la 2FN (chaque attribut non clé dépend de toute la clé primaire) et la 3FN (aucun attribut non clé ne dépend d’un autre attribut non clé, donc pas de dépendance transitive).',
      },
      {
        id: 'm162-f5',
        moduleId: 'm162',
        front: 'Quel est le rôle de l’intégrité référentielle ?',
        back: 'Elle garantit qu’une clé étrangère pointe vers une ligne existante (ou vaut NULL). Elle empêche par exemple de créer une commande pour un client inexistant ou de supprimer un client encore référencé.',
      },
    ],
    exercises: [
      {
        id: 'm162-e1',
        moduleId: 'm162',
        type: 'qcm',
        difficulty: 'facile',
        title: 'Reconnaître une entité',
        prompt:
          'Dans le modèle de données d’une école, laquelle de ces propositions décrit le mieux une **entité** ?',
        hint: 'Une entité est un objet ou un concept du domaine, pas une information isolée ni un lien.',
        options: [
          'Le numéro d’étudiant',
          'L’inscription d’un étudiant à un cours',
          'Un étudiant',
          'La date de naissance',
        ],
        correct: 2,
        explanation:
          'Un étudiant est un objet du domaine : il a des attributs (nom, prénom, date de naissance) et un identifiant (numéro d’étudiant). Le numéro et la date de naissance sont des attributs, et l’inscription est une association entre un étudiant et un cours.',
        tags: ['modèle conceptuel', 'entité'],
      },
      {
        id: 'm162-e2',
        moduleId: 'm162',
        type: 'match',
        difficulty: 'facile',
        title: 'Associer les briques du modèle',
        prompt: 'Associe chaque terme du modèle conceptuel à l’exemple qui lui correspond.',
        hint: 'L’identifiant est ce qui distingue deux occurrences d’une même entité.',
        pairs: [
          { left: 'Entité', right: 'Élève' },
          { left: 'Attribut', right: 'Date de naissance' },
          { left: 'Identifiant', right: 'Matricule' },
          { left: 'Association', right: 'Inscription à un cours' },
        ],
        explanation:
          'Élève est l’objet représenté. La date de naissance le décrit. Le matricule permet de distinguer deux élèves portant le même nom. L’inscription relie un élève à un cours et constitue une association.',
        tags: ['modèle conceptuel'],
      },
      {
        id: 'm162-e3',
        moduleId: 'm162',
        type: 'order',
        difficulty: 'moyen',
        title: 'Les étapes d’une modélisation',
        prompt:
          'Remets dans l’ordre les étapes pour construire un modèle de données relationnel à partir d’un besoin métier.',
        hint: 'On comprend le besoin avant de choisir les tables, et on vérifie toujours le résultat à la fin.',
        items: [
          'Recueillir les besoins et reformuler les règles de gestion.',
          'Repérer les entités, leurs attributs et leurs identifiants.',
          'Identifier les associations et déterminer leurs cardinalités.',
          'Traduire les entités et associations en tables avec clés primaires et étrangères.',
          'Vérifier la normalisation et tester le schéma avec des exemples concrets.',
        ],
        explanation:
          'La modélisation suit une progression : comprendre le métier, repérer les objets et leurs liens, traduire en tables, puis contrôler la cohérence. Sauter directement à la création des tables mène presque toujours à des oublis ou à des relations inversées.',
        tags: ['méthode', 'modélisation'],
      },
      {
        id: 'm162-e4',
        moduleId: 'm162',
        type: 'fill',
        difficulty: 'moyen',
        title: 'Cardinalités et table de liaison',
        prompt:
          'Complète le raisonnement sur les relations entre auteurs et livres. Clique sur un mot de la banque ou tape ta réponse.',
        hint: 'Si les deux entités peuvent être reliées à plusieurs occurrences l’une de l’autre, il faut une table intermédiaire.',
        text: 'Un client peut passer plusieurs commandes, et chaque commande appartient à un seul client : la relation est de type [[1]]. Si un livre peut avoir plusieurs auteurs et qu’un auteur peut écrire plusieurs livres, il faut créer une table [[2]] entre les deux entités.',
        blanks: [
          {
            accept: ['1:n', '1-n', 'un à plusieurs', 'un a plusieurs', 'n:1', 'plusieurs'],
            width: 110,
            placeholder: 'cardinalité',
          },
          {
            accept: ["d'association", 'association', 'de liaison', 'liaison', 'jonction', 'pivot'],
            width: 140,
            placeholder: 'type de table',
          },
        ],
        bank: ['1:N', 'N:M', "d'association", '1:1', 'entité'],
        explanation:
          'Un client pour plusieurs commandes, chaque commande pour un seul client : c’est un 1:N, et la clé étrangère id_client ira dans la table commande. Entre livres et auteurs, les deux côtés sont « plusieurs » : c’est un N:M, traduit par une table de liaison (ou d’association) qui contient id_livre et id_auteur.',
        tags: ['cardinalités', 'N:M'],
      },
      {
        id: 'm162-e5',
        moduleId: 'm162',
        type: 'multi',
        difficulty: 'moyen',
        title: 'Vrai ou faux sur les clés',
        prompt: 'Sélectionne toutes les affirmations correctes à propos des clés dans un modèle relationnel.',
        hint: 'Une clé étrangère peut être répétée dans plusieurs lignes : plusieurs commandes peuvent appartenir au même client.',
        options: [
          'Une clé primaire identifie de façon unique chaque ligne d’une table.',
          'Une clé primaire peut être composée de plusieurs colonnes.',
          'Une clé étrangère doit toujours être unique dans la table où elle se trouve.',
          'Une clé étrangère référence la clé primaire ou une clé candidate d’une autre table.',
          'Deux lignes différentes peuvent avoir la même clé primaire si leurs autres colonnes diffèrent.',
        ],
        correct: [0, 1, 3],
        explanation:
          'La clé primaire est unique et non nulle ; elle peut être composite, par exemple (id_etudiant, id_cours) dans une table d’inscription. La clé étrangère référence une clé de l’autre table et n’a pas à être unique : plusieurs commandes peuvent pointer vers le même client. Deux lignes ne peuvent jamais partager la même clé primaire.',
        tags: ['clés', 'contraintes'],
      },
      {
        id: 'm162-e6',
        moduleId: 'm162',
        type: 'qcm',
        difficulty: 'moyen',
        title: 'Diagnostiquer une redondance',
        prompt:
          'La table `EMPLOYE(num_emp, nom, code_service, nom_service)` contient le nom du service répété pour chaque employé. Quel est le problème et quelle correction est la plus adaptée ?',
        code: `EMPLOYE(num_emp, nom, code_service, nom_service)

Exemple :
(1, 'Dupont', 'DEV', 'Développement')
(2, 'Martin', 'DEV', 'Développement')`,
        lang: 'text',
        hint: 'Demande-toi de quoi dépend nom_service : de l’employé ou du service ?',
        options: [
          'Rien à corriger : la table est déjà en 3FN puisque chaque employé a un seul service.',
          'Il faut supprimer code_service et conserver uniquement nom_service.',
          'Il y a une dépendance transitive (num_emp → code_service → nom_service) : crée une table SERVICE et remplace nom_service par une clé étrangère.',
          'Il faut déplacer nom dans la table SERVICE pour éviter que deux employés aient le même nom.',
        ],
        correct: 2,
        explanation:
          'nom_service dépend de code_service, et code_service dépend de num_emp : c’est une dépendance transitive, interdite par la 3FN. En créant SERVICE(code_service, nom_service), le nom du service n’est stocké qu’une fois et EMPLOYE référence le service par clé étrangère. Supprimer code_service ferait perdre l’identifiant stable du service.',
        tags: ['normalisation', '3FN'],
      },
      {
        id: 'm162-e7',
        moduleId: 'm162',
        type: 'open',
        difficulty: 'difficile',
        title: 'Modéliser des commandes',
        prompt:
          'Un client peut passer plusieurs commandes. Chaque commande appartient à un seul client et contient plusieurs lignes de commande. Chaque ligne de commande concerne un seul produit et porte une quantité. Rédige les tables, leurs clés primaires et leurs clés étrangères.',
        hint: 'Repère d’abord les entités CLIENT, COMMANDE et PRODUIT. La ligne de commande est soit une entité faible, soit une table de liaison porteuse entre COMMANDE et PRODUIT.',
        explanation:
          'On commence par les entités et les cardinalités : CLIENT 1:N COMMANDE, COMMANDE N:M PRODUIT avec une quantité portée par le lien. La table LIGNE_COMMANDE traduit ce lien et devient une entité à part entière.',
        modelAnswer:
          'CLIENT(id_client PK, nom, email)\nCOMMANDE(id_commande PK, date_commande, #id_client FK vers CLIENT)\nPRODUIT(id_produit PK, designation, prix_unitaire)\nLIGNE_COMMANDE(#id_commande FK vers COMMANDE, #id_produit FK vers PRODUIT, quantite, PK composite (id_commande, id_produit))\n\nExplication : la clé étrangère id_client est dans COMMANDE, car une commande n’a qu’un client. La table LIGNE_COMMANDE relie chaque commande à ses produits et porte la quantité, qui appartient au couple commande-produit et non au produit seul.',
        tags: ['modélisation', 'cas pratique'],
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     MODULE 164 — Créer des bases de données et y insérer des données
     ───────────────────────────────────────────────────────────── */
  {
    id: 'm164',
    code: '164',
    title: 'Créer des bases de données et y insérer des données',
    tagline: 'Donne vie à ton modèle : crée les tables, insère les données et interroge-les.',
    year: 1,
    branch: 'donnees',
    kind: 'ecole',
    periods: '40 périodes',
    description:
      'Tu passes du modèle à la pratique avec SQL : choisir les bons types, créer des tables protégées par des contraintes, puis insérer, modifier, supprimer et lire des données. Tu manipules une vraie base SQLite dans les exercices.',
    objectives: [
      'Choisir un type SQL adapté à chaque information et reconnaître la valeur NULL.',
      'Écrire des instructions CREATE TABLE avec clés primaires, clés étrangères et contraintes utiles.',
      'Insérer, modifier et supprimer des lignes sans mettre en danger les données existantes.',
      'Interroger une table avec SELECT, WHERE, ORDER BY et LIMIT.',
    ],
    lessons: [
      {
        id: 'm164-l1',
        title: 'Vocabulaire et types de données SQL',
        duration: 7,
        summary:
          'Maîtrise le vocabulaire d’une base relationnelle et choisis le bon type pour chaque colonne.',
        blocks: [
          {
            type: 'p',
            text: 'SQL (Structured Query Language) est le langage standard pour communiquer avec une base de données relationnelle. Une base contient des tables ; une table contient des lignes (les enregistrements) et des colonnes (les champs). Le logiciel qui stocke et gère ces données s’appelle un SGBD : SQLite, PostgreSQL, MySQL ou SQL Server, par exemple.',
          },
          {
            type: 'table',
            headers: ['Terme', 'Définition', 'Exemple'],
            rows: [
              ['Base de données', 'Ensemble organisé de tables liées entre elles.', 'La base `mediatheque`'],
              ['Table', 'Collection de lignes de même structure.', 'La table `livres`'],
              ['Ligne / enregistrement', 'Une occurrence concrète dans la table.', 'Le livre « Clean Code »'],
              ['Colonne / champ', 'Une propriété commune à toutes les lignes.', 'La colonne `titre`'],
              ['SGBD', 'Logiciel qui gère le stockage, les requêtes et la sécurité.', 'SQLite, PostgreSQL'],
            ],
          },
          { type: 'h', text: 'Les types de base' },
          {
            type: 'table',
            headers: ['Type SQLite', 'Usage typique', 'Exemples de valeurs'],
            rows: [
              ['INTEGER', 'Nombres entiers, identifiants, quantités, années.', '42, 2026, -7'],
              ['REAL', 'Nombres à virgule.', '19.9, 3.14159, -0.5'],
              ['TEXT', 'Chaînes de caractères, dates au format texte, codes.', `'Victor Hugo', '2026-03-15', '1004'`],
              ['BLOB', 'Données binaires brutes (image, fichier).', 'Peu utilisé dans les exercices scolaires'],
              ['NULL', 'Absence de valeur, pas zéro ni chaîne vide.', 'Date de retour non encore connue'],
            ],
          },
          {
            type: 'p',
            text: 'Le choix du type dépend de l’usage, pas seulement de l’apparence. Un code postal comme `1004` ou `075` ressemble à un nombre, mais on n’additionne jamais deux codes postaux : stocke-le en TEXT pour conserver les zéros initiaux. Une année peut être un INTEGER, un prix un REAL ou un entier en centimes, une date de naissance en TEXT au format `AAAA-MM-JJ` si tu restes simple.',
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'NULL n’est pas une valeur ordinaire',
            text: 'NULL signifie « je ne sais pas » ou « non renseigné ». Il ne vaut ni 0 ni chaîne vide, et `NULL = NULL` n’est pas vrai : on teste avec `IS NULL` ou `IS NOT NULL`. Une colonne déclarée NOT NULL interdit cette absence.',
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Nommer proprement ses objets',
            text: 'Choisis des noms courts et explicites, en minuscules et sans accents : `date_emprunt`, `id_client`. Évite les espaces et les mots réservés comme `order` ou `group`. Un nom clair rend les requêtes plus lisibles et évite les erreurs de citation.',
          },
        ],
        takeaways: [
          'Une base relationnelle organise les données en tables composées de lignes et de colonnes.',
          'Choisis le type selon l’usage : TEXT pour un code postal, INTEGER pour une quantité, REAL pour un prix décimal.',
          'NULL représente une absence de valeur et se teste avec IS NULL, jamais avec = NULL.',
        ],
      },
      {
        id: 'm164-l2',
        title: 'Créer des tables avec CREATE TABLE',
        duration: 9,
        summary:
          'Écris des instructions CREATE TABLE complètes avec clés et contraintes pour protéger la qualité des données.',
        blocks: [
          {
            type: 'p',
            text: 'Créer une table, c’est définir son nom, ses colonnes, leurs types et les règles que les données devront respecter. Ces règles s’appellent des contraintes. Elles sont ton premier rempart contre les erreurs : même si un programme envoie une donnée invalide, le SGBD refusera l’insertion.',
          },
          {
            type: 'code',
            lang: 'sql',
            title: 'Une première table',
            code: `CREATE TABLE auteur (
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL,
  pays TEXT DEFAULT 'Suisse'
);`,
          },
          { type: 'h', text: 'Les contraintes essentielles' },
          {
            type: 'table',
            headers: ['Contrainte', 'Rôle', 'Exemple'],
            rows: [
              ['PRIMARY KEY', 'Identifie chaque ligne de façon unique et interdit NULL.', '`id INTEGER PRIMARY KEY`'],
              ['NOT NULL', 'Interdit l’absence de valeur dans la colonne.', '`titre TEXT NOT NULL`'],
              ['UNIQUE', 'Interdit deux valeurs identiques (les NULL restent permis selon le SGBD).', '`email TEXT UNIQUE`'],
              ['DEFAULT', 'Fournit une valeur si aucune n’est donnée.', '`pays TEXT DEFAULT \'Suisse\'`'],
              ['CHECK', 'Impose une condition sur la valeur.', '`prix REAL CHECK (prix >= 0)`'],
              ['FOREIGN KEY', 'Relie la colonne à la clé primaire d’une autre table.', '`FOREIGN KEY (auteur_id) REFERENCES auteur(id)`'],
            ],
          },
          {
            type: 'code',
            lang: 'sql',
            title: 'Deux tables reliées et protégées',
            code: `CREATE TABLE auteur (
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL
);

CREATE TABLE livre (
  id INTEGER PRIMARY KEY,
  titre TEXT NOT NULL,
  annee INTEGER CHECK (annee >= 0),
  prix REAL CHECK (prix >= 0),
  auteur_id INTEGER NOT NULL,
  FOREIGN KEY (auteur_id) REFERENCES auteur(id)
);`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'L’ordre de création compte',
            text: 'Crée d’abord la table référencée (auteur), puis celle qui contient la clé étrangère (livre). Sinon, la table livre pointerait vers une table qui n’existe pas encore. Pour supprimer les tables, fais l’inverse : d’abord livre, puis auteur.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Écris le schéma sur papier : noms des colonnes, types, clés et contraintes.',
              'Crée les tables sans clé étrangère avant celles qui en dépendent.',
              'Vérifie la structure obtenue avec ton outil ou la commande `.schema` dans SQLite.',
              'Teste une insertion valide et une insertion invalide pour confirmer que les contraintes fonctionnent.',
            ],
          },
          {
            type: 'callout',
            variant: 'key',
            title: 'Une contrainte est une règle de gestion exécutable',
            text: 'Quand l’énoncé dit « un prix ne peut pas être négatif » ou « un email est unique », tu peux le traduire directement en CHECK ou UNIQUE. La base devient garante de la règle, même si plusieurs applications écrivent dedans.',
          },
        ],
        takeaways: [
          'CREATE TABLE définit les colonnes, les types et les contraintes qui protègent les données.',
          'PRIMARY KEY identifie chaque ligne ; FOREIGN KEY relie deux tables ; CHECK, UNIQUE et NOT NULL imposent des règles métier.',
          'On crée toujours la table référencée avant la table qui contient la clé étrangère.',
        ],
      },
      {
        id: 'm164-l3',
        title: 'Insérer, modifier, supprimer et interroger',
        duration: 10,
        summary:
          'Manipule les lignes avec INSERT, UPDATE et DELETE, puis lis-les avec SELECT, WHERE, ORDER BY et LIMIT.',
        blocks: [
          {
            type: 'p',
            text: 'Une fois les tables créées, tu dois les remplir et les faire vivre. Les instructions qui manipulent les données s’appellent DML (Data Manipulation Language) : INSERT pour ajouter, UPDATE pour modifier, DELETE pour supprimer et SELECT pour lire. Chaque modification doit être précise pour ne toucher que les lignes visées.',
          },
          {
            type: 'code',
            lang: 'sql',
            title: 'Insérer plusieurs lignes',
            code: `INSERT INTO auteur (id, nom, pays) VALUES
  (1, 'Victor Hugo', 'France'),
  (2, 'Mary Shelley', 'Royaume-Uni');

INSERT INTO livre (id, titre, annee, prix, auteur_id) VALUES
  (1, 'Les Misérables', 1862, 24.0, 1),
  (2, 'Frankenstein', 1818, 14.0, 2);`,
          },
          {
            type: 'code',
            lang: 'sql',
            title: 'Modifier et supprimer avec WHERE',
            code: `-- Tous les livres publiés avant 1900 baissent de 10 %
UPDATE livre
SET prix = prix * 0.9
WHERE annee < 1900;

-- Supprimer uniquement le livre dont l'identifiant est 2
DELETE FROM livre
WHERE id = 2;`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Un UPDATE ou un DELETE sans WHERE agit sur toute la table',
            text: 'Si tu oublies la clause WHERE, tous les livres seront modifiés ou supprimés. Réflexe professionnel : écris d’abord la même condition dans un SELECT pour vérifier les lignes concernées, puis lance la modification. Dans une base réelle, entoure aussi l’opération d’une transaction.',
          },
          { type: 'h', text: 'Lire les données avec SELECT' },
          {
            type: 'code',
            lang: 'sql',
            title: 'Filtrer, trier et limiter',
            code: `SELECT titre, annee
FROM livre
WHERE annee >= 2000 AND genre = 'roman'
ORDER BY annee DESC
LIMIT 5;`,
          },
          {
            type: 'table',
            headers: ['Clause ou opérateur', 'Rôle'],
            rows: [
              ['SELECT titre, annee', 'Choisit les colonnes à afficher ; `*` affiche toutes les colonnes.'],
              ['FROM livre', 'Indique la table dans laquelle lire.'],
              ['WHERE annee >= 2000', 'Conserve seulement les lignes qui respectent la condition.'],
              ['ORDER BY annee DESC', 'Trie le résultat (ASC par défaut, DESC pour décroissant).'],
              ['LIMIT 5', 'Renvoie seulement les 5 premières lignes du résultat trié.'],
              ['BETWEEN, IN, LIKE, IS NULL', 'Autres filtres utiles : intervalle, liste de valeurs, motif texte, absence de valeur.'],
            ],
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'L’ordre des clauses est fixe',
            text: 'Tu écris toujours SELECT, FROM, WHERE, ORDER BY, puis LIMIT. Mentalement, le SGBD lit plutôt FROM, filtre avec WHERE, projette les colonnes avec SELECT, trie avec ORDER BY et coupe avec LIMIT. C’est pour cela que tu ne peux pas utiliser un alias de SELECT dans le WHERE.',
          },
        ],
        takeaways: [
          'INSERT ajoute des lignes, UPDATE les modifie, DELETE les supprime ; WHERE limite toujours l’action aux lignes visées.',
          'SELECT choisit les colonnes, WHERE filtre les lignes, ORDER BY trie et LIMIT coupe le résultat.',
          'Teste toujours la condition d’un UPDATE ou DELETE avec un SELECT avant de modifier les données.',
        ],
      },
    ],
    flashcards: [
      {
        id: 'm164-f1',
        moduleId: 'm164',
        front: 'Quelle est la différence entre DDL et DML ?',
        back: 'Le DDL (Data Definition Language) définit la structure : CREATE, ALTER, DROP. Le DML (Data Manipulation Language) manipule les lignes : INSERT, UPDATE, DELETE, SELECT.',
      },
      {
        id: 'm164-f2',
        moduleId: 'm164',
        front: 'Pourquoi stocker un code postal comme « 075 » en TEXT plutôt qu’en INTEGER ?',
        back: 'Parce qu’on ne fait pas de calcul dessus et qu’il faut conserver le zéro initial. Un INTEGER perdrait ce zéro et afficherait 75.',
      },
      {
        id: 'm164-f3',
        moduleId: 'm164',
        front: 'Quelles contraintes faut-il mettre sur une clé primaire, et que signifie NULL ?',
        back: 'PRIMARY KEY est unique et non nulle. NULL représente une absence de valeur (pas 0, pas une chaîne vide) et se teste avec IS NULL.',
      },
      {
        id: 'm164-f4',
        moduleId: 'm164',
        front: 'Quel est le rôle de la clause WHERE dans un UPDATE ou un DELETE ?',
        back: 'Elle sélectionne les lignes à modifier ou supprimer. Sans WHERE, l’opération s’applique à toutes les lignes de la table.',
      },
      {
        id: 'm164-f5',
        moduleId: 'm164',
        front: 'Dans quel ordre écrire SELECT, FROM, WHERE, ORDER BY et LIMIT ?',
        back: 'SELECT … FROM … WHERE … ORDER BY … LIMIT …. ORDER BY intervient après WHERE, et LIMIT s’applique au résultat déjà trié.',
      },
    ],
    exercises: [
      {
        id: 'm164-e1',
        moduleId: 'm164',
        type: 'qcm',
        difficulty: 'facile',
        title: 'Choisir le bon type',
        prompt:
          'Tu crées une colonne `code_postal` qui doit contenir des valeurs comme `1004` ou `075`. Quel type SQLite choisis-tu ?',
        hint: 'On ne fait aucun calcul sur un code postal, et certains codes commencent par zéro.',
        options: ['INTEGER', 'REAL', 'TEXT', 'BLOB'],
        correct: 2,
        explanation:
          'TEXT conserve exactement la suite de caractères, y compris le zéro initial de `075`. INTEGER afficherait 75 et REAL introduirait une virgule inutile. BLOB est réservé aux données binaires brutes.',
        tags: ['types', 'SQL'],
      },
      {
        id: 'm164-e2',
        moduleId: 'm164',
        type: 'fill',
        difficulty: 'facile',
        title: 'Les contraintes SQL',
        prompt: 'Complète les phrases avec les contraintes SQL adaptées.',
        hint: 'NOT NULL interdit le vide, UNIQUE interdit les doublons, FOREIGN KEY relie deux tables.',
        text: 'Pour qu’une colonne ne puisse jamais être vide, on ajoute la contrainte [[1]]. Pour garantir que deux lignes n’aient pas la même valeur dans une colonne, on utilise la contrainte [[2]]. Pour relier la colonne `auteur_id` de la table `livre` à la table `auteur`, on déclare une clé [[3]].',
        blanks: [
          { accept: ['not null', 'non nulle'], width: 110, placeholder: 'contrainte' },
          { accept: ['unique', 'unicité', 'unicite'], width: 100, placeholder: 'contrainte' },
          { accept: ['étrangère', 'etrangere', 'foreign key', 'étrangere (foreign key)'], width: 140, placeholder: 'type de clé' },
        ],
        bank: ['NOT NULL', 'UNIQUE', 'étrangère', 'DEFAULT', 'CHECK'],
        explanation:
          'NOT NULL interdit l’absence de valeur. UNIQUE empêche deux lignes de partager la même valeur (hors NULL). Une clé étrangère (FOREIGN KEY) relie la colonne à la clé primaire d’une autre table et garantit l’intégrité référentielle.',
        tags: ['contraintes', 'CREATE TABLE'],
      },
      {
        id: 'm164-e3',
        moduleId: 'm164',
        type: 'order',
        difficulty: 'facile',
        title: 'Remettre une requête dans l’ordre',
        prompt:
          'Remets les clauses dans le bon ordre pour afficher les 3 livres les plus récents publiés à partir de 2015.',
        hint: 'On commence par choisir les colonnes et la table, puis on filtre, on trie et on limite.',
        lang: 'sql',
        items: [
          'SELECT titre, annee',
          'FROM livres',
          'WHERE annee >= 2015',
          'ORDER BY annee DESC',
          'LIMIT 3',
        ],
        explanation:
          'L’ordre d’écriture est SELECT, FROM, WHERE, ORDER BY, LIMIT. Le tri descend ensuite sur annee, puis LIMIT 3 garde les trois premiers livres du résultat trié.',
        tags: ['SELECT', 'syntaxe'],
      },
      {
        id: 'm164-e4',
        moduleId: 'm164',
        type: 'sql',
        difficulty: 'facile',
        title: 'Filtrer et trier avec WHERE',
        prompt:
          'Affiche le `titre` et l’`annee` des livres du genre `roman` publiés après 1900 et strictement avant 1950, du plus récent au plus ancien.\nColonnes attendues : `titre`, `annee`.',
        hint: 'Utilise `WHERE genre = \'roman\' AND annee > 1900 AND annee < 1950`, puis `ORDER BY annee DESC`.',
        schema: `CREATE TABLE livres (
  id INTEGER PRIMARY KEY,
  titre TEXT NOT NULL,
  auteur TEXT NOT NULL,
  annee INTEGER NOT NULL,
  genre TEXT NOT NULL,
  prix REAL NOT NULL
);`,
        seed: `INSERT INTO livres (id, titre, auteur, annee, genre, prix) VALUES
  (1, 'Le Petit Prince', 'Antoine de Saint-Exupéry', 1943, 'roman', 12.5),
  (2, 'L''Étranger', 'Albert Camus', 1942, 'roman', 9.9),
  (3, 'Les Misérables', 'Victor Hugo', 1862, 'roman', 24.0),
  (4, 'Le Monde de Sophie', 'Jostein Gaarder', 1991, 'philosophie', 18.5),
  (5, 'Sapiens', 'Yuval Noah Harari', 2011, 'histoire', 21.9),
  (6, 'Clean Code', 'Robert C. Martin', 2008, 'informatique', 32.0);`,
        solution: `SELECT titre, annee
FROM livres
WHERE genre = 'roman' AND annee > 1900 AND annee < 1950
ORDER BY annee DESC;`,
        columns: ['titre', 'annee'],
        expected: [
          ['Le Petit Prince', 1943],
          ["L'Étranger", 1942],
        ],
        ordered: true,
        explanation:
          'On filtre avec trois conditions reliées par AND, puis on trie par année décroissante. Les Misérables (1862) est écarté car il est antérieur à 1900, et Le Monde de Sophie (1991) dépasse 1950. Attention : « strictement avant 1950 » signifie `< 1950`, et non `<= 1950`.',
        tags: ['SELECT', 'WHERE', 'ORDER BY'],
      },
      {
        id: 'm164-e5',
        moduleId: 'm164',
        type: 'sql',
        difficulty: 'moyen',
        title: 'Trier et limiter les résultats',
        prompt:
          'Affiche le `titre` et le `prix` des 3 livres les plus chers, du plus cher au moins cher.\nColonnes attendues : `titre`, `prix`.',
        hint: 'Trie par `prix DESC` puis ajoute `LIMIT 3`.',
        schema: `CREATE TABLE livres (
  id INTEGER PRIMARY KEY,
  titre TEXT NOT NULL,
  auteur TEXT NOT NULL,
  annee INTEGER NOT NULL,
  genre TEXT NOT NULL,
  prix REAL NOT NULL
);`,
        seed: `INSERT INTO livres (id, titre, auteur, annee, genre, prix) VALUES
  (1, 'Le Petit Prince', 'Antoine de Saint-Exupéry', 1943, 'roman', 12.5),
  (2, 'L''Étranger', 'Albert Camus', 1942, 'roman', 9.9),
  (3, 'Les Misérables', 'Victor Hugo', 1862, 'roman', 24.0),
  (4, 'Le Monde de Sophie', 'Jostein Gaarder', 1991, 'philosophie', 18.5),
  (5, 'Sapiens', 'Yuval Noah Harari', 2011, 'histoire', 21.9),
  (6, 'Clean Code', 'Robert C. Martin', 2008, 'informatique', 32.0);`,
        solution: `SELECT titre, prix
FROM livres
ORDER BY prix DESC
LIMIT 3;`,
        columns: ['titre', 'prix'],
        expected: [
          ['Clean Code', 32.0],
          ['Les Misérables', 24.0],
          ['Sapiens', 21.9],
        ],
        ordered: true,
        explanation:
          'ORDER BY prix DESC classe les livres du plus cher au moins cher : Clean Code (32.0), Les Misérables (24.0), Sapiens (21.9), puis Le Monde de Sophie (18.5). LIMIT 3 ne garde que les trois premiers. Sans ORDER BY, LIMIT renverrait trois lignes arbitraires.',
        tags: ['SELECT', 'ORDER BY', 'LIMIT'],
      },
      {
        id: 'm164-e6',
        moduleId: 'm164',
        type: 'sql',
        difficulty: 'moyen',
        title: 'Calculer une moyenne',
        prompt:
          'Calcule le prix moyen des livres du genre `roman`, arrondi à deux décimales, sous le nom de colonne `prix_moyen`.\nColonne attendue : `prix_moyen`.',
        hint: 'Utilise `AVG(prix)` avec `ROUND(..., 2)` et filtre les romans avec `WHERE`.',
        schema: `CREATE TABLE livres (
  id INTEGER PRIMARY KEY,
  titre TEXT NOT NULL,
  auteur TEXT NOT NULL,
  annee INTEGER NOT NULL,
  genre TEXT NOT NULL,
  prix REAL NOT NULL
);`,
        seed: `INSERT INTO livres (id, titre, auteur, annee, genre, prix) VALUES
  (1, 'Le Petit Prince', 'Antoine de Saint-Exupéry', 1943, 'roman', 12.5),
  (2, 'L''Étranger', 'Albert Camus', 1942, 'roman', 9.9),
  (3, 'Les Misérables', 'Victor Hugo', 1862, 'roman', 24.0),
  (4, 'Le Monde de Sophie', 'Jostein Gaarder', 1991, 'philosophie', 18.5),
  (5, 'Sapiens', 'Yuval Noah Harari', 2011, 'histoire', 21.9),
  (6, 'Clean Code', 'Robert C. Martin', 2008, 'informatique', 32.0);`,
        solution: `SELECT ROUND(AVG(prix), 2) AS prix_moyen
FROM livres
WHERE genre = 'roman';`,
        columns: ['prix_moyen'],
        expected: [[15.47]],
        explanation:
          'Les romans coûtent 12.5, 9.9 et 24.0, soit une moyenne de (12.5 + 9.9 + 24.0) / 3 = 15.4666…, arrondie à 15.47. La fonction d’agrégat AVG calcule la moyenne et ROUND arrondit le résultat. Sans WHERE, la moyenne porterait sur les six livres.',
        tags: ['SELECT', 'agrégat', 'AVG'],
      },
      {
        id: 'm164-e7',
        moduleId: 'm164',
        type: 'debug',
        difficulty: 'moyen',
        title: 'Trouver l’erreur SQL',
        prompt:
          'Cette requête doit afficher le titre et le prix des romans, du plus cher au moins cher. Une ligne contient une erreur : clique sur la ligne fautive.',
        hint: 'Compare chaque mot-clé à la syntaxe SQL standard : SELECT, FROM, WHERE, ORDER BY.',
        code: `SELECT titre, prix
FORM livres
WHERE genre = 'roman'
ORDER BY prix DESC;`,
        lang: 'sql',
        buggyLine: 2,
        fixedCode: `SELECT titre, prix
FROM livres
WHERE genre = 'roman'
ORDER BY prix DESC;`,
        explanation:
          'La ligne 2 contient `FORM` au lieu de `FROM`. Le mot-clé FROM indique la table dans laquelle lire. Le reste de la requête est correct : WHERE filtre les romans et ORDER BY prix DESC les trie du plus cher au moins cher.',
        tags: ['debug', 'SELECT'],
      },
      {
        id: 'm164-e8',
        moduleId: 'm164',
        type: 'match',
        difficulty: 'facile',
        title: 'Le rôle des clauses',
        prompt: 'Associe chaque clause SQL à son rôle dans une requête de lecture.',
        hint: 'WHERE agit avant le tri, ORDER BY organise l’affichage, LIMIT coupe le résultat.',
        pairs: [
          { left: 'SELECT', right: 'Choisir les colonnes à afficher' },
          { left: 'FROM', right: 'Indiquer la table source' },
          { left: 'WHERE', right: 'Filtrer les lignes selon une condition' },
          { left: 'ORDER BY', right: 'Trier les lignes du résultat' },
        ],
        explanation:
          'SELECT projette les colonnes, FROM désigne la table, WHERE filtre les lignes avant le tri et ORDER BY classe le résultat. LIMIT, lui, ne garde qu’un nombre donné de lignes après le tri.',
        tags: ['SELECT', 'vocabulaire'],
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     CIE 106 — Interroger, traiter et assurer la maintenance des bases de données
     ───────────────────────────────────────────────────────────── */
  {
    id: 'cie106',
    code: 'CIE 106',
    title: 'Interroger, traiter et assurer la maintenance des bases de données',
    tagline: 'Jointures, agrégats et bonnes pratiques pour interroger une base réelle.',
    year: 1,
    branch: 'donnees',
    kind: 'cie',
    periods: '40 périodes',
    description:
      'Tu approfondis SQL pour répondre à de vraies questions métier : relier plusieurs tables avec des jointures, calculer des indicateurs avec GROUP BY et HAVING, puis organiser et entretenir la base avec des sous-requêtes, des vues, des index et des sauvegardes.',
    objectives: [
      'Relier plusieurs tables avec INNER JOIN et LEFT JOIN sans produire de produit cartésien.',
      'Calculer des indicateurs par groupe avec COUNT, SUM, AVG, GROUP BY et HAVING.',
      'Écrire des sous-requêtes et des vues pour structurer des requêtes complexes.',
      'Expliquer le rôle d’un index et les gestes de maintenance d’une base de données.',
    ],
    lessons: [
      {
        id: 'cie106-l1',
        title: 'Jointures : relier les tables',
        duration: 10,
        summary:
          'Comprends pourquoi et comment relier plusieurs tables avec INNER JOIN et LEFT JOIN, sans piéger ton résultat.',
        blocks: [
          {
            type: 'p',
            text: 'Dans une base relationnelle, les informations sont réparties dans plusieurs tables pour éviter les répétitions. Pour répondre à une question comme « quels livres a écrit Victor Hugo ? », tu dois relier la table `auteurs` et la table `livres` grâce à leur clé. Cette opération s’appelle une jointure. Elle combine les lignes de deux tables selon une condition de liaison, presque toujours l’égalité entre une clé primaire et une clé étrangère.',
          },
          {
            type: 'code',
            lang: 'sql',
            title: 'INNER JOIN : ne garder que les correspondances',
            code: `SELECT l.titre, a.nom
FROM livres AS l
INNER JOIN auteurs AS a ON a.id = l.auteur_id
WHERE a.nom = 'Victor Hugo'
ORDER BY l.annee;`,
          },
          {
            type: 'p',
            text: 'Après `FROM livres AS l`, la table `livres` porte l’alias `l`. La jointure ajoute les lignes de `auteurs` (alias `a`) pour lesquelles `a.id = l.auteur_id`. Tu peux ensuite utiliser les colonnes des deux tables dans SELECT, WHERE et ORDER BY. Si Victor Hugo n’avait aucun livre, INNER JOIN ne renverrait aucune ligne pour lui : c’est le comportement voulu quand on cherche des livres.',
          },
          {
            type: 'table',
            headers: ['Type de jointure', 'Ce qu’elle conserve', 'Quand l’utiliser'],
            rows: [
              ['INNER JOIN', 'Uniquement les lignes qui ont une correspondance dans les deux tables.', 'Lister les livres avec le nom de leur auteur.'],
              ['LEFT JOIN', 'Toutes les lignes de la table de gauche, complétées par NULL si la droite ne correspond pas.', 'Lister tous les auteurs, même ceux qui n’ont aucun livre.'],
              ['RIGHT JOIN', 'Toutes les lignes de la table de droite (équivalent à un LEFT JOIN en inversant les tables).', 'Rarement nécessaire : on préfère souvent inverser les tables.'],
              ['CROSS JOIN', 'Toutes les combinaisons possibles des deux tables.', 'Cas très particuliers ; à éviter par accident, car le résultat explose.'],
            ],
          },
          {
            type: 'code',
            lang: 'sql',
            title: 'LEFT JOIN : repérer les auteurs sans livre',
            code: `SELECT a.nom, l.titre
FROM auteurs AS a
LEFT JOIN livres AS l ON l.auteur_id = a.id
WHERE l.id IS NULL;`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Un JOIN sans ON fabrique un produit cartésien',
            text: 'Si tu oublies la condition `ON`, chaque ligne de la table de gauche est associée à chaque ligne de la table de droite. Avec 100 auteurs et 500 livres, tu obtiens 50 000 lignes au lieu de 500. Vérifie toujours ta condition de liaison avant de lancer une jointure.',
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Alias courts et lisibles',
            text: 'Donne un alias à chaque table (`a` pour auteurs, `l` pour livres) et préfixe les colonnes ambiguës comme `id`. Sans alias, `SELECT id` devient ambigu dès que les deux tables ont une colonne `id` ; le SGBD refusera la requête.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Reformule la question en français : quelles informations viennent de quelle table ?',
              'Repère la clé qui relie les tables (id et auteur_id, par exemple).',
              'Choisis le type de jointure : INNER si seules les correspondances comptent, LEFT si tu veux garder toutes les lignes d’un côté.',
              'Écris la jointure avec des alias, teste-la sur quelques lignes, puis ajoute le filtre et le tri.',
            ],
          },
        ],
        takeaways: [
          'Une jointure combine deux tables grâce à une condition ON qui relie une clé primaire à une clé étrangère.',
          'INNER JOIN ne garde que les correspondances ; LEFT JOIN conserve toutes les lignes de la table de gauche, avec NULL en cas d’absence.',
          'Un JOIN sans condition ON produit un produit cartésien et doit être évité.',
        ],
      },
      {
        id: 'cie106-l2',
        title: 'Agréger et regrouper avec GROUP BY et HAVING',
        duration: 9,
        summary:
          'Calcule des indicateurs par groupe et distingue clairement le filtrage des lignes (WHERE) du filtrage des groupes (HAVING).',
        blocks: [
          {
            type: 'p',
            text: 'Souvent, tu ne veux pas la liste détaillée des lignes, mais un indicateur : le nombre de livres par auteur, le chiffre d’affaires par mois ou le prix moyen par catégorie. Les fonctions d’agrégat transforment plusieurs lignes en une seule valeur. Combinées à GROUP BY, elles calculent cette valeur pour chaque groupe.',
          },
          {
            type: 'table',
            headers: ['Fonction', 'Ce qu’elle calcule', 'Remarque'],
            rows: [
              ['COUNT(*)', 'Le nombre de lignes du groupe.', 'Compte aussi les lignes contenant des NULL.'],
              ['COUNT(colonne)', 'Le nombre de valeurs non NULL de la colonne.', 'Ignore les NULL ; à ne pas confondre avec COUNT(*).'],
              ['SUM(colonne)', 'La somme des valeurs.', 'Utile pour des montants ou des quantités.'],
              ['AVG(colonne)', 'La moyenne des valeurs non NULL.', 'Peut être faussée par des valeurs extrêmes.'],
              ['MIN / MAX', 'La plus petite ou la plus grande valeur.', 'Fonctionne aussi sur du texte et des dates.'],
            ],
          },
          {
            type: 'code',
            lang: 'sql',
            title: 'Compter les livres par auteur',
            code: `SELECT a.nom, COUNT(l.id) AS nb_livres
FROM auteurs AS a
JOIN livres AS l ON l.auteur_id = a.id
GROUP BY a.id, a.nom
ORDER BY nb_livres DESC;`,
          },
          {
            type: 'p',
            text: 'GROUP BY crée un groupe par valeur de `a.id` (et `a.nom`). Chaque groupe produit une seule ligne dans le résultat. Toute colonne affichée dans SELECT doit être soit une colonne du GROUP BY, soit le résultat d’une fonction d’agrégat. Ici, `a.nom` est dans le GROUP BY et `COUNT(l.id)` est agrégé. Si tu ajoutes `l.titre` sans le regrouper, la requête devient ambiguë ou renvoie un titre arbitraire.',
          },
          {
            type: 'code',
            lang: 'sql',
            title: 'Filtrer les groupes avec HAVING',
            code: `SELECT a.nom, COUNT(l.id) AS nb_livres
FROM auteurs AS a
JOIN livres AS l ON l.auteur_id = a.id
GROUP BY a.id, a.nom
HAVING COUNT(l.id) >= 2
ORDER BY nb_livres DESC;`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'WHERE filtre les lignes, HAVING filtre les groupes',
            text: 'WHERE intervient avant GROUP BY : il choisit les lignes qui participent au calcul. HAVING intervient après : il élimine des groupes entiers selon leur agrégat. Tu ne peux pas écrire `WHERE COUNT(*) > 2` : à cet instant, les groupes n’existent pas encore. Écris `HAVING COUNT(*) > 2`.',
          },
          {
            type: 'table',
            headers: ['Étape', 'Question à laquelle la clause répond'],
            rows: [
              ['FROM / JOIN', 'Quelles tables et quelles lignes relier ?'],
              ['WHERE', 'Quelles lignes garder avant de regrouper ?'],
              ['GROUP BY', 'Comment former les groupes ?'],
              ['HAVING', 'Quels groupes conserver selon leur agrégat ?'],
              ['SELECT', 'Quelles colonnes et quels agrégats afficher ?'],
              ['ORDER BY', 'Dans quel ordre trier le résultat final ?'],
              ['LIMIT', 'Combien de lignes afficher ?'],
            ],
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Pense à l’ordre d’exécution',
            text: 'Le SGBD ne lit pas la requête de haut en bas comme toi : il part de FROM/JOIN, filtre avec WHERE, regroupe, filtre les groupes avec HAVING, calcule le SELECT, trie avec ORDER BY puis coupe avec LIMIT. C’est pour cela qu’un alias défini dans SELECT est utilisable dans ORDER BY, mais pas dans WHERE.',
          },
        ],
        takeaways: [
          'GROUP BY crée un groupe par valeur et chaque colonne du SELECT doit être agrégée ou présente dans le GROUP BY.',
          'WHERE filtre les lignes avant le regroupement ; HAVING filtre les groupes après le calcul des agrégats.',
          'COUNT(*) compte toutes les lignes, alors que COUNT(colonne) ignore les valeurs NULL.',
        ],
      },
      {
        id: 'cie106-l3',
        title: 'Sous-requêtes, vues, index et maintenance',
        duration: 10,
        summary:
          'Structure des requêtes complexes avec des sous-requêtes et des vues, puis entretiens la base avec des index et des sauvegardes.',
        blocks: [
          {
            type: 'p',
            text: 'Certaines questions nécessitent de calculer un résultat avant de l’utiliser dans une autre requête : « les livres plus chers que le prix moyen », « les auteurs qui ont publié après 2000 ». Une sous-requête est une requête SELECT placée à l’intérieur d’une autre requête. Elle peut renvoyer une seule valeur (sous-requête scalaire) ou une liste de valeurs utilisée avec IN ou EXISTS.',
          },
          {
            type: 'code',
            lang: 'sql',
            title: 'Deux sous-requêtes utiles',
            code: `-- Livres plus chers que la moyenne de tous les livres
SELECT titre, prix
FROM livres
WHERE prix > (SELECT AVG(prix) FROM livres);

-- Auteurs ayant publié un livre depuis 2000
SELECT nom
FROM auteurs
WHERE id IN (
  SELECT auteur_id FROM livres WHERE annee >= 2000
);`,
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Une sous-requête doit renvoyer ce qu’attend la comparaison',
            text: 'Après `prix > (...)`, la sous-requête doit renvoyer une seule valeur. Après `IN (...)`, elle doit renvoyer une seule colonne contenant plusieurs valeurs. Si elle renvoie plusieurs colonnes ou plusieurs lignes pour une comparaison scalaire, le SGBD lève une erreur.',
          },
          {
            type: 'p',
            text: 'Une vue est une requête SELECT enregistrée sous un nom. Tu l’interroges ensuite comme une table. Elle ne copie pas les données par défaut : elle est recalculée à chaque appel. C’est pratique pour encapsuler une jointure ou un filtre fréquent, donner un vocabulaire métier aux requêtes et limiter l’accès à certaines colonnes sensibles.',
          },
          {
            type: 'code',
            lang: 'sql',
            title: 'Créer et utiliser une vue',
            code: `CREATE VIEW romans_recents AS
SELECT l.titre, a.nom AS auteur, l.annee
FROM livres AS l
JOIN auteurs AS a ON a.id = l.auteur_id
WHERE l.genre = 'roman' AND l.annee >= 2000;

SELECT auteur, COUNT(*) AS nb_romans
FROM romans_recents
GROUP BY auteur;`,
          },
          {
            type: 'table',
            headers: ['Outil', 'Rôle', 'Point de vigilance'],
            rows: [
              ['Index', 'Accélère la recherche sur une colonne (WHERE, JOIN, ORDER BY).', 'Ralentit les écritures et consomme de l’espace ; inutile sur une petite table ou une colonne peu filtrante.'],
              ['Vue', 'Enregistre une requête sous un nom réutilisable.', 'Une vue très complexe peut cacher des jointures coûteuses ; il faut la tester.'],
              ['Sauvegarde', 'Copie la base pour pouvoir la restaurer après incident.', 'Une sauvegarde jamais testée n’est pas une vraie sauvegarde ; applique la règle 3-2-1.'],
              ['Transaction', 'Regroupe plusieurs opérations en tout-ou-rien.', 'Une transaction trop longue bloque les autres utilisateurs.'],
              ['Droits', 'Limitent ce que chaque utilisateur peut lire ou modifier.', 'Principe du moindre privilège : aucun compte applicatif ne doit être administrateur.'],
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Un index n’est pas gratuit',
            text: 'Ajouter un index sur chaque colonne ralentit fortement les insertions et mises à jour, car le SGBD doit tenir l’index à jour. Indexe d’abord les colonnes utilisées dans les jointures et les filtres fréquents, mesure le plan d’exécution, puis vérifie le gain réel.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Sauvegarder la base avant toute opération sensible, et vérifier régulièrement qu’une restauration fonctionne.',
              'Contrôler l’intégrité des données (clés étrangères, contraintes) et corriger les anomalies avant qu’elles ne s’accumulent.',
              'Surveiller les requêtes lentes et ajouter un index seulement après avoir observé le problème.',
              'Appliquer le principe du moindre privilège pour les comptes et archiver les données anciennes selon les règles de l’organisation.',
            ],
          },
        ],
        takeaways: [
          'Une sous-requête scalaire renvoie une seule valeur ; une sous-requête avec IN renvoie une colonne de valeurs.',
          'Une vue est une requête nommée utilisée comme une table virtuelle, sans copie des données par défaut.',
          'Un index accélère les lectures ciblées mais coûte en écritures et en espace ; la maintenance repose sur des sauvegardes testées et des droits maîtrisés.',
        ],
      },
    ],
    flashcards: [
      {
        id: 'cie106-f1',
        moduleId: 'cie106',
        front: 'Quelle est la différence entre INNER JOIN et LEFT JOIN ?',
        back: 'INNER JOIN ne garde que les lignes ayant une correspondance dans les deux tables. LEFT JOIN garde toutes les lignes de la table de gauche, même sans correspondance, et remplit les colonnes de droite avec NULL.',
      },
      {
        id: 'cie106-f2',
        moduleId: 'cie106',
        front: 'Quand utiliser WHERE et quand utiliser HAVING ?',
        back: 'WHERE filtre les lignes avant le regroupement (il ne peut pas contenir d’agrégat). HAVING filtre les groupes après GROUP BY, par exemple HAVING COUNT(*) >= 2.',
      },
      {
        id: 'cie106-f3',
        moduleId: 'cie106',
        front: 'Quelle différence entre COUNT(*) et COUNT(colonne) ?',
        back: 'COUNT(*) compte toutes les lignes du groupe, y compris celles qui contiennent des NULL. COUNT(colonne) ne compte que les valeurs non NULL de cette colonne.',
      },
      {
        id: 'cie106-f4',
        moduleId: 'cie106',
        front: 'Quel est l’effet d’un index sur une table ?',
        back: 'Un index accélère les recherches, les jointures et les tris sur les colonnes indexées, mais il ralentit INSERT, UPDATE et DELETE et occupe de l’espace. Il faut l’ajouter après avoir identifié les requêtes lentes.',
      },
      {
        id: 'cie106-f5',
        moduleId: 'cie106',
        front: 'Qu’est-ce qu’une vue SQL ?',
        back: 'Une vue est une requête SELECT enregistrée sous un nom, utilisée comme une table virtuelle. Elle simplifie les requêtes complexes et limite l’exposition de certaines colonnes, sans stocker les données par défaut.',
      },
    ],
    exercises: [
      {
        id: 'cie106-e1',
        moduleId: 'cie106',
        type: 'qcm',
        difficulty: 'facile',
        title: 'Filtrer des groupes',
        prompt:
          'Tu veux afficher uniquement les auteurs qui ont au moins deux livres. Quelle clause ajoutes-tu après `GROUP BY` ?',
        hint: 'Le nombre de livres par auteur est un agrégat : il n’existe qu’après la formation des groupes.',
        options: [
          '`WHERE COUNT(*) >= 2`, car WHERE s’applique toujours en premier.',
          '`HAVING COUNT(*) >= 2`, car HAVING filtre les groupes après le calcul des agrégats.',
          '`ORDER BY COUNT(*) >= 2`, car ORDER BY trie les groupes.',
          '`LIMIT 2`, car LIMIT garde les deux meilleurs auteurs.',
        ],
        correct: 1,
        explanation:
          'HAVING filtre les groupes une fois que GROUP BY et les agrégats ont été calculés. WHERE intervient avant les groupes et ne peut pas contenir COUNT(*). ORDER BY ne filtre rien et LIMIT garde les deux premiers auteurs, qu’ils aient ou non deux livres.',
        tags: ['GROUP BY', 'HAVING'],
      },
      {
        id: 'cie106-e2',
        moduleId: 'cie106',
        type: 'fill',
        difficulty: 'facile',
        title: 'INNER JOIN ou LEFT JOIN ?',
        prompt: 'Complète les phrases sur les jointures.',
        hint: 'LEFT JOIN garde toutes les lignes de la table écrite juste après FROM.',
        text: '`INNER JOIN` ne conserve que les lignes qui ont une correspondance dans [[1]] tables. `LEFT JOIN` conserve toutes les lignes de la table de [[2]], même lorsqu’elles n’ont aucune correspondance dans l’autre table.',
        blanks: [
          { accept: ['les deux', 'les 2', 'deux'], width: 90, placeholder: '…' },
          { accept: ['gauche'], width: 90, placeholder: '…' },
        ],
        bank: ['les deux', 'gauche', 'droite', 'une seule'],
        explanation:
          'INNER JOIN exige une correspondance des deux côtés : un auteur sans livre disparaît du résultat. LEFT JOIN part de la table de gauche (celle du FROM) et la conserve entièrement ; les colonnes de droite valent NULL quand il n’y a pas de correspondance.',
        tags: ['jointures', 'LEFT JOIN'],
      },
      {
        id: 'cie106-e3',
        moduleId: 'cie106',
        type: 'truefalse',
        difficulty: 'facile',
        title: 'Ordre logique d’une requête',
        prompt:
          'Dans une requête qui contient à la fois `WHERE` et `HAVING`, la clause `WHERE` filtre les lignes avant le regroupement, puis `HAVING` filtre les groupes.',
        hint: 'Pense à l’ordre d’évaluation : FROM/JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.',
        correct: true,
        explanation:
          'C’est exact. WHERE sélectionne les lignes qui entrent dans les groupes. GROUP BY les rassemble, les agrégats sont calculés, puis HAVING élimine les groupes qui ne respectent pas la condition. C’est pour cela que WHERE ne peut pas utiliser COUNT(*).',
        tags: ['WHERE', 'HAVING', 'ordre d’exécution'],
      },
      {
        id: 'cie106-e4',
        moduleId: 'cie106',
        type: 'sql',
        difficulty: 'moyen',
        title: 'Lister les livres avec leur auteur',
        prompt:
          'Affiche le `titre` de chaque livre et le `nom` de son auteur, triés par titre alphabétique croissant.\nColonnes attendues : `titre`, `nom`.',
        hint: 'Relie `livres` à `auteurs` avec `INNER JOIN auteurs AS a ON a.id = l.auteur_id`.',
        schema: `CREATE TABLE auteurs (
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL,
  pays TEXT NOT NULL
);
CREATE TABLE livres (
  id INTEGER PRIMARY KEY,
  titre TEXT NOT NULL,
  auteur_id INTEGER NOT NULL,
  annee INTEGER NOT NULL,
  genre TEXT NOT NULL,
  prix REAL NOT NULL,
  FOREIGN KEY (auteur_id) REFERENCES auteurs(id)
);`,
        seed: `INSERT INTO auteurs (id, nom, pays) VALUES
  (1, 'Victor Hugo', 'France'),
  (2, 'Mary Shelley', 'Royaume-Uni'),
  (3, 'Haruki Murakami', 'Japon'),
  (4, 'Chimamanda Ngozi Adichie', 'Nigéria'),
  (5, 'Ursula K. Le Guin', 'États-Unis');
INSERT INTO livres (id, titre, auteur_id, annee, genre, prix) VALUES
  (1, 'Les Misérables', 1, 1862, 'roman', 24.0),
  (2, 'Notre-Dame de Paris', 1, 1831, 'roman', 19.5),
  (3, 'Frankenstein', 2, 1818, 'gothique', 14.0),
  (4, 'Kafka sur le rivage', 3, 2002, 'roman', 22.5),
  (5, '1Q84', 3, 2009, 'roman', 26.0),
  (6, 'Americanah', 4, 2013, 'roman', 18.0),
  (7, 'L''Autre Moitié du soleil', 4, 2006, 'roman', 17.5);`,
        solution: `SELECT l.titre, a.nom
FROM livres AS l
INNER JOIN auteurs AS a ON a.id = l.auteur_id
ORDER BY l.titre ASC;`,
        columns: ['titre', 'nom'],
        expected: [
          ['1Q84', 'Haruki Murakami'],
          ['Americanah', 'Chimamanda Ngozi Adichie'],
          ['Frankenstein', 'Mary Shelley'],
          ['Kafka sur le rivage', 'Haruki Murakami'],
          ["L'Autre Moitié du soleil", 'Chimamanda Ngozi Adichie'],
          ['Les Misérables', 'Victor Hugo'],
          ['Notre-Dame de Paris', 'Victor Hugo'],
        ],
        ordered: true,
        explanation:
          'INNER JOIN associe chaque livre à son auteur grâce à `l.auteur_id = a.id`. Les sept livres ont un auteur, donc les sept apparaissent. Ursula K. Le Guin n’a aucun livre et n’est pas dans le résultat, ce qui est normal avec INNER JOIN. Le tri alphabétique place « 1Q84 » avant les titres commençant par une lettre.',
        tags: ['INNER JOIN', 'ORDER BY'],
      },
      {
        id: 'cie106-e5',
        moduleId: 'cie106',
        type: 'sql',
        difficulty: 'moyen',
        title: 'Tous les auteurs, même sans livre',
        prompt:
          'Affiche le `nom` de chaque auteur et le `titre` de ses livres. Les auteurs sans livre doivent apparaître avec `NULL` comme titre. Trie par nom d’auteur croissant, puis par titre croissant.\nColonnes attendues : `nom`, `titre`.',
        hint: 'Utilise `LEFT JOIN` en partant de la table `auteurs`.',
        schema: `CREATE TABLE auteurs (
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL,
  pays TEXT NOT NULL
);
CREATE TABLE livres (
  id INTEGER PRIMARY KEY,
  titre TEXT NOT NULL,
  auteur_id INTEGER NOT NULL,
  annee INTEGER NOT NULL,
  genre TEXT NOT NULL,
  prix REAL NOT NULL,
  FOREIGN KEY (auteur_id) REFERENCES auteurs(id)
);`,
        seed: `INSERT INTO auteurs (id, nom, pays) VALUES
  (1, 'Victor Hugo', 'France'),
  (2, 'Mary Shelley', 'Royaume-Uni'),
  (3, 'Haruki Murakami', 'Japon'),
  (4, 'Chimamanda Ngozi Adichie', 'Nigéria'),
  (5, 'Ursula K. Le Guin', 'États-Unis');
INSERT INTO livres (id, titre, auteur_id, annee, genre, prix) VALUES
  (1, 'Les Misérables', 1, 1862, 'roman', 24.0),
  (2, 'Notre-Dame de Paris', 1, 1831, 'roman', 19.5),
  (3, 'Frankenstein', 2, 1818, 'gothique', 14.0),
  (4, 'Kafka sur le rivage', 3, 2002, 'roman', 22.5),
  (5, '1Q84', 3, 2009, 'roman', 26.0),
  (6, 'Americanah', 4, 2013, 'roman', 18.0),
  (7, 'L''Autre Moitié du soleil', 4, 2006, 'roman', 17.5);`,
        solution: `SELECT a.nom, l.titre
FROM auteurs AS a
LEFT JOIN livres AS l ON l.auteur_id = a.id
ORDER BY a.nom ASC, l.titre ASC;`,
        columns: ['nom', 'titre'],
        expected: [
          ['Chimamanda Ngozi Adichie', 'Americanah'],
          ['Chimamanda Ngozi Adichie', "L'Autre Moitié du soleil"],
          ['Haruki Murakami', '1Q84'],
          ['Haruki Murakami', 'Kafka sur le rivage'],
          ['Mary Shelley', 'Frankenstein'],
          ['Ursula K. Le Guin', null],
          ['Victor Hugo', 'Les Misérables'],
          ['Victor Hugo', 'Notre-Dame de Paris'],
        ],
        ordered: true,
        explanation:
          'LEFT JOIN conserve les cinq auteurs, même Ursula K. Le Guin qui n’a aucun livre : ses colonnes provenant de `livres` valent NULL. Les auteurs qui ont deux livres apparaissent sur deux lignes, une par livre. Un INNER JOIN aurait supprimé Ursula du résultat.',
        tags: ['LEFT JOIN', 'NULL'],
      },
      {
        id: 'cie106-e6',
        moduleId: 'cie106',
        type: 'sql',
        difficulty: 'moyen',
        title: 'Auteurs prolifiques',
        prompt:
          'Affiche le `nom` des auteurs qui ont au moins 2 livres, avec leur nombre de livres sous le nom `nb_livres`. Trie par nombre de livres décroissant, puis par nom croissant.\nColonnes attendues : `nom`, `nb_livres`.',
        hint: 'Joins les tables, groupe par auteur, puis utilise `HAVING COUNT(*) >= 2`.',
        schema: `CREATE TABLE auteurs (
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL,
  pays TEXT NOT NULL
);
CREATE TABLE livres (
  id INTEGER PRIMARY KEY,
  titre TEXT NOT NULL,
  auteur_id INTEGER NOT NULL,
  annee INTEGER NOT NULL,
  genre TEXT NOT NULL,
  prix REAL NOT NULL,
  FOREIGN KEY (auteur_id) REFERENCES auteurs(id)
);`,
        seed: `INSERT INTO auteurs (id, nom, pays) VALUES
  (1, 'Victor Hugo', 'France'),
  (2, 'Mary Shelley', 'Royaume-Uni'),
  (3, 'Haruki Murakami', 'Japon'),
  (4, 'Chimamanda Ngozi Adichie', 'Nigéria'),
  (5, 'Ursula K. Le Guin', 'États-Unis');
INSERT INTO livres (id, titre, auteur_id, annee, genre, prix) VALUES
  (1, 'Les Misérables', 1, 1862, 'roman', 24.0),
  (2, 'Notre-Dame de Paris', 1, 1831, 'roman', 19.5),
  (3, 'Frankenstein', 2, 1818, 'gothique', 14.0),
  (4, 'Kafka sur le rivage', 3, 2002, 'roman', 22.5),
  (5, '1Q84', 3, 2009, 'roman', 26.0),
  (6, 'Americanah', 4, 2013, 'roman', 18.0),
  (7, 'L''Autre Moitié du soleil', 4, 2006, 'roman', 17.5);`,
        solution: `SELECT a.nom, COUNT(*) AS nb_livres
FROM auteurs AS a
JOIN livres AS l ON l.auteur_id = a.id
GROUP BY a.id, a.nom
HAVING COUNT(*) >= 2
ORDER BY nb_livres DESC, a.nom ASC;`,
        columns: ['nom', 'nb_livres'],
        expected: [
          ['Chimamanda Ngozi Adichie', 2],
          ['Haruki Murakami', 2],
          ['Victor Hugo', 2],
        ],
        ordered: true,
        explanation:
          'Le JOIN associé à GROUP BY compte les livres par auteur. HAVING COUNT(*) >= 2 élimine Mary Shelley (1 livre) et Ursula K. Le Guin (aucun livre). Trois auteurs restent avec 2 livres chacun ; le second critère de tri, le nom croissant, fixe leur ordre.',
        tags: ['GROUP BY', 'HAVING', 'COUNT'],
      },
      {
        id: 'cie106-e7',
        moduleId: 'cie106',
        type: 'sql',
        difficulty: 'difficile',
        title: 'Plus chers que la moyenne',
        prompt:
          'Affiche le `titre` et le `prix` des livres dont le prix est strictement supérieur au prix moyen de tous les livres. Trie par prix décroissant.\nColonnes attendues : `titre`, `prix`.',
        hint: 'Compare `prix` à une sous-requête scalaire : `(SELECT AVG(prix) FROM livres)`.',
        schema: `CREATE TABLE auteurs (
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL,
  pays TEXT NOT NULL
);
CREATE TABLE livres (
  id INTEGER PRIMARY KEY,
  titre TEXT NOT NULL,
  auteur_id INTEGER NOT NULL,
  annee INTEGER NOT NULL,
  genre TEXT NOT NULL,
  prix REAL NOT NULL,
  FOREIGN KEY (auteur_id) REFERENCES auteurs(id)
);`,
        seed: `INSERT INTO auteurs (id, nom, pays) VALUES
  (1, 'Victor Hugo', 'France'),
  (2, 'Mary Shelley', 'Royaume-Uni'),
  (3, 'Haruki Murakami', 'Japon'),
  (4, 'Chimamanda Ngozi Adichie', 'Nigéria'),
  (5, 'Ursula K. Le Guin', 'États-Unis');
INSERT INTO livres (id, titre, auteur_id, annee, genre, prix) VALUES
  (1, 'Les Misérables', 1, 1862, 'roman', 24.0),
  (2, 'Notre-Dame de Paris', 1, 1831, 'roman', 19.5),
  (3, 'Frankenstein', 2, 1818, 'gothique', 14.0),
  (4, 'Kafka sur le rivage', 3, 2002, 'roman', 22.5),
  (5, '1Q84', 3, 2009, 'roman', 26.0),
  (6, 'Americanah', 4, 2013, 'roman', 18.0),
  (7, 'L''Autre Moitié du soleil', 4, 2006, 'roman', 17.5);`,
        solution: `SELECT titre, prix
FROM livres
WHERE prix > (SELECT AVG(prix) FROM livres)
ORDER BY prix DESC;`,
        columns: ['titre', 'prix'],
        expected: [
          ['1Q84', 26.0],
          ['Les Misérables', 24.0],
          ['Kafka sur le rivage', 22.5],
        ],
        ordered: true,
        explanation:
          'La somme des sept prix vaut 141.5, donc la moyenne est 20.214… La sous-requête `(SELECT AVG(prix) FROM livres)` calcule cette valeur une seule fois. Seuls 1Q84 (26.0), Les Misérables (24.0) et Kafka sur le rivage (22.5) dépassent 20.214. Notre-Dame de Paris (19.5) reste sous la moyenne.',
        tags: ['sous-requête', 'AVG'],
      },
      {
        id: 'cie106-e8',
        moduleId: 'cie106',
        type: 'open',
        difficulty: 'moyen',
        title: 'Accélérer un rapport lent',
        prompt:
          'Un rapport mensuel qui joint trois tables met 8 secondes à s’afficher. Propose trois leviers d’amélioration et indique les précautions à prendre avant de les appliquer.',
        hint: 'Pense aux index, à la requête elle-même, au volume de données et à la mesure avant/après.',
        explanation:
          'Une optimisation sérieuse commence par la mesure, pas par l’ajout d’index au hasard. On identifie la requête et son plan d’exécution, puis on agit sur les goulots d’étranglement en vérifiant le gain et les effets de bord.',
        modelAnswer:
          `1) Ajouter un ou plusieurs index sur les colonnes utilisées dans les jointures, les filtres et les tris (par exemple les clés étrangères et la colonne de date), après avoir lu le plan d’exécution avec EXPLAIN QUERY PLAN. Précaution : un index ralentit les écritures et prend de l’espace, donc on mesure avant et après.
2) Réécrire la requête : sélectionner seulement les colonnes utiles, filtrer le plus tôt possible, éviter les sous-requêtes répétées ou les fonctions sur les colonnes filtrées, éventuellement créer une vue ou une table agrégée pour le rapport.
3) Réduire le volume traité : archiver les données anciennes, filtrer par période, mettre en cache ou pré-calculer le rapport mensuel.
Précautions générales : sauvegarder la base avant toute modification de structure, tester sur une copie, comparer les temps d’exécution avant/après et vérifier que les résultats restent exacts.`,
        tags: ['index', 'optimisation', 'maintenance'],
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     MODULE 165 — Utiliser des bases de données NoSQL
     ───────────────────────────────────────────────────────────── */
  {
    id: 'm165',
    code: '165',
    title: 'Utiliser des bases de données NoSQL',
    tagline: 'Choisis le bon modèle quand les tables relationnelles ne suffisent plus.',
    year: 2,
    branch: 'donnees',
    kind: 'ecole',
    periods: '40 périodes',
    description:
      'Tu découvres les grandes familles de bases NoSQL, leurs usages et leurs compromis entre cohérence, disponibilité et tolérance aux pannes. Tu apprends à modéliser des documents ou des graphes en fonction des requêtes réelles, puis à justifier le choix d’une technologie.',
    objectives: [
      'Distinguer les familles clé-valeur, documents, colonnes larges et graphes avec leurs cas d’usage.',
      'Expliquer le théorème CAP et la différence entre cohérence forte et cohérence éventuelle.',
      'Modéliser des documents en choisissant entre imbrication et référence.',
      'Justifier le choix d’une base relationnelle ou NoSQL à partir des besoins d’un projet.',
    ],
    lessons: [
      {
        id: 'm165-l1',
        title: 'Panorama NoSQL et théorème CAP',
        duration: 9,
        summary:
          'Découvre les quatre grandes familles NoSQL et les compromis imposés par un système distribué.',
        blocks: [
          {
            type: 'p',
            text: 'NoSQL signifie « non relationnel » ou « Not Only SQL ». Ces bases sont apparues pour répondre à des besoins que le modèle relationnel classique gère moins facilement : stocker des milliards de documents, absorber des pics de trafic, accepter un schéma qui évolue vite ou représenter des réseaux de relations complexes. NoSQL n’est pas « mieux » que SQL : c’est un autre ensemble de compromis, adapté à certains problèmes.',
          },
          {
            type: 'table',
            headers: ['Famille', 'Modèle de données', 'Exemples', 'Usages typiques'],
            rows: [
              ['Clé-valeur', 'Un dictionnaire : une clé unique associe une valeur.', 'Redis, Memcached', 'Cache, sessions utilisateur, compteurs en temps réel.'],
              ['Documents', 'Des documents JSON ou BSON, imbriqués et flexibles.', 'MongoDB, CouchDB', 'Catalogue produit, profils clients, contenus éditoriaux.'],
              ['Colonnes larges', 'Des lignes avec de nombreuses colonnes regroupées en familles.', 'Cassandra, HBase', 'Très gros volumes, séries temporelles, journalisation.'],
              ['Graphes', 'Des nœuds et des relations typées, parcourus directement.', 'Neo4j, ArangoDB', 'Réseaux sociaux, recommandations, détection de fraude.'],
            ],
          },
          {
            type: 'code',
            lang: 'json',
            title: 'Un document client dans une base documentaire',
            code: `{
  "id": "cli_042",
  "nom": "Dupont",
  "email": "dupont@example.ch",
  "adresses": [
    { "rue": "Rue du Midi 12", "npa": "1004", "ville": "Lausanne" }
  ],
  "solde_fidelite": 120
}`,
          },
          { type: 'h', text: 'Le théorème CAP' },
          {
            type: 'table',
            headers: ['Lettre', 'Propriété', 'Signification concrète'],
            rows: [
              ['C — Consistency', 'Cohérence', 'Tous les nœuds voient la même donnée au même moment : une lecture renvoie toujours la dernière écriture validée.'],
              ['A — Availability', 'Disponibilité', 'Chaque requête reçoit une réponse, même si certains nœuds sont injoignables.'],
              ['P — Partition tolerance', 'Tolérance aux partitions', 'Le système continue de fonctionner malgré une coupure du réseau entre certains nœuds.'],
            ],
          },
          {
            type: 'p',
            text: 'Le théorème CAP énonce qu’un système distribué ne peut pas garantir simultanément ces trois propriétés lorsque survient une partition réseau. Comme une panne de réseau est inévitable à grande échelle, il faut choisir : soit privilégier la cohérence (CP) et refuser certaines requêtes pendant la coupure, soit privilégier la disponibilité (AP) et accepter que différents nœuds renvoient temporairement des valeurs différentes. On parle alors de cohérence éventuelle : les données finissent par converger.',
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'NoSQL ne veut pas dire « sans cohérence »',
            text: 'Beaucoup de bases NoSQL permettent de régler le niveau de cohérence requête par requête : lecture majoritaire, lecture locale, écriture confirmée par plusieurs nœuds. Pour un panier ou des likes, une cohérence éventuelle suffit souvent ; pour un solde bancaire ou un stock, une cohérence forte est généralement nécessaire.',
          },
          {
            type: 'callout',
            variant: 'key',
            title: 'Trois questions avant de choisir',
            text: 'Quelle est la forme des données (documents, graphe, valeurs simples, très larges tables) ? Quelles requêtes seront fréquentes et à quelle vitesse ? Quel niveau de cohérence le métier exige-t-il ? Les réponses guident le choix bien mieux que la mode technologique.',
          },
        ],
        takeaways: [
          'Les quatre familles NoSQL sont clé-valeur, documents, colonnes larges et graphes, chacune adaptée à un type de données et de requêtes.',
          'Le théorème CAP impose de choisir entre cohérence et disponibilité lorsqu’une partition réseau survient.',
          'La cohérence éventuelle accepte temporairement des lectures différentes, à condition que les données convergent ensuite.',
        ],
      },
      {
        id: 'm165-l2',
        title: 'Modéliser et choisir sa base NoSQL',
        duration: 9,
        summary:
          'Modélise pour tes requêtes : imbriquer ou référencer dans un document, ou représenter un réseau avec un graphe.',
        blocks: [
          {
            type: 'p',
            text: 'En modèle relationnel, on normalise les données puis on écrit les requêtes. En base documentaire, on part souvent des requêtes réelles : quelles informations faut-il lire ensemble et en une seule opération ? Le schéma est flexible, mais cela ne veut pas dire qu’il ne demande aucune réflexion. Un mauvais découpage de documents multiplie les lectures ou rend les mises à jour incohérentes.',
          },
          { type: 'h', text: 'Imbriquer ou référencer ?' },
          {
            type: 'table',
            headers: ['Stratégie', 'Quand l’utiliser', 'Avantages', 'Limites'],
            rows: [
              ['Imbriquer (embed)', 'Les sous-données appartiennent au document et sont presque toujours lues avec lui.', 'Une seule lecture, pas de jointure.', 'Document plus volumineux, duplication si l’information est partagée, mise à jour à faire dans chaque document.'],
              ['Référencer (reference)', 'La donnée est partagée entre plusieurs documents ou évolue indépendamment.', 'Pas de duplication, un seul endroit à mettre à jour.', 'Il faut plusieurs requêtes ou une agrégation pour reconstituer l’ensemble.'],
            ],
          },
          {
            type: 'code',
            lang: 'javascript',
            title: 'Requête de lecture sur des commandes',
            code: `db.commandes.find(
  { "client.id": "cli_042", statut: "expédiée" },
  { numero: 1, date: 1, "lignes.produit": 1, total: 1 }
).sort({ date: -1 }).limit(10);`,
          },
          {
            type: 'p',
            text: 'Dans cet exemple, les lignes de commande sont probablement imbriquées dans le document commande, car on les lit toujours avec la commande. Le client, lui, est référencé par son identifiant : son adresse et son nom peuvent changer, et il est partagé par toutes ses commandes. Pour un réseau social, on utilise plutôt une base de graphes : les nœuds sont les personnes et les relations « AMI » ou « AIME » sont stockées explicitement. Une requête comme « les amis de mes amis » devient un simple parcours de relations, là où SQL exigerait plusieurs jointures.',
          },
          {
            type: 'table',
            headers: ['Critère', 'Base relationnelle', 'Base NoSQL'],
            rows: [
              ['Structure', 'Schéma fixe, tables normalisées.', 'Schéma flexible, documents ou graphes.'],
              ['Cohérence', 'Transactions ACID fortes par défaut.', 'De cohérence forte à éventuelle, souvent réglable.'],
              ['Passage à l’échelle', 'Souvent vertical, ou réplication et partitionnement.', 'Conçu dès le départ pour la distribution horizontale.'],
              ['Requêtes', 'SQL standardisé, jointures puissantes.', 'API propre à chaque produit, pas de langage unique.'],
              ['Équipe et coût', 'Compétences et outils très répandus.', 'Écosystème spécifique, coût d’apprentissage à prévoir.'],
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'La duplication doit être maîtrisée',
            text: 'Imbriquer une donnée la duplique parfois dans des milliers de documents. Si le nom d’un produit change, il faut mettre à jour chaque commande concernée, ou accepter de conserver l’ancien nom comme instantané historique. Choisis en conscience : pour un reçu, l’instantané est souhaitable ; pour un stock, il faut une source unique.',
          },
          {
            type: 'callout',
            variant: 'key',
            title: 'Pas de meilleure base dans l’absolu',
            text: 'Une application peut combiner plusieurs bases : PostgreSQL pour les commandes et les paiements, Redis pour le cache et les sessions, un index de recherche pour les produits. Commence par la base qui répond le plus simplement au besoin, et n’ajoute une technologie que si un problème concret le justifie.',
          },
        ],
        takeaways: [
          'En documentaire, on modélise à partir des requêtes : on imbrique ce qui se lit ensemble et on référence ce qui est partagé ou évolue seul.',
          'Un graphe stocke explicitement des relations et facilite les parcours comme les amis d’amis ou les recommandations.',
          'Le choix entre SQL et NoSQL dépend de la structure, de la cohérence requise, de l’échelle, des requêtes et des compétences disponibles.',
        ],
      },
    ],
    flashcards: [
      {
        id: 'm165-f1',
        moduleId: 'm165',
        front: 'Cite les quatre grandes familles de bases NoSQL et un usage pour chacune.',
        back: 'Clé-valeur (cache, sessions — Redis), documents (profils, catalogues — MongoDB), colonnes larges (très gros volumes, séries temporelles — Cassandra), graphes (réseaux sociaux, recommandations — Neo4j).',
      },
      {
        id: 'm165-f2',
        moduleId: 'm165',
        front: 'Que signifie le théorème CAP ?',
        back: 'En cas de partition réseau (P), un système distribué ne peut garantir à la fois la cohérence (C) et la disponibilité (A). Il doit privilégier l’une des deux ; la tolérance aux partitions est incontournable dans un système distribué.',
      },
      {
        id: 'm165-f3',
        moduleId: 'm165',
        front: 'Qu’est-ce que la cohérence éventuelle ?',
        back: 'Les différentes copies d’une donnée peuvent être temporairement désynchronisées : une lecture peut renvoyer une valeur ancienne. Le système garantit que les copies finiront par converger vers la même valeur.',
      },
      {
        id: 'm165-f4',
        moduleId: 'm165',
        front: 'Dans une base documentaire, quand vaut-il mieux référencer une donnée plutôt que l’imbriquer ?',
        back: 'Quand la donnée est partagée par plusieurs documents ou évolue indépendamment (un client, un produit). On évite ainsi la duplication et les mises à jour multiples, au prix d’une lecture supplémentaire.',
      },
      {
        id: 'm165-f5',
        moduleId: 'm165',
        front: 'Pourquoi une base de graphes est-elle adaptée à un réseau social ?',
        back: 'Elle stocke les relations comme des objets de premier niveau. Les parcours comme « amis d’amis » ou « personnes qui aiment ce produit » se font directement en suivant les relations, sans jointures répétées.',
      },
    ],
    exercises: [
      {
        id: 'm165-e1',
        moduleId: 'm165',
        type: 'qcm',
        difficulty: 'facile',
        title: 'Choisir la famille NoSQL',
        prompt:
          'Une application veut recommander des contacts « amis d’amis » dans un réseau social. Quelle famille NoSQL est la plus adaptée ?',
        hint: 'La question porte sur le parcours de relations entre personnes.',
        options: [
          'Base clé-valeur, car chaque personne a une clé unique.',
          'Base documentaire, car chaque personne peut être un document JSON.',
          'Base en colonnes larges, car il y a beaucoup d’utilisateurs.',
          'Base de graphes, car les relations entre personnes sont stockées explicitement.',
        ],
        correct: 3,
        explanation:
          'Un réseau social est un graphe : les personnes sont des nœuds et les amitiés sont des relations. Une base de graphes parcourt ces relations directement pour trouver les amis d’amis. Une base documentaire stockerait la liste d’amis dans chaque document, mais parcourir plusieurs niveaux demanderait de nombreuses lectures et serait peu efficace.',
        tags: ['NoSQL', 'graphes'],
      },
      {
        id: 'm165-e2',
        moduleId: 'm165',
        type: 'match',
        difficulty: 'facile',
        title: 'Associer technologies et familles',
        prompt: 'Associe chaque base de données à sa famille NoSQL principale.',
        hint: 'Redis est célèbre pour son stockage en mémoire de paires clé-valeur.',
        pairs: [
          { left: 'Redis', right: 'Clé-valeur' },
          { left: 'MongoDB', right: 'Documents' },
          { left: 'Cassandra', right: 'Colonnes larges' },
          { left: 'Neo4j', right: 'Graphes' },
        ],
        explanation:
          'Redis stocke des paires clé-valeur en mémoire, MongoDB des documents JSON/BSON, Cassandra des lignes à colonnes larges distribuées et Neo4j des nœuds reliés par des relations typées.',
        tags: ['NoSQL', 'technologies'],
      },
      {
        id: 'm165-e3',
        moduleId: 'm165',
        type: 'multi',
        difficulty: 'moyen',
        title: 'Comprendre CAP',
        prompt: 'Sélectionne toutes les affirmations correctes à propos du théorème CAP.',
        hint: 'Relis chaque propriété : cohérence, disponibilité, tolérance aux partitions.',
        options: [
          'En cas de partition réseau, un système distribué doit choisir entre cohérence et disponibilité.',
          'CAP signifie qu’un système distribué peut toujours garantir les trois propriétés en même temps.',
          'La cohérence éventuelle accepte qu’une lecture renvoie temporairement une valeur ancienne.',
          'La tolérance aux partitions signifie que le système ne tombe jamais en panne.',
          'Un système qui garantit C et A suppose qu’aucune partition réseau ne survient.',
        ],
        correct: [0, 2, 4],
        explanation:
          'CAP dit qu’en présence d’une partition (P), il faut sacrifier C ou A. La cohérence éventuelle est justement le compromis des systèmes AP : les lectures peuvent être temporairement en retard, puis convergent. La tolérance aux partitions ne veut pas dire « zéro panne » : elle signifie que le système continue à répondre malgré une coupure entre nœuds.',
        tags: ['CAP', 'cohérence'],
      },
      {
        id: 'm165-e4',
        moduleId: 'm165',
        type: 'truefalse',
        difficulty: 'moyen',
        title: 'Imbrication dans un document',
        prompt:
          'Dans une base documentaire, imbriquer les adresses d’un client dans son document client est souvent pertinent si ces adresses sont toujours lues avec le client et ne sont pas partagées avec d’autres documents.',
        hint: 'Pense au nombre de lectures nécessaires et au risque de duplication.',
        correct: true,
        explanation:
          'C’est vrai. Si l’adresse appartient au client et qu’on la lit toujours avec lui, l’imbrication permet de récupérer tout le client en une seule lecture. Si l’adresse était partagée par plusieurs documents (par exemple une adresse de facturation commune à plusieurs comptes), il vaudrait mieux la référencer.',
        tags: ['documents', 'modélisation'],
      },
      {
        id: 'm165-e5',
        moduleId: 'm165',
        type: 'fill',
        difficulty: 'moyen',
        title: 'Les mots du CAP',
        prompt: 'Complète le texte sur les compromis des bases distribuées.',
        hint: 'Le théorème s’appelle CAP ; la cohérence qui converge plus tard est dite « éventuelle ».',
        text: 'Le théorème [[1]] rappelle qu’en cas de [[2]] réseau, un système distribué doit choisir entre la cohérence et la disponibilité. Beaucoup de bases NoSQL acceptent une cohérence [[3]] : une lecture peut renvoyer temporairement une valeur ancienne avant que les nœuds ne convergent.',
        blanks: [
          { accept: ['cap'], width: 80, placeholder: '…' },
          { accept: ['partition', 'partitions', 'coupure', 'coupures'], width: 100, placeholder: '…' },
          { accept: ['éventuelle', 'eventuelle', 'à terme', 'a terme', 'différée', 'differee'], width: 110, placeholder: '…' },
        ],
        bank: ['CAP', 'partition', 'éventuelle', 'forte', 'ACID'],
        explanation:
          'Le théorème CAP (ou théorème de Brewer) décrit le compromis entre cohérence, disponibilité et tolérance aux partitions. Une cohérence éventuelle signifie que les copies convergent après un délai ; entre-temps, une lecture peut ne pas voir la dernière écriture.',
        tags: ['CAP', 'cohérence éventuelle'],
      },
      {
        id: 'm165-e6',
        moduleId: 'm165',
        type: 'open',
        difficulty: 'difficile',
        title: 'Quel stockage pour un stock critique ?',
        prompt:
          'Une boutique en ligne veut garantir qu’un stock ne devient jamais négatif, même si deux clients achètent le dernier article au même moment. Choisis entre une base relationnelle et une base NoSQL, puis justifie ta réponse en tenant compte de la cohérence et des transactions.',
        hint: 'Deux ventes simultanées du dernier article constituent une condition de course : que faut-il garantir ?',
        explanation:
          'Le point clé est l’intégrité sous concurrence : lire le stock, le décrémenter et enregistrer la commande doivent former une opération atomique. Une base qui ne garantit pas cette atomicité peut vendre deux fois le même article.',
        modelAnswer:
          `Je choisirais par défaut une base relationnelle avec transactions ACID : elle permet de lire et décrémenter le stock dans une même transaction, avec verrouillage ou mise à jour conditionnelle (par exemple UPDATE stock SET quantite = quantite - 1 WHERE produit_id = ? AND quantite >= 1), puis de valider la commande seulement si une ligne a été modifiée. Cela empêche la survente.
Une base NoSQL peut convenir si elle propose des transactions multi-documents et une cohérence forte (certaines bases documentaires le permettent), ou en modélisant un décrément atomique avec contrôle de seuil. Mais une base NoSQL configurée en cohérence éventuelle est risquée pour ce cas.
Le choix final dépend aussi du volume et de la latence attendus : si la boutique grandit, on peut mettre en cache les lectures dans Redis tout en gardant la base transactionnelle comme source de vérité pour le stock.`,
        tags: ['choix technologique', 'cohérence', 'cas pratique'],
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     OPTION 110 — Analyser et représenter des données avec des outils
     ───────────────────────────────────────────────────────────── */
  {
    id: 'opt110',
    code: '110',
    title: 'Analyser et représenter des données avec des outils',
    tagline: 'Transforme des données brutes en constats clairs et en graphiques honnêtes.',
    year: 2,
    branch: 'donnees',
    kind: 'option',
    periods: '40 périodes',
    description:
      'Tu apprends à préparer un jeu de données, à calculer les bons indicateurs et à choisir une visualisation qui sert le message sans le déformer. Un module court et concret pour présenter des résultats de façon crédible.',
    objectives: [
      'Nettoyer et fiabiliser un jeu de données avant de l’analyser.',
      'Choisir entre moyenne, médiane et autres indicateurs selon la distribution.',
      'Sélectionner le graphique adapté à la question et respecter les règles d’honnêteté visuelle.',
      'Construire un message clair à partir d’un tableau croisé ou d’un graphique.',
    ],
    lessons: [
      {
        id: 'opt110-l1',
        title: 'Préparer et analyser un jeu de données',
        duration: 9,
        summary:
          'Pose une question précise, nettoie les données, puis calcule des indicateurs qui ne trompent pas.',
        blocks: [
          {
            type: 'p',
            text: 'Analyser des données ne commence pas par ouvrir un tableur, mais par une question précise : « combien de ventes par région ce trimestre ? », « quels cours ont le plus fort taux d’abandon ? ». Sans question, tu accumules des chiffres sans conclusion. Une fois la question posée, tu choisis les indicateurs utiles et tu vérifies que les données disponibles permettent vraiment d’y répondre.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Définir la question et les indicateurs qui y répondent.',
              'Collecter les données auprès des bonnes sources et noter leur date.',
              'Nettoyer : doublons, valeurs manquantes, formats, unités, valeurs aberrantes.',
              'Transformer et croiser les données (regroupements, pourcentages, tableau croisé dynamique).',
              'Analyser, visualiser et rédiger un message vérifiable.',
            ],
          },
          { type: 'h', text: 'Nettoyer avant de calculer' },
          {
            type: 'table',
            headers: ['Problème fréquent', 'Exemple', 'Traitement'],
            rows: [
              ['Doublons', 'La même commande importée deux fois.', 'Identifier une clé unique et supprimer les doublons exacts.'],
              ['Valeurs manquantes', 'Un client sans région.', 'Compléter si possible, sinon documenter et exclure le cas des calculs concernés.'],
              ['Formats incohérents', 'Dates en `03/04/2026`, `2026-04-03` et `3 avril 2026` ; montants en CHF et en EUR.', 'Uniformiser formats et unités avant tout calcul.'],
              ['Valeurs aberrantes', 'Un salaire saisi à 250 000 au lieu de 2 500.', 'Vérifier la source avant de corriger ou d’exclure ; ne jamais supprimer sans enquête.'],
            ],
          },
          {
            type: 'p',
            text: 'Pour résumer une variable, la moyenne et la médiane ne racontent pas la même histoire. Avec les salaires 4 000, 4 100, 4 200, 4 300 et 25 000, la moyenne vaut 8 320 alors que la médiane vaut 4 200 : quatre personnes sur cinq gagnent 4 300 ou moins. La médiane résiste aux valeurs extrêmes. L’étendue (max − min) et l’écart-type donnent une idée de la dispersion. Enfin, le tableau croisé dynamique place une catégorie en lignes, une autre en colonnes et un indicateur (somme, moyenne, nombre) dans les cellules : c’est l’outil idéal pour comparer des ventes par région et par trimestre.',
          },
          {
            type: 'code',
            lang: 'csv',
            title: 'Données brutes à vérifier avant analyse',
            code: `region,trimestre,ventes,devise
Lausanne,T1,120,CHF
Lausanne,T2,150,CHF
Yverdon,T1,90,CHF
Yverdon,T2,90,CHF
Yverdon,T2,90,CHF
Montreux,T1,60,EUR`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Une valeur aberrante n’est pas toujours une erreur',
            text: 'Dans le jeu ci-dessus, la ligne Yverdon T2 apparaît deux fois (doublon probable à dédupliquer) et la devise EUR n’est pas comparable directement aux CHF. En revanche, une grosse commande exceptionnelle peut être une vraie donnée : avant de l’exclure, vérifie la source et explique ton choix dans le rapport.',
          },
          {
            type: 'callout',
            variant: 'key',
            title: 'Un indicateur seul peut tromper',
            text: 'Présente toujours un indicateur avec son effectif et, si la distribution est asymétrique, avec la médiane ou un graphique. « 8 320 de salaire moyen » sans contexte masque que la majorité des salariés gagnent autour de 4 200.',
          },
        ],
        takeaways: [
          'Une analyse fiable commence par une question précise et un nettoyage documenté des données.',
          'La médiane est préférable à la moyenne quand quelques valeurs extrêmes déforment la distribution.',
          'Le tableau croisé dynamique résume un indicateur par croisement de deux catégories.',
        ],
      },
      {
        id: 'opt110-l2',
        title: 'Choisir une visualisation qui dit la vérité',
        duration: 9,
        summary:
          'Choisis le graphique selon la question, évite les pièges visuels et raconte un message clair.',
        blocks: [
          {
            type: 'p',
            text: 'Un graphique n’est pas une décoration : c’est un argument visuel. Un mauvais choix de graphique, un axe tronqué ou une échelle trompeuse peuvent faire dire aux données le contraire de la réalité. Avant de dessiner, demande-toi ce que tu veux montrer : comparer des catégories, montrer une évolution, observer une relation ou présenter une répartition.',
          },
          {
            type: 'table',
            headers: ['Graphique', 'Question à laquelle il répond', 'À éviter quand…'],
            rows: [
              ['Barres', 'Comparer des catégories (ventes par région).', 'Il y a trop de catégories : préfère des barres horizontales triées.'],
              ['Courbe', 'Montrer une évolution dans le temps (utilisateurs par mois).', 'Les données ne sont pas ordonnées chronologiquement.'],
              ['Nuage de points', 'Observer une relation entre deux variables quantitatives.', 'Tu veux seulement comparer des catégories.'],
              ['Histogramme', 'Voir la distribution d’une variable continue (âges, durées).', 'Les classes ont des largeurs inégales non signalées.'],
              ['Camembert', 'Montrer des parts d’un tout qui somment à 100 %.', 'Il y a plus de 4 ou 5 catégories, ou des valeurs proches.'],
              ['Carte', 'Situer des données géographiques.', 'La géographie n’apporte aucune information sur la question.'],
            ],
          },
          {
            type: 'list',
            items: [
              'Pour des barres, l’axe des valeurs commence à zéro : sinon les écarts sont exagérés.',
              'Indique toujours unités, période, source et un titre qui énonce le constat.',
              'Évite la 3D, les ombres et les effets qui déforment la lecture des longueurs.',
              'Trie les barres par valeur quand l’ordre des catégories n’a pas de sens métier.',
              'Utilise des couleurs accessibles et ne code pas la même information par la couleur seule.',
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Le piège de l’axe tronqué',
            text: 'Sur un graphique en barres qui commence à 80 %, une région à 100 paraît deux fois plus grande qu’une région à 90, alors que l’écart réel n’est que de 11 %. Sur des barres, pars de zéro. Si tu dois montrer de petits écarts, utilise un graphique adapté et affiche clairement les valeurs.',
          },
          {
            type: 'p',
            text: 'Raconter les données, c’est mettre le message principal en titre, donner le contexte utile et guider l’œil vers ce qui compte. Compare « Ventes par trimestre » et « Les ventes ont progressé de 25 % au 2e trimestre grâce à la région Lausanne ». Le second titre est un constat vérifiable ; le graphique sert ensuite à le prouver. Ajoute une annotation sur le point clé, mais garde assez de contexte pour que le lecteur puisse juger lui-même.',
          },
          {
            type: 'callout',
            variant: 'key',
            title: 'Choisis d’abord la question, puis le graphique',
            text: 'Comparer → barres. Évoluer → courbe. Distribution → histogramme. Relation → nuage de points. Part d’un tout → camembert avec peu de catégories. Géographie → carte. Et souviens-toi : une corrélation n’implique pas une causalité.',
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Le test du lecteur pressé',
            text: 'Montre ton graphique cinq secondes à quelqu’un : doit-il pouvoir citer le message principal et l’unité sans explication ? Si ce n’est pas le cas, simplifie le graphique ou améliore le titre et les annotations.',
          },
          {
            type: 'quote',
            text: 'Un bon graphique ne décore pas les données : il réduit le temps nécessaire pour comprendre une idée juste.',
            source: 'Principe de visualisation de données',
          },
        ],
        takeaways: [
          'Le graphique se choisit selon la question : barres pour comparer, courbe pour évoluer, nuage de points pour une relation, histogramme pour une distribution.',
          'Un axe tronqué, un mauvais titre ou un camembert surchargé peuvent tromper le lecteur même avec des données exactes.',
          'Un bon titre énonce le constat, et une corrélation ne suffit pas à prouver une causalité.',
        ],
      },
    ],
    flashcards: [
      {
        id: 'opt110-f1',
        moduleId: 'opt110',
        front: 'Quelle est la différence entre moyenne et médiane, et laquelle choisir en cas de valeurs extrêmes ?',
        back: 'La moyenne additionne toutes les valeurs et divise par l’effectif ; elle est sensible aux extrêmes. La médiane est la valeur qui coupe la série en deux ; elle résiste aux extrêmes. Pour des salaires ou des prix très étalés, la médiane est souvent plus représentative.',
      },
      {
        id: 'opt110-f2',
        moduleId: 'opt110',
        front: 'Cite quatre problèmes de qualité à vérifier avant d’analyser un jeu de données.',
        back: 'Les doublons, les valeurs manquantes, les formats ou unités incohérents (dates, devises) et les valeurs aberrantes. On peut ajouter les fautes de frappe et les sources obsolètes.',
      },
      {
        id: 'opt110-f3',
        moduleId: 'opt110',
        front: 'Quel graphique choisir pour montrer une évolution mensuelle sur deux ans ?',
        back: 'Une courbe, car l’axe horizontal représente le temps de façon continue et la pente montre la tendance. Un graphique en barres reste possible pour peu de périodes, mais la courbe se lit mieux pour une série longue.',
      },
      {
        id: 'opt110-f4',
        moduleId: 'opt110',
        front: 'Pourquoi un camembert est-il souvent un mauvais choix au-delà de cinq catégories ?',
        back: 'L’œil compare mal des angles proches et le lecteur ne peut pas lire précisément les parts. Des barres triées ou un tableau sont plus lisibles dès qu’il y a beaucoup de catégories ou des écarts faibles.',
      },
      {
        id: 'opt110-f5',
        moduleId: 'opt110',
        front: 'Que signifie « corrélation n’est pas causalité » ?',
        back: 'Deux variables qui évoluent ensemble ne prouvent pas que l’une cause l’autre. Il peut y avoir une cause commune, une coïncidence ou un lien inverse. Pour conclure à une causalité, il faut une expérimentation ou un raisonnement solide.',
      },
    ],
    exercises: [
      {
        id: 'opt110-e1',
        moduleId: 'opt110',
        type: 'qcm',
        difficulty: 'facile',
        title: 'Choisir le bon graphique',
        prompt:
          'Tu veux montrer l’évolution du nombre d’utilisateurs d’une application mois par mois pendant deux ans. Quel graphique est le plus adapté ?',
        hint: 'La variable affichée dans le temps est continue et on veut voir une tendance.',
        options: ['Un camembert', 'Une courbe', 'Un nuage de points', 'Un histogramme'],
        correct: 1,
        explanation:
          'Une courbe place le temps en abscisse et le nombre d’utilisateurs en ordonnée : la pente montre la tendance et les variations saisonnières. Un camembert montre des parts d’un tout, un nuage de points une relation entre deux variables et un histogramme la distribution d’une variable.',
        tags: ['visualisation', 'courbe'],
      },
      {
        id: 'opt110-e2',
        moduleId: 'opt110',
        type: 'match',
        difficulty: 'facile',
        title: 'Associer graphique et question',
        prompt: 'Associe chaque type de graphique à la question qu’il sert le mieux.',
        hint: 'Pense à la forme de la question : comparer, évoluer, relier, distribuer.',
        pairs: [
          { left: 'Barres', right: 'Comparer les ventes de quatre régions' },
          { left: 'Courbe', right: 'Suivre l’évolution du trafic chaque mois' },
          { left: 'Nuage de points', right: 'Observer le lien entre heures de révision et note' },
          { left: 'Histogramme', right: 'Voir comment se répartissent les âges des utilisateurs' },
        ],
        explanation:
          'Les barres comparent des catégories, la courbe montre une évolution temporelle, le nuage de points met deux variables quantitatives en relation et l’histogramme montre la distribution d’une variable continue regroupée en classes.',
        tags: ['visualisation'],
      },
      {
        id: 'opt110-e3',
        moduleId: 'opt110',
        type: 'truefalse',
        difficulty: 'facile',
        title: 'Camembert surchargé',
        prompt:
          'Un graphique en camembert est le meilleur choix pour comparer précisément les parts de 12 catégories entre elles.',
        hint: 'L’œil compare mal des angles proches, surtout quand les parts sont nombreuses.',
        correct: false,
        explanation:
          'C’est faux. Avec 12 catégories, les parts deviennent fines et difficiles à comparer. Un graphique en barres triées par valeur, ou un tableau avec les pourcentages, permet une lecture beaucoup plus précise. Le camembert se réserve aux parts d’un tout avec peu de catégories (idéalement 4 ou 5 maximum).',
        tags: ['camembert', 'visualisation'],
      },
      {
        id: 'opt110-e4',
        moduleId: 'opt110',
        type: 'order',
        difficulty: 'moyen',
        title: 'La démarche d’analyse',
        prompt: 'Remets dans l’ordre les étapes d’une analyse de données honnête et utile.',
        hint: 'On ne nettoie pas avant de savoir quelle question on se pose, et on ne choisit pas le graphique avant d’avoir analysé.',
        items: [
          'Définir la question et les indicateurs utiles.',
          'Collecter les données auprès des bonnes sources.',
          'Nettoyer et vérifier la qualité des données.',
          'Transformer et croiser les données (tableau croisé, pourcentages).',
          'Choisir une visualisation adaptée et vérifier qu’elle ne déforme pas les données.',
          'Rédiger le message, citer la source et vérifier les conclusions.',
        ],
        explanation:
          'La question guide la collecte et le choix des indicateurs. Le nettoyage vient avant les calculs, sinon les résultats sont faux. L’analyse précède la visualisation, et le message final doit rester vérifiable grâce aux sources et aux données.',
        tags: ['méthode', 'analyse'],
      },
      {
        id: 'opt110-e5',
        moduleId: 'opt110',
        type: 'fill',
        difficulty: 'moyen',
        title: 'Médiane et causalité',
        prompt: 'Complète les deux phrases avec les mots justes.',
        hint: 'Un petit nombre de valeurs très élevées tire la moyenne vers le haut. Deux variables qui varient ensemble ne prouvent pas qu’une cause l’autre.',
        text: 'Pour décrire des salaires dont quelques valeurs extrêmes tirent la moyenne vers le haut, il vaut mieux utiliser la [[1]] que la moyenne. Une corrélation élevée entre deux variables ne prouve pas une relation de [[2]].',
        blanks: [
          { accept: ['médiane', 'mediane'], width: 100, placeholder: '…' },
          { accept: ['causalité', 'causalite', 'cause à effet', 'cause a effet'], width: 110, placeholder: '…' },
        ],
        bank: ['médiane', 'causalité', 'moyenne', 'corrélation'],
        explanation:
          'La médiane coupe la série en deux et résiste aux valeurs extrêmes, contrairement à la moyenne. Une corrélation indique que deux variables varient ensemble, mais elle peut venir d’une cause commune, d’un hasard ou d’un lien inverse : elle ne prouve pas la causalité.',
        tags: ['médiane', 'corrélation'],
      },
      {
        id: 'opt110-e6',
        moduleId: 'opt110',
        type: 'open',
        difficulty: 'moyen',
        title: 'Un graphique trompeur',
        prompt: 'Un graphique en barres compare les ventes de quatre régions. L’axe vertical commence à 80 % et le titre annonce « La région A est deux fois meilleure ». Quels problèmes vois-tu et comment corriger le graphique ?',
        hint: 'Regarde l’échelle de l’axe, le titre, et ce que « deux fois meilleure » signifie vraiment.',
        explanation:
          'Un axe qui ne commence pas à zéro fausse la comparaison des longueurs. Le titre transforme en plus un écart de ventes en jugement de valeur sans données sur les coûts ou les marges.',
        modelAnswer:
          `Problèmes :
1) L’axe vertical tronqué à 80 % exagère les écarts : une barre à 100 semble deux fois plus haute qu’une barre à 90 alors que l’écart réel est d’environ 11 %.
2) Le titre « deux fois meilleure » est un jugement causal et imprécis : on ne sait pas s’il s’agit de ventes, de marge ou de satisfaction, ni sur quelle période.
3) Il manque les valeurs exactes, l’unité, la période et la source.
Corrections :
- Remettre l’axe à zéro (ou utiliser un graphique en points avec une échelle adaptée et des valeurs affichées).
- Trier les barres par ventes décroissantes et afficher les montants.
- Remplacer le titre par un constat factuel : « Ventes par région au 1er trimestre 2026 (en milliers de CHF) ».
- Ajouter la source, la période et, si l’objectif est de comparer la performance, croiser avec les coûts ou la taille du marché.`,
        tags: ['visualisation', 'honnêteté', 'cas pratique'],
      },
    ],
  },
];
