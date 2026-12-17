import type { LearningModule } from "../types";

export const webModules: LearningModule[] = [
  {
    id: "m293",
    code: "293",
    title: "Créer et publier un site Web",
    tagline: "Des fondations HTML/CSS solides jusqu'à la mise en ligne.",
    year: 1,
    branch: "web",
    kind: "ecole",
    periods: "40 périodes",
    description:
      "Un site web commence par une structure HTML solide, habillée par CSS, puis diffusée par un hébergement relié à un nom de domaine. Ce module pose les bases pour créer des pages propres, accessibles et réellement en ligne.",
    objectives: [
      "Structurer une page avec du HTML sémantique et une hiérarchie de titres correcte.",
      "Mettre en forme avec CSS : sélecteurs, modèle de boîte, Flexbox, Grid et responsive mobile first.",
      "Comprendre la chaîne de publication : fichiers, hébergement, DNS et certificat HTTPS.",
      "Mettre en ligne, tester et maintenir un site fiable dans le temps.",
    ],
    lessons: [
      {
        id: "m293-l1",
        title: "HTML sémantique et CSS : construire des fondations solides",
        duration: 9,
        summary:
          "Séparer le contenu de la présentation, structurer la page avec les bonnes balises et poser un CSS simple qui s'adapte déjà au mobile.",
        blocks: [
          {
            type: "p",
            text: "Un site web repose sur trois langages complémentaires : HTML décrit le contenu et sa structure, CSS gère la présentation, JavaScript ajoute du comportement. Le navigateur récupère les fichiers via HTTP(S), lit le HTML, construit un arbre d'objets appelé DOM, puis applique les feuilles de style. Une base saine consiste donc à écrire un HTML compréhensible sans CSS, puis à styler ce HTML avec des classes réutilisables.",
          },
          {
            type: "code",
            lang: "html",
            title: "Une page bien structurée",
            code: `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mon portfolio | Développement web</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header>
    <p class="logo">Ada Dev</p>
    <nav aria-label="Navigation principale">
      <a href="#projets">Projets</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>
  <main>
    <h1>Je crée des applications web utiles.</h1>
    <section id="projets">
      <h2>Projets sélectionnés</h2>
      <article class="carte">
        <h3>Suivi de révisions</h3>
        <p>Une application pour organiser ses fiches.</p>
      </article>
    </section>
  </main>
  <footer>
    <p>© 2026 Ada Dev</p>
  </footer>
</body>
</html>`,
          },
          {
            type: "list",
            items: [
              "`<header>` : en-tête de page ou de section (logo, titre, navigation).",
              "`<nav>` : regroupement de liens de navigation principaux.",
              "`<main>` : contenu principal et unique de la page.",
              "`<section>` : regroupement thématique, en général introduit par un titre.",
              "`<article>` : contenu autonome qui aurait du sens hors contexte (un projet, un billet).",
              "`<footer>` : pied de page ou d'article (mentions, liens secondaires).",
            ],
          },
          {
            type: "callout",
            variant: "key",
            title: "La sémantique sert deux publics",
            text: "Un seul `h1` par page, puis `h2`, `h3` sans sauter de niveau. Cette hiérarchie forme le plan du document : les lecteurs d'écran et les moteurs de recherche s'en servent pour naviguer. Les balises sémantiques améliorent aussi l'accessibilité et la lisibilité du code.",
          },
          {
            type: "p",
            text: "Le CSS se place dans une feuille externe, liée par `<link rel=\"stylesheet\" href=\"styles.css\">`. On cible les éléments avec des sélecteurs simples et on réutilise des classes plutôt que des identifiants. En cas de conflit, la spécificité décide : identifiant > classe > élément. Garde donc des sélecteurs plats, évite `!important`, et commence toujours par `box-sizing: border-box` pour que padding et bordure soient inclus dans la largeur.",
          },
          {
            type: "code",
            lang: "css",
            title: "styles.css — mobile d'abord",
            code: `:root {
  --encre: #16211c;
  --papier: #f5f1e8;
  --accent: #e94e24;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  color: var(--encre);
  background: var(--papier);
}
header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 5vw;
}
main { padding: 2rem 5vw; }
.carte {
  padding: 1.5rem;
  border: 1px solid var(--encre);
  border-radius: 1rem;
  background: #fffdf8;
}
.grille-projets {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}
@media (min-width: 720px) {
  .grille-projets {
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  }
}`,
          },
          {
            type: "table",
            headers: ["Sélecteur", "Exemple", "Ce qu'il cible"],
            rows: [
              ["Élément", "`p`", "Tous les paragraphes de la page."],
              ["Classe", "`.carte`", "Tous les éléments qui ont `class=\"carte\"`."],
              ["Identifiant", "`#contact`", "L'unique élément qui a `id=\"contact\"`."],
              ["Pseudo-classe", "`a:hover`", "Un lien au moment où il est survolé."],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Les pièges de mise en page",
            text: "Sans la balise `<meta name=\"viewport\">`, le mobile simule un écran de 980 px puis dézoome. Écris tes styles pour petit écran d'abord, puis ajoute des `@media (min-width: ...)` quand le contenu en a besoin. Utilise `rem`, `%` ou `clamp()` plutôt que des pixels partout, et rends les images fluides avec `img { max-width: 100%; height: auto; }`.",
          },
        ],
        takeaways: [
          "HTML = structure et sens, CSS = présentation, JavaScript = comportement.",
          "Un seul `h1`, des titres hiérarchisés et des balises sémantiques rendent la page compréhensible par tous.",
          "Écris le CSS en mobile first avec des classes réutilisables, sans `!important` ni identifiants pour le style.",
        ],
      },
      {
        id: "m293-l2",
        title: "Publier, sécuriser et maintenir son site",
        duration: 8,
        summary:
          "Comprendre ce qui se passe entre le dossier local et l'adresse visitée par l'utilisateur, puis déployer sans mauvaise surprise.",
        blocks: [
          {
            type: "p",
            text: "En local, ouvrir `index.html` en `file://` suffit pour tester. Publier, c'est autre chose : il faut déposer les fichiers sur un serveur accessible en permanence, associés à un nom de domaine, avec une connexion chiffrée. Un site statique (HTML, CSS, JS, images) peut être hébergé sur un serveur classique, un hébergement mutualisé ou une plateforme spécialisée.",
          },
          {
            type: "table",
            headers: ["Brique", "Rôle", "Exemple"],
            rows: [
              ["Nom de domaine", "Adresse lisible louée auprès d'un registraire.", "`mon-site.ch`"],
              ["DNS", "Traduit le domaine en adresse IP du serveur.", "Enregistrement `A` vers `203.0.113.10`"],
              ["Hébergement", "Espace serveur où sont stockés les fichiers.", "Dossier `/var/www/mon-site`"],
              ["Serveur web", "Sert les fichiers en réponse aux requêtes HTTP.", "Nginx, Apache, Caddy"],
              ["Certificat TLS", "Chiffre les échanges et prouve l'identité du site.", "Let's Encrypt, HTTPS"],
            ],
          },
          {
            type: "p",
            text: "Quand un visiteur tape `https://mon-site.ch`, son navigateur demande au DNS l'adresse IP du serveur. Il ouvre ensuite une connexion TCP sur le port 443, négocie TLS, puis envoie une requête HTTP. Le serveur répond avec `index.html`, que le navigateur analyse avant de demander `styles.css`, les images et les scripts. Ton nom de domaine et ton hébergement sont deux services distincts : changer de serveur se fait surtout par le DNS.",
          },
          {
            type: "code",
            lang: "bash",
            title: "Construire et transférer un site statique",
            code: `# 1. Générer la version de production
npm run build

# 2. Vérifier le contenu du dossier généré (souvent dist/ ou build/)
ls dist

# 3. Transférer le CONTENU du dossier vers la racine web du serveur
rsync -av --delete dist/ utilisateur@203.0.113.10:/var/www/mon-site/

# Alternative graphique : SFTP avec FileZilla ou WinSCP
# Hôte : sftp.mon-site.ch — Port : 22 — Dossier cible : /public_html`,
          },
          {
            type: "list",
            items: [
              "Un fichier `index.html` à la racine du dossier publié.",
              "Des chemins relatifs pour les ressources (`./styles.css`, `images/logo.png`) afin que le site fonctionne aussi dans un sous-dossier.",
              "Aucun secret dans les fichiers livrés : pas de `.env`, de clé d'API ni de mot de passe dans le JavaScript.",
              "Des noms de fichiers en minuscules, sans espaces ni accents : les serveurs Linux distinguent majuscules et minuscules.",
              "Des images compressées et légères (WebP ou AVIF quand c'est possible).",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Production n'est pas un brouillon",
            text: "Ne modifie jamais directement les fichiers en production sans sauvegarde ni versionnement : le prochain build les écraserait. Après une mise en ligne, pense au cache du navigateur et de l'hébergeur : une ancienne version peut encore s'afficher quelques minutes.",
          },
          {
            type: "p",
            text: "HTTPS est devenu la norme. Le certificat TLS chiffre les échanges, protège les formulaires et rassure l'utilisateur. Active-le sur l'hébergeur, force la redirection de `http://` vers `https://` (redirection 301), puis vérifie qu'aucune ressource n'est encore chargée en HTTP : sinon le navigateur signale un contenu mixte et peut bloquer CSS ou scripts.",
          },
          {
            type: "callout",
            variant: "tip",
            title: "Checklist après mise en ligne",
            text: "Ouvre le site en navigation privée et sur mobile. Clique chaque lien, teste une URL inexistante (elle doit renvoyer un vrai code 404), vérifie l'affichage sans cache et lance un audit Lighthouse. Prévois enfin une sauvegarde régulière et un moyen simple de revenir à la version précédente.",
          },
        ],
        takeaways: [
          "Publier = fichiers sur un serveur + domaine pointé par DNS + certificat TLS actif.",
          "Transfère le contenu du dossier de build, jamais le dossier de travail avec ses secrets.",
          "Teste en ligne comme un vrai visiteur : liens, 404, mobile, HTTPS et ressources mixtes.",
        ],
      },
    ],
    flashcards: [
      {
        id: "m293-f1",
        moduleId: "m293",
        front: "Quel est le rôle respectif de HTML, CSS et JavaScript ?",
        back: "HTML décrit la structure et le sens du contenu ; CSS gère la présentation et la mise en page ; JavaScript ajoute le comportement et l'interactivité.",
      },
      {
        id: "m293-f2",
        moduleId: "m293",
        front: "Pourquoi n'y a-t-il qu'un seul `<main>` par page ?",
        back: "Il identifie le contenu principal unique. Les lecteurs d'écran et les moteurs de recherche s'en servent pour aller directement à l'essentiel.",
      },
      {
        id: "m293-f3",
        moduleId: "m293",
        front: "À quoi sert le DNS ?",
        back: "Il traduit un nom de domaine lisible (par exemple `mon-site.ch`) en adresse IP du serveur qui héberge le site.",
      },
      {
        id: "m293-f4",
        moduleId: "m293",
        front: "Quelle est la différence entre un nom de domaine et un hébergement ?",
        back: "Le domaine est l'adresse lisible que l'on loue ; l'hébergement est l'espace serveur où l'on dépose les fichiers du site.",
      },
      {
        id: "m293-f5",
        moduleId: "m293",
        front: "Qu'est-ce que le contenu mixte (mixed content) ?",
        back: "Une page chargée en HTTPS qui appelle des ressources en HTTP. Le navigateur bloque ou avertit, car la sécurité de la page n'est plus garantie.",
      },
    ],
    exercises: [
      {
        id: "m293-e1",
        moduleId: "m293",
        type: "qcm",
        difficulty: "facile",
        title: "Le rôle des balises sémantiques",
        prompt:
          "Dans un site bien structuré, quel est le rôle principal des balises sémantiques comme `<header>`, `<main>` et `<article>` ?",
        options: [
          "Décrire le rôle et la structure du contenu pour les humains, les moteurs de recherche et les technologies d'assistance.",
          "Remplacer le CSS pour mettre en forme la page directement dans le HTML.",
          "Chiffrer les échanges entre le navigateur et le serveur.",
          "Accélérer la résolution DNS du nom de domaine.",
        ],
        correct: 0,
        hint: "Pense à ce que lit un lecteur d'écran pour naviguer dans la page.",
        explanation:
          "Les balises sémantiques donnent du sens au contenu et créent un plan de page exploitable par les lecteurs d'écran et les moteurs de recherche. Elles ne remplacent pas CSS, ne chiffrent rien et n'ont aucun effet sur le DNS.",
        tags: ["html", "sémantique"],
      },
      {
        id: "m293-e2",
        moduleId: "m293",
        type: "fill",
        difficulty: "moyen",
        title: "Remettre les balises de structure",
        prompt:
          "Complète la phrase avec les bonnes balises. Tu peux saisir la balise avec ses chevrons ou son nom seul.",
        lang: "html",
        text:
          "Pour structurer une page, on place l'en-tête dans [[1]], la navigation principale dans [[2]], le contenu unique dans [[3]] et le pied de page dans [[4]].",
        blanks: [
          { accept: ["<header>", "header"], width: 10, placeholder: "<...>" },
          { accept: ["<nav>", "nav"], width: 8, placeholder: "<...>" },
          { accept: ["<main>", "main"], width: 9, placeholder: "<...>" },
          { accept: ["<footer>", "footer"], width: 10, placeholder: "<...>" },
        ],
        bank: ["<header>", "<nav>", "<main>", "<footer>", "<aside>", "<section>"],
        hint: "`<main>` n'apparaît qu'une fois par page ; `<aside>` sert à un contenu secondaire.",
        explanation:
          "`<header>` contient l'en-tête, `<nav>` les liens de navigation, `<main>` le contenu principal unique et `<footer>` le pied de page. `<aside>` et `<section>` existent aussi, mais ne correspondent pas à ces quatre rôles dans la phrase.",
        tags: ["html", "structure"],
      },
      {
        id: "m293-e3",
        moduleId: "m293",
        type: "debug",
        difficulty: "moyen",
        title: "La balise orpheline",
        prompt:
          "Ce fragment HTML contient une erreur de structure. Clique sur la ligne fautive.",
        lang: "html",
        code: `<main>
  <section>
    <article class="carte">
      <h2>Projet 1</h2>
      <p>Une application de gestion de tâches.</p>
      <a href="/projet">Voir le projet</a>
    </article>
    </div>
  </section>
</main>`,
        buggyLine: 8,
        fixedCode: `<main>
  <section>
    <article class="carte">
      <h2>Projet 1</h2>
      <p>Une application de gestion de tâches.</p>
      <a href="/projet">Voir le projet</a>
    </article>
  </section>
</main>`,
        hint: "Chaque balise fermante doit correspondre à une balise ouvrante.",
        explanation:
          "La ligne 8 ferme un `</div>` qui n'a jamais été ouvert. Le reste est cohérent : `<main>`, `<section>` et `<article>` sont correctement imbriqués et fermés. Une balise orpheline peut casser toute la suite de l'arbre HTML.",
        tags: ["html", "débogage"],
      },
      {
        id: "m293-e4",
        moduleId: "m293",
        type: "order",
        difficulty: "moyen",
        title: "Mettre un site en ligne dans le bon ordre",
        prompt:
          "Range les étapes de publication d'un site statique de la première à la dernière.",
        items: [
          "Créer le site et vérifier les pages, les liens et l'affichage mobile en local.",
          "Construire la version de production (`npm run build`).",
          "Transférer le contenu du dossier `dist` vers le dossier web de l'hébergeur.",
          "Configurer le nom de domaine : enregistrements DNS pointant vers l'hébergeur.",
          "Activer le certificat HTTPS et forcer la redirection de HTTP vers HTTPS.",
          "Tester le site en ligne en navigation privée : pages, mobile, 404 et performance.",
        ],
        hint: "On ne configure le DNS et HTTPS qu'une fois qu'il y a des fichiers à servir.",
        explanation:
          "On valide d'abord le site en local, puis on produit les fichiers optimisés. On les dépose sur l'hébergeur avant de faire pointer le domaine dessus, puis on active HTTPS. Les tests en ligne arrivent en dernier, une fois la chaîne complète opérationnelle.",
        tags: ["publication", "déploiement"],
      },
      {
        id: "m293-e5",
        moduleId: "m293",
        type: "truefalse",
        difficulty: "moyen",
        title: "Domaine acheté, site en ligne ?",
        prompt:
          "Acheter un nom de domaine suffit pour que le site soit en ligne en HTTPS : il n'y a plus qu'à attendre la propagation DNS.",
        correct: false,
        hint: "Le domaine est une adresse ; encore faut-il un serveur et des fichiers à cette adresse.",
        explanation:
          "Faux. Le nom de domaine n'est qu'une adresse lisible. Il faut aussi un hébergement, y déposer les fichiers, configurer les enregistrements DNS vers ce serveur et activer un certificat TLS pour HTTPS. Sans ces éléments, le domaine ne montre rien.",
        tags: ["dns", "https"],
      },
      {
        id: "m293-e6",
        moduleId: "m293",
        type: "open",
        difficulty: "difficile",
        title: "Page blanche après le transfert",
        prompt:
          "Ton site fonctionne en local, mais une fois transféré sur l'hébergement, l'accueil s'affiche sans style et la console du navigateur montre des erreurs 404 sur `styles.css` et `app.js`. Cite trois causes probables et la correction à appliquer pour chacune.",
        hint: "Pense à l'arborescence des fichiers, à la casse des noms et à la façon dont les chemins sont écrits.",
        modelAnswer:
          "1. Les fichiers n'ont pas été transférés au bon endroit (ou le contenu de `dist` est dans un sous-dossier). Correction : déposer `index.html`, `styles.css`, `app.js` et les assets directement à la racine web, puis vérifier l'arborescence sur le serveur.\n2. Un chemin est absolu ou contient un sous-dossier qui n'existe pas en ligne (`/mon-projet/styles.css`). Correction : utiliser des chemins relatifs corrects (`./styles.css`) ou configurer la base de build si le site vit dans un sous-dossier.\n3. La casse ou l'extension ne correspond pas : `Styles.css` contre `styles.css`, ou un fichier non inclus dans le build. Correction : renommer en minuscules sans espaces, relancer le build et vérifier que les fichiers sont bien présents localement puis en ligne.\nAutres causes possibles : un build non relancé après modification, ou un serveur mal configuré pour servir les fichiers statiques.",
        explanation:
          "Les erreurs 404 signifient que le navigateur demande une ressource à une URL où le serveur ne la trouve pas. En local, tout est dans le même dossier et Windows ignore souvent la casse ; en ligne, le chemin relatif, le dossier racine et la casse des noms de fichiers deviennent critiques. On vérifie donc l'arborescence, les chemins et la présence réelle des fichiers.",
        tags: ["publication", "diagnostic"],
      },
    ],
  },
  {
    id: "m322",
    code: "322",
    title: "Concevoir et implémenter des interfaces utilisateur",
    tagline: "Une interface claire se conçoit avant de se coder.",
    year: 2,
    branch: "web",
    kind: "ecole",
    periods: "40 périodes",
    description:
      "Une bonne interface ne se limite pas à être jolie : elle aide l'utilisateur à atteindre son objectif sans effort. Ce module apprend à passer des besoins aux maquettes, à construire un design system cohérent, puis à implémenter des écrans accessibles et responsives.",
    objectives: [
      "Distinguer expérience utilisateur (UX) et interface utilisateur (UI), et cartographier un parcours.",
      "Produire des wireframes, des maquettes et un prototype pour valider un concept tôt.",
      "Construire un design system réutilisable : tokens, composants et états.",
      "Implémenter des interfaces accessibles (clavier, contraste, ARIA) et responsives en mobile first.",
    ],
    lessons: [
      {
        id: "m322-l1",
        title: "De l'utilisateur à la maquette : UX, parcours et design system",
        duration: 8,
        summary:
          "Comprendre pour qui l'on conçoit, dessiner le parcours avant les pixels et transformer les décisions de design en composants réutilisables.",
        blocks: [
          {
            type: "p",
            text: "L'expérience utilisateur (UX) s'intéresse au parcours complet : ce que la personne cherche, ce qu'elle comprend, ce qui la bloque et ce qu'elle ressent. L'interface utilisateur (UI) s'occupe de la couche visible et interactive : disposition, typographie, couleurs, boutons, retours visuels. Une belle interface sur un parcours confus reste un échec ; un bon parcours mérite une interface lisible et cohérente.",
          },
          {
            type: "list",
            items: [
              "Qui utilise l'interface, dans quel contexte et avec quel niveau de maîtrise ?",
              "Quel objectif concret doit être atteint, en combien d'étapes ?",
              "Où sont les points de friction du parcours actuel (informations manquantes, actions ambiguës, retours absents) ?",
              "Comment saura-t-on que la nouvelle version fonctionne mieux (tâche réussie, temps, erreurs, satisfaction) ?",
            ],
          },
          {
            type: "code",
            lang: "text",
            title: "Wireframe basse fidélité d'un écran d'accueil",
            code: `┌──────────────────────────────────────┐
│ LOGO                 Aide  Connexion │
├──────────────────────────────────────┤
│  Que veux-tu réviser aujourd'hui ?   │
│  [ Rechercher un cours...        ]   │
│                                      │
│  ▸ Reprendre : Module 319            │
│    Algorithmes — 12 min restantes    │
│                                      │
│  [ Continuer ]     [ Explorer ]      │
└──────────────────────────────────────┘`,
          },
          {
            type: "callout",
            variant: "key",
            title: "Le wireframe avant les couleurs",
            text: "Un wireframe montre la structure, la hiérarchie et les zones d'action sans couleurs ni contenu final. On le dessine vite, on le montre à de vrais utilisateurs, on corrige le parcours. Choisir la palette avant d'avoir validé le parcours, c'est peindre les murs d'une maison dont les plans ne tiennent pas debout.",
          },
          {
            type: "p",
            text: "Une fois le parcours validé, on monte en fidélité : maquette haute fidélité pour les couleurs, la typographie et les espacements réels ; prototype interactif pour simuler les clics et tester une tâche complète. La maquette statique montre à quoi ressemble l'écran, le prototype montre comment il se comporte. Les deux servent à obtenir des retours avant d'écrire la moindre ligne de code.",
          },
          {
            type: "table",
            headers: ["Livrable", "Objectif", "Signal pour passer à l'étape suivante"],
            rows: [
              ["Wireframe", "Poser la structure et la hiérarchie de l'information.", "Le parcours est compris sans explication."],
              ["Maquette haute fidélité", "Définir l'apparence finale et les états des composants.", "Les espacements, contrastes et styles sont cohérents."],
              ["Prototype interactif", "Simuler le parcours et tester des tâches réelles.", "L'utilisateur atteint son objectif sans blocage."],
              ["Design system", "Documenter et réutiliser composants et tokens.", "Une nouvelle page se construit sans réinventer les styles."],
            ],
          },
          {
            type: "p",
            text: "Un design system part de tokens : des valeurs nommées et partagées pour les couleurs, la typographie, les espacements (souvent une base de 4 ou 8 px), les rayons et les ombres. Au-dessus se trouvent les composants réutilisables (bouton, champ, carte, alerte, navigation) avec toutes leurs variantes et tous leurs états : normal, survol, focus, actif, désactivé, chargement, erreur. Le design system aligne les maquettes et le code : les mêmes noms se retrouvent dans Figma et dans les variables CSS.",
          },
          {
            type: "callout",
            variant: "warning",
            title: "Ne pas oublier les états",
            text: "Les maquettes débutantes montrent presque toujours l'état idéal : données présentes, formulaire valide, réseau disponible. Or l'utilisateur rencontre aussi le chargement, la liste vide, l'erreur de validation et le bouton désactivé. Dessine ces états dès le début, sinon ils seront improvisés — ou oubliés — au développement.",
          },
        ],
        takeaways: [
          "UX = parcours et compréhension ; UI = couche visible et interactive.",
          "Wireframe → maquette → prototype : on valide le parcours avant de soigner les pixels.",
          "Un design system repose sur des tokens et des composants documentés dans tous leurs états.",
        ],
      },
      {
        id: "m322-l2",
        title: "UI accessible et responsive : les règles du jeu",
        duration: 9,
        summary:
          "Rendre une interface utilisable par tous, au clavier comme au doigt, sur petit écran comme avec un zoom à 200 %.",
        blocks: [
          {
            type: "p",
            text: "L'accessibilité numérique consiste à concevoir des interfaces utilisables par le plus grand nombre, y compris les personnes en situation de handicap : malvoyance, daltonisme, motricité réduite, surdité, troubles cognitifs. Les règles internationales WCAG fixent un niveau courant, AA : contraste minimal de 4,5:1 pour le texte normal (3:1 pour les grands textes et les éléments d'interface), navigation complète au clavier, alternatives textuelles, structure compréhensible. L'accessibilité n'est pas un supplément : c'est une qualité de base, et elle améliore l'expérience de tous.",
          },
          {
            type: "list",
            items: [
              "Utilise du HTML sémantique : un bouton est un `<button>`, un lien est un `<a href>`.",
              "Assure un focus clavier visible et un ordre de tabulation logique (haut vers bas, gauche vers droite).",
              "Associe chaque champ à un `<label>` et chaque image informative à un texte alternatif pertinent.",
              "Ne transmets jamais une information par la couleur seule : ajoute un texte, une icône ou un motif.",
              "Respecte les préférences utilisateur, dont `prefers-reduced-motion` pour limiter les animations.",
            ],
          },
          {
            type: "code",
            lang: "html",
            title: "Un menu accessible et son style de focus",
            code: `<button type="button" class="menu-bouton" aria-expanded="false" aria-controls="menu-principal">
  Menu
</button>
<nav id="menu-principal" aria-label="Navigation principale" hidden>
  <a href="/cours">Cours</a>
  <a href="/exercices">Exercices</a>
</nav>

<style>
  :focus-visible {
    outline: 3px solid #2c55e6;
    outline-offset: 3px;
  }
  .menu-bouton {
    min-height: 44px;
    padding: 0.6rem 1rem;
  }
</style>`,
          },
          {
            type: "callout",
            variant: "warning",
            title: "`div` cliquable n'est pas un bouton",
            text: "Un `<div onclick=\"...\">` n'est ni focusable au clavier, ni activable avec Entrée ou Espace, ni annoncé comme un bouton par un lecteur d'écran. Utilise `<button>` et style-le en CSS. Et ne supprime jamais `outline` sans remplacer le focus par un indicateur au moins aussi visible.",
          },
          {
            type: "p",
            text: "Le responsive consiste à adapter la mise en page à la taille disponible, pas à un modèle d'appareil précis. On travaille en mobile first : les styles de base visent le petit écran, puis des media queries ajoutent de la complexité quand il y a la place (`@media (min-width: 48rem)`). Choisis tes points de rupture en regardant où ton contenu se casse, pas en recopiant une liste de largeurs de téléphones. Utilise une grille fluide, des unités relatives, des images adaptatives et des zones tactiles d'au moins 44 × 44 px.",
          },
          {
            type: "table",
            headers: ["Situation", "Mauvaise pratique", "Bonne pratique"],
            rows: [
              ["Texte secondaire gris clair", "Contraste insuffisant sur fond clair.", "Viser 4,5:1 minimum et vérifier avec un outil de contraste."],
              ["Bouton sans bordure au clavier", "`outline: none` sans remplacement.", "`outline` épais et contrasté sur `:focus-visible`."],
              ["Lien texte sur mobile", "Zone cliquable de la taille des lettres.", "Padding généreux, cible tactile de 44 px minimum."],
              ["Menu qui s'ouvre au survol", "Inutilisable sur écran tactile et au clavier.", "Ouverture au clic, fermeture avec Échap, état `aria-expanded`."],
              ["Graphique en rouge et vert", "Information portée par la couleur seule.", "Ajouter une icône, un motif ou une étiquette textuelle."],
            ],
          },
          {
            type: "callout",
            variant: "key",
            title: "Trois tests qui révèlent presque tout",
            text: "1) Débranche la souris et parcours la page avec Tab, Entrée, Espace et Échap. 2) Zoome à 200 % : le texte reste-t-il lisible sans contenu coupé ? 3) Passe une fois avec un lecteur d'écran (NVDA, VoiceOver) : les boutons et les champs sont-ils annoncés clairement ? Ces vérifications rapides attrapent l'essentiel des défauts.",
          },
          {
            type: "callout",
            variant: "tip",
            title: "Checklist avant livraison",
            text: "Structure de titres cohérente, contrastes vérifiés, focus visible, labels associés, alternatives d'images pertinentes, cibles tactiles suffisantes, aucun défilement horizontal à 320 px, textes lisibles sans zoom. Coche cette liste avant de montrer l'interface, pas après la mise en production.",
          },
        ],
        takeaways: [
          "Le HTML sémantique est la première brique de l'accessibilité : boutons, liens, labels et titres corrects.",
          "Contraste AA : 4,5:1 pour le texte courant, focus visible et cibles tactiles d'au moins 44 px.",
          "Responsive = mobile first + points de rupture choisis selon le contenu, pas selon les appareils.",
        ],
      },
    ],
    flashcards: [
      {
        id: "m322-f1",
        moduleId: "m322",
        front: "Quelle est la différence entre UX et UI ?",
        back: "L'UX couvre le parcours et l'expérience globale (besoins, compréhension, friction) ; l'UI couvre la couche visible et interactive (mise en page, couleurs, typographie, états des composants).",
      },
      {
        id: "m322-f2",
        moduleId: "m322",
        front: "Wireframe, maquette, prototype : quel est le rôle de chacun ?",
        back: "Le wireframe pose la structure sans style ; la maquette haute fidélité montre l'apparence finale ; le prototype rend la maquette interactive pour tester un parcours.",
      },
      {
        id: "m322-f3",
        moduleId: "m322",
        front: "Qu'est-ce qu'un design token ?",
        back: "Une valeur de style nommée et partagée entre design et code : couleur, typographie, espacement, rayon, ombre. Exemple : `--espace-m: 1rem`.",
      },
      {
        id: "m322-f4",
        moduleId: "m322",
        front: "Quel contraste minimal viser pour du texte courant (niveau WCAG AA) ?",
        back: "4,5:1 pour le texte normal ; 3:1 suffit pour les grands textes et les éléments d'interface.",
      },
      {
        id: "m322-f5",
        moduleId: "m322",
        front: "Pourquoi concevoir en mobile first ?",
        back: "Parce que partir du plus petit écran oblige à hiérarchiser le contenu et à écrire des styles simples ; on ajoute ensuite la complexité quand la largeur le permet.",
      },
    ],
    exercises: [
      {
        id: "m322-e1",
        moduleId: "m322",
        type: "qcm",
        difficulty: "facile",
        title: "UX ou UI ?",
        prompt:
          "Avant de choisir les couleurs, l'équipe décide que la recherche de cours doit être accessible en deux clics depuis l'accueil. De quel domaine relève cette décision ?",
        options: [
          "De l'UX : on travaille le parcours et le nombre d'étapes pour atteindre l'objectif.",
          "De l'UI : on choisit l'apparence visuelle du bouton de recherche.",
          "Du DevOps : on décide comment déployer la barre de recherche.",
          "Du référencement : on optimise le texte pour les moteurs de recherche.",
        ],
        correct: 0,
        hint: "La question porte sur le nombre d'actions nécessaires, pas sur l'apparence.",
        explanation:
          "Réduire le nombre de clics pour accomplir une tâche est une décision d'expérience utilisateur. L'UI arriverait ensuite pour dessiner le bouton et le champ ; le DevOps concerne le déploiement et le SEO l'indexation.",
        tags: ["ux", "parcours"],
      },
      {
        id: "m322-e2",
        moduleId: "m322",
        type: "multi",
        difficulty: "moyen",
        title: "Les ingrédients d'un design system",
        prompt: "Quels éléments font partie d'un design system ? Coche toutes les bonnes réponses.",
        options: [
          "Une palette et des tokens de couleurs nommés.",
          "Des composants réutilisables avec leurs variantes et leurs états.",
          "Des règles d'espacement et de typographie partagées.",
          "La liste des mots de passe des utilisateurs.",
          "Le nom de domaine principal de l'entreprise.",
        ],
        correct: [0, 1, 2],
        hint: "Un design system sert à construire des interfaces cohérentes et réutilisables.",
        explanation:
          "Tokens, composants et règles de typographie/espacement constituent le cœur d'un design system. Les mots de passe n'ont rien à y faire (et ne doivent jamais être stockés en clair), pas plus que le nom de domaine, qui relève de l'infrastructure et de la marque.",
        tags: ["design system", "ui"],
      },
      {
        id: "m322-e3",
        moduleId: "m322",
        type: "match",
        difficulty: "facile",
        title: "Associe chaque livrable à son rôle",
        prompt: "Relie chaque notion de conception à la description qui lui correspond.",
        pairs: [
          {
            left: "Wireframe (basse fidélité)",
            right: "Structure des écrans, sans couleurs ni contenu final, pour valider le parcours.",
          },
          {
            left: "Prototype interactif",
            right: "Maquette cliquable qui simule un parcours pour le tester avec des utilisateurs.",
          },
          {
            left: "Design token",
            right: "Valeur de style nommée et partagée entre la maquette et le code.",
          },
          {
            left: "Test d'utilisabilité",
            right: "Observation de personnes réelles en train d'accomplir une tâche sur l'interface.",
          },
        ],
        hint: "Le prototype se manipule ; le wireframe se lit comme un plan.",
        explanation:
          "Le wireframe valide la structure, le prototype interactif valide le comportement du parcours, le design token assure la cohérence entre design et code, et le test d'utilisabilité confronte l'interface à de vrais utilisateurs.",
        tags: ["ux", "livrables"],
      },
      {
        id: "m322-e4",
        moduleId: "m322",
        type: "order",
        difficulty: "moyen",
        title: "Le bon déroulé d'une conception d'interface",
        prompt: "Range ces étapes de conception dans un ordre logique, de la compréhension du besoin à la livraison.",
        items: [
          "Recueillir les besoins et observer les utilisateurs dans leur contexte.",
          "Cartographier le parcours actuel et repérer les points de friction.",
          "Esquisser des wireframes basse fidélité pour poser la structure.",
          "Tester le parcours auprès de quelques utilisateurs et ajuster.",
          "Créer une maquette haute fidélité avec le design system et ses états.",
          "Implémenter en mobile first, puis vérifier accessibilité et responsive.",
        ],
        hint: "On ne dessine pas les couleurs finales avant d'avoir validé le parcours.",
        explanation:
          "La conception part du besoin et du parcours, se vérifie tôt avec des wireframes, puis monte en fidélité. L'implémentation arrive après la validation du concept, avec les vérifications d'accessibilité et de responsive avant livraison.",
        tags: ["méthode", "ux"],
      },
      {
        id: "m322-e5",
        moduleId: "m322",
        type: "open",
        difficulty: "difficile",
        title: "Le bouton qui n'en est pas un",
        prompt:
          "Dans une page, le bouton « Valider » est codé avec un `<div class=\"bouton\" onclick=\"valider()\">Valider</div>`. Cite trois problèmes d'accessibilité concrets et propose la correction adaptée.",
        hint: "Pense au clavier, aux lecteurs d'écran et au comportement attendu d'un vrai bouton.",
        modelAnswer:
          "1. Le `div` n'est pas focusable : impossible de l'atteindre avec Tab. Correction : utiliser `<button type=\"button\">`.\n2. Il ne réagit ni à Entrée ni à Espace : un utilisateur clavier ne peut pas l'activer. Un vrai `<button>` gère nativement ces touches.\n3. Un lecteur d'écran ne l'annonce pas comme un bouton (pas de rôle, pas d'état désactivé). Un `<button>` expose le bon rôle et l'état `disabled`.\nCorrection complète : `<button type=\"button\" class=\"bouton\" onclick=\"valider()\">Valider</button>`, avec un style `:focus-visible` contrasté, une taille de cible suffisante et, si l'action est indisponible, l'attribut `disabled` plutôt qu'un simple style grisé.\nSi un composant personnalisé est indispensable, ajouter `role=\"button\"`, `tabindex=\"0\"` et la gestion clavier d'Entrée/Espace — mais la solution native reste préférable.",
        explanation:
          "Un `<button>` natif apporte gratuitement le focus, l'activation clavier, le rôle pour les lecteurs d'écran et l'état désactivé. Recoder un bouton avec un `div` oblige à réimplémenter tous ces comportements, et ils sont presque toujours oubliés.",
        tags: ["accessibilité", "html"],
      },
      {
        id: "m322-e6",
        moduleId: "m322",
        type: "truefalse",
        difficulty: "moyen",
        title: "Le contraste 3:1 suffit-il ?",
        prompt:
          "Un contraste de 3:1 suffit toujours pour un texte courant de 14 px au niveau WCAG AA.",
        correct: false,
        hint: "La règle n'est pas la même pour un petit texte et pour un grand titre.",
        explanation:
          "Faux. Le niveau AA demande 4,5:1 pour le texte normal. Le seuil de 3:1 s'applique aux grands textes (environ 24 px, ou 18,66 px en gras) et aux éléments d'interface comme les bordures de champs ou les icônes. Un texte de 14 px doit donc atteindre 4,5:1.",
        tags: ["accessibilité", "contraste"],
      },
    ],
  },
  {
    id: "cie294",
    code: "CIE 294",
    title: "Réaliser le front-end d'une application Web interactive",
    tagline: "Donner vie à une interface : DOM, état et API.",
    year: 2,
    branch: "web",
    kind: "cie",
    periods: "40 périodes",
    description:
      "Une application web interactive ne se contente pas d'afficher du HTML : elle réagit aux actions, garde un état cohérent et dialogue avec un serveur. Ce module CIE rassemble les gestes du front-end moderne : manipuler le DOM, structurer le rendu et consommer une API sans surprises.",
    objectives: [
      "Manipuler le DOM et réagir aux événements, y compris sur des listes dynamiques.",
      "Organiser l'état d'une interface autour d'une source de vérité unique et d'un rendu prévisible.",
      "Consommer une API avec `fetch` et gérer les états chargement, vide, erreur et succès.",
      "Écrire des fonctions pures testables et éviter les pièges classiques : XSS, mutations et courses asynchrones.",
    ],
    lessons: [
      {
        id: "cie294-l1",
        title: "Le DOM et les événements : réagir aux actions",
        duration: 9,
        summary:
          "Comprendre l'arbre DOM, créer et modifier des éléments, puis écouter les actions de l'utilisateur sans casser la page.",
        blocks: [
          {
            type: "p",
            text: "Quand le navigateur lit une page HTML, il construit le DOM (Document Object Model) : un arbre d'objets qui représente chaque balise. JavaScript ne modifie pas le fichier HTML sur le disque, il modifie cet arbre vivant. `document.querySelector` sélectionne un élément, `createElement` en fabrique un nouveau, `textContent` change son texte et `append` l'ajoute à la page. Toute modification du DOM se reflète immédiatement à l'écran.",
          },
          {
            type: "code",
            lang: "javascript",
            title: "Ajouter une tâche à partir d'un formulaire",
            code: `const form = document.querySelector('#ajout');
const liste = document.querySelector('#taches');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // sans cela, le navigateur recharge la page
  const champ = form.elements['intitule'];
  const intitule = champ.value.trim();
  if (intitule === '') return;

  const item = document.createElement('li');
  item.textContent = intitule;      // du texte, jamais du HTML brut
  item.classList.add('tache');
  liste.append(item);

  champ.value = '';
  champ.focus();
});`,
          },
          {
            type: "list",
            items: [
              "`querySelector(selecteur)` : renvoie le premier élément qui correspond, ou `null`.",
              "`createElement('li')` puis `append(...)` : crée un nœud et l'insère dans l'arbre.",
              "`textContent` : lit ou remplace le texte d'un élément, sans interpréter de HTML.",
              "`classList.add`, `remove`, `toggle` : pilote les classes CSS sans réécrire l'attribut complet.",
              "`addEventListener('click', fonction)` : exécute une fonction à chaque événement de ce type.",
            ],
          },
          {
            type: "callout",
            variant: "key",
            title: "Événement = fait + écouteur + réaction",
            text: "Un clic, une saisie ou l'envoi d'un formulaire produit un événement. L'écouteur est la fonction attachée à cet événement ; il reçoit un objet `event` (cible, type, touches, etc.). Pour un formulaire ou un lien, appelle `event.preventDefault()` si tu veux gérer l'action en JavaScript sans rechargement ni navigation.",
          },
          {
            type: "p",
            text: "Quand une liste grandit ou est recréée, attacher un écouteur à chaque bouton devient fragile : les nouveaux éléments n'en ont pas. La délégation d'événements règle le problème : un seul écouteur sur le parent commun reçoit les clics de tous ses descendants, grâce à la remontée d'événements (bubbling). On identifie ensuite l'élément cliqué avec `event.target.closest('button.supprimer')`.",
          },
          {
            type: "code",
            lang: "javascript",
            title: "Délégation : un écouteur pour toute la liste",
            code: `liste.addEventListener('click', (event) => {
  const bouton = event.target.closest('button.supprimer');
  if (!bouton) return; // le clic n'était pas sur un bouton de suppression

  const tache = bouton.closest('li');
  if (tache) tache.remove();
});`,
          },
          {
            type: "table",
            headers: ["Besoin", "À éviter", "Bonne pratique"],
            rows: [
              ["Afficher le titre saisi par l'utilisateur", "`innerHTML = titre`", "`textContent = titre`"],
              ["Gérer l'envoi d'un formulaire", "Laisser le rechargement par défaut", "`event.preventDefault()` puis traiter les données"],
              ["Supprimer un élément de liste", "Masquer avec `display: none` sans toucher aux données", "Retirer l'état puis refaire le rendu ou `element.remove()`"],
              ["Activer un bouton après saisie", "Se fier au texte du DOM", "Lire la valeur dans l'état ou le champ"],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "`innerHTML` ouvre la porte à la XSS",
            text: "Insérer `element.innerHTML = entreeUtilisateur` permet à un utilisateur d'injecter du HTML et du JavaScript malveillant (faille XSS). Utilise `textContent` pour du texte et `createElement` pour construire des nœuds. De même, un champ de formulaire se lit avec `.value`, jamais avec `.textContent`.",
          },
        ],
        takeaways: [
          "Le DOM est un arbre vivant : on sélectionne, on crée, on insère et on modifie des nœuds.",
          "Un formulaire intercepté avec `preventDefault()` laisse JavaScript gérer la suite sans recharger la page.",
          "Délègue les événements au parent et utilise `textContent` plutôt que `innerHTML` pour les données utilisateur.",
        ],
      },
      {
        id: "cie294-l2",
        title: "État, rendu et composants : une seule source de vérité",
        duration: 9,
        summary:
          "Séparer les données de leur affichage, décrire un cycle de rendu simple et découper l'interface en fonctions pures.",
        blocks: [
          {
            type: "p",
            text: "L'état, c'est l'ensemble des données qui déterminent ce que l'utilisateur voit : la liste des tâches, le filtre actif, le cours ouvert, le texte de recherche. La règle d'or est d'avoir une seule source de vérité : l'état vit dans des variables JavaScript, et le DOM n'est qu'une projection de cet état. L'interface est une fonction de l'état : à état identique, rendu identique. Si l'information est écrite à la fois dans une variable et dans le DOM, les deux finissent par diverger.",
          },
          {
            type: "code",
            lang: "javascript",
            title: "Un état, une fonction de rendu",
            code: `const etat = {
  filtre: 'toutes',
  taches: [
    { id: 1, intitule: 'Réviser SQL', faite: true },
    { id: 2, intitule: 'Coder le filtre', faite: false },
  ],
};

function tachesVisibles(etat) {
  if (etat.filtre === 'a-faire') return etat.taches.filter((t) => !t.faite);
  if (etat.filtre === 'faites') return etat.taches.filter((t) => t.faite);
  return etat.taches;
}

function rendre(etat) {
  const liste = document.querySelector('#liste');
  liste.replaceChildren(); // on repart d'une liste vide
  for (const tache of tachesVisibles(etat)) {
    const li = document.createElement('li');
    li.textContent = tache.intitule;
    li.classList.toggle('faites', tache.faite);
    liste.append(li);
  }
  const restantes = etat.taches.filter((t) => !t.faite).length;
  document.querySelector('#compteur').textContent = restantes + ' restantes';
}

document.querySelector('#filtre').addEventListener('change', (event) => {
  etat.filtre = event.target.value; // 1. modifier l'état
  rendre(etat);                     // 2. redessiner à partir de l'état
});`,
          },
          {
            type: "callout",
            variant: "key",
            title: "Le cycle : événement → état → rendu",
            text: "Un événement utilisateur ne modifie jamais le DOM directement pour changer le sens de l'application. Il met d'abord à jour l'état, puis appelle la fonction de rendu. Le DOM est toujours recalculé à partir de l'état : c'est ce qui garantit que le compteur, la liste et le filtre restent cohérents.",
          },
          {
            type: "p",
            text: "Découper l'interface en composants consiste à regrouper une portion d'affichage avec son comportement et ses données : une carte de cours, un champ de recherche, une barre de progression. Un composant reçoit des données en entrée (les props) et peut gérer son propre état local. Les frameworks modernes (React, Vue, Angular, Svelte) automatisent le rendu, mais reposent sur les mêmes idées : état déclaratif, composants réutilisables, remontée des événements. En JavaScript vanilla, tu peux déjà appliquer ces principes avec des fonctions de rendu et des fonctions pures.",
          },
          {
            type: "code",
            lang: "javascript",
            title: "Des transformations pures, faciles à tester",
            code: `function filtrerTaches(taches, filtre) {
  if (filtre === 'a-faire') return taches.filter((t) => !t.faite);
  if (filtre === 'faites') return taches.filter((t) => t.faite);
  return taches;
}

function trierParPriorite(taches) {
  // sort() modifie le tableau : on travaille sur une copie
  return [...taches].sort((a, b) => b.priorite - a.priorite);
}

function ajouterTache(taches, intitule) {
  const id = Math.max(0, ...taches.map((t) => t.id)) + 1;
  return [...taches, { id, intitule, faite: false, priorite: 2 }];
}`,
          },
          {
            type: "list",
            items: [
              "État vide : expliquer ce qui apparaîtra ici et proposer une action utile.",
              "Chargement : afficher un indicateur et désactiver les actions en double.",
              "Erreur : message compréhensible, cause si possible, bouton Réessayer.",
              "Succès : afficher les données ; vérifier aussi le cas « succès mais liste vide ».",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Trois bugs classiques d'état",
            text: "1) Muter l'état directement (`etat.taches.push(...)`) puis oublier de rendre : l'écran ne bouge pas. 2) Dupliquer l'information (une liste et un compteur séparé) : ils divergent dès qu'un filtre s'applique. 3) Trier avec `etat.taches.sort(...)` : le tableau est trié en place et l'ordre d'origine est perdu. Copie avant de trier et rends après chaque changement d'état.",
          },
          {
            type: "table",
            headers: ["Symptôme", "Cause probable"],
            rows: [
              ["Le clic ne produit aucun effet", "Écouteur absent, mal ciblé, ou attaché avant la création de l'élément."],
              ["Le compteur et la liste ne concordent plus", "Deux sources de vérité ou rendu partiel."],
              ["Le filtre change mais l'affichage reste identique", "L'état est modifié sans appel à la fonction de rendu."],
              ["L'ordre d'origine des tâches a disparu après un tri", "`sort()` a été appelé directement sur le tableau d'état."],
            ],
          },
        ],
        takeaways: [
          "Une seule source de vérité : l'état vit en JavaScript, le DOM n'est qu'un rendu dérivé.",
          "Cycle à respecter : événement → mise à jour de l'état → rendu complet.",
          "Isole les transformations dans des fonctions pures qui copient les tableaux au lieu de les muter.",
        ],
      },
      {
        id: "cie294-l3",
        title: "Consommer une API avec fetch : asynchrone sans surprises",
        duration: 10,
        summary:
          "Charger des données depuis un serveur, vérifier la réponse, gérer les erreurs et empêcher les réponses obsolètes d'écraser les plus récentes.",
        blocks: [
          {
            type: "p",
            text: "La plupart des applications web interrogent une API : le front-end envoie une requête HTTP, le serveur répond en JSON. `fetch(url)` renvoie une promesse d'objet `Response`. Important : `fetch` ne rejette la promesse que si la requête n'a pas pu aboutir (DNS, réseau, CORS). Un serveur qui répond `404` ou `500` est une requête techniquement réussie : il faut donc vérifier `response.ok` avant de lire le corps avec `response.json()`.",
          },
          {
            type: "code",
            lang: "javascript",
            title: "Charger une liste avec un état complet",
            code: `const etat = { statut: 'chargement', cours: [], erreur: null };

async function chargerCours() {
  etat.statut = 'chargement';
  etat.erreur = null;
  rendre(etat);
  try {
    const reponse = await fetch('/api/cours');
    if (!reponse.ok) throw new Error('HTTP ' + reponse.status);
    const cours = await reponse.json();
    etat.cours = cours;
    etat.statut = cours.length === 0 ? 'vide' : 'succes';
  } catch (erreur) {
    etat.statut = 'erreur';
    etat.erreur = 'Impossible de charger les cours. Vérifie ta connexion.';
  }
  rendre(etat);
}`,
          },
          {
            type: "callout",
            variant: "warning",
            title: "`fetch` ne rejette pas sur 404",
            text: "Sans `if (!reponse.ok)`, un `404` ou un `500` finit dans ton code comme si tout allait bien, puis `response.json()` échoue ou renvoie une erreur affichée comme une liste. Vérifie toujours `reponse.ok`. Une erreur CORS, elle, signifie que le serveur n'autorise pas l'origine de la page : cela se règle côté serveur, pas en contournant le navigateur.",
          },
          {
            type: "table",
            headers: ["Situation", "Réaction côté front-end"],
            rows: [
              ["`200 OK` avec une liste non vide", "Passer à l'état succès et afficher les données."],
              ["`200 OK` avec une liste vide", "Passer à l'état vide avec un message et une action utile."],
              ["`400` ou `422`", "Afficher les erreurs de validation à côté des champs concernés."],
              ["`401`", "Proposer de se reconnecter ou rediriger vers la connexion."],
              ["`403`", "Afficher un message d'accès refusé, sans réessayer en boucle."],
              ["`500`, `502`, `503` ou erreur réseau", "Passer à l'état erreur et proposer un bouton Réessayer."],
            ],
          },
          {
            type: "p",
            text: "Deux recherches rapides créent une course : la réponse à la première requête peut arriver après la seconde et écraser un résultat plus récent. Pour éviter cela, on combine trois réflexes : temporiser la saisie avec un debounce (attendre quelques centaines de millisecondes après la dernière frappe), annuler la requête précédente avec `AbortController`, et ignorer toute réponse qui ne correspond pas au dernier appel lancé. L'état doit rester le reflet de la dernière intention de l'utilisateur.",
          },
          {
            type: "code",
            lang: "javascript",
            title: "Annuler l'ancienne requête et ignorer les réponses obsolètes",
            code: `let controleur = null;
let dernierAppel = 0;

async function rechercher(terme) {
  if (controleur) controleur.abort();
  controleur = new AbortController();
  const appel = ++dernierAppel;

  etat.statut = 'chargement';
  rendre(etat);

  try {
    const url = '/api/cours?q=' + encodeURIComponent(terme);
    const reponse = await fetch(url, { signal: controleur.signal });
    if (!reponse.ok) throw new Error('HTTP ' + reponse.status);
    const resultats = await reponse.json();

    if (appel !== dernierAppel) return; // une recherche plus récente est partie
    etat.cours = resultats;
    etat.statut = resultats.length > 0 ? 'succes' : 'vide';
  } catch (erreur) {
    if (erreur.name === 'AbortError') return; // annulation volontaire
    etat.statut = 'erreur';
    etat.erreur = 'La recherche a échoué.';
  }
  rendre(etat);
}`,
          },
          {
            type: "list",
            items: [
              "Afficher l'état chargement dès le début de la requête et bloquer les doubles envois.",
              "Vérifier `reponse.ok` avant de convertir la réponse en JSON.",
              "Séparer clairement les états `chargement`, `succes`, `vide` et `erreur` dans le rendu.",
              "Encoder les paramètres d'URL avec `encodeURIComponent` et limiter les données envoyées.",
              "Prévoir un bouton Réessayer qui relance simplement la dernière requête.",
            ],
          },
          {
            type: "callout",
            variant: "key",
            title: "Une machine à états simple",
            text: "Pour chaque chargement, l'interface se trouve dans un seul état à la fois : `chargement`, `succes`, `vide` ou `erreur`. Un rendu basé sur `etat.statut` empêche d'afficher simultanément un spinner, un ancien résultat et un message d'erreur. Ajoute un état initial neutre avant le premier appel si la page ne doit rien charger immédiatement.",
          },
        ],
        takeaways: [
          "`fetch` ne rejette pas sur les statuts 4xx/5xx : vérifie toujours `response.ok`.",
          "Le front-end gère quatre états distincts : chargement, succès, vide et erreur.",
          "Debounce, `AbortController` et vérification du dernier appel protègent contre les réponses obsolètes.",
        ],
      },
    ],
    flashcards: [
      {
        id: "cie294-f1",
        moduleId: "cie294",
        front: "Qu'est-ce que le DOM ?",
        back: "Le Document Object Model : un arbre d'objets construit par le navigateur à partir du HTML, que JavaScript peut lire et modifier pour changer la page en direct.",
      },
      {
        id: "cie294-f2",
        moduleId: "cie294",
        front: "Quel est l'intérêt de la délégation d'événements ?",
        back: "Attacher un seul écouteur à un parent commun au lieu d'un écouteur par enfant : cela fonctionne aussi pour les éléments ajoutés plus tard et consomme moins de ressources.",
      },
      {
        id: "cie294-f3",
        moduleId: "cie294",
        front: "Quel est le cycle événement → état → rendu ?",
        back: "Un événement utilisateur met à jour l'état (source de vérité unique), puis une fonction de rendu recalcule le DOM à partir de cet état. On ne modifie jamais le DOM pour contourner l'état.",
      },
      {
        id: "cie294-f4",
        moduleId: "cie294",
        front: "Pourquoi faut-il tester `response.ok` après `fetch` ?",
        back: "Parce que `fetch` ne rejette pas la promesse sur un statut HTTP 404 ou 500 : ces réponses sont considérées comme reçues. Sans `response.ok`, on traite une erreur comme un succès.",
      },
      {
        id: "cie294-f5",
        moduleId: "cie294",
        front: "Comment empêcher une réponse ancienne d'écraser un résultat plus récent ?",
        back: "En annulant la requête précédente avec `AbortController`, en temporisant la saisie (debounce) et en vérifiant qu'on traite bien la réponse du dernier appel lancé.",
      },
    ],
    exercises: [
      {
        id: "cie294-e1",
        moduleId: "cie294",
        type: "qcm",
        difficulty: "facile",
        title: "Sélectionner un élément",
        prompt: "Que renvoie `document.querySelector('.carte')` ?",
        options: [
          "Le premier élément de la page qui possède la classe `carte`, ou `null` s'il n'existe pas.",
          "Un tableau contenant tous les éléments de classe `carte`.",
          "Un nouvel élément `<carte>` créé dans le DOM.",
          "Le contenu texte de la première carte de la page.",
        ],
        correct: 0,
        hint: "`querySelectorAll` renvoie une liste ; `querySelector` en renvoie un seul.",
        explanation:
          "`querySelector` renvoie le premier élément correspondant au sélecteur CSS, ou `null`. Pour obtenir tous les éléments, on utilise `querySelectorAll`. `querySelector` ne crée aucun élément et ne renvoie pas le texte.",
        tags: ["dom", "javascript"],
      },
      {
        id: "cie294-e2",
        moduleId: "cie294",
        type: "fill",
        difficulty: "moyen",
        title: "Le cycle de l'interface",
        prompt: "Complète le cycle qui décrit le fonctionnement d'une interface bien structurée. Les accents ne sont pas obligatoires.",
        text: "Un clic déclenche un [[1]] ; son gestionnaire met à jour l'[[2]] ; puis une fonction de [[3]] recalcule le DOM à partir de cette donnée.",
        blanks: [
          { accept: ["événement", "evenement", "event"], width: 12 },
          { accept: ["état", "etat", "state"], width: 9 },
          { accept: ["rendu", "render", "affichage"], width: 10 },
        ],
        hint: "Le DOM n'est qu'une projection : il est recalculé après chaque changement de donnée.",
        explanation:
          "Un événement (par exemple un clic) est capté par un écouteur. Celui-ci met à jour l'état, la source de vérité. Enfin, la fonction de rendu reconstruit tout ou partie du DOM à partir de cet état. Modifier le DOM avant l'état casse la cohérence de l'interface.",
        tags: ["état", "rendu"],
      },
      {
        id: "cie294-e3",
        moduleId: "cie294",
        type: "code",
        language: "javascript",
        difficulty: "moyen",
        title: "Filtrer et trier des cours",
        prompt:
          "Écris `filtrerCours(cours, recherche)` qui renvoie les cours dont le titre contient `recherche`, sans tenir compte de la casse, triés par titre croissant (comparaison alphabétique insensible à la casse). La fonction ne doit pas modifier le tableau reçu.",
        hint: "Enchaîne `filter` puis `sort` sur le tableau filtré ; compare les titres en minuscules avec `<` et `>`.",
        starter: `function filtrerCours(cours, recherche) {
  // À compléter
  return [];
}`,
        functionName: "filtrerCours",
        tests: [
          {
            label: "Liste complète triée par titre",
            args: [
              [
                { id: 1, titre: "JavaScript", duree: 8 },
                { id: 2, titre: "HTML & CSS", duree: 6 },
                { id: 3, titre: "API REST", duree: 7 },
                { id: 4, titre: "Python", duree: 9 },
              ],
              "",
            ],
            expected: [
              { id: 3, titre: "API REST", duree: 7 },
              { id: 2, titre: "HTML & CSS", duree: 6 },
              { id: 1, titre: "JavaScript", duree: 8 },
              { id: 4, titre: "Python", duree: 9 },
            ],
          },
          {
            label: "Recherche sans tenir compte de la casse",
            args: [
              [
                { id: 1, titre: "JavaScript", duree: 8 },
                { id: 2, titre: "HTML & CSS", duree: 6 },
                { id: 3, titre: "API REST", duree: 7 },
                { id: 4, titre: "Python", duree: 9 },
              ],
              "JAVA",
            ],
            expected: [{ id: 1, titre: "JavaScript", duree: 8 }],
          },
          {
            label: "Aucun résultat",
            args: [
              [
                { id: 1, titre: "JavaScript", duree: 8 },
                { id: 2, titre: "HTML & CSS", duree: 6 },
                { id: 3, titre: "API REST", duree: 7 },
                { id: 4, titre: "Python", duree: 9 },
              ],
              "docker",
            ],
            expected: [],
          },
          {
            label: "Recherche partielle",
            args: [
              [
                { id: 1, titre: "JavaScript", duree: 8 },
                { id: 2, titre: "HTML & CSS", duree: 6 },
                { id: 3, titre: "API REST", duree: 7 },
                { id: 4, titre: "Python", duree: 9 },
              ],
              "ml",
            ],
            expected: [
              { id: 2, titre: "HTML & CSS", duree: 6 },
            ],
          },
        ],
        solution: `function filtrerCours(cours, recherche) {
  const terme = recherche.trim().toLowerCase();
  return cours
    .filter((c) => c.titre.toLowerCase().includes(terme))
    .sort((a, b) => {
      const ta = a.titre.toLowerCase();
      const tb = b.titre.toLowerCase();
      return ta < tb ? -1 : ta > tb ? 1 : 0;
    });
}`,
        explanation:
          "On normalise la recherche avec `trim().toLowerCase()`, on filtre avec `includes`, puis on trie le nouveau tableau avec un comparateur qui compare les titres en minuscules. Attention : `sort` trie en place ; l'appeler sur le tableau filtré est sans danger pour le tableau d'origine, car `filter` a déjà créé une copie. Un tri directement sur `cours` aurait modifié l'entrée.",
        tags: ["javascript", "fonction pure", "tableaux"],
      },
      {
        id: "cie294-e4",
        moduleId: "cie294",
        type: "debug",
        difficulty: "moyen",
        title: "La recherche reste vide",
        prompt:
          "Ce formulaire de recherche ne plante pas, mais la fonction reçoit toujours une chaîne vide. Clique sur la ligne fautive.",
        lang: "javascript",
        code: `const form = document.querySelector('#recherche');
const champ = document.querySelector('#champ');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const resultats = filtrerCours(champ.textContent);
  afficher(resultats);
});`,
        buggyLine: 6,
        fixedCode: `const form = document.querySelector('#recherche');
const champ = document.querySelector('#champ');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const resultats = filtrerCours(champ.value);
  afficher(resultats);
});`,
        hint: "Pour un champ de formulaire, la valeur saisie ne se lit pas de la même façon que le texte d'un paragraphe.",
        explanation:
          "Ligne 6 : `champ` est un élément de formulaire (`<input>`). Sa valeur saisie se lit avec `.value`. `.textContent` renvoie le contenu texte initial de la balise, ici une chaîne vide. La ligne 5 (`event.preventDefault()`) est correcte : elle empêche le rechargement de la page.",
        tags: ["javascript", "dom", "débogage"],
      },
      {
        id: "cie294-e5",
        moduleId: "cie294",
        type: "order",
        difficulty: "moyen",
        title: "Charger des cours depuis l'API",
        prompt:
          "Range dans l'ordre les étapes d'un chargement de cours réussi, depuis le clic de l'utilisateur jusqu'à l'affichage.",
        items: [
          "Afficher l'état « chargement » et désactiver le bouton pour éviter un double appel.",
          "Appeler `fetch('/api/cours')` et attendre la réponse.",
          "Vérifier `response.ok` et lever une erreur si le statut est 4xx ou 5xx.",
          "Convertir le corps de la réponse avec `response.json()`.",
          "Mettre à jour l'état avec les cours reçus et appeler la fonction de rendu.",
          "En cas d'erreur, passer à l'état erreur, afficher un message et proposer de réessayer.",
        ],
        hint: "On vérifie le statut avant de convertir le corps en JSON.",
        explanation:
          "Le chargement commence par l'état visuel, puis la requête part. On contrôle `response.ok` avant `response.json()`, car le corps peut ne pas être du JSON valide en cas d'erreur serveur. Ensuite seulement on met à jour l'état et on rend. Le dernier élément décrit la branche d'échec, qui remplace les étapes 4 à 5 quand quelque chose se passe mal.",
        tags: ["fetch", "asynchrone"],
      },
      {
        id: "cie294-e6",
        moduleId: "cie294",
        type: "multi",
        difficulty: "difficile",
        title: "Gérer les recherches qui se chevauchent",
        prompt:
          "L'utilisateur tape vite : plusieurs requêtes de recherche partent en même temps. Quelles pratiques empêchent une réponse ancienne d'écraser un résultat plus récent ? Coche toutes les bonnes réponses.",
        options: [
          "Annuler la requête précédente avec un `AbortController`.",
          "Ignorer la réponse si un appel plus récent a été lancé entre-temps.",
          "Temporiser la saisie avec un debounce pour limiter le nombre de requêtes.",
          "Supposer que les réponses arrivent toujours dans l'ordre d'envoi.",
          "Écrire chaque réponse dans une variable globale sans vérifier son origine.",
        ],
        correct: [0, 1, 2],
        hint: "Le réseau ne garantit aucun ordre d'arrivée entre deux requêtes indépendantes.",
        explanation:
          "Annuler l'ancienne requête, vérifier un identifiant d'appel et temporiser la saisie sont trois protections complémentaires. Supposer que les réponses arrivent dans l'ordre est faux : une requête lente peut revenir après une rapide. Écraser une variable sans contrôle reproduit exactement le bug d'affichage obsolète.",
        tags: ["asynchrone", "fetch"],
      },
      {
        id: "cie294-e7",
        moduleId: "cie294",
        type: "open",
        difficulty: "difficile",
        title: "Pourquoi « Aucun résultat » pendant le chargement ?",
        prompt:
          "Un écran affiche « Aucun résultat » dès l'ouverture, puis « Erreur réseau » lorsque l'API répond `200` avec une liste vide. Explique les causes probables et comment structurer les états pour corriger le problème.",
        hint: "Distingue l'état initial, le chargement, le succès avec liste vide et l'erreur.",
        modelAnswer:
          "Cause 1 : l'état initial est probablement `cours: []` et le rendu confond « liste vide » et « pas encore chargé ». Il faut un état explicite `chargement` (ou un booléen `charge`) avant le premier appel.\nCause 2 : le code traite toute liste vide comme une erreur, ou inverse la condition dans le rendu. Une réponse `200` avec `[]` est un succès : c'est l'état `vide`, pas l'état `erreur`.\nStructure conseillée : un seul champ `statut` parmi `'inactif' | 'chargement' | 'succes' | 'vide' | 'erreur'`, plus `cours` et `erreur`. Après `fetch`, vérifier `reponse.ok`, lire le JSON, puis faire `statut = cours.length > 0 ? 'succes' : 'vide'`. Le rendu teste les états dans l'ordre : erreur → chargement → vide → succès. Un message « Aucun résultat » n'apparaît donc qu'après une réponse réussie avec une liste vide ; une erreur réseau affiche un message d'erreur et un bouton Réessayer.",
        explanation:
          "Le bug vient d'un mélange entre « donnée absente car pas encore chargée », « donnée vide après un chargement réussi » et « échec du chargement ». Un état discriminé (un seul statut à la fois) rend ces cas mutuellement exclusifs et supprime les messages contradictoires.",
        tags: ["fetch", "états", "architecture"],
      },
    ],
  },
  {
    id: "cie295",
    code: "CIE 295",
    title: "Réaliser le back-end pour des applications",
    tagline: "Des routes, des données et des règles : le serveur qui fait tourner l'application.",
    year: 2,
    branch: "web",
    kind: "cie",
    periods: "40 périodes",
    description:
      "Le back-end reçoit les requêtes, applique les règles métier, lit et écrit en base de données, puis renvoie des réponses HTTP claires. Ce module CIE couvre les routes REST, la validation, l'architecture en couches et la protection d'une API.",
    objectives: [
      "Concevoir des routes REST cohérentes avec les méthodes HTTP et les bons codes de statut.",
      "Valider les entrées et organiser le code en couches : contrôleur, service, dépôt de données.",
      "Écrire des requêtes préparées et ne jamais faire confiance aux données venant du client.",
      "Protéger une API : mots de passe hachés, authentification, rôles et contrôle d'accès côté serveur.",
    ],
    lessons: [
      {
        id: "cie295-l1",
        title: "HTTP, routes et API REST : le contrat du serveur",
        duration: 9,
        summary:
          "Parler le langage du web côté serveur : méthodes, URL, corps JSON et codes de statut forment un contrat clair pour le front-end.",
        blocks: [
          {
            type: "p",
            text: "Dans une application web, le client (navigateur ou application mobile) envoie une requête HTTP et le serveur renvoie une réponse. Une requête contient une méthode, une URL, des en-têtes et parfois un corps ; une réponse contient un code de statut, des en-têtes et souvent un corps JSON. Une API REST expose des ressources (cours, utilisateurs, commandes) que l'on manipule avec les méthodes HTTP standard, sans état de session caché côté serveur entre deux requêtes.",
          },
          {
            type: "code",
            lang: "http",
            title: "Créer un cours : requête et réponse",
            code: `POST /api/cours HTTP/1.1
Host: api.exemple.ch
Content-Type: application/json

{"titre": "Bases de SQL", "duree": 6}

HTTP/1.1 201 Created
Content-Type: application/json
Location: /api/cours/42

{"id": 42, "titre": "Bases de SQL", "duree": 6}`,
          },
          {
            type: "table",
            headers: ["Méthode", "Rôle", "Exemple"],
            rows: [
              ["`GET`", "Lire une collection ou une ressource. Idempotent, sans effet de bord.", "`GET /api/cours`"],
              ["`POST`", "Créer une ressource dans une collection. Non idempotent.", "`POST /api/cours`"],
              ["`PUT`", "Remplacer entièrement une ressource existante. Idempotent.", "`PUT /api/cours/12`"],
              ["`PATCH`", "Modifier partiellement une ressource.", "`PATCH /api/cours/12`"],
              ["`DELETE`", "Supprimer une ressource. Idempotent.", "`DELETE /api/cours/12`"],
            ],
          },
          {
            type: "code",
            lang: "javascript",
            title: "Routes Express pour la ressource « cours »",
            code: `const express = require('express');
const app = express();
app.use(express.json());

let cours = [{ id: 1, titre: 'Bases de SQL', duree: 6 }];

app.get('/api/cours', (req, res) => {
  res.json(cours);
});

app.get('/api/cours/:id', (req, res) => {
  const coursTrouve = cours.find((c) => c.id === Number(req.params.id));
  if (!coursTrouve) return res.status(404).json({ erreur: 'Cours introuvable' });
  res.json(coursTrouve);
});

app.post('/api/cours', (req, res) => {
  const { titre, duree } = req.body;
  if (!titre || !Number.isInteger(duree) || duree <= 0) {
    return res.status(400).json({ erreur: 'Données invalides' });
  }
  const nouveau = { id: cours.length + 1, titre, duree };
  cours.push(nouveau);
  res.status(201).location('/api/cours/' + nouveau.id).json(nouveau);
});`,
          },
          {
            type: "list",
            items: [
              "`200 OK` : requête réussie avec un corps (lecture, modification).",
              "`201 Created` : ressource créée, souvent avec l'en-tête `Location`.",
              "`204 No Content` : succès sans corps, typique après un `DELETE`.",
              "`400 Bad Request` ou `422 Unprocessable Entity` : entrées invalides.",
              "`401 Unauthorized` : l'utilisateur n'est pas authentifié (identité inconnue).",
              "`403 Forbidden` : l'utilisateur est authentifié mais n'a pas le droit.",
              "`404 Not Found` : ressource inexistante ; `409 Conflict` : conflit (doublon).",
              "`500 Internal Server Error` : erreur inattendue côté serveur.",
            ],
          },
          {
            type: "callout",
            variant: "key",
            title: "Une API est un contrat",
            text: "Le front-end et le back-end se mettent d'accord sur l'URL, la méthode, le format des données, les codes de statut et la forme des erreurs. Documente ce contrat (OpenAPI, fichier README, collection de requêtes) : il permet de développer les deux côtés en parallèle et de tester sans deviner.",
          },
          {
            type: "p",
            text: "Quelques règles de nommage rendent une API prévisible : des noms de ressources au pluriel (`/api/cours`, `/api/utilisateurs`), pas de verbe dans l'URL (`/api/getCours` est à éviter), des sous-ressources limitées (`/api/cours/12/lecons`), et des filtres, tris ou paginations passés en paramètres de requête (`?page=2&tri=titre&genre=web`). Une opération est idempotente si la répéter produit le même résultat final : `GET`, `PUT` et `DELETE` le sont ; `POST` ne l'est pas, car deux appels créent deux ressources.",
          },
          {
            type: "callout",
            variant: "warning",
            title: "Ne pas mentir sur le statut",
            text: "Répondre `200 OK` avec un corps `{ success: false }` pour signaler une erreur est une mauvaise pratique : les clients, les proxys et les outils de supervision ne voient pas l'échec. Utilise le code HTTP adapté (400, 404, 409, 500...) et un corps d'erreur cohérent, par exemple `{ erreur: 'Cours introuvable' }`. Ne renvoie jamais la pile d'appels technique au client.",
          },
        ],
        takeaways: [
          "REST = ressources au pluriel + méthodes HTTP + statuts significatifs + représentations JSON.",
          "GET, PUT et DELETE sont idempotents ; POST crée une nouvelle ressource à chaque appel.",
          "Un code de statut honnête (201, 400, 404, 500) fait partie du contrat de l'API.",
        ],
      },
      {
        id: "cie295-l2",
        title: "Validation, persistance et architecture : la logique au bon endroit",
        duration: 10,
        summary:
          "Valider les entrées à la frontière, isoler les règles métier dans des services et protéger l'accès aux données avec des requêtes préparées.",
        blocks: [
          {
            type: "p",
            text: "Tout ce qui vient du client est potentiellement faux ou malveillant : champs manquants, mauvais type, texte trop long, identifiant inexistant, valeur hors limites. Le serveur doit donc valider chaque entrée à la frontière de l'application : présence, type, format, longueur, cohérence métier. En cas d'échec, il répond `400` avec un message qui aide le client à corriger, sans jamais faire confiance à une validation faite uniquement dans le navigateur (elle se contourne facilement).",
          },
          {
            type: "code",
            lang: "javascript",
            title: "Une route mince qui délègue au service",
            code: `app.post('/api/cours', async (req, res) => {
  const { titre, duree } = req.body ?? {};

  if (typeof titre !== 'string' || titre.trim().length < 3) {
    return res.status(400).json({ erreur: 'Le titre doit faire au moins 3 caractères.' });
  }
  if (!Number.isInteger(duree) || duree <= 0) {
    return res.status(400).json({ erreur: 'La durée doit être un entier positif.' });
  }

  try {
    const cours = await coursService.creer({ titre: titre.trim(), duree });
    res.status(201).location('/api/cours/' + cours.id).json(cours);
  } catch (erreur) {
    if (erreur.code === 'TITRE_DEJA_PRIS') {
      return res.status(409).json({ erreur: 'Un cours porte déjà ce titre.' });
    }
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur interne, réessaie plus tard.' });
  }
});`,
          },
          {
            type: "table",
            headers: ["Couche", "Rôle", "Exemple"],
            rows: [
              ["Route / contrôleur", "Traduit HTTP : lit la requête, appelle le service, choisit le statut et le format de réponse.", "`POST /api/cours` vérifie les types puis appelle `coursService.creer`."],
              ["Service (métier)", "Applique les règles de l'application, indépendamment de HTTP et de la base.", "Refuser un titre déjà utilisé, calculer un prix, vérifier un droit."],
              ["Dépôt (repository)", "Accède aux données : requêtes SQL ou ORM, mapping des lignes en objets.", "`coursRepo.creer()`, `coursRepo.findByTitre()`."],
              ["Modèle", "Décrit la structure et les invariants d'une donnée.", "Un cours possède un titre, une durée positive, un auteur."],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Les fautes qui coûtent cher",
            text: "Ne concatène jamais une entrée utilisateur dans une requête SQL (`'SELECT ... WHERE id = ' + req.params.id`) : c'est une injection SQL. Utilise des requêtes préparées avec des paramètres. Ne renvoie jamais la pile d'erreur ni les détails internes au client. Et ne stocke jamais un mot de passe en clair : on le hache avec un sel avant de l'enregistrer.",
          },
          {
            type: "p",
            text: "Le dépôt de données centralise les requêtes. Avec une base relationnelle, on utilise des requêtes préparées : la requête et ses valeurs sont envoyées séparément au moteur, qui traite les valeurs comme de simples données et non comme du code SQL. L'injection `' OR 1=1 --` devient alors une chaîne ordinaire, sans effet sur la structure de la requête. Ce découpage facilite aussi les tests : on peut remplacer le dépôt par un faux en mémoire pour tester le service sans base de données.",
          },
          {
            type: "code",
            lang: "javascript",
            title: "Requête préparée et règle métier dans le service",
            code: `// coursRepo.js — accès aux données
async function trouverParTitre(db, titre) {
  const resultat = await db.query(
    'SELECT id, titre, duree FROM cours WHERE titre = ?',
    [titre]
  );
  return resultat.rows[0] ?? null;
}

// coursService.js — règle métier
async function creer(db, donnees) {
  const existant = await trouverParTitre(db, donnees.titre);
  if (existant) {
    const erreur = new Error('Titre déjà utilisé');
    erreur.code = 'TITRE_DEJA_PRIS';
    throw erreur;
  }
  const { rows } = await db.query(
    'INSERT INTO cours (titre, duree) VALUES (?, ?) RETURNING id, titre, duree',
    [donnees.titre, donnees.duree]
  );
  return rows[0];
}`,
          },
          {
            type: "list",
            items: [
              "Champ obligatoire manquant ou vide (`titre` absent, `titre: '   '`).",
              "Mauvais type ou valeur limite (`duree: '6'`, `duree: 0`, `duree: 3.5`).",
              "Valeur trop longue ou format invalide (email sans `@`, texte de 10 000 caractères).",
              "Doublon ou conflit métier (titre déjà utilisé, place déjà réservée).",
              "Sollicitation malveillante (injection SQL, identifiant d'une autre organisation).",
            ],
          },
          {
            type: "callout",
            variant: "key",
            title: "Contrôleur mince, service testable, dépôt remplaçable",
            text: "Le contrôleur ne devrait contenir ni règle métier complexe, ni SQL. Le service ne devrait pas connaître `req` ou `res`. Le dépôt ne devrait pas décider des codes HTTP. Cette séparation permet de tester les règles seules, de changer de base de données sans réécrire l'application et de comprendre rapidement où se trouve chaque responsabilité.",
          },
        ],
        takeaways: [
          "Valide toutes les entrées côté serveur à la frontière : type, longueur, format et règles métier.",
          "Sépare contrôleur (HTTP), service (métier) et dépôt (données) pour un code testable et lisible.",
          "Utilise systématiquement des requêtes préparées avec paramètres contre les injections SQL.",
        ],
      },
      {
        id: "cie295-l3",
        title: "Authentification, sessions et permissions : protéger l'API",
        duration: 10,
        summary:
          "Identifier les utilisateurs, stocker les mots de passe sans les exposer et vérifier chaque droit côté serveur, requête après requête.",
        blocks: [
          {
            type: "p",
            text: "Deux questions différentes se cachent derrière la sécurité d'une API. L'authentification répond à « qui es-tu ? » : elle vérifie l'identité, par exemple avec un email et un mot de passe, puis délivre un cookie de session ou un jeton. L'autorisation répond à « as-tu le droit de faire cela ? » : elle contrôle les permissions d'un utilisateur authentifié sur une ressource précise. Un utilisateur connecté n'est pas automatiquement administrateur, et un utilisateur ne doit pas pouvoir lire la commande d'un autre.",
          },
          {
            type: "list",
            items: [
              "Hacher les mots de passe avec un algorithme lent et salé (Argon2id, bcrypt ou scrypt) ; chaque mot de passe a son propre sel.",
              "Ne jamais stocker un mot de passe en clair ni avec un chiffrement réversible ; ne jamais l'écrire dans les logs.",
              "Vérifier un mot de passe avec la fonction de vérification du hachage, jamais par une comparaison maison.",
              "Préférer une longue phrase de passe à des règles de composition compliquées, et limiter les tentatives de connexion.",
              "Réinitialiser un mot de passe avec un jeton aléatoire à durée de vie courte, à usage unique.",
            ],
          },
          {
            type: "table",
            headers: ["Aspect", "Session par cookie", "Jeton JWT"],
            rows: [
              ["Stockage", "Cookie `HttpOnly`, `Secure`, `SameSite` ; identifiant de session côté serveur.", "Jeton signé, envoyé dans l'en-tête `Authorization: Bearer ...`."],
              ["État serveur", "La session est stockée côté serveur (mémoire ou base).", "Sans état : le serveur vérifie la signature et les claims."],
              ["Révocation", "Immédiate : on supprime la session.", "Difficile avant expiration : prévoir une liste noire ou des jetons courts."],
              ["Risque principal", "CSRF si `SameSite` est mal configuré ; XSS peut agir avec le cookie.", "Vol du jeton par XSS ; ne jamais y mettre de secret."],
              ["Usage typique", "Application web classique rendue côté serveur.", "API consommée par un front-end séparé ou une application mobile."],
            ],
          },
          {
            type: "code",
            lang: "javascript",
            title: "Vérifier l'authentification puis le rôle",
            code: `function exigerAuth(req, res, next) {
  const entete = req.headers.authorization ?? '';
  const jeton = entete.startsWith('Bearer ') ? entete.slice(7) : null;
  if (!jeton) return res.status(401).json({ erreur: 'Authentification requise' });

  try {
    req.utilisateur = verifierJeton(jeton); // vérifie signature ET expiration
    next();
  } catch (erreur) {
    res.status(401).json({ erreur: 'Jeton invalide ou expiré' });
  }
}

function exigerRole(role) {
  return (req, res, next) => {
    if (!req.utilisateur) return res.status(401).json({ erreur: 'Authentification requise' });
    if (req.utilisateur.role !== role) return res.status(403).json({ erreur: 'Accès refusé' });
    next();
  };
}

app.delete('/api/cours/:id', exigerAuth, exigerRole('admin'), supprimerCours);`,
          },
          {
            type: "callout",
            variant: "key",
            title: "Le serveur décide, toujours",
            text: "Masquer un bouton dans l'interface améliore l'expérience, mais ne protège rien : n'importe qui peut appeler l'API directement avec un outil comme `curl`. Chaque route sensible vérifie donc l'identité et le droit côté serveur. Applique le principe du moindre privilège : un utilisateur ne reçoit que les droits nécessaires à sa tâche, et une ressource n'est accessible qu'à son propriétaire ou à un rôle autorisé.",
          },
          {
            type: "callout",
            variant: "warning",
            title: "Erreurs de sécurité fréquentes",
            text: "Mettre une clé secrète, un mot de passe ou une donnée sensible dans le contenu d'un JWT : il est seulement signé, donc lisible par quiconque. Stocker un jeton dans `localStorage` sans protection contre la XSS. Autoriser toutes les origines CORS (`*`) avec des cookies. Journaliser des jetons ou des mots de passe. Renvoyer des messages détaillés qui permettent de deviner quels emails existent.",
          },
          {
            type: "list",
            items: [
              "Servir l'API uniquement en HTTPS et rediriger HTTP vers HTTPS.",
              "Cookie de session : `HttpOnly`, `Secure`, `SameSite=Lax` ou `Strict`, chemin et durée de vie limités.",
              "JWT : durée de vie courte, algorithme vérifié explicitement, rafraîchissement maîtrisé, aucun secret dans les claims.",
              "Répondre `401` quand l'identité manque, `403` quand le droit manque, et un message générique en cas d'échec de connexion.",
              "Limiter le nombre de tentatives de connexion et journaliser les événements de sécurité sans données sensibles.",
            ],
          },
          {
            type: "callout",
            variant: "info",
            title: "En une phrase",
            text: "Le front-end propose, le back-end décide : il valide les données, vérifie l'identité, contrôle les droits et ne révèle que ce qui est nécessaire. Une route protégée l'est par un contrôle serveur exécuté à chaque requête, pas par la confiance accordée à l'interface.",
          },
        ],
        takeaways: [
          "Authentification = identité vérifiée (401 sinon) ; autorisation = droit vérifié (403 sinon).",
          "Les mots de passe sont hachés avec sel (Argon2id ou bcrypt), jamais stockés en clair ni chiffrés de façon réversible.",
          "Chaque route sensible contrôle identité et rôle côté serveur ; masquer un bouton n'est pas une sécurité.",
        ],
      },
    ],
    flashcards: [
      {
        id: "cie295-f1",
        moduleId: "cie295",
        front: "Quelles sont les quatre propriétés attendues d'une API REST bien conçue ?",
        back: "Des ressources nommées au pluriel dans l'URL, des méthodes HTTP porteuses de sens (GET, POST, PUT, DELETE), des codes de statut honnêtes et des représentations JSON cohérentes.",
      },
      {
        id: "cie295-f2",
        moduleId: "cie295",
        front: "Pourquoi POST n'est-il pas idempotent, contrairement à PUT et DELETE ?",
        back: "Parce que chaque appel POST crée en général une nouvelle ressource : deux envois identiques produisent deux créations. Rejouer un PUT ou un DELETE aboutit au même état final.",
      },
      {
        id: "cie295-f3",
        moduleId: "cie295",
        front: "Quelle différence entre les statuts HTTP 401 et 403 ?",
        back: "401 Unauthorized signifie que l'identité manque ou est invalide (il faut s'authentifier). 403 Forbidden signifie que l'identité est reconnue mais que l'utilisateur n'a pas le droit d'effectuer cette action.",
      },
      {
        id: "cie295-f4",
        moduleId: "cie295",
        front: "Quel est le rôle du contrôleur, du service et du dépôt dans une API en couches ?",
        back: "Le contrôleur traduit HTTP (lit la requête, choisit le statut et la réponse). Le service porte les règles métier. Le dépôt accède aux données. Chacun reste à sa place pour être testable et lisible.",
      },
      {
        id: "cie295-f5",
        moduleId: "cie295",
        front: "Pourquoi une requête préparée protège-t-elle de l'injection SQL ?",
        back: "Parce que la requête et ses valeurs sont envoyées séparément au moteur : les valeurs sont traitées comme de simples données, jamais comme du code SQL, même si elles contiennent des guillemets ou « OR 1=1 ».",
      },
    ],
    exercises: [
      {
        id: "cie295-e1",
        moduleId: "cie295",
        type: "qcm",
        difficulty: "facile",
        title: "Un POST rejoué après un timeout",
        prompt:
          "Un client envoie `POST /api/cours` pour créer un cours. Le serveur crée bien le cours, mais la réponse se perd et le client expire. Le client renvoie alors exactement la même requête. Que se passe-t-il en général ?",
        options: [
          "Le second appel est sans effet : POST est idempotent, le serveur reconnaît automatiquement le doublon.",
          "Un deuxième cours est créé, car POST n'est pas idempotent : rejouer la requête peut dupliquer la ressource.",
          "Le serveur répond toujours 404 au second appel puisque la ressource existe déjà.",
          "Le serveur transforme automatiquement le second POST en PUT.",
        ],
        correct: 1,
        hint: "Idempotent signifie que rejouer la même requête laisse l'état final identique.",
        explanation:
          "POST crée une nouvelle ressource à chaque appel : sans clé d'idempotence côté serveur, un renvoi après timeout crée un doublon. GET, PUT et DELETE sont idempotents. Pour rendre un POST sûr face aux reprises réseau, on peut prévoir une clé d'idempotence envoyée par le client et mémorisée par le serveur.",
        tags: ["rest", "http", "idempotence"],
      },
      {
        id: "cie295-e2",
        moduleId: "cie295",
        type: "truefalse",
        difficulty: "moyen",
        title: "Toujours répondre 200 ?",
        prompt:
          "Pour simplifier le front-end, une API peut répondre `200 OK` avec `{ success: false, erreur: 'Cours introuvable' }` lorsqu'une ressource n'existe pas : c'est une pratique recommandée.",
        correct: false,
        hint: "Les clients HTTP, les caches, les proxys et la supervision lisent d'abord le code de statut.",
        explanation:
          "Faux. Un échec doit être visible dans le code de statut : 404 pour une ressource introuvable, 400 pour une requête invalide, 409 pour un conflit, 500 pour une erreur serveur. Répondre 200 avec un champ d'erreur masque l'échec aux outils standards et oblige chaque client à réinventer sa propre logique d'erreur.",
        tags: ["http", "statuts", "api"],
      },
      {
        id: "cie295-e3",
        moduleId: "cie295",
        type: "order",
        difficulty: "moyen",
        title: "Le trajet d'une requête de création",
        prompt:
          "Remets dans l'ordre les étapes du traitement d'une requête `POST /api/cours` par une API en couches.",
        items: [
          "Le client envoie `POST /api/cours` avec un corps JSON contenant le titre et la durée.",
          "Le middleware d'authentification vérifie le jeton et attache l'utilisateur à la requête.",
          "Le contrôleur valide les champs reçus (types, longueur, valeurs autorisées).",
          "Le service applique la règle métier et vérifie que le titre n'existe pas déjà.",
          "Le dépôt exécute une requête préparée pour insérer la ligne et renvoie l'enregistrement créé.",
          "Le contrôleur répond `201 Created` avec l'en-tête `Location` et l'objet créé.",
        ],
        hint: "HTTP entre par le contrôleur, les règles métier vivent dans le service, et seule la dernière étape touche la base de données.",
        explanation:
          "La requête traverse les couches dans l'ordre : middleware d'authentification, contrôleur (validation et traduction HTTP), service (règles métier), dépôt (accès aux données), puis retour au contrôleur qui choisit le statut 201 et le format de la réponse. Si une étape échoue, elle renvoie immédiatement le statut adapté (401, 400, 409, 500).",
        tags: ["architecture", "rest", "requête"],
      },
      {
        id: "cie295-e4",
        moduleId: "cie295",
        type: "fill",
        difficulty: "facile",
        title: "Les réflexes du serveur",
        prompt:
          "Complète les trois règles de base d'un back-end fiable. Les accents ne sont pas obligatoires.",
        text:
          "Toute donnée venant du client doit être [[1]] côté serveur. Pour éviter une injection SQL, on utilise une requête [[2]] avec des [[3]] plutôt que de concaténer les valeurs dans la chaîne SQL.",
        blanks: [
          { accept: ["validée", "validee", "validées", "validees", "controlée", "contrôlée", "verifiée", "vérifiée"], width: 12 },
          { accept: ["préparée", "preparee", "paramétrée", "parametree"], width: 12 },
          { accept: ["paramètres", "parametres", "marqueurs", "?"], width: 12 },
        ],
        bank: ["validée", "préparée", "paramètres", "concaténée", "ignorée", "cachée"],
        hint: "La validation navigateur se contourne : le serveur refait toujours le contrôle.",
        explanation:
          "Le serveur valide systématiquement les entrées (type, longueur, format, règles métier). Pour les requêtes SQL, il utilise une requête préparée avec des paramètres (souvent notés `?`) : la valeur est envoyée séparément du texte SQL, ce qui neutralise l'injection.",
        tags: ["validation", "sql", "sécurité"],
      },
      {
        id: "cie295-e5",
        moduleId: "cie295",
        type: "debug",
        difficulty: "moyen",
        title: "La requête qui concatène",
        prompt:
          "Ce gestionnaire de route Express contient une faille de sécurité. Clique sur la ligne fautive.",
        lang: "javascript",
        code: `app.get('/api/cours/:id', async (req, res) => {
  const id = req.params.id;
  const { rows } = await db.query(
    "SELECT id, titre FROM cours WHERE id = " + id
  );
  if (rows.length === 0) {
    return res.status(404).json({ erreur: 'Cours introuvable' });
  }
  res.json(rows[0]);
});`,
        buggyLine: 4,
        fixedCode: `app.get('/api/cours/:id', async (req, res) => {
  const id = req.params.id;
  const { rows } = await db.query(
    'SELECT id, titre FROM cours WHERE id = ?',
    [id]
  );
  if (rows.length === 0) {
    return res.status(404).json({ erreur: 'Cours introuvable' });
  }
  res.json(rows[0]);
});`,
        hint: "Une valeur venue de l'URL ne doit jamais être collée directement dans le texte d'une requête SQL.",
        explanation:
          "Ligne 4 : `id` vient de l'URL et est concaténé dans la chaîne SQL. Un appel comme `/api/cours/1 OR 1=1` modifierait la requête et exposerait tous les cours (injection SQL). La correction utilise une requête préparée : `db.query('SELECT id, titre FROM cours WHERE id = ?', [id])`. La valeur est transmise séparément et reste une simple donnée. Le reste du code est correct : le statut 404 est adapté lorsque la ressource n'existe pas.",
        tags: ["sécurité", "sql", "débogage"],
      },
      {
        id: "cie295-e6",
        moduleId: "cie295",
        type: "code",
        language: "javascript",
        difficulty: "moyen",
        title: "Valider une inscription côté serveur",
        prompt:
          "Écris `validerInscription(donnees)` qui renvoie `true` si l'objet contient un email et un mot de passe valides, sinon `false`. Règles : l'email est une chaîne ; les espaces en début et en fin sont ignorés ; il contient exactement un `@`, au moins un caractère avant le `@`, et un domaine après le `@` contenant un point ni au tout début ni à la toute fin. Le mot de passe est une chaîne d'au moins 8 caractères contenant au moins un chiffre. Si `donnees` ou l'un des champs n'est pas une chaîne, renvoie `false`.",
        hint: "Utilise `trim()`, `indexOf('@')`, `lastIndexOf('@')` et un test simple pour vérifier la présence d'un chiffre, par exemple `/[0-9]/.test(motDePasse)`.",
        starter: `function validerInscription(donnees) {
  // À compléter
  return false;
}`,
        functionName: "validerInscription",
        tests: [
          {
            label: "Email et mot de passe valides",
            args: [{ email: "alice@etml.ch", motDePasse: "motdepasse1" }],
            expected: true,
          },
          {
            label: "Espaces autour de l'email acceptés",
            args: [{ email: "  alice@etml.ch  ", motDePasse: "Super2026!" }],
            expected: true,
          },
          {
            label: "Email sans arobase",
            args: [{ email: "alice.etml.ch", motDePasse: "motdepasse1" }],
            expected: false,
          },
          {
            label: "Domaine sans point",
            args: [{ email: "alice@etml", motDePasse: "motdepasse1" }],
            expected: false,
          },
          {
            label: "Mot de passe trop court",
            args: [{ email: "alice@etml.ch", motDePasse: "abc123" }],
            expected: false,
          },
          {
            label: "Mot de passe sans chiffre",
            args: [{ email: "alice@etml.ch", motDePasse: "motdepasse" }],
            expected: false,
          },
        ],
        solution: `function validerInscription(donnees) {
  if (!donnees || typeof donnees.email !== 'string' || typeof donnees.motDePasse !== 'string') {
    return false;
  }

  const email = donnees.email.trim();
  const arobase = email.indexOf('@');
  const domaine = arobase >= 0 ? email.slice(arobase + 1) : '';
  const emailValide =
    arobase > 0 &&
    arobase === email.lastIndexOf('@') &&
    !email.includes(' ') &&
    domaine.includes('.') &&
    !domaine.startsWith('.') &&
    !domaine.endsWith('.');

  const motDePasse = donnees.motDePasse;
  const motDePasseValide = motDePasse.length >= 8 && /[0-9]/.test(motDePasse);

  return emailValide && motDePasseValide;
}`,
        explanation:
          "La validation combine plusieurs conditions indépendantes : présence de chaînes, format de l'email et robustesse du mot de passe. On vérifie d'abord les types pour éviter une erreur si `donnees` vaut `null`. Un seul `@` impose `arobase > 0` et `arobase === lastIndexOf('@')`. Côté serveur, cette validation est incontournable : celle du navigateur peut être contournée. En production, on hache ensuite le mot de passe avec un algorithme lent et salé avant de le stocker.",
        tags: ["validation", "javascript", "back-end"],
      },
      {
        id: "cie295-e7",
        moduleId: "cie295",
        type: "open",
        difficulty: "difficile",
        title: "La route DELETE trop confiante",
        prompt:
          "Un collègue te montre cette route : `app.delete('/api/cours/:id', (req, res) => db.query('DELETE FROM cours WHERE id = ' + req.params.id))`. Cite trois problèmes importants et propose une version corrigée dans les grandes lignes.",
        hint: "Pense à l'identité, aux droits, à la construction de la requête SQL et aux codes de statut.",
        modelAnswer: `Trois problèmes majeurs :
1. Aucune authentification : n'importe qui peut appeler la route. Il faut un middleware qui vérifie le jeton ou la session et refuse avec 401 si l'identité manque ou est invalide.
2. Aucune autorisation : être connecté ne veut pas dire avoir le droit de supprimer n'importe quel cours. Le serveur doit vérifier le rôle (par exemple administrateur) ou la propriété de la ressource, et répondre 403 sinon.
3. Injection SQL : req.params.id est concaténé dans la requête. Il faut une requête préparée avec un paramètre : db.query('DELETE FROM cours WHERE id = ?', [id]).
Version corrigée dans les grandes lignes :
app.delete('/api/cours/:id', exigerAuth, exigerRole('admin'), async (req, res) => {
  const resultat = await db.query('DELETE FROM cours WHERE id = ?', [req.params.id]);
  if (resultat.rowCount === 0) {
    return res.status(404).json({ erreur: 'Cours introuvable' });
  }
  res.status(204).end();
});
On ajoute aussi la gestion des erreurs (500 sans fuite de détails) et on vérifie que l'identifiant est valide. DELETE est idempotent : supprimer deux fois aboutit au même état, mais la seconde requête peut répondre 404 ou 204 selon le contrat choisi, à documenter.`,
        explanation:
          "Une route de suppression cumule les risques : identité non vérifiée (401), droit non contrôlé (403) et injection SQL par concaténation. La correction tient en trois réflexes : middleware d'authentification, contrôle d'autorisation côté serveur, requête préparée avec paramètre. On soigne aussi le contrat HTTP : 404 si rien n'est supprimé, 204 si la suppression réussit.",
        tags: ["sécurité", "api", "cas pratique"],
      },
    ],
  },
  {
    id: "cie335",
    code: "CIE 335",
    title: "Réaliser une application pour mobile",
    tagline: "Dans la poche : une app fluide, économe et utilisable même hors ligne.",
    year: 3,
    branch: "web",
    kind: "cie",
    periods: "40 périodes",
    description:
      "Une application mobile vit dans un environnement contraint : petit écran tactile, réseau intermittent, batterie limitée et système qui suspend l'app à tout moment. Ce module CIE apprend à concevoir l'expérience, structurer le code en C# avec .NET MAUI, décrire l'interface en XAML, stocker les données localement, consommer une API et publier l'application.",
    objectives: [
      "Tenir compte des contraintes propres au mobile : écrans, tactile, batterie, réseau intermittent et cycle de vie.",
      "Demander les bonnes permissions au bon moment et prévoir un fonctionnement dégradé si l'utilisateur refuse.",
      "Structurer une application mobile : interface, état, stockage local, appels API et synchronisation hors ligne.",
      "Écrire une interface en XAML et sa logique en C# avec .NET MAUI.",
      "Construire, signer et publier une version de l'application sur un store.",
    ],
    lessons: [
      {
        id: "cie335-l1",
        title: "Le mobile n'est pas un petit site web",
        duration: 9,
        summary:
          "Écrans tactiles, batterie, réseau intermittent, cycle de vie et permissions : comprendre les contraintes qui changent la façon de concevoir une application mobile.",
        blocks: [
          {
            type: "p",
            text: "Un site web responsive s'adapte à la largeur d'un écran ; une application mobile, elle, vit dans un système d'exploitation qui peut la mettre en pause, la tuer, limiter son réseau ou lui refuser l'accès à la caméra. L'utilisateur, lui, ouvre l'app pour quelques secondes, souvent d'une seule main, parfois sans réseau. Concevoir pour le mobile consiste donc à accepter ces contraintes comme des règles du jeu, pas comme des détails techniques.",
          },
          {
            type: "list",
            items: [
              "Écran réduit et tactile : une action principale par écran, des cibles assez grandes (au moins 44 à 48 pixels), pas de survol à la souris.",
              "Ressources limitées : la batterie, la mémoire et les données mobiles se consomment vite ; évite les rafraîchissements inutiles et les images surdimensionnées.",
              "Réseau intermittent : l'utilisateur peut perdre la connexion en pleine action ; l'interface doit rester réactive et indiquer clairement l'état de la synchronisation.",
              "Cycle de vie imposé : le système endort ou détruit l'app quand il manque de ressources ; ton code ne s'exécute pas indéfiniment en arrière-plan.",
              "Permissions contrôlées : accéder à la caméra, aux contacts ou à la localisation demande l'accord explicite de l'utilisateur, qui peut le refuser ou le retirer plus tard.",
            ],
          },
          {
            type: "p",
            text: "Le cycle de vie décrit les états par lesquels passe l'application : au premier plan (active), en arrière-plan (suspendue), puis éventuellement détruite par le système. Quand l'utilisateur change d'application ou verrouille son téléphone, l'app perd le focus ; quand il revient, elle doit retrouver l'écran et les données qu'il avait laissés. Un brouillon de formulaire non sauvegardé peut disparaître si le processus est tué pendant ce passage en arrière-plan.",
          },
          {
            type: "code",
            lang: "csharp",
            title: "Sauvegarder l'état au bon moment (C# / .NET MAUI)",
            code: `// Dans App.xaml.cs : le cycle de vie d'une app .NET MAUI
protected override void OnSleep()
{
    // Passage en arrière-plan : on sauvegarde le brouillon
    Preferences.Set("brouillon", etat.Brouillon);
    base.OnSleep();
}

protected override void OnResume()
{
    // Retour au premier plan : on relit l'état sauvegardé
    etat.Brouillon = Preferences.Get("brouillon", string.Empty);
    if (Connectivity.NetworkAccess == NetworkAccess.Internet)
    {
        _ = SynchroniserAsync();
    }
    base.OnResume();
}

// Ne jamais compter sur un traitement long lancé juste avant de quitter l'écran`,
          },
          {
            type: "callout",
            variant: "warning",
            title: "Le système peut arrêter ton app à tout moment",
            text: "Une app en arrière-plan n'a aucune garantie de rester en vie : le système la suspend, puis la détruit s'il manque de mémoire. Sauvegarde les données importantes dès qu'elles changent (ou dans les transitions de cycle de vie), et ne place jamais une opération critique uniquement dans un rappel de fermeture. Au retour, relis l'état sauvegardé et vérifie la fraîcheur des données.",
          },
          {
            type: "p",
            text: "Les permissions se demandent au moment où elles deviennent utiles, avec une explication courte et honnête : « Autoriser l'accès à la caméra pour scanner un code-barres ». Demander toutes les permissions au premier lancement augmente fortement les refus et donne une impression de surveillance. Applique le principe du moindre privilège : chaque permission doit correspondre à une fonctionnalité visible. Si l'utilisateur refuse, prévois un mode dégradé (saisie manuelle, message explicatif, lien vers les réglages) au lieu de bloquer toute l'application.",
          },
          {
            type: "table",
            headers: ["Situation", "Comportement attendu de l'app"],
            rows: [
              ["Lancement sans réseau", "Afficher les dernières données mises en cache et un bandeau « Hors ligne »."],
              ["Perte du réseau pendant un envoi", "Ne pas perdre la saisie : la conserver localement, signaler l'échec et réessayer plus tard."],
              ["Retour de l'app au premier plan", "Restaurer l'écran et l'état en cours, puis rafraîchir les données si le réseau est disponible."],
              ["Permission refusée", "Expliquer la conséquence et proposer une alternative utilisable."],
              ["Passage en arrière-plan", "Sauvegarder les données non enregistrées et arrêter les animations ou les timers inutiles."],
            ],
          },
          {
            type: "callout",
            variant: "key",
            title: "Penser en scénarios, pas en écrans",
            text: "Avant de coder, décris les situations réelles : premier lancement, retour sans réseau, permission refusée, app interrompue par un appel. Une app mobile solide n'est pas celle qui a le plus d'écrans, mais celle qui reste compréhensible et fiable quand les conditions ne sont pas parfaites.",
          },
        ],
        takeaways: [
          "Une app mobile n'est pas un site rétréci : tactile, batterie, réseau intermittent et cycle de vie changent la conception.",
          "Le système peut suspendre ou arrêter l'app à tout moment : sauvegarde l'état et restaure-le proprement au retour.",
          "Demande chaque permission au moment utile, explique pourquoi, et prévois un mode dégradé si l'utilisateur refuse.",
        ],
      },
      {
        id: "cie335-l2",
        title: "Architecture, stockage local et publication d'une app mobile",
        duration: 10,
        summary:
          "Séparer l'interface, l'état et les données, prévoir un cache local et une file de synchronisation, puis signer et publier l'application sur un store.",
        blocks: [
          {
            type: "p",
            text: "Une application mobile bien structurée ressemble à une bonne application web : l'interface affiche un état, les actions modifient cet état, et un dépôt de données s'occupe de parler au stockage local et à l'API. En .NET MAUI, l'interface se décrit en XAML et la logique s'écrit en C# (code-behind ou ViewModel) ; les mêmes principes s'appliquent à tout framework mobile. Cette séparation évite que les écrans deviennent des mille-feuilles de requêtes réseau et de conditions. Elle permet aussi de tester la logique sans émulateur et de changer de framework sans tout réécrire.",
          },
          {
            type: "list",
            items: [
              "Composants d'interface : affichent l'état et remontent les actions de l'utilisateur ; ils ne contiennent pas les appels réseau directement.",
              "État de l'écran : chargement, succès, vide, erreur, hors ligne ; un seul état visible à la fois pour éviter les messages contradictoires.",
              "Dépôt de données : expose des fonctions comme lireCours(), enregistrerCours() et synchroniser() ; il choisit la source (cache local ou API).",
              "Navigation : des écrans courts et hiérarchisés ; le bouton retour du système doit toujours avoir un comportement prévisible.",
            ],
          },
          {
            type: "code",
            lang: "csharp",
            title: "Un dépôt local-first avec file de synchronisation (C#)",
            code: `// Le dépôt sert le cache local d'abord, puis synchronise avec l'API
public async Task AjouterTacheAsync(Tache tache)
{
    var locale = tache with { IdLocal = Guid.NewGuid(), Synchronisee = false };
    await _baseLocale.InsererAsync(locale);

    if (Connectivity.NetworkAccess == NetworkAccess.Internet)
    {
        try
        {
            var distante = await _api.CreerTacheAsync(locale);
            await _baseLocale.MarquerSynchroniseeAsync(locale.IdLocal, distante.Id);
        }
        catch (HttpRequestException)
        {
            await _fileSynchro.AjouterAsync(new OperationSync("creer", locale.IdLocal));
        }
    }
    else
    {
        await _fileSynchro.AjouterAsync(new OperationSync("creer", locale.IdLocal));
    }
}`,
          },
          {
            type: "code",
            lang: "xaml",
            title: "Une page .NET MAUI décrite en XAML",
            code: `<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:models="clr-namespace:CoursesApp.Models"
             x:Class="CoursesApp.Views.TachesPage"
             Title="Mes tâches">
    <Grid RowDefinitions="Auto,*" Padding="16" RowSpacing="12">
        <Label Text="{Binding MessageEtat}" FontAttributes="Bold" />
        <CollectionView Grid.Row="1" ItemsSource="{Binding Taches}">
            <CollectionView.EmptyView>
                <Label Text="Aucune tâche pour le moment."
                       HorizontalTextAlignment="Center" />
            </CollectionView.EmptyView>
            <CollectionView.ItemTemplate>
                <DataTemplate x:DataType="models:Tache">
                    <Grid ColumnDefinitions="*,Auto" Padding="0,8">
                        <Label Text="{Binding Intitule}" VerticalOptions="Center" />
                        <CheckBox Grid.Column="1" IsChecked="{Binding Faite}" />
                    </Grid>
                </DataTemplate>
            </CollectionView.ItemTemplate>
        </CollectionView>
    </Grid>
</ContentPage>`,
          },
          {
            type: "table",
            headers: ["Besoin", "Stockage adapté", "Remarque"],
            rows: [
              ["Préférences simples (thème, dernière page)", "Stockage clé-valeur du système", "Petit, rapide, non chiffré par défaut : pas de données sensibles."],
              ["Listes structurées consultables hors ligne", "Base de données locale (SQLite, Realm, Room...)", "Permet les requêtes, les index et la pagination."],
              ["Jetons d'authentification", "Stockage sécurisé (Keychain, Keystore)", "Jamais dans les préférences ordinaires ni dans le code."],
              ["Fichiers multimédias", "Système de fichiers de l'app", "Surveille l'espace disponible et nettoie les fichiers temporaires."],
              ["Source de vérité partagée", "Serveur via API", "Le local est un cache et une file d'attente, pas la vérité éternelle."],
            ],
          },
          {
            type: "p",
            text: "Pour les appels API, utilise une fonction centrale qui ajoute l'URL de base, le jeton d'authentification et un délai maximal, puis vérifie le code de statut avant de lire le JSON. Les requêtes doivent être annulées quand l'écran est quitté et les réponses obsolètes ignorées. Les jetons sont stockés dans le stockage sécurisé du système, jamais dans un fichier de configuration embarqué : une application mobile peut être décompilée et ses ressources inspectées.",
          },
          {
            type: "callout",
            variant: "warning",
            title: "Aucun secret dans l'application",
            text: "Une clé d'API privée, un mot de passe de base de données ou un secret de signature placé dans le code de l'app est lisible par quiconque télécharge l'application. Toute logique sensible (paiement, envoi d'e-mails, accès administrateur) doit vivre sur ton serveur. L'app mobile ne conserve qu'un jeton utilisateur à durée de vie limitée, stocké de façon sécurisée.",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Tester sur un appareil réel : parcours principaux, rotation, mode avion, appels entrants et faible batterie.",
              "Incrémenter la version (par exemple 1.4.0) et le numéro de build ; noter les changements dans un journal des versions.",
              "Construire l'artefact signé : APK ou App Bundle pour Android, archive signée pour iOS, avec la clé de signature conservée en lieu sûr.",
              "Publier en version bêta interne ou fermée, vérifier les retours et les rapports de crash.",
              "Déployer en production par étapes, surveiller les crashes et les notes, puis préparer la mise à jour suivante.",
            ],
          },
          {
            type: "callout",
            variant: "key",
            title: "Local d'abord, serveur ensuite",
            text: "Une app fiable affiche immédiatement ce qu'elle connaît (cache local), puis synchronise en arrière-plan et signale clairement les éléments non synchronisés. Les mises à jour doivent rester compatibles avec les anciennes versions installées : beaucoup d'utilisateurs retardent les mises à jour, et ton API doit continuer à leur répondre correctement.",
          },
        ],
        takeaways: [
          "Sépare l'interface, l'état et l'accès aux données : un dépôt local sert de cache et de file de synchronisation.",
          "Ne stocke jamais de secret dans le code de l'app : jeton dans le stockage sécurisé, appels sensibles côté serveur.",
          "Publier exige version, signature et tests sur appareil réel ; soigne la compatibilité avec les anciennes versions.",
        ],
      },
    ],
    flashcards: [
      {
        id: "cie335-f1",
        moduleId: "cie335",
        front: "Que peut faire le système à une application passée en arrière-plan ?",
        back: "Il peut la suspendre, puis la détruire pour libérer de la mémoire. L'app doit sauvegarder son état et le restaurer proprement à son retour.",
      },
      {
        id: "cie335-f2",
        moduleId: "cie335",
        front: "Quand et comment demander une permission mobile ?",
        back: "Au moment où la fonctionnalité en a besoin, avec une explication claire, et en respectant le moindre privilège. Si l'utilisateur refuse, prévoir un mode dégradé.",
      },
      {
        id: "cie335-f3",
        moduleId: "cie335",
        front: "Qu'est-ce qu'une approche local-first sur mobile ?",
        back: "L'app lit et écrit d'abord dans son stockage local, affiche immédiatement les données, puis synchronise avec le serveur et gère une file d'attente quand le réseau manque.",
      },
      {
        id: "cie335-f4",
        moduleId: "cie335",
        front: "Pourquoi ne faut-il jamais mettre une clé secrète d'API dans une app mobile ?",
        back: "Parce que l'application téléchargée peut être décompilée : tout ce qui est embarqué est lisible. Les appels sensibles doivent passer par un serveur intermédiaire.",
      },
      {
        id: "cie335-f5",
        moduleId: "cie335",
        front: "Pourquoi une application doit-elle être signée avant publication ?",
        back: "La signature prouve l'identité de l'éditeur, garantit que le code n'a pas été modifié et permet au store d'accepter les mises à jour successives de la même application.",
      },
    ],
    exercises: [
      {
        id: "cie335-e1",
        moduleId: "cie335",
        type: "qcm",
        difficulty: "facile",
        title: "Passage en arrière-plan",
        prompt:
          "L'utilisateur reçoit un appel juste après avoir rempli un long formulaire. Que se passe-t-il quand l'application passe en arrière-plan ?",
        options: [
          "Elle est immédiatement supprimée de l'appareil et doit être réinstallée.",
          "Le système peut la suspendre ou l'arrêter pour libérer des ressources : l'app doit sauvegarder son état et le restaurer proprement au retour.",
          "Elle continue toujours à exécuter son code au même rythme qu'au premier plan.",
          "Elle perd automatiquement toutes ses données locales.",
        ],
        correct: 1,
        hint: "Le système gère la mémoire comme il veut ; une app ne contrôle pas sa survie en arrière-plan.",
        explanation:
          "En arrière-plan, l'app peut être suspendue puis détruite sans préavis. Les données déjà écrites dans le stockage local survivent ; l'état gardé uniquement en mémoire disparaît. On sauvegarde donc les brouillons importants dès qu'ils changent ou à la transition de cycle de vie, et on restaure l'état au retour. L'app n'est ni désinstallée ni autorisée à tourner indéfiniment au premier plan.",
        tags: ["cycle de vie", "mobile"],
      },
      {
        id: "cie335-e2",
        moduleId: "cie335",
        type: "multi",
        difficulty: "moyen",
        title: "Une app fiable sur un réseau instable",
        prompt:
          "Quelles pratiques améliorent l'expérience d'une application mobile sur un réseau instable ? Coche toutes les bonnes réponses.",
        options: [
          "Afficher un état de chargement et proposer un bouton « Réessayer » quand la requête échoue.",
          "Conserver en cache les dernières données reçues pour afficher un contenu utile hors ligne.",
          "Supprimer silencieusement les modifications locales dès que le réseau est coupé.",
          "Prévenir l'utilisateur lorsqu'une action n'a pas pu être synchronisée et la replanifier.",
          "Demander toutes les permissions au premier lancement pour ne plus avoir à y revenir.",
        ],
        correct: [0, 1, 3],
        hint: "Deux propositions concernent le réseau, une concerne la perte de données et une concerne les permissions.",
        explanation:
          "Les états de chargement/erreur avec reprise, le cache local et la file de synchronisation signalée sont les bons réflexes. Supprimer des modifications locales sans prévenir fait perdre le travail de l'utilisateur. Demander toutes les permissions au lancement est au contraire une mauvaise pratique : on demande au moment utile, avec une explication.",
        tags: ["hors ligne", "réseau", "permissions"],
      },
      {
        id: "cie335-e3",
        moduleId: "cie335",
        type: "match",
        difficulty: "facile",
        title: "Associer les notions mobiles",
        prompt:
          "Associe chaque notion à la définition qui lui correspond.",
        pairs: [
          {
            left: "Cycle de vie",
            right: "États traversés par l'application : active, en arrière-plan, arrêtée.",
          },
          {
            left: "Permission à l'exécution",
            right: "Autorisation demandée à l'utilisateur juste avant d'accéder à une ressource protégée.",
          },
          {
            left: "Stockage local",
            right: "Conserve les données sur l'appareil (préférences, base locale, fichiers).",
          },
          {
            left: "Signature de l'application",
            right: "Prouve l'identité de l'éditeur et permet au store d'accepter les mises à jour.",
          },
        ],
        hint: "La signature ne concerne pas l'utilisateur : elle protège la chaîne de confiance de l'éditeur jusqu'au store.",
        explanation:
          "Le cycle de vie décrit les états gérés par le système. Une permission à l'exécution est demandée au bon moment et peut être refusée. Le stockage local garde les données sur l'appareil, tandis que la signature de l'application garantit l'éditeur et l'intégrité du binaire pour les stores et les mises à jour.",
        tags: ["vocabulaire", "mobile"],
      },
      {
        id: "cie335-e4",
        moduleId: "cie335",
        type: "truefalse",
        difficulty: "moyen",
        title: "Toutes les permissions au démarrage ?",
        prompt:
          "Une application mobile doit demander toutes les permissions dont elle pourrait avoir besoin dès le premier lancement, pour ne plus jamais interrompre l'utilisateur ensuite.",
        correct: false,
        hint: "Pense au principe du moindre privilège et à la réaction d'un utilisateur à qui on demande l'accès aux contacts sans explication.",
        explanation:
          "Faux. Demander toutes les permissions au démarrage augmente les refus et donne une impression de surveillance. On demande chaque permission au moment où elle devient nécessaire, avec une explication liée à l'action en cours, et on prévoit une alternative si l'utilisateur refuse. Le système permet aussi de redemander une permission plus tard, ou de guider vers les réglages après un refus définitif.",
        tags: ["permissions", "ux"],
      },
      {
        id: "cie335-e5",
        moduleId: "cie335",
        type: "fill",
        difficulty: "moyen",
        title: "Le vocabulaire du hors-ligne",
        prompt:
          "Complète les phrases sur la synchronisation et la sécurité d'une app mobile. Les accents ne sont pas obligatoires.",
        text:
          "Pour fonctionner [[1]], l'application conserve les dernières données dans un [[2]] local. Lorsque le réseau revient, elle [[3]] les modifications avec le serveur. Une clé secrète d'API ne doit jamais être [[4]] dans le code de l'application.",
        blanks: [
          { accept: ["hors ligne", "hors-ligne", "offline"], width: 12 },
          { accept: ["cache", "stockage", "espace"], width: 10 },
          { accept: ["synchronise", "envoie", "réplique", "replique", "pousse"], width: 13 },
          { accept: ["intégrée", "integree", "embarquée", "embarquee", "stockée", "stockee", "écrite", "ecrite"], width: 12 },
        ],
        bank: ["hors ligne", "cache", "synchronise", "intégrée", "affichée", "supprime"],
        hint: "Le stockage local sert de cache ; le serveur reste la source de vérité partagée.",
        explanation:
          "Mode hors ligne : l'app lit un cache local. Au retour du réseau, elle synchronise les modifications en attente avec le serveur. Enfin, une clé secrète embarquée dans l'app serait lisible après décompilation : les appels sensibles passent par un serveur, et l'app ne garde qu'un jeton utilisateur dans un stockage sécurisé.",
        tags: ["hors ligne", "sécurité", "vocabulaire"],
      },
      {
        id: "cie335-e6",
        moduleId: "cie335",
        type: "open",
        difficulty: "difficile",
        title: "Concevoir une liste de courses hors ligne",
        prompt:
          "Tu dois développer un écran de liste de courses utilisable dans le métro, sans réseau. Décris en quelques lignes comment tu structures l'écran, le stockage local, la synchronisation avec l'API et la gestion des conflits.",
        hint: "Pense au parcours : afficher immédiatement, modifier localement, mettre en file, synchroniser au retour du réseau, puis résoudre les désaccords.",
        modelAnswer: `Écran et état : l'écran affiche la liste issue du stockage local dès l'ouverture, avec un indicateur clair « hors ligne » ou « n éléments non synchronisés ». Chaque ajout, coche ou suppression met à jour l'état et le stockage local immédiatement, sans attendre le réseau.
Stockage local : une base locale contient les articles avec un identifiant local, un identifiant serveur éventuel, une date de modification et un drapeau synchronisé. Les préférences simples (tri, thème) vont dans le stockage clé-valeur.
Synchronisation : chaque modification locale est ajoutée à une file d'opérations (créer, modifier, supprimer). Un gestionnaire écoute le retour du réseau et au démarrage de l'app, puis rejoue la file dans l'ordre. En cas d'échec, il conserve l'opération et réessaie avec un délai croissant.
Conflits : le serveur est la référence pour les identifiants, mais on compare les dates de modification ou une version. Pour une liste de courses, une fusion simple est souvent acceptable : les ajouts des deux côtés sont conservés, une suppression explicite gagne sur une simple modification, et le dernier état synchronisé sert de base de comparaison. En cas de doute, on montre l'article en conflit à l'utilisateur plutôt que d'écraser silencieusement.
Sécurité : le jeton d'authentification est placé dans le stockage sécurisé du système ; aucune clé secrète n'est embarquée dans l'application.`,
        explanation:
          "Une liste de courses hors ligne repose sur trois idées : le stockage local est la source d'affichage immédiate, une file d'opérations conserve les modifications en attente, et une stratégie de synchronisation explicite traite les conflits sans perdre de données. Le serveur reste la référence partagée entre appareils, tandis que l'interface rend l'état de synchronisation visible et reste utilisable même sans réseau.",
        tags: ["architecture", "hors ligne", "cas pratique"],
      },
    ],
  },
];
