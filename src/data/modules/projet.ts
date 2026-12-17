import type { LearningModule } from '../types';

export const projetModules: LearningModule[] = [
  /* ------------------------------------------------------------------ */
  /* 431 — Exécuter des mandats de manière autonome                      */
  /* ------------------------------------------------------------------ */
  {
    id: 'm431',
    code: '431',
    title: 'Exécuter des mandats de manière autonome dans un environnement professionnel',
    tagline: 'Du besoin flou à une livraison propre, sans attendre qu’on te tienne la main.',
    year: 1,
    branch: 'projet',
    kind: 'ecole',
    periods: '40 périodes',
    description:
      'En entreprise, un mandat arrive rarement sous la forme d’un cahier des charges parfait. Ce module t’apprend à clarifier la demande, organiser ton travail, communiquer utilement et livrer un résultat vérifiable. C’est la base de la posture professionnelle attendue d’un·e apprenti·e autonome.',
    objectives: [
      'Reformuler un besoin et définir des critères d’acceptation vérifiables.',
      'Découper un mandat en tâches, estimer la charge et prioriser.',
      'Communiquer sur l’avancement et signaler un blocage tôt, avec une proposition.',
      'Livrer un travail testé, documenté et validé en recette.',
    ],
    lessons: [
      {
        id: 'm431-l1',
        title: 'Cadrer le mandat avant de coder',
        duration: 8,
        summary:
          'Transformer une demande vague en besoin clair, périmètre délimité et critères d’acceptation vérifiables.',
        blocks: [
          {
            type: 'p',
            text: 'Lundi matin, ton responsable t’écrit : « Peux-tu ajouter un export Excel au tableau de bord ? » La demande paraît simple. Pourtant, personne n’a encore dit quelles données exporter, pour qui, ni comment on saura que c’est terminé. Exécuter un mandat de façon autonome commence donc par un travail que l’on oublie souvent : le cadrage.',
          },
          { type: 'h', text: 'Reformuler pour vérifier ce que tu as compris' },
          {
            type: 'list',
            items: [
              'Qui utilise le résultat, et pour résoudre quel problème ?',
              'Que doit contenir le livrable ? Et surtout, que ne doit-il pas contenir ?',
              'Quels critères permettent de dire « c’est accepté » ?',
              'Quelles contraintes s’appliquent : délai, outil, sécurité, données personnelles ?',
              'Qu’est-ce qui existe déjà et peut être réutilisé ?',
            ],
          },
          {
            type: 'callout',
            variant: 'key',
            title: 'Un mandat cadré tient en quatre lignes',
            text: 'Le besoin, le périmètre, les critères d’acceptation et les contraintes. Envoie ces quatre lignes par écrit à ton responsable et fais-les valider avant de commencer. Un « oui » sur un message vaut mieux qu’un malentendu découvert à la livraison.',
          },
          { type: 'h', text: 'Découper, estimer et prioriser' },
          {
            type: 'table',
            headers: ['Élément', 'Question à laquelle il répond', 'Exemple concret'],
            rows: [
              ['Besoin', 'Pourquoi fait-on ce mandat ?', 'Le service comptabilité perd 2 h par semaine à recopier les commandes.'],
              ['Périmètre', 'Qu’est-ce qui est inclus et exclu ?', 'Inclus : export CSV des commandes du mois. Exclu : envoi automatique par e-mail.'],
              ['Critère d’acceptation', 'Comment vérifie-t-on que c’est réussi ?', 'Un utilisateur connecté télécharge un CSV avec les colonnes date, client, montant.'],
              ['Contrainte', 'Quelles limites faut-il respecter ?', 'Livraison avant le 15, aucune donnée bancaire dans l’export.'],
            ],
          },
          {
            type: 'code',
            lang: 'gherkin',
            title: 'Deux critères d’acceptation vérifiables',
            code: `Étant donné un utilisateur connecté avec 12 commandes ce mois
Quand il clique sur « Exporter »
Alors un fichier CSV est téléchargé avec 12 lignes
Et les colonnes sont : date, client, montant_ht, tva, total_ttc

Étant donné un utilisateur connecté sans commande ce mois
Quand il clique sur « Exporter »
Alors le fichier contient uniquement la ligne d’en-tête`,
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Un critère doit pouvoir échouer',
            text: '« L’export est rapide » n’est pas vérifiable. « L’export de 1 000 lignes se termine en moins de 5 secondes » l’est. Si personne ne peut imaginer un test qui prouve que le critère est faux, reformule-le.',
          },
        ],
        takeaways: [
          'Reformuler la demande par écrit avant de coder évite la majorité des malentendus.',
          'Un critère d’acceptation décrit un comportement observable et vérifiable.',
          'Découper en petites tâches permet d’estimer, de prioriser et de détecter les risques tôt.',
        ],
      },
      {
        id: 'm431-l2',
        title: 'Travailler proprement, de bout en bout',
        duration: 8,
        summary:
          'Communiquer sur l’avancement, tracer les décisions, tester son travail et organiser une livraison et une recette irréprochables.',
        blocks: [
          {
            type: 'p',
            text: 'Tu as compris le besoin. Il reste à travailler comme un professionnel : tenir informé sans harceler, tracer les décisions, livrer quelque chose de vérifiable et laisser derrière toi un dossier que quelqu’un d’autre peut reprendre.',
          },
          { type: 'h', text: 'Communiquer tôt, surtout quand ça bloque' },
          {
            type: 'list',
            items: [
              'Annonce un retard dès que tu le pressens, pas le jour de la livraison.',
              'Décris les faits, ce que tu as déjà essayé, puis propose une solution ou pose une question précise.',
              'Écris les décisions importantes : qui a demandé quoi, quand, et pourquoi.',
              'Adapte le canal : un message instantané pour synchroniser, un ticket pour tracer, un compte rendu pour valider.',
            ],
          },
          {
            type: 'table',
            headers: ['Canal', 'À quoi il sert', 'Quand l’utiliser'],
            rows: [
              ['Message instantané', 'Synchroniser rapidement', 'Question courte, blocage urgent.'],
              ['Ticket ou e-mail', 'Garder une trace', 'Demande officielle, décision, validation.'],
              ['Point d’équipe', 'Aligner les priorités', 'Avancement, risques, arbitrages.'],
              ['Compte rendu', 'Fixer ce qui a été décidé', 'Fin de réunion ou de jalon.'],
            ],
          },
          { type: 'h', text: 'Tracer et livrer proprement' },
          {
            type: 'code',
            lang: 'text',
            title: 'Un message de commit qui raconte l’intention',
            code: `feat(export): ajoute l’export CSV des commandes

- colonnes : date, client, montant_ht, tva, total_ttc
- limite : 5 000 lignes par export
- testé avec le jeu de données de recette du 12 mars`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: '« Ça marche chez moi » n’est pas une livraison',
            text: 'Une livraison, c’est un livrable accessible, testé avec des données réalistes, accompagné de ce qu’il faut pour l’utiliser et d’un moyen de vérifier qu’il fonctionne. Prévois toujours un retour arrière si quelque chose casse.',
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Fais relire avant la recette',
            text: 'Un collègue repère en cinq minutes ce que tu ne vois plus après trois heures. Prépare un petit scénario de démonstration qui parcourt chaque critère d’acceptation.',
          },
        ],
        takeaways: [
          'Un blocage s’annonce tôt, avec des faits, des essais déjà faits et une proposition.',
          'Tester avec des données réalistes et faire relire son travail fait partie du mandat.',
          'La recette valide chaque critère d’acceptation avec le demandeur et se conclut par une trace écrite.',
        ],
      },
    ],
    flashcards: [
      {
        id: 'm431-f1',
        moduleId: 'm431',
        front: 'Qu’est-ce qu’un critère d’acceptation ?',
        back: 'Une condition vérifiable qui permet de décider si un livrable répond au besoin, par un test ou une observation.',
      },
      {
        id: 'm431-f2',
        moduleId: 'm431',
        front: 'Pourquoi reformuler un mandat par écrit ?',
        back: 'Pour vérifier sa compréhension, fixer le périmètre et garder une trace en cas de désaccord.',
      },
      {
        id: 'm431-f3',
        moduleId: 'm431',
        front: 'Que délimite le périmètre d’un mandat ?',
        back: 'Ce qui est inclus et ce qui est explicitement exclu.',
      },
      {
        id: 'm431-f4',
        moduleId: 'm431',
        front: 'Comment annoncer un blocage à son responsable ?',
        back: 'Tôt, avec les faits, ce que tu as déjà essayé et une proposition ou une question précise.',
      },
      {
        id: 'm431-f5',
        moduleId: 'm431',
        front: 'Qu’est-ce que la recette d’un livrable ?',
        back: 'La validation formelle par le demandeur, critère d’acceptation par critère d’acceptation.',
      },
    ],
    exercises: [
      {
        id: 'm431-e1',
        moduleId: 'm431',
        type: 'qcm',
        difficulty: 'facile',
        title: 'Le premier réflexe',
        prompt:
          'Ton responsable te demande : « Ajoute un bouton pour exporter les factures. » Quelle est la meilleure première action ?',
        options: [
          'Coder immédiatement le bouton pour montrer que tu es rapide.',
          'Reformuler la demande par écrit et poser quelques questions sur le besoin, le périmètre et les critères d’acceptation.',
          'Demander à un collègue de le faire à ta place.',
          'Créer une branche Git et attendre la fin du mois pour poser des questions.',
        ],
        correct: 1,
        explanation:
          'Reformuler et questionner prend dix minutes et évite des heures de retravail. Coder tout de suite risque de produire le mauvais export, pour le mauvais format, avec les mauvaises données. Demander à un collègue ne développe pas ton autonomie, et attendre la fin du mois transforme un petit doute en retard.',
        hint: 'Pense au coût d’un malentendu découvert une semaine plus tard.',
        tags: ['cadrage', 'communication'],
      },
      {
        id: 'm431-e2',
        moduleId: 'm431',
        type: 'order',
        difficulty: 'moyen',
        title: 'Les étapes d’un mandat autonome',
        prompt: 'Remets ces étapes dans un ordre professionnel logique.',
        items: [
          'Reformuler le besoin et le faire valider par écrit',
          'Définir des critères d’acceptation vérifiables',
          'Découper le travail en tâches et estimer la charge',
          'Réaliser le travail avec des points d’avancement réguliers',
          'Tester le livrable et le présenter en recette',
          'Documenter, archiver et clôturer le mandat',
        ],
        explanation:
          'On commence toujours par s’assurer de comprendre le besoin avant de découper. Les critères d’acceptation servent ensuite de référence pour la réalisation, les tests et la recette. La documentation et l’archivage arrivent à la fin, même si elle se prépare tout au long du mandat.',
        hint: 'La recette ne peut pas arriver avant les critères d’acceptation.',
        tags: ['méthode', 'organisation'],
      },
      {
        id: 'm431-e3',
        moduleId: 'm431',
        type: 'match',
        difficulty: 'facile',
        title: 'Le vocabulaire du mandat',
        prompt: 'Associe chaque terme à sa définition.',
        pairs: [
          { left: 'Périmètre', right: 'Ce qui est inclus et ce qui est exclu du mandat' },
          { left: 'Critère d’acceptation', right: 'Condition vérifiable pour accepter le livrable' },
          { left: 'Jalon', right: 'Point de contrôle intermédiaire à une date donnée' },
          { left: 'Recette', right: 'Validation formelle du résultat par le demandeur' },
        ],
        explanation:
          'Le périmètre évite le glissement de la demande. Le critère d’acceptation rend la validation objective. Le jalon permet de détecter un retard tôt. La recette est le moment où le demandeur confirme officiellement que le livrable est acceptable.',
        hint: 'Le jalon n’est pas une tâche : c’est un point de contrôle daté.',
        tags: ['vocabulaire'],
      },
      {
        id: 'm431-e4',
        moduleId: 'm431',
        type: 'fill',
        difficulty: 'facile',
        title: 'Les bons réflexes',
        prompt: 'Complète les phrases avec les mots proposés.',
        text:
          'Un bon critère d’acceptation est [[1]] : on peut le vérifier par un test ou une observation. Avant de commencer, je [[2]] le besoin par écrit pour éviter les malentendus. Si je rencontre un blocage, je préviens [[3]] avec une proposition de solution.',
        bank: ['testable', 'reformule', 'tôt', 'vaguement', 'tard', 'devine'],
        blanks: [
          { accept: ['testable', 'vérifiable', 'verifiable', 'objectif'], width: 12, placeholder: '…' },
          { accept: ['reformule', 'clarifie', 'valide'], width: 12, placeholder: '…' },
          { accept: ['tôt', 'tot', 'rapidement', 'le plus tôt possible'], width: 10, placeholder: '…' },
        ],
        explanation:
          'Un critère testable permet une validation objective. La reformulation écrite aligne tout le monde sur le besoin. Prévenir tôt, avec une proposition, laisse le temps de trouver une solution au lieu de subir le retard.',
        hint: 'Les mots de la banque contiennent des distracteurs.',
        tags: ['cadrage'],
      },
      {
        id: 'm431-e5',
        moduleId: 'm431',
        type: 'truefalse',
        difficulty: 'facile',
        title: 'Quand le mandat est-il terminé ?',
        prompt:
          'Vrai ou faux : « Je peux annoncer qu’un mandat est terminé dès que le code compile et que j’ai fait un commit. »',
        correct: false,
        explanation:
          'Faux. Un commit n’est qu’une étape technique. Le mandat est terminé quand le livrable répond aux critères d’acceptation, qu’il a été testé avec des données réalistes, validé en recette par le demandeur et accompagné de la documentation ou des instructions convenues.',
        hint: 'Pense aux critères d’acceptation et à la personne qui va utiliser le résultat.',
        tags: ['qualité', 'livraison'],
      },
      {
        id: 'm431-e6',
        moduleId: 'm431',
        type: 'open',
        difficulty: 'moyen',
        title: 'Cadrer un mandat en quatre points',
        prompt:
          'Ton responsable te demande d’ajouter « un bouton pour exporter les factures » avant vendredi. Rédige les quatre éléments de ton cadrage : le besoin reformulé, le périmètre (inclus et exclu), deux critères d’acceptation vérifiables et une contrainte à clarifier.',
        modelAnswer:
          'Besoin : permettre au service comptabilité d’exporter les factures du mois pour éviter une saisie manuelle dans le logiciel comptable.\nPérimètre inclus : un bouton « Exporter » sur la liste des factures, générant un fichier CSV des factures du mois filtré. Exclu : l’envoi automatique par e-mail et l’import direct dans le logiciel comptable.\nCritère 1 : pour un mois comportant 15 factures, le fichier téléchargé contient 15 lignes et les colonnes numéro, date, client, montant HT, TVA et total TTC.\nCritère 2 : lorsqu’aucune facture ne correspond au filtre, le fichier contient uniquement la ligne d’en-tête, sans erreur.\nContrainte à clarifier : quelles données sont autorisées dans l’export (données clients, coordonnées bancaires ?) et qui a le droit de cliquer sur le bouton. Je propose de valider ce cadrage par écrit avant de commencer.',
        explanation:
          'Une bonne réponse contient les quatre éléments et des critères observables. Vérifie que ton périmètre exclut explicitement au moins une chose, que tes critères décrivent des entrées et des résultats concrets, et que la contrainte identifiée est réellement à clarifier avec le responsable (droits d’accès, données sensibles, format attendu, délai).',
        hint: 'Un critère doit indiquer un cas concret et le résultat attendu, comme « 15 factures → 15 lignes ».',
        tags: ['cadrage', 'cas pratique'],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 254 — Décrire des processus métier                                  */
  /* ------------------------------------------------------------------ */
  {
    id: 'm254',
    code: '254',
    title: 'Décrire des processus métier dans son propre environnement professionnel',
    tagline: 'Comprendre comment l’entreprise travaille avant d’automatiser quoi que ce soit.',
    year: 2,
    branch: 'projet',
    kind: 'ecole',
    periods: '40 périodes',
    description:
      'Avant d’écrire une ligne de code utile, il faut comprendre le travail réel des utilisateurs. Ce module t’apprend à décrire un processus métier avec ses acteurs, ses activités et ses décisions, puis à l’analyser pour repérer les goulots et proposer des améliorations.',
    objectives: [
      'Identifier les acteurs, activités, événements et décisions d’un processus.',
      'Représenter un processus simple avec une notation BPMN lisible.',
      'Choisir des indicateurs pertinents pour mesurer un processus.',
      'Repérer goulots et gaspillages, puis proposer une amélioration avant d’automatiser.',
    ],
    lessons: [
      {
        id: 'm254-l1',
        title: 'Lire un processus : acteurs, activités et flux',
        duration: 8,
        summary:
          'Décomposer un processus métier en briques simples et le représenter avec les symboles BPMN essentiels.',
        blocks: [
          {
            type: 'p',
            text: 'Un processus métier est une suite d’activités coordonnées qui transforme une entrée en un résultat utile pour un client, interne ou externe. « Traiter une commande », « recruter un collaborateur » ou « valider une note de frais » sont des processus. Pour les décrire, on ne raconte pas l’organigramme : on suit le trajet réel du travail, du déclencheur jusqu’au résultat.',
          },
          { type: 'h', text: 'Un processus, c’est une recette de travail' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Un événement déclencheur : « le client envoie sa commande ».',
              'Des activités réalisées par des acteurs : « vérifier le stock », « préparer le colis ».',
              'Des décisions qui orientent le flux : « le stock est-il suffisant ? ».',
              'Un résultat observable : « la commande est expédiée et le client est informé ».',
            ],
          },
          {
            type: 'callout',
            variant: 'key',
            title: 'Décrire un processus, c’est décrire des flux',
            text: 'Un organigramme montre qui dépend de qui. Un processus montre dans quel ordre le travail se fait, qui le fait et selon quelles conditions. C’est cette chaîne-là qu’un développeur doit comprendre pour outiller correctement l’entreprise.',
          },
          { type: 'h', text: 'Les symboles BPMN à connaître' },
          {
            type: 'table',
            headers: ['Symbole', 'Nom', 'Ce qu’il représente'],
            rows: [
              ['Cercle fin', 'Événement', 'Déclencheur ou résultat : « commande reçue », « commande expédiée ».'],
              ['Rectangle aux coins arrondis', 'Activité', 'Action réalisée par un acteur : « vérifier le stock ».'],
              ['Losange', 'Passerelle (décision)', 'Question avec plusieurs chemins : « stock suffisant ? ».'],
              ['Flèche pleine', 'Flux de séquence', 'Ordre dans lequel les activités s’enchaînent.'],
              ['Couloir (lane)', 'Acteur ou service', 'Qui est responsable de quelle activité.'],
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Une activité commence par un verbe',
            text: '« Gérer les commandes » est trop vague pour être modélisé ou automatisé. Préfère « vérifier la disponibilité du stock », « saisir l’adresse de livraison » ou « envoyer la confirmation au client ». Si tu ne peux pas nommer l’action, c’est souvent que tu ne comprends pas encore le processus.',
          },
          {
            type: 'code',
            lang: 'text',
            title: 'Le processus « traiter une commande » en clair',
            code: `Événement : commande reçue
  → [Vérifier le stock]
  → <Stock suffisant ?>
       ├─ Oui → [Préparer l’expédition] → [Expédier] → Événement : commande expédiée
       └─ Non → [Commander au fournisseur] → (retour à Vérifier le stock)`,
          },
        ],
        takeaways: [
          'Un processus transforme une entrée en résultat pour un client, à travers des activités et des décisions.',
          'Les couloirs BPMN indiquent qui fait quoi ; les flèches indiquent dans quel ordre.',
          'Chaque activité doit être formulée par un verbe précis et un objet clair.',
        ],
      },
      {
        id: 'm254-l2',
        title: 'Analyser et améliorer un processus',
        duration: 8,
        summary:
          'Mesurer un processus, distinguer l’état actuel de la cible et repérer les goulots avant d’automatiser.',
        blocks: [
          {
            type: 'p',
            text: 'Décrire un processus ne sert pas seulement à documenter. On le décrit pour le faire évoluer. On appelle As-Is le processus tel qu’il fonctionne aujourd’hui, et To-Be le processus cible une fois amélioré. Entre les deux, il y a un diagnostic : où perd-on du temps, où réintroduit-on des erreurs, quelle étape limite tout le reste ?',
          },
          { type: 'h', text: 'Mesurer avant d’optimiser' },
          {
            type: 'list',
            items: [
              'Délai total (lead time) : temps écoulé entre le déclencheur et le résultat, attentes comprises.',
              'Temps de traitement : temps pendant lequel quelqu’un travaille réellement sur le dossier.',
              'Taux d’erreur : proportion de dossiers qui doivent être corrigés ou refaits.',
              'Taux de reprise : nombre moyen de retours en arrière ou d’allers-retours.',
            ],
          },
          {
            type: 'table',
            headers: ['Indicateur', 'Question à laquelle il répond', 'Exemple'],
            rows: [
              ['Lead time', 'Combien de temps le client attend-il ?', '7 jours entre la demande et la livraison.'],
              ['Temps de traitement', 'Combien de temps travaille-t-on vraiment ?', '35 minutes de saisie effective.'],
              ['Taux d’erreur', 'Quelle part du travail doit être refaite ?', '18 % des factures corrigées après envoi.'],
              ['Taux de reprise', 'Combien d’allers-retours par dossier ?', '2,4 validations en moyenne.'],
            ],
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Supprimer, simplifier, automatiser',
            text: 'Automatiser un processus mauvais donne un mauvais processus plus rapide. Demande d’abord : cette étape est-elle nécessaire ? Peut-on la simplifier ou la supprimer ? L’automatisation vient en dernier, sur un processus déjà assaini.',
          },
          { type: 'h', text: 'Repérer les goulots et les gaspillages' },
          {
            type: 'list',
            items: [
              'Les attentes : un dossier qui dort dans une boîte mail ou sur un bureau.',
              'Les ressaisies : la même information recopiée dans deux outils.',
              'Les allers-retours : des validations successives qui ne changent presque rien.',
              'Les tâches répétitives sans valeur : recopier, renommer, vérifier manuellement.',
              'Le goulot d’étranglement : l’étape dont la capacité limite le débit de tout le processus.',
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Le goulot n’est pas toujours là où l’on travaille le plus',
            text: 'Accélérer une étape qui n’est pas le goulot ne fait qu’accumuler plus de travail devant l’étape suivante. Cherche l’étape où les dossiers s’empilent : c’est souvent là que se trouve le vrai levier.',
          },
        ],
        takeaways: [
          'On mesure le processus As-Is avant de dessiner le To-Be.',
          'Le lead time inclut les attentes ; le temps de traitement mesure le travail réel.',
          'On supprime et simplifie avant d’automatiser, et on agit d’abord sur le goulot.',
        ],
      },
    ],
    flashcards: [
      {
        id: 'm254-f1',
        moduleId: 'm254',
        front: 'Qu’est-ce qu’un processus métier ?',
        back: 'Une suite d’activités coordonnées qui transforme une entrée en résultat utile pour un client, à travers des acteurs, des décisions et des flux.',
      },
      {
        id: 'm254-f2',
        moduleId: 'm254',
        front: 'Que signifient As-Is et To-Be ?',
        back: 'As-Is : le processus tel qu’il fonctionne aujourd’hui. To-Be : le processus cible après amélioration.',
      },
      {
        id: 'm254-f3',
        moduleId: 'm254',
        front: 'Que représente un losange dans un BPMN ?',
        back: 'Une passerelle, c’est-à-dire une décision qui oriente le flux selon une condition.',
      },
      {
        id: 'm254-f4',
        moduleId: 'm254',
        front: 'Quelle est la différence entre lead time et temps de traitement ?',
        back: 'Le lead time inclut toutes les attentes entre le déclencheur et le résultat ; le temps de traitement ne compte que le travail effectif.',
      },
      {
        id: 'm254-f5',
        moduleId: 'm254',
        front: 'Qu’est-ce qu’un goulot d’étranglement ?',
        back: 'L’étape dont la capacité limite le débit de tout le processus : les dossiers s’accumulent devant elle.',
      },
    ],
    exercises: [
      {
        id: 'm254-e1',
        moduleId: 'm254',
        type: 'qcm',
        difficulty: 'facile',
        title: 'Le bon symbole BPMN',
        prompt:
          'Dans un diagramme BPMN, quel élément représente la décision « le stock est-il suffisant ? » ?',
        options: [
          'Un cercle fin',
          'Un losange',
          'Un rectangle aux coins arrondis',
          'Une flèche pleine',
        ],
        correct: 1,
        explanation:
          'Le losange est une passerelle : il pose une question et oriente le flux vers un chemin ou un autre. Le cercle est un événement, le rectangle arrondi une activité, et la flèche le flux de séquence.',
        hint: 'Pense à la forme utilisée pour poser une condition.',
        tags: ['BPMN'],
      },
      {
        id: 'm254-e2',
        moduleId: 'm254',
        type: 'match',
        difficulty: 'facile',
        title: 'Symboles et rôles',
        prompt: 'Associe chaque symbole BPMN à ce qu’il représente.',
        pairs: [
          { left: 'Losange', right: 'Passerelle : une décision qui oriente le flux' },
          { left: 'Rectangle aux coins arrondis', right: 'Activité réalisée par un acteur' },
          { left: 'Cercle', right: 'Événement déclencheur ou résultat' },
          { left: 'Flèche pleine', right: 'Flux de séquence entre les éléments' },
        ],
        explanation:
          'Ces quatre symboles suffisent pour lire et dessiner la plupart des processus simples. Les couloirs (lanes), eux, précisent quel acteur ou service réalise chaque activité.',
        hint: 'Le losange correspond à une question avec plusieurs issues.',
        tags: ['BPMN'],
      },
      {
        id: 'm254-e3',
        moduleId: 'm254',
        type: 'order',
        difficulty: 'moyen',
        title: 'Traiter une demande de congé',
        prompt: 'Remets les étapes de ce processus dans l’ordre le plus logique.',
        items: [
          'L’employé dépose sa demande de congé dans l’outil',
          'Le responsable vérifie le solde de vacances et les absences de l’équipe',
          'Le responsable accepte ou refuse la demande',
          'Si la demande est acceptée, les RH mettent à jour le planning',
          'L’employé reçoit une confirmation de la décision',
        ],
        explanation:
          'Le flux suit le trajet du dossier : dépôt, vérification, décision, mise à jour du planning en cas d’acceptation, puis information de l’employé. La décision intervient après la vérification et conditionne la suite.',
        hint: 'La mise à jour du planning dépend de la décision du responsable.',
        tags: ['processus'],
      },
      {
        id: 'm254-e4',
        moduleId: 'm254',
        type: 'fill',
        difficulty: 'moyen',
        title: 'Le vocabulaire de l’analyse',
        prompt: 'Complète avec les mots de la banque.',
        text:
          'Un processus transforme une [[1]] en résultat utile pour un client. On mesure souvent le [[2]] total, c’est-à-dire le délai entre le déclencheur et la livraison, attentes comprises. Avant d’automatiser, on décrit le processus [[3]], tel qu’il fonctionne aujourd’hui.',
        bank: ['entrée', 'délai', 'actuel', 'sortie', 'hasard', 'futur'],
        blanks: [
          { accept: ['entrée', 'entree', 'demande'], width: 10, placeholder: '…' },
          { accept: ['délai', 'delai', 'lead time', 'temps de cycle'], width: 10, placeholder: '…' },
          { accept: ['actuel', 'existant', 'as-is', 'as is'], width: 10, placeholder: '…' },
        ],
        explanation:
          'On parle d’entrée et de résultat (ou sortie). Le délai total incluant les attentes est le lead time. Le processus existant s’appelle As-Is ; on le décrit avant de concevoir le To-Be.',
        hint: '« As-Is » est un synonyme de l’un des mots attendus.',
        tags: ['vocabulaire'],
      },
      {
        id: 'm254-e5',
        moduleId: 'm254',
        type: 'truefalse',
        difficulty: 'moyen',
        title: 'Automatiser d’abord ?',
        prompt:
          'Vrai ou faux : « Automatiser un processus manuel complexe est toujours le meilleur moyen de le rendre plus efficace. »',
        correct: false,
        explanation:
          'Faux. Automatiser un processus inefficace ne fait que produire les mêmes erreurs plus vite. Il faut d’abord décrire le processus, supprimer ou simplifier les étapes inutiles, puis automatiser ce qui reste et apporte réellement de la valeur.',
        hint: 'Pense à la règle « supprimer, simplifier, automatiser ».',
        tags: ['amélioration'],
      },
      {
        id: 'm254-e6',
        moduleId: 'm254',
        type: 'open',
        difficulty: 'difficile',
        title: 'Diagnostiquer les notes de frais',
        prompt:
          'Une PME veut automatiser la validation des notes de frais. Décris en cinq étapes le processus actuel plausible, identifie un goulot d’étranglement probable et propose une amélioration concrète avant l’automatisation.',
        modelAnswer:
          'Processus actuel plausible : 1) Le collaborateur remplit un formulaire papier ou un fichier Excel et l’envoie par e-mail. 2) Son responsable vérifie les justificatifs et signe. 3) La comptabilité ressaisit les montants dans le logiciel comptable. 4) Le directeur valide les montants au-dessus de 500 CHF. 5) La comptabilité déclenche le remboursement.\nGoulot probable : l’attente de validation par le responsable ou le directeur, car les demandes s’accumulent dans les boîtes mail et les relances sont manuelles. La ressaisie comptable est aussi une source d’erreurs.\nIndicateur à mesurer : le lead time moyen entre l’envoi de la note et le remboursement, et le taux d’erreurs de saisie.\nAmélioration avant automatisation : imposer un formulaire unique avec justificatif obligatoire et un circuit de validation à deux niveaux avec délégation en cas d’absence. Supprimer la ressaisie en exportant les écritures validées vers le logiciel comptable.\nEnsuite seulement, automatiser : routage automatique vers le bon valideur, relance à 48 h, et tableau de bord des demandes en attente. On mesure à nouveau le lead time pour vérifier le gain.',
        explanation:
          'Une bonne réponse décrit un processus réaliste avec un déclencheur et un résultat, nomme un goulot crédible (souvent une attente ou une validation), propose une amélioration qui simplifie ou supprime une étape, et ne saute pas directement à l’outil. Vérifie que tu cites au moins un indicateur avant/après.',
        hint: 'Pense aux boîtes mail, aux validations successives et à la ressaisie dans le logiciel comptable.',
        tags: ['cas pratique', 'amélioration'],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 426 — Développer un logiciel avec des méthodes agiles               */
  /* ------------------------------------------------------------------ */
  {
    id: 'm426',
    code: '426',
    title: 'Développer un logiciel avec des méthodes agiles',
    tagline: 'Livrer par petits pas, apprendre vite et garder le cap sur la valeur.',
    year: 2,
    branch: 'projet',
    kind: 'ecole',
    periods: '40 périodes',
    description:
      'Les besoins changent, les délais sont courts et personne ne sait tout au départ. Les méthodes agiles organisent ce désordre : elles découpent le travail en petits incréments, donnent un rythme à l’équipe et mesurent la valeur livrée. Ce module couvre Scrum, Kanban, les user stories et l’amélioration continue.',
    objectives: [
      'Expliquer les valeurs du manifeste agile et les piliers de Scrum.',
      'Distinguer les rôles, événements et artefacts de Scrum.',
      'Rédiger une user story avec des critères d’acceptation et la prioriser.',
      'Comparer Scrum et Kanban, et utiliser les indicateurs de flux utiles.',
    ],
    lessons: [
      {
        id: 'm426-l1',
        title: 'Pourquoi l’agile ? Valeurs et Scrum',
        duration: 10,
        summary:
          'Comprendre ce que l’agilité cherche à résoudre, puis poser les bases de Scrum : rôles, artefacts et événements.',
        blocks: [
          {
            type: 'p',
            text: 'Dans un projet classique, on spécifie tout au début, on développe pendant des mois, puis on découvre à la livraison que le besoin a changé. Les méthodes agiles sont nées pour réduire ce risque : livrer de petits incréments de valeur, souvent, et ajuster le plan grâce au retour réel des utilisateurs.',
          },
          {
            type: 'list',
            items: [
              'Les individus et leurs interactions plus que les processus et les outils.',
              'Un logiciel qui fonctionne plus qu’une documentation exhaustive.',
              'La collaboration avec le client plus que la négociation contractuelle.',
              'L’adaptation au changement plus que le suivi aveugle d’un plan.',
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Agile ne veut pas dire « sans plan ni documentation »',
            text: 'Le manifeste reconnaît la valeur des éléments de droite, mais priorise ceux de gauche. On documente ce qui est utile, on planifie assez pour avancer, et on accepte de revoir le plan quand l’apprentissage le justifie.',
          },
          { type: 'h', text: 'Scrum : qui fait quoi ?' },
          {
            type: 'table',
            headers: ['Rôle', 'Mission', 'Ce que ce n’est pas'],
            rows: [
              ['Product Owner (PO)', 'Maximiser la valeur du produit et ordonner le Product Backlog.', 'Un chef de projet qui distribue les tâches.'],
              ['Scrum Master (SM)', 'Faciliter le processus, faire respecter Scrum et lever les obstacles.', 'Un chef d’équipe qui impose les solutions techniques.'],
              ['Équipe de développement', 'Réaliser l’incrément, s’auto-organiser et s’engager sur l’objectif du sprint.', 'Une somme d’individus qui attendent les consignes.'],
            ],
          },
          {
            type: 'list',
            items: [
              'Artefacts : le Product Backlog (tout ce qui pourrait être fait, ordonné par valeur), le Sprint Backlog (ce que l’équipe s’engage à faire dans le sprint), l’Incrément (le produit utilisable produit pendant le sprint).',
              'Événements : le Sprint (conteneur de 1 à 4 semaines), la Sprint Planning, le Daily Scrum (15 min), la Sprint Review et la Sprint Rétrospective.',
              'Engagement clé : la Definition of Done, critères communs qui disent quand un élément est réellement fini.',
            ],
          },
          {
            type: 'callout',
            variant: 'key',
            title: 'Le rythme avant tout',
            text: 'Scrum repose sur trois piliers : transparence, inspection, adaptation. Chaque sprint se termine par un incrément potentiellement livrable ; la revue inspecte le produit, la rétrospective inspecte la façon de travailler.',
          },
        ],
        takeaways: [
          'L’agile privilégie la valeur livrée et l’adaptation au changement, sans renoncer à la documentation utile.',
          'En Scrum, le PO porte la valeur, le SM facilite le processus et l’équipe s’auto-organise.',
          'Un sprint dure de 1 à 4 semaines et produit un incrément conforme à la Definition of Done.',
        ],
      },
      {
        id: 'm426-l2',
        title: 'User stories, backlog et estimation',
        duration: 9,
        summary:
          'Décrire une fonctionnalité du point de vue de l’utilisateur, la découper, l’estimer et la prioriser.',
        blocks: [
          {
            type: 'p',
            text: 'Une user story décrit un besoin du point de vue de l’utilisateur, pas une solution technique. Elle sert de support à la conversation entre le PO et l’équipe : elle est volontairement courte, et les détails apparaissent dans les critères d’acceptation.',
          },
          {
            type: 'code',
            lang: 'gherkin',
            title: 'User story et critères d’acceptation',
            code: `En tant que client,
je veux suivre l’état de ma commande,
afin de savoir quand elle arrivera.

Critères d’acceptation :
- Étant donné une commande expédiée, quand j’ouvre son suivi,
  alors je vois le numéro de colis et la date d’expédition prévue.
- Étant donné une commande non encore expédiée, quand j’ouvre son suivi,
  alors je vois le statut « en préparation ».`,
          },
          { type: 'h', text: 'INVEST : les critères d’une bonne story' },
          {
            type: 'table',
            headers: ['Lettre', 'Critère', 'Question à se poser'],
            rows: [
              ['I', 'Independent', 'Peut-on la planifier sans attendre une autre story ?'],
              ['N', 'Negotiable', 'Laisse-t-elle de la place à la discussion sur la solution ?'],
              ['V', 'Valuable', 'Apporte-t-elle un bénéfice identifiable à un utilisateur ?'],
              ['E', 'Estimable', 'L’équipe comprend-elle assez le besoin pour l’estimer ?'],
              ['S', 'Small', 'Tient-elle dans un sprint ? Sinon, comment la découper ?'],
              ['T', 'Testable', 'Peut-on vérifier par des critères d’acceptation qu’elle est finie ?'],
            ],
          },
          {
            type: 'callout',
            variant: 'key',
            title: 'DoR et DoD : deux portes différentes',
            text: 'La Definition of Ready (DoR) dit quand une story est assez claire pour entrer dans un sprint. La Definition of Done (DoD) dit quand un incrément est réellement terminé : code relu, tests verts, critères d’acceptation vérifiés, documentation convenue à jour, déployé sur l’environnement prévu.',
          },
          { type: 'h', text: 'Estimer et prioriser' },
          {
            type: 'list',
            items: [
              'Story points : unité relative qui combine effort, complexité et incertitude. On compare les stories entre elles, on ne convertit pas en heures.',
              'Planning poker : chaque membre estime en même temps, puis l’équipe discute les écarts avant de converger.',
              'Vélocité : nombre moyen de points livrés par sprint, utilisé pour prévoir la capacité. Ce n’est pas une note de productivité individuelle.',
              'MoSCoW : Must have, Should have, Could have, Won’t have cette fois, pour trancher les priorités avec le PO.',
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'La vélocité n’est pas un objectif',
            text: 'Chercher à « faire monter la vélocité » pousse à gonfler les estimations. La vélocité sert à prévoir, pas à comparer des personnes ni des équipes. Le vrai objectif reste la valeur livrée aux utilisateurs.',
          },
        ],
        takeaways: [
          'Une user story suit le format « En tant que… je veux… afin de… » et se précise par ses critères d’acceptation.',
          'INVEST aide à repérer une story trop grosse, trop vague ou non testable.',
          'Les story points sont relatifs ; la vélocité sert à prévoir la capacité de l’équipe.',
        ],
      },
      {
        id: 'm426-l3',
        title: 'Kanban, flux et amélioration continue',
        duration: 8,
        summary:
          'Visualiser le travail, limiter le nombre de tâches en cours, mesurer le flux et transformer les rétrospectives en actions.',
        blocks: [
          {
            type: 'p',
            text: 'Scrum n’est pas la seule façon d’être agile. Kanban part d’une feuille de route simple : rendre le travail visible sur un tableau, limiter le nombre de tâches simultanées et améliorer le flux pas à pas. Il s’applique très bien au support, à la maintenance ou aux équipes qui reçoivent des demandes en continu.',
          },
          {
            type: 'table',
            headers: ['Aspect', 'Scrum', 'Kanban'],
            rows: [
              ['Cadence', 'Sprints de durée fixe (1 à 4 semaines).', 'Flux continu, sans itérations imposées.'],
              ['Rôles', 'PO, Scrum Master, équipe de développement.', 'Pas de rôles obligatoires ; responsabilités définies par l’équipe.'],
              ['Engagement', 'Objectif de sprint et Sprint Backlog.', 'Limite du travail en cours (WIP) par colonne.'],
              ['Changement', 'De préférence entre deux sprints.', 'Possible à tout moment si la capacité le permet.'],
              ['Indicateur phare', 'Vélocité et incrément de fin de sprint.', 'Temps de cycle, débit et temps passé en attente.'],
            ],
          },
          { type: 'h', text: 'Les rituels qui font vraiment avancer' },
          {
            type: 'list',
            items: [
              'Daily Scrum : 15 minutes pour synchroniser l’équipe sur l’objectif du sprint et adapter le plan du jour.',
              'Sprint Review : montrer un incrément réel aux parties prenantes et recueillir leurs retours.',
              'Sprint Rétrospective : examiner la façon de travailler et choisir une ou deux améliorations concrètes à tester au sprint suivant.',
            ],
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Le tableau est plein ? Le problème est le WIP',
            text: 'Six cartes « En cours » pour trois personnes, ce n’est pas de la productivité : c’est du travail à moitié fini. Limiter le WIP oblige à terminer avant de commencer et réduit les délais de livraison.',
          },
          { type: 'h', text: 'Mesurer le flux' },
          {
            type: 'list',
            items: [
              'Lead time : du moment où la demande entre dans le système jusqu’à sa livraison.',
              'Cycle time : du début effectif du travail jusqu’à sa livraison.',
              'Débit (throughput) : nombre d’éléments livrés par période.',
              'Travail en cours (WIP) : nombre d’éléments commencés mais pas terminés.',
              'Cartes bloquées : éléments qui attendent une décision, un accès ou une dépendance extérieure.',
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Une rétrospective sans action ne sert à rien',
            text: 'Lister les problèmes ne change rien. Choisis une ou deux actions mesurables, avec un responsable et une échéance, et vérifie au sprint suivant si elles ont eu un effet.',
          },
        ],
        takeaways: [
          'Kanban organise un flux continu en visualisant le travail et en limitant le WIP.',
          'Scrum apporte un rythme par sprints ; Kanban se concentre sur le flux et ses limites.',
          'Une rétrospective utile se termine par des actions concrètes, suivies au cycle suivant.',
        ],
      },
    ],
    flashcards: [
      {
        id: 'm426-f1',
        moduleId: 'm426',
        front: 'Quels sont les trois rôles de Scrum et leur mission ?',
        back: 'Product Owner : maximiser la valeur et ordonner le backlog. Scrum Master : faciliter le processus et lever les obstacles. Équipe de développement : réaliser l’incrément en s’auto-organisant.',
      },
      {
        id: 'm426-f2',
        moduleId: 'm426',
        front: 'Que signifie INVEST pour une user story ?',
        back: 'Independent, Negotiable, Valuable, Estimable, Small, Testable.',
      },
      {
        id: 'm426-f3',
        moduleId: 'm426',
        front: 'Quelle est la différence entre Definition of Ready et Definition of Done ?',
        back: 'La DoR dit quand une story est prête à entrer en sprint ; la DoD dit quand un incrément est réellement terminé et livrable.',
      },
      {
        id: 'm426-f4',
        moduleId: 'm426',
        front: 'Cite deux différences entre Scrum et Kanban.',
        back: 'Scrum fonctionne par sprints de durée fixe avec des rôles définis ; Kanban fonctionne en flux continu, sans rôles imposés, avec une limite de WIP par colonne.',
      },
      {
        id: 'm426-f5',
        moduleId: 'm426',
        front: 'À quoi sert la vélocité ?',
        back: 'À prévoir la capacité de l’équipe à partir de son historique de points livrés par sprint. Ce n’est pas une mesure de productivité individuelle.',
      },
    ],
    exercises: [
      {
        id: 'm426-e1',
        moduleId: 'm426',
        type: 'qcm',
        difficulty: 'facile',
        title: 'Qui porte la valeur ?',
        prompt: 'Dans Scrum, qui est responsable de maximiser la valeur du produit et d’ordonner le Product Backlog ?',
        options: ['Le Scrum Master', 'Le Product Owner', 'L’équipe de développement', 'Le client final'],
        correct: 1,
        explanation:
          'C’est le Product Owner : il connaît le besoin, arbitre les priorités et ordonne le backlog pour livrer le maximum de valeur. Le Scrum Master facilite le processus, l’équipe réalise l’incrément et le client donne son retour en revue.',
        hint: 'Ce rôle n’est pas un chef de projet : il est responsable de la valeur, pas de la façon de coder.',
        tags: ['Scrum'],
      },
      {
        id: 'm426-e2',
        moduleId: 'm426',
        type: 'multi',
        difficulty: 'moyen',
        title: 'Dans la Definition of Done',
        prompt: 'Quels éléments font typiquement partie d’une Definition of Done ? (Plusieurs réponses.)',
        options: [
          'Le code a été relu par un pair et les tests automatisés passent.',
          'Les critères d’acceptation de la story ont été vérifiés.',
          'Toutes les fonctionnalités imaginables sont développées.',
          'Le développeur est resté tard chaque soir de la semaine.',
          'La documentation convenue est à jour et l’incrément est déployé sur l’environnement prévu.',
        ],
        correct: [0, 1, 4],
        explanation:
          'La DoD est une liste de critères de qualité communs à toute l’équipe : relecture, tests verts, critères d’acceptation vérifiés, documentation convenue, déploiement. « Toutes les fonctionnalités imaginables » est irréaliste et le nombre d’heures travaillées ne mesure pas la qualité.',
        hint: 'Une Definition of Done doit être vérifiable et commune à toute l’équipe.',
        tags: ['Scrum', 'qualité'],
      },
      {
        id: 'm426-e3',
        moduleId: 'm426',
        type: 'match',
        difficulty: 'facile',
        title: 'Rituels et rôles Scrum',
        prompt: 'Associe chaque élément Scrum à sa fonction.',
        pairs: [
          { left: 'Product Owner', right: 'Porte la valeur et ordonne le Product Backlog' },
          { left: 'Scrum Master', right: 'Facilite le processus et lève les obstacles' },
          { left: 'Sprint Review', right: 'Inspecte l’incrément avec les parties prenantes' },
          { left: 'Sprint Rétrospective', right: 'Améliore la façon de travailler de l’équipe' },
        ],
        explanation:
          'La revue (Review) porte sur le produit et recueille les retours des parties prenantes. La rétrospective porte sur le processus de l’équipe. Les deux ont lieu à la fin du sprint, mais ne servent pas à la même chose.',
        hint: 'Review regarde le produit ; rétrospective regarde l’équipe.',
        tags: ['Scrum'],
      },
      {
        id: 'm426-e4',
        moduleId: 'm426',
        type: 'order',
        difficulty: 'moyen',
        title: 'Le déroulé d’un sprint',
        prompt: 'Remets les activités d’un sprint dans l’ordre.',
        items: [
          'Affiner et prioriser le Product Backlog avec le Product Owner',
          'Lors de la Sprint Planning, choisir un objectif de sprint et un Sprint Backlog',
          'Développer et se synchroniser chaque jour au Daily Scrum',
          'Tester et intégrer le travail en continu jusqu’à respecter la Definition of Done',
          'Présenter l’incrément en Sprint Review et recueillir les retours',
          'Tenir la Sprint Rétrospective et choisir une amélioration à tester',
        ],
        explanation:
          'Le backlog est préparé en amont, puis la planification ouvre le sprint. Le travail quotidien mène à un incrément fini, présenté en revue. La rétrospective ferme le sprint et alimente l’amélioration du suivant.',
        hint: 'La revue précède toujours la rétrospective.',
        tags: ['Scrum'],
      },
      {
        id: 'm426-e5',
        moduleId: 'm426',
        type: 'truefalse',
        difficulty: 'moyen',
        title: 'Vélocité et comparaison',
        prompt:
          'Vrai ou faux : « Dans Scrum, la vélocité de l’équipe est un bon outil pour comparer la performance individuelle de chaque développeur. »',
        correct: false,
        explanation:
          'Faux. La vélocité est une mesure d’équipe, relative à ses propres estimations, qui sert à prévoir la capacité. L’utiliser pour comparer ou classer des individus pousse à gonfler les points et détruit la confiance nécessaire à l’estimation collective.',
        hint: 'Les story points sont relatifs et estimés collectivement.',
        tags: ['estimation'],
      },
      {
        id: 'm426-e6',
        moduleId: 'm426',
        type: 'fill',
        difficulty: 'moyen',
        title: 'Les bases de Scrum',
        prompt: 'Complète avec les mots de la banque.',
        text:
          'En Scrum, le [[1]] est responsable de maximiser la valeur du produit et d’ordonner le [[2]]. L’équipe s’engage sur un objectif de [[3]] et se synchronise chaque jour lors du [[4]].',
        bank: ['product owner', 'backlog', 'sprint', 'daily', 'scrum master', 'budget'],
        blanks: [
          { accept: ['product owner', 'po', 'product-owner'], width: 15, placeholder: '…' },
          { accept: ['backlog', 'product backlog'], width: 10, placeholder: '…' },
          { accept: ['sprint'], width: 9, placeholder: '…' },
          { accept: ['daily', 'daily scrum', 'mêlée quotidienne', 'melee quotidienne'], width: 11, placeholder: '…' },
        ],
        explanation:
          'Le Product Owner ordonne le Product Backlog. L’équipe s’engage sur un objectif de sprint et se synchronise au Daily Scrum, la mêlée quotidienne de 15 minutes.',
        hint: 'Le Product Owner n’est pas le Scrum Master.',
        tags: ['Scrum', 'vocabulaire'],
      },
      {
        id: 'm426-e7',
        moduleId: 'm426',
        type: 'open',
        difficulty: 'moyen',
        title: 'Écrire une user story découpable',
        prompt:
          'Écris une user story pour « permettre à un client de suivre sa commande », avec deux critères d’acceptation au format Étant donné / Quand / Alors. Explique comment tu la découperais si l’équipe l’estimait trop grosse pour un seul sprint.',
        modelAnswer:
          'User story : En tant que client, je veux consulter le suivi de ma commande, afin de savoir quand elle arrivera et si elle a été expédiée.\nCritère 1 : Étant donné une commande expédiée avec un numéro de colis, quand j’ouvre la page de suivi, alors je vois le statut « expédiée », le numéro de colis et la date d’expédition.\nCritère 2 : Étant donné une commande en préparation, quand j’ouvre la page de suivi, alors je vois le statut « en préparation » et la date prévue sans aucune donnée de colis.\nDécoupage : je découpe par tranches verticales livrables. Story 1 : afficher le statut de la commande (en préparation / expédiée) sur la page de suivi. Story 2 : afficher le numéro de colis et la date d’expédition quand elle est expédiée. Story 3 : envoyer une notification au client lors du passage à « expédiée ». Chaque story apporte seule une valeur et peut être testée.',
        explanation:
          'Vérifie que ta story suit le format rôle / action / bénéfice, que tes critères ont un cas concret avec un résultat observable, et que ton découpage produit des tranches verticales livrables indépendamment plutôt que « base de données puis back-end puis front-end ».',
        hint: 'Une tranche verticale traverse toutes les couches et livre à elle seule un petit bout de valeur.',
        tags: ['user story', 'cas pratique'],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 450 — Tester des applications                                       */
  /* ------------------------------------------------------------------ */
  {
    id: 'm450',
    code: '450',
    title: 'Tester des applications',
    tagline: 'Un bon test prouve qu’un bug connu ne reviendra pas.',
    year: 3,
    branch: 'projet',
    kind: 'ecole',
    periods: '40 périodes',
    description:
      'Tester n’est pas une étape facultative à la fin : c’est une façon de concevoir et de sécuriser chaque modification. Ce module présente la pyramide des tests, les techniques de conception de jeux de données, l’écriture de tests automatisés en C# avec xUnit (et les outils JavaScript comme AdonisJS ou Playwright) et le rapport de bug qui permet à l’équipe de corriger efficacement.',
    objectives: [
      'Choisir le bon niveau de test : unitaire, intégration ou bout en bout.',
      'Concevoir des jeux de tests à partir des classes d’équivalence et des valeurs limites.',
      'Écrire un test clair selon Arrange / Act / Assert et comprendre le cycle TDD.',
      'Rédiger un rapport de bug reproductible et interpréter la couverture avec recul.',
    ],
    lessons: [
      {
        id: 'm450-l1',
        title: 'Penser test avant de coder',
        duration: 9,
        summary:
          'Comprendre le coût d’un bug, la pyramide des tests, la différence boîte noire / boîte blanche et le cycle TDD.',
        blocks: [
          {
            type: 'p',
            text: 'Un bug découvert en production coûte beaucoup plus cher qu’un bug découvert pendant le développement : il faut le reproduire, corriger, retester et parfois communiquer auprès des utilisateurs. Tester, c’est aussi se donner le droit de modifier le code sans peur : si un ancien comportement casse, un test le signale immédiatement. On distingue la vérification (« a-t-on bien construit le produit ? ») de la validation (« a-t-on construit le bon produit ? »).',
          },
          { type: 'h', text: 'La pyramide des tests' },
          {
            type: 'table',
            headers: ['Niveau', 'Ce qu’il vérifie', 'Vitesse et coût', 'Exemple'],
            rows: [
              ['Test unitaire', 'Une fonction ou une classe isolée, sans base de données ni réseau.', 'Très rapide, très nombreux.', '`calculerTVA(100)` retourne `8.1`.'],
              ['Test d’intégration', 'La collaboration entre deux modules ou avec une base, une API, un fichier.', 'Moyen, en nombre modéré.', 'L’API enregistre une commande et la relit depuis la base de test.'],
              ['Test E2E (bout en bout)', 'Un parcours utilisateur complet à travers l’interface réelle.', 'Lent, fragile, peu nombreux.', 'Un client se connecte, ajoute au panier et paie en environnement de test.'],
            ],
          },
          {
            type: 'callout',
            variant: 'key',
            title: 'La forme de la pyramide',
            text: 'Beaucoup de tests unitaires rapides à la base, quelques tests d’intégration au milieu, très peu de tests E2E au sommet. Une pyramide inversée (beaucoup d’E2E lents) coûte cher et donne peu de retours précis quand elle échoue.',
          },
          { type: 'h', text: 'Boîte noire, boîte blanche et cas limites' },
          {
            type: 'list',
            items: [
              'Test en boîte noire : on ne regarde pas le code, on vérifie les entrées et les sorties attendues d’après la spécification.',
              'Test en boîte blanche : on connaît la structure interne et on vise les branches, les boucles et les conditions.',
              'Test fonctionnel : vérifie ce que le logiciel fait (« la remise est appliquée »).',
              'Test non fonctionnel : vérifie comment il le fait (performance, sécurité, accessibilité, compatibilité).',
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Les bugs vivent aux frontières',
            text: 'Tester seulement le cas normal est le piège numéro un. Pense aux valeurs limites (0, 1, le maximum), aux collections vides ou à un seul élément, à `null`, aux chaînes vides, aux doublons, aux caractères spéciaux et aux nombres négatifs.',
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'TDD : Rouge, Vert, Refactor',
            text: 'En Test-Driven Development, on écrit d’abord un test qui échoue (Rouge), puis le minimum de code pour le faire passer (Vert), puis on nettoie le code sans casser les tests (Refactor). Le test devient une spécification exécutable.',
          },
        ],
        takeaways: [
          'La pyramide des tests équilibre rapidité et confiance : beaucoup d’unitaires, quelques intégrations, peu d’E2E.',
          'Un test en boîte noire se fonde sur la spécification ; un test en boîte blanche connaît la structure du code.',
          'Le cycle TDD est Rouge → Vert → Refactor, et les cas limites sont prioritaires.',
        ],
      },
      {
        id: 'm450-l2',
        title: 'Écrire, automatiser et exploiter les tests',
        duration: 9,
        summary:
          'Écrire un test lisible, choisir ses données, décrire un bug reproductible et interpréter la couverture de code.',
        blocks: [
          {
            type: 'p',
            text: 'Un bon test se lit en trois temps : Arrange (préparer les données), Act (exécuter l’action), Assert (vérifier le résultat). Il doit être déterministe : mêmes entrées, même résultat, sans dépendre de l’heure réelle, du hasard, de l’ordre d’exécution ou du réseau. Automatisé, il peut tourner à chaque commit ou avant chaque fusion. En C#, xUnit et NUnit sont les frameworks courants ; côté JavaScript, AdonisJS (Japa) et Playwright couvrent les tests backend et E2E.',
          },
          {
            type: 'code',
            lang: 'csharp',
            title: 'Tests unitaires xUnit d’une fonction de remise (C#)',
            code: `// Fonction testée : Remise.Appliquer(prix, pourcentage) -> decimal? (null si invalide)
public class RemiseTests
{
    [Fact]
    public void Applique_une_remise_de_20_pourcent_sur_100()
    {
        // Arrange + Act
        var resultat = Remise.Appliquer(100m, 20m);
        // Assert
        Assert.Equal(80m, resultat);
    }

    [Fact]
    public void Refuse_un_pourcentage_superieur_a_100()
    {
        var resultat = Remise.Appliquer(100m, 150m);
        Assert.Null(resultat);
    }
}`,
          },
          { type: 'h', text: 'Choisir ses données de test' },
          {
            type: 'table',
            headers: ['Règle métier', 'Classe valide', 'Valeurs limites', 'Cas invalides'],
            rows: [
              ['Âge accepté : 18 à 65 ans', '25 ans', '18 et 65 ans', '17, 66, vide, « abc »'],
              ['Quantité commandée : 1 à 99', '10 unités', '1 et 99 unités', '0, -3, 100, 12.5'],
              ['Mot de passe : 8 caractères minimum', '« soleil42 »', '8 et 9 caractères', '7 caractères, vide, `null`'],
            ],
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Classes d’équivalence et valeurs limites',
            text: 'Teste un représentant par classe valide, un par classe invalide, puis chaque frontière (juste avant, exactement, juste après). Chaque test doit pouvoir échouer pour une seule raison claire.',
          },
          { type: 'h', text: 'Un rapport de bug qui sert vraiment' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Un titre précis : « Le bouton Exporter renvoie une erreur 500 quand le filtre est vide ».',
              'Les étapes de reproduction numérotées, avec les données utilisées.',
              'Le résultat attendu et le résultat obtenu, sans mélanger les deux.',
              'L’environnement : version de l’application, navigateur ou OS, compte utilisé.',
              'Une preuve : capture, message d’erreur, identifiant de requête ou extrait de journal (sans données personnelles).',
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Couverture 100 % ≠ zéro bug',
            text: 'La couverture de code mesure la proportion de lignes exécutées par les tests. Elle ne dit rien de la pertinence des assertions ni des cas oubliés. Un code couvert à 100 % avec des tests qui ne vérifient rien peut contenir autant de bugs.',
          },
        ],
        takeaways: [
          'Un test suit Arrange / Act / Assert et doit être déterministe et isolé.',
          'Les classes d’équivalence et les valeurs limites permettent de choisir un petit jeu de tests très efficace.',
          'Un rapport de bug reproductible contient titre, étapes, attendu, obtenu, environnement et preuve.',
        ],
      },
    ],
    flashcards: [
      {
        id: 'm450-f1',
        moduleId: 'm450',
        front: 'Quels sont les trois étages de la pyramide des tests ?',
        back: 'À la base, beaucoup de tests unitaires rapides ; au milieu, des tests d’intégration ; au sommet, peu de tests E2E lents.',
      },
      {
        id: 'm450-f2',
        moduleId: 'm450',
        front: 'Quelles sont les trois étapes du cycle TDD ?',
        back: 'Rouge (écrire un test qui échoue), Vert (coder le minimum pour le faire passer), Refactor (nettoyer sans casser les tests).',
      },
      {
        id: 'm450-f3',
        moduleId: 'm450',
        front: 'Que sont les valeurs limites dans un jeu de tests ?',
        back: 'Les valeurs juste avant, exactement sur et juste après une frontière de règle métier (par exemple 17, 18 et 19 pour un âge minimum de 18 ans).',
      },
      {
        id: 'm450-f4',
        moduleId: 'm450',
        front: 'Que doit contenir un rapport de bug utile ?',
        back: 'Un titre précis, les étapes de reproduction, le résultat attendu et obtenu, l’environnement (version, navigateur/OS) et une preuve (capture, message d’erreur, journal).',
      },
      {
        id: 'm450-f5',
        moduleId: 'm450',
        front: 'Qu’est-ce qu’un test déterministe ?',
        back: 'Un test qui donne toujours le même résultat pour les mêmes entrées, sans dépendre de l’heure réelle, du hasard, de l’ordre d’exécution ou du réseau.',
      },
    ],
    exercises: [
      {
        id: 'm450-e1',
        moduleId: 'm450',
        type: 'qcm',
        difficulty: 'facile',
        title: 'Le bon niveau de test',
        prompt:
          'Quel type de test vérifie qu’une API de paiement et la base de données communiquent correctement ensemble ?',
        options: [
          'Un test unitaire',
          'Un test d’intégration',
          'Un test E2E (bout en bout)',
          'Une revue de code',
        ],
        correct: 1,
        explanation:
          'Le test d’intégration vérifie la collaboration entre plusieurs composants (API + base de données, par exemple). Le test unitaire isole une fonction, le test E2E traverse tout le parcours utilisateur, et la revue de code est une relecture, pas une exécution de test.',
        hint: 'Le mot « ensemble » est un indice.',
        tags: ['pyramide des tests'],
      },
      {
        id: 'm450-e2',
        moduleId: 'm450',
        type: 'multi',
        difficulty: 'facile',
        title: 'Un rapport de bug complet',
        prompt: 'Quels éléments rendent un rapport de bug directement exploitable par un développeur ? (Plusieurs réponses.)',
        options: [
          'Des étapes de reproduction numérotées et précises',
          'Le résultat attendu clairement séparé du résultat obtenu',
          'La version de l’application et l’environnement (navigateur, OS)',
          'Le message « ça ne marche pas » sans autre détail',
          'Le nom de la personne à blâmer',
        ],
        correct: [0, 1, 2],
        explanation:
          'Un développeur doit pouvoir reproduire le bug, comprendre l’écart avec le comportement attendu et connaître le contexte technique. « Ça ne marche pas » n’est pas reproductible et chercher un coupable ne fait pas avancer la correction.',
        hint: 'Demande-toi : avec ces informations, puis-je reproduire le bug sur mon poste ?',
        tags: ['rapport de bug'],
      },
      {
        id: 'm450-e3',
        moduleId: 'm450',
        type: 'match',
        difficulty: 'facile',
        title: 'Chaque test son rôle',
        prompt: 'Associe chaque type de test à ce qu’il vérifie.',
        pairs: [
          { left: 'Test unitaire', right: 'Une fonction isolée, sans base de données ni réseau' },
          { left: 'Test d’intégration', right: 'La collaboration entre plusieurs modules ou avec une base' },
          { left: 'Test E2E', right: 'Un parcours utilisateur complet dans l’application réelle' },
          { left: 'Test de régression', right: 'Un ancien bug corrigé ne réapparaît pas' },
        ],
        explanation:
          'Le test de régression est souvent un test unitaire ou d’intégration ajouté après la correction d’un bug. Les trois autres se distinguent par leur périmètre : fonction isolée, interaction entre composants, parcours complet.',
        hint: 'E2E signifie « bout en bout » : du début à la fin du parcours.',
        tags: ['types de tests'],
      },
      {
        id: 'm450-e4',
        moduleId: 'm450',
        type: 'truefalse',
        difficulty: 'moyen',
        title: 'Couverture de code',
        prompt: 'Vrai ou faux : « Une couverture de code de 100 % garantit que l’application n’a plus de bugs. »',
        correct: false,
        explanation:
          'Faux. La couverture indique seulement quelles lignes ont été exécutées par les tests. Elle ne garantit ni que les assertions vérifient le bon résultat, ni que tous les cas métier ou scénarios d’utilisation ont été testés. Un test sans assertion peut couvrir 100 % du code sans rien prouver.',
        hint: 'Exécuter une ligne n’est pas la même chose que vérifier son résultat.',
        tags: ['couverture'],
      },
      {
        id: 'm450-e5',
        moduleId: 'm450',
        type: 'fill',
        difficulty: 'moyen',
        title: 'Une méthode prête pour les cas limites',
        prompt:
          'Complète la méthode C# `AppliquerRemise` pour qu’elle retourne le prix remisé arrondi à deux décimales, ou `null` si `prix` est négatif, si `pourcentage` est hors de l’intervalle 0 à 100, ou si un argument est manquant.\n\nPense aux cas limites : 0 %, 100 %, prix nul, pourcentage négatif.',
        text: 'public static class Remise\n{\n  public static decimal? AppliquerRemise(decimal? prix, decimal? pourcentage)\n  {\n    if (prix is null || pourcentage is null) return [[1]];\n    if (prix < 0 || pourcentage < 0 || pourcentage > [[2]]) return null;\n    var remise = prix.Value * (1 - pourcentage.Value / 100m);\n    return Math.Round(remise, [[3]], MidpointRounding.AwayFromZero);\n  }\n}',
        lang: 'csharp',
        blanks: [
          { accept: ['null'], width: 6, placeholder: '?' },
          { accept: ['100'], width: 5, placeholder: '?' },
          { accept: ['2'], width: 4, placeholder: '?' },
        ],
        bank: ['null', '100', '2', '0', '1', 'Math.Floor'],
        explanation:
          'On valide d’abord les arguments et les bornes (0 et 100 inclus, prix négatif refusé), puis on calcule `prix * (1 - pourcentage / 100)` et on arrondit à deux décimales avec `Math.Round(remise, 2, MidpointRounding.AwayFromZero)`. Les tests xUnit couvrent une remise classique, un arrondi délicat, les bornes 0 et 100, et deux cas invalides. Une erreur fréquente consiste à utiliser `prix - pourcentage` ou à oublier la borne 100.',
        hint: 'Traite les cas invalides avant de calculer, puis arrondis avec `Math.Round(remise, 2, MidpointRounding.AwayFromZero)`.',
        tags: ['tests', 'cas limites', 'csharp'],
      },
      {
        id: 'm450-e6',
        moduleId: 'm450',
        type: 'debug',
        difficulty: 'moyen',
        title: 'Le test qui valide le bug',
        prompt:
          'Ce test xUnit est censé vérifier que `EstPair(8)` retourne `true`. Il passe… même quand la méthode est cassée. Clique sur la ligne fautive.',
        code: `public class EstPairTests
{
    public static bool EstPair(int n)
    {
        return n % 2 == 0;
    }

    [Fact]
    public void TestEstPair()
    {
        var resultat = EstPair(8);
        if (resultat == false)
        {
            Console.WriteLine("OK");
        }
        else
        {
            throw new Exception("Échec : 8 devrait être pair");
        }
    }
}`,
        lang: 'csharp',
        buggyLine: 12,
        fixedCode: `public class EstPairTests
{
    public static bool EstPair(int n)
    {
        return n % 2 == 0;
    }

    [Fact]
    public void TestEstPair()
    {
        var resultat = EstPair(8);
        if (resultat == true)
        {
            Console.WriteLine("OK");
        }
        else
        {
            throw new Exception("Échec : 8 devrait être pair");
        }
    }
}`,
        explanation:
          'Ligne 12, la condition est inversée : le test affiche « OK » quand `EstPair(8)` retourne `false`, donc il accepte un comportement faux. Il faut tester `resultat == true` (ou mieux, `Assert.True(EstPair(8))`). C’est un piège classique : un test qui passe ne prouve rien s’il n’est pas d’abord capable d’échouer sur un code erroné.',
        hint: 'Demande-toi ce qui se passe si `EstPair(8)` retourne `false` par erreur.',
        tags: ['tests', 'debug', 'csharp'],
      },
      {
        id: 'm450-e7',
        moduleId: 'm450',
        type: 'open',
        difficulty: 'difficile',
        title: 'Concevoir un jeu de tests',
        prompt:
          'On te demande de tester `reserverSalle(salle, debut, fin)` : la salle doit exister, la réservation doit durer entre 30 minutes et 4 heures, et aucune autre réservation ne doit se chevaucher sur la même salle. Décris ton jeu de tests : au moins un cas normal, trois cas limites ou d’erreur, et ce que tu vérifierais à chaque fois.',
        modelAnswer:
          'Cas normal : salle existante « B12 », réservation de 10 h à 11 h, aucun conflit. J’attends un succès et une réservation enregistrée avec le bon horaire.\nErreur de salle : salle inexistante « Z99 », créneau valide. J’attends un refus avec un message clair et aucune réservation créée.\nLimite de durée basse : créneau de 29 minutes (10 h à 10 h 29) refusé, puis 30 minutes (10 h à 10 h 30) accepté.\nLimite de durée haute : 4 heures (10 h à 14 h) accepté, puis 4 h 01 (10 h à 14 h 01) refusé.\nChevauchement : une réservation existe de 10 h à 12 h dans B12. Je teste une demande de 11 h à 13 h (refusée), une demande de 12 h à 13 h (acceptée car les créneaux se touchent sans se chevaucher) et une demande de 9 h à 10 h (acceptée). Je vérifie aussi qu’une réservation sur une autre salle au même horaire est acceptée.\nCohérence des dates : fin égale ou antérieure au début, date invalide ou créneau hors horaires d’ouverture, refusés.\nPour chaque test, je vérifie le résultat retourné (succès ou refus), le message d’erreur attendu et l’état de la base : la réservation existe ou non, et la réservation existante n’a pas été modifiée.',
        explanation:
          'Un bon jeu de tests couvre les règles métier une par une : existence de la salle, bornes de durée (29/30 min et 4 h/4 h 01), chevauchement avec les cas « se touchent » et « salle différente », et cohérence des dates. Vérifie que tu précises le résultat attendu ET l’état final des données, pas seulement le code de retour.',
        hint: 'Pour chaque règle : une valeur valide, une valeur juste à la limite, une valeur juste au-delà.',
        tags: ['jeu de tests', 'cas pratique'],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 306 — Réaliser de petits projets                                    */
  /* ------------------------------------------------------------------ */
  {
    id: 'm306',
    code: '306',
    title: 'Réaliser de petits projets dans son propre environnement professionnel',
    tagline: 'Un petit projet mené proprement vaut mieux qu’un grand chantier abandonné.',
    year: 3,
    branch: 'projet',
    kind: 'ecole',
    periods: '40 périodes',
    description:
      'Ce module rassemble tout ce que tu as appris : cadrer, découper, développer par itérations, tester, faire recetter et livrer. Tu y apprends à conduire un projet de taille modeste dans ton entreprise formatrice, avec des outils professionnels comme Git et une communication claire avec le demandeur.',
    objectives: [
      'Cadrer un petit projet : objectif, périmètre, livrables et critères d’acceptation.',
      'Découper le travail en tranches verticales et travailler par itérations avec Git.',
      'Organiser une recette et une livraison vérifiables.',
      'Documenter le projet et conduire un bilan utile pour la suite.',
    ],
    lessons: [
      {
        id: 'm306-l1',
        title: 'Conduire un petit projet de bout en bout',
        duration: 8,
        summary:
          'Cadrer, découper en tranches verticales et faire avancer le projet par petites itérations tracées dans Git.',
        blocks: [
          {
            type: 'p',
            text: 'Un petit projet a un objectif clair, un périmètre limité, un délai court et peu de personnes. Il n’empêche : sans méthode, il dérape aussi vite qu’un grand. Les réflexes restent les mêmes, simplement proportionnés : cadrer, découper, itérer, prouver.',
          },
          { type: 'h', text: 'Cadrer et découper' },
          {
            type: 'list',
            items: [
              'Objectif et livrable : une phrase qui dit ce que le demandeur pourra faire à la fin.',
              'Contraintes : délai, technologies imposées, données disponibles, environnements.',
              'Critères d’acceptation : comment le demandeur vérifiera le résultat.',
              'Découpage : des tâches d’une demi-journée à une journée, pas des chantiers flous.',
              'Tranches verticales : chaque incrément traverse les couches nécessaires et apporte une valeur visible.',
            ],
          },
          {
            type: 'table',
            headers: ['Artefact', 'Rôle', 'Contenu minimum'],
            rows: [
              ['Fiche projet', 'Donner le cap', 'Objectif, périmètre, critères d’acceptation, contraintes, risques.'],
              ['Backlog', 'Piloter le travail', 'Liste ordonnée de tâches ou de stories avec leur état.'],
              ['Dépôt Git', 'Tracer et sécuriser', 'Branches par fonctionnalité, commits petits et explicites, README.'],
              ['Journal de bord', 'Garder la mémoire', 'Décisions, blocages, échanges importants, temps passés.'],
            ],
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Livrer une tranche verticale dès que possible',
            text: '« Créer la table, puis l’API, puis l’écran » ne livre rien avant la fin. « Afficher la liste des 10 dernières factures » traverse la base, le back et le front, et donne un retour utilisable en quelques jours.',
          },
          { type: 'h', text: 'Travailler par petites itérations' },
          {
            type: 'code',
            lang: 'bash',
            title: 'Un flux Git simple pour une fonctionnalité',
            code: `git switch -c feat/export-csv
# coder, tester, committer par petites étapes
git add src/export.js tests/export.test.js
git commit -m "feat(export): génère le CSV des commandes du mois"
git push -u origin feat/export-csv
# ouvrir une demande de fusion et demander une relecture`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Pas de commit fourre-tout',
            text: 'Ne mélange pas dans un même commit une refactorisation, une nouvelle fonctionnalité et une correction de bug. Chaque commit doit raconter une intention et pouvoir être relu ou annulé seul.',
          },
        ],
        takeaways: [
          'Un petit projet se pilote avec une fiche projet, un backlog ordonné, un dépôt Git et un journal de bord.',
          'Les tranches verticales livrent de la valeur tôt et réduisent le risque.',
          'Des commits petits et fréquents rendent le travail relisible et réversible.',
        ],
      },
      {
        id: 'm306-l2',
        title: 'Livrer, recetter et clore',
        duration: 8,
        summary:
          'Organiser la recette avec le demandeur, documenter juste ce qu’il faut, déployer et tirer un bilan concret.',
        blocks: [
          {
            type: 'p',
            text: 'Livrer ne se résume pas à pousser du code. Livrer, c’est mettre le résultat entre les mains du demandeur, vérifier avec lui que chaque critère d’acceptation est satisfait, et lui donner les moyens de s’en servir sans toi. C’est aussi le moment de clore proprement et de capitaliser.',
          },
          { type: 'h', text: 'Recetter, pas seulement livrer' },
          {
            type: 'list',
            items: [
              'Déroule chaque critère d’acceptation devant le demandeur, avec un jeu de données réaliste et anonymisé.',
              'Utilise un environnement de recette séparé de la production.',
              'Note chaque écart : ce qui est accepté, ce qui est refusé, ce qui devient une évolution future.',
              'Fais signer ou valider un procès-verbal de recette (même court) qui liste les points vérifiés.',
            ],
          },
          {
            type: 'callout',
            variant: 'key',
            title: 'Une fonctionnalité non déployée et non expliquée n’est pas livrée',
            text: 'Le code sur ta machine ou sur une branche oubliée n’a aucune valeur pour l’entreprise. Livraison = résultat accessible + mode d’emploi + validation du demandeur + possibilité de revenir en arrière.',
          },
          { type: 'h', text: 'Documenter juste ce qu’il faut' },
          {
            type: 'table',
            headers: ['Document', 'Question à laquelle il répond'],
            rows: [
              ['README', 'À quoi sert le projet, comment l’installer, le lancer et lancer les tests ?'],
              ['Guide utilisateur court', 'Comment le demandeur utilise-t-il la fonctionnalité au quotidien ?'],
              ['Décisions techniques', 'Pourquoi ce choix d’architecture, de bibliothèque ou de format ?'],
              ['Procédure de retour arrière', 'Comment revient-on à la version précédente si le déploiement échoue ?'],
            ],
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Le bilan en quatre questions',
            text: 'Qu’est-ce qui a bien marché ? Qu’est-ce qui a coûté plus que prévu ? Que ferais-je autrement la prochaine fois ? Quelles actions concrètes j’ajoute au backlog ou à ma pratique ? Un bilan sans action se dissout en trois jours.',
          },
          {
            type: 'quote',
            text: 'La qualité, c’est ce qui reste quand on a tout oublié de ce qui s’est passé pendant le projet.',
            source: 'Adaptation d’une idée d’Edwards Deming',
          },
        ],
        takeaways: [
          'La recette vérifie chaque critère d’acceptation avec le demandeur et se conclut par une trace écrite.',
          'Un README, un guide utilisateur et une procédure de retour arrière suffisent souvent à documenter un petit projet.',
          'Le bilan doit produire des actions concrètes pour le projet suivant.',
        ],
      },
    ],
    flashcards: [
      {
        id: 'm306-f1',
        moduleId: 'm306',
        front: 'Qu’est-ce qu’une tranche verticale dans un projet ?',
        back: 'Un petit incrément qui traverse toutes les couches nécessaires (données, logique, interface) et apporte à lui seul une valeur visible.',
      },
      {
        id: 'm306-f2',
        moduleId: 'm306',
        front: 'À quoi sert un procès-verbal de recette ?',
        back: 'À garder une trace écrite des critères d’acceptation vérifiés avec le demandeur, des points acceptés et des réserves éventuelles.',
      },
      {
        id: 'm306-f3',
        moduleId: 'm306',
        front: 'Que contient au minimum un README de projet ?',
        back: 'Le but du projet, les prérequis, l’installation, le lancement, les tests et les variables de configuration utiles.',
      },
      {
        id: 'm306-f4',
        moduleId: 'm306',
        front: 'Quelles questions poser dans un bilan de fin de projet ?',
        back: 'Ce qui a bien marché, ce qui a coûté plus que prévu, ce que l’on ferait autrement, et les actions concrètes à retenir.',
      },
      {
        id: 'm306-f5',
        moduleId: 'm306',
        front: 'Pourquoi séparer l’environnement de recette de la production ?',
        back: 'Pour tester avec des données réalistes sans risquer de casser le système utilisé par les vrais utilisateurs.',
      },
    ],
    exercises: [
      {
        id: 'm306-e1',
        moduleId: 'm306',
        type: 'qcm',
        difficulty: 'facile',
        title: 'Découper intelligemment',
        prompt: 'Que signifie « découper un projet en tranches verticales » ?',
        options: [
          'Faire d’abord toute la base de données, puis tout le back-end, puis tout le front-end.',
          'Livrer de petits incréments qui traversent toutes les couches et apportent chacun une valeur visible.',
          'Créer une branche Git par fichier du projet.',
          'Répartir les tâches selon leur nombre de lignes de code.',
        ],
        correct: 1,
        explanation:
          'Une tranche verticale livre un petit bout de fonctionnalité utilisable de bout en bout, ce qui permet d’avoir un retour tôt. Le découpage par couches (tout le back, puis tout le front) est horizontal : rien n’est démontrable avant la toute fin et les mauvaises surprises arrivent tard.',
        hint: '« Vertical » signifie que la tranche traverse les couches.',
        tags: ['découpage'],
      },
      {
        id: 'm306-e2',
        moduleId: 'm306',
        type: 'order',
        difficulty: 'moyen',
        title: 'Un petit projet, dans l’ordre',
        prompt: 'Remets les étapes de ce petit projet dans un ordre professionnel.',
        items: [
          'Cadrer l’objectif, le périmètre et les critères d’acceptation',
          'Découper en tâches et prioriser le backlog',
          'Développer par petites itérations avec des commits réguliers',
          'Tester et montrer régulièrement le résultat au demandeur',
          'Organiser la recette et vérifier chaque critère d’acceptation',
          'Documenter, déployer et faire le bilan du projet',
        ],
        explanation:
          'Le cadrage fixe le cap et les critères de réussite. Le découpage et les itérations permettent de livrer tôt et souvent. La recette valide formellement le résultat, puis la documentation, le déploiement et le bilan closent le projet.',
        hint: 'On ne peut pas recetter avant d’avoir défini les critères d’acceptation.',
        tags: ['méthode'],
      },
      {
        id: 'm306-e3',
        moduleId: 'm306',
        type: 'match',
        difficulty: 'moyen',
        title: 'Chaque artefact son usage',
        prompt: 'Associe chaque artefact de projet à sa fonction.',
        pairs: [
          { left: 'README', right: 'Explique comment installer, lancer et tester le projet' },
          { left: 'Procès-verbal de recette', right: 'Trace la validation des critères par le demandeur' },
          { left: 'Backlog', right: 'Liste ordonnée des tâches et fonctionnalités à réaliser' },
          { left: 'Journal de bord', right: 'Note les décisions, les blocages et les échanges importants' },
        ],
        explanation:
          'Le README s’adresse à toute personne qui reprend le projet. Le PV de recette prouve l’accord du demandeur. Le backlog pilote le travail quotidien. Le journal de bord conserve la mémoire des décisions et des imprévus.',
        hint: 'Le procès-verbal est signé ou validé à la fin, avec le demandeur.',
        tags: ['documentation'],
      },
      {
        id: 'm306-e4',
        moduleId: 'm306',
        type: 'truefalse',
        difficulty: 'facile',
        title: 'La fin du projet',
        prompt:
          'Vrai ou faux : « Un projet est terminé quand le développeur a fini de coder, même si le demandeur n’a pas validé le résultat. »',
        correct: false,
        explanation:
          'Faux. Le projet n’est terminé que lorsque le livrable est déployé, validé par le demandeur lors de la recette, accompagné de la documentation convenue et clôturé par un bilan. Sans validation, rien ne prouve que le résultat répond au besoin.',
        hint: 'Pense à la recette et à la Definition of Done.',
        tags: ['livraison'],
      },
      {
        id: 'm306-e5',
        moduleId: 'm306',
        type: 'fill',
        difficulty: 'facile',
        title: 'Avant de fusionner',
        prompt: 'Complète avec les mots de la banque.',
        text:
          'Avant de fusionner une branche, je vérifie que les [[1]] passent et je demande une [[2]] de code à un collègue. Ensuite, je livre sur l’environnement de [[3]] pour que le demandeur valide le résultat.',
        bank: ['tests', 'relecture', 'recette', 'production', 'vague'],
        blanks: [
          { accept: ['tests', 'tests automatisés', 'tests automatises'], width: 10, placeholder: '…' },
          { accept: ['relecture', 'revue', 'revue de code', 'review'], width: 11, placeholder: '…' },
          { accept: ['recette', 'test', 'préproduction', 'preproduction', 'staging'], width: 11, placeholder: '…' },
        ],
        explanation:
          'Les tests automatisés vérifient l’absence de régression, la relecture par un pair améliore la qualité, et l’environnement de recette permet au demandeur de valider sans toucher à la production.',
        hint: 'On ne valide jamais une nouveauté directement en production.',
        tags: ['qualité', 'vocabulaire'],
      },
      {
        id: 'm306-e6',
        moduleId: 'm306',
        type: 'open',
        difficulty: 'difficile',
        title: 'Cadrer un outil de facturation',
        prompt:
          'Tu dois réaliser en deux semaines un outil interne qui génère un PDF de facture à partir de données saisies dans un formulaire. Décris ton cadrage : périmètre (inclus et exclu), deux critères d’acceptation, un découpage en trois tranches verticales, le risque principal et le plan de recette.',
        modelAnswer:
          'Périmètre inclus : formulaire de saisie d’une facture (client, lignes de prestation, TVA), calcul des totaux, génération et téléchargement d’un PDF, liste des factures créées. Exclu : envoi automatique par e-mail, paiement en ligne, numérotation légale certifiée.\nCritère 1 : à partir d’une facture avec deux lignes (100 CHF et 50 CHF, TVA 8,1 %), le PDF téléchargé affiche le sous-total 150 CHF, la TVA 12,15 CHF et le total 162,15 CHF.\nCritère 2 : une facture sans ligne ou avec un client vide est refusée avec un message clair et aucune facture n’est enregistrée.\nDécoupage : tranche 1 « afficher et enregistrer le formulaire avec calcul des totaux » ; tranche 2 « générer un PDF simple et permettre son téléchargement » ; tranche 3 « lister les factures enregistrées, les rouvrir en PDF et sécuriser l’accès ».\nRisque principal : la mise en page PDF et le calcul de TVA (arrondis). Je le traite dès la tranche 2 avec des montants de test et une validation par la comptabilité.\nPlan de recette : je prépare trois jeux de données (facture simple, multi-lignes avec arrondi, cas invalide), je les déroule devant le demandeur sur l’environnement de recette, je vérifie chaque critère, puis je consigne les écarts et je fais valider le PV de recette avant le déploiement.',
        explanation:
          'Vérifie que ton périmètre est réaliste pour deux semaines et contient une exclusion claire, que tes critères sont chiffrés et vérifiables, que tes tranches sont verticales et livrent chacune quelque chose, que ton risque principal a un plan d’action, et que ta recette s’appuie sur des jeux de données précis.',
        hint: 'Chaque tranche doit pouvoir être montrée au demandeur à la fin de quelques jours.',
        tags: ['cas pratique', 'cadrage'],
      },
    ],
  },
];
