import type { LearningModule } from "../types";

export const programmationModules: LearningModule[] = [
  {
    id: "m319",
    code: "319",
    title: "Concevoir et implémenter des applications",
    tagline: "Décomposer un problème, écrire un algorithme, puis le transformer en programme.",
    year: 1,
    branch: "programmation",
    kind: "ecole",
    periods: "40 périodes",
    description:
      "Le premier grand module de programmation, en C# avec Visual Studio : tu apprends à passer d'un énoncé flou à un programme qui fonctionne. Tu décomposes le problème, écris des algorithmes, structures ton code en méthodes et manipules variables, types, conditions, boucles et tableaux.",
    objectives: [
      "Décomposer un problème en sous-problèmes et identifier les entrées, le traitement et les sorties.",
      "Choisir la bonne structure de contrôle : séquence, condition ou boucle.",
      "Écrire des fonctions courtes, nommées clairement, avec des paramètres et une valeur de retour.",
      "Manipuler variables, types et tableaux, puis tester un programme avec des cas normaux et limites.",
    ],
    lessons: [
      {
        id: "m319-l1",
        title: "Décomposer avant de coder",
        duration: 8,
        summary:
          "Un bon programme commence par une bonne analyse. Tu apprends à découper un énoncé et à choisir entre condition et boucle.",
        blocks: [
          {
            type: "p",
            text: "Un programme n'est pas une suite de lignes écrites au hasard : c'est une recette qui transforme des données d'entrée en résultats. Avant d'ouvrir l'éditeur, prends cinq minutes pour répondre à trois questions : qu'est-ce qui entre ? Que dois-je calculer ou décider ? Qu'est-ce qui sort ?",
          },
          {
            type: "h",
            text: "De l'énoncé à l'algorithme",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Reformule la demande avec tes mots et note un exemple concret d'entrée et de sortie.",
              "Découpe le problème en petites étapes indépendantes (lire, valider, calculer, afficher).",
              "Écris un pseudo-code compréhensible par un humain, sans syntaxe compliquée.",
              "Déroule ton pseudo-code à la main sur un petit exemple, puis code et teste.",
            ],
          },
          {
            type: "callout",
            variant: "key",
            title: "Le réflexe entrées → traitement → sorties",
            text: "Si tu ne sais pas nommer les entrées et les sorties, tu ne peux pas écrire un algorithme juste. Commence toujours par là.",
          },
          {
            type: "code",
            lang: "text",
            title: "Pseudo-code : moyenne de trois notes",
            code: `ALGORITHME Moyenne
  LIRE note1, note2, note3
  total ← note1 + note2 + note3
  moyenne ← total / 3
  AFFICHER moyenne
FIN`,
          },
          {
            type: "table",
            headers: ["Structure", "Quand l'utiliser", "Exemple"],
            rows: [
              ["Séquence", "Les instructions s'exécutent l'une après l'autre", "Lire, calculer, afficher"],
              ["Condition", "Le traitement dépend d'un test vrai/faux", "Afficher « Réussi » si la note est suffisante"],
              ["Boucle", "On répète un traitement pour chaque élément ou tant qu'une condition tient", "Parcourir un tableau de notes"],
            ],
          },
          {
            type: "code",
            lang: "csharp",
            title: "Une boucle avec un test à l'intérieur",
            code: `var notes = new[] { 4.5, 3.8, 5.2, 2.9 };

foreach (var note in notes)
{
    if (note >= 4)
    {
        Console.WriteLine(note + " : validé");
    }
    else
    {
        Console.WriteLine(note + " : à reprendre");
    }
}`,
          },
          {
            type: "callout",
            variant: "warning",
            title: "Attention aux bornes",
            text: "Avec un tableau de longueur 4, les indices valides vont de 0 à 3. Écrire i <= notes.Length fait un tour de trop : l'accès à notes[notes.Length] lève une IndexOutOfRangeException.",
          },
        ],
        takeaways: [
          "Commence toujours par identifier les entrées, le traitement et la sortie.",
          "Une condition choisit entre deux chemins ; une boucle répète un traitement.",
          "Vérifie les bornes d'un tableau : le dernier indice est Length - 1.",
        ],
      },
      {
        id: "m319-l2",
        title: "Fonctions et modularité",
        duration: 9,
        summary:
          "Une fonction bien nommée remplace dix lignes dupliquées. Tu apprends à découper ton code en briques réutilisables et testables.",
        blocks: [
          {
            type: "p",
            text: "Dès qu'un programme dépasse quelques dizaines de lignes, tout mettre dans un seul bloc devient illisible. Une fonction regroupe un traitement sous un nom, reçoit des paramètres et renvoie éventuellement un résultat. On peut alors la comprendre, la tester et la réutiliser séparément.",
          },
          {
            type: "code",
            lang: "csharp",
            title: "Une méthode avec paramètre par défaut",
            code: `double CalculerPrixTtc(double prixHT, double tauxTva = 0.081)
{
    return prixHT * (1 + tauxTva);
}

var prix = CalculerPrixTtc(100); // 108.1
Console.WriteLine(prix);`,
          },
          {
            type: "list",
            items: [
              "Le nom est un verbe ou une question claire : calculerTotal, estValide, compterErreurs.",
              "Une fonction fait une seule chose. Si son nom contient « et », découpe-la.",
              "Les paramètres sont explicites : évite de lire des variables globales.",
              "Retourne le résultat avec return au lieu de tout afficher avec Console.WriteLine.",
            ],
          },
          {
            type: "h",
            text: "Portée et valeurs",
          },
          {
            type: "table",
            headers: ["Notion", "Ce que tu dois savoir", "Exemple"],
            rows: [
              ["var", "Variable typée implicitement, réaffectable, limitée à son bloc", "var total = 0; total += 5;"],
              ["Type explicite", "int, double, string, bool… rendent le type visible et vérifié à la compilation", "int notes = 0; double prix = 9.90;"],
              ["Portée de bloc", "Une variable déclarée dans { } n'existe pas dehors", "for (var i = 0; i < 10; i++) { } // i invisible ici"],
              ["Valeur vs référence", "Les types valeur (int, double, bool…) sont copiés ; les objets et tableaux sont partagés par référence", "var b = a; b.Add(1); modifie aussi a si a est une List<int>"],
            ],
          },
          {
            type: "callout",
            variant: "tip",
            title: "Teste avec trois familles de cas",
            text: "Un cas normal, un cas limite (tableau vide, zéro, valeur maximale) et un cas invalide. Si les trois passent, ta fonction est déjà plus solide.",
          },
          {
            type: "callout",
            variant: "warning",
            title: "return arrête la méthode",
            text: "Tout code placé après un return dans le même bloc n'est jamais exécuté. En C#, une méthode qui retourne une valeur doit retourner sur chaque chemin (if et else), sinon le compilateur signale une erreur.",
          },
        ],
        takeaways: [
          "Une fonction doit avoir un nom clair, un seul rôle et des paramètres explicites.",
          "return transmet une valeur utilisable ; Console.WriteLine ne fait que l'afficher.",
          "var laisse le compilateur déduire le type ; le type explicite (int, double, string) documente le code.",
        ],
      },
      {
        id: "m319-l3",
        title: "Variables, types et tableaux",
        duration: 9,
        summary:
          "Les données ont des types, et un tableau est une collection ordonnée. Tu apprends à les parcourir sans te tromper.",
        blocks: [
          {
            type: "p",
            text: "Un ordinateur ne stocke pas « une note » mais une valeur d'un certain type. En C#, les types de base sont int, double, decimal, string, bool, ainsi que null pour les références. Un tableau (int[]) ou une List<int> regroupe plusieurs valeurs dans un ordre précis, accessibles par leur indice à partir de 0.",
          },
          {
            type: "table",
            headers: ["Type", "Exemples", "À retenir"],
            rows: [
              ["int / double / decimal", "42, 3.14, 19.90m", "int pour les entiers, double ou decimal pour les décimaux"],
              ["string", "\"Lausanne\", \"A\"", "Du texte ; + concatène deux chaînes"],
              ["bool", "true, false", "Résultat d'une comparaison"],
              ["int[] / List<int>", "new[] { 4, 5, 3 }", "Indices de 0 à Length - 1"],
              ["class / record", "new Eleve(\"Ana\", 17)", "Propriétés et méthodes nommées"],
            ],
          },
          {
            type: "code",
            lang: "csharp",
            title: "Parcourir un tableau et construire un résultat",
            code: `var notes = new[] { 4.5, 3.2, 5.0, 2.8 };
var total = 0.0;
var auDessusDe4 = 0;

foreach (var note in notes)
{
    total += note;
    if (note >= 4)
    {
        auDessusDe4++;
    }
}

Console.WriteLine("Moyenne : " + total / notes.Length);
Console.WriteLine("Réussites : " + auDessusDe4);`,
          },
          {
            type: "h",
            text: "De l'algorithme au programme",
          },
          {
            type: "code",
            lang: "csharp",
            title: "Comparer avec == et non avec =",
            code: `var stock = 0;

if (stock == 0)
{
    Console.WriteLine("Rupture de stock");
}
else if (stock < 5)
{
    Console.WriteLine("Stock faible");
}
else
{
    Console.WriteLine("Stock suffisant");
}`,
          },
          {
            type: "callout",
            variant: "warning",
            title: "Deux pièges classiques",
            text: "Le signe = affecte une valeur, == compare deux valeurs. En C#, les types sont vérifiés à la compilation : \"2\" + 3 ne compile pas, il faut convertir explicitement avec int.Parse(\"2\") + 3. Pour lire une saisie, utilise int.TryParse.",
          },
          {
            type: "list",
            items: [
              "Avant de rendre un programme : relis-le à voix haute et vérifie les cas limites.",
              "Donne des noms de variables qui expriment le rôle (totalHT, pas x).",
              "Teste chaque fonction séparément, puis le programme complet avec un jeu d'essai.",
            ],
          },
        ],
        takeaways: [
          "Un tableau se parcourt avec foreach, ou par indice de 0 à Length - 1.",
          "Utilise == pour comparer ; = sert uniquement à affecter.",
          "Un jeu d'essai doit couvrir le cas normal, les limites et un cas invalide.",
        ],
      },
    ],
    flashcards: [
      {
        id: "m319-f1",
        moduleId: "m319",
        front: "Quelles sont les trois questions à se poser avant de coder ?",
        back: "Quelles sont les entrées ? Quel est le traitement ? Quel est le résultat attendu (sortie) ?",
      },
      {
        id: "m319-f2",
        moduleId: "m319",
        front: "Quelle structure utiliser pour répéter un traitement sur chaque note d'un tableau ?",
        back: "Une boucle (par exemple foreach en C#).",
      },
      {
        id: "m319-f3",
        moduleId: "m319",
        front: "Quelle est la différence entre return et Console.WriteLine ?",
        back: "return renvoie une valeur utilisable par le reste du programme ; Console.WriteLine affiche seulement dans la console.",
      },
      {
        id: "m319-f4",
        moduleId: "m319",
        front: "Pourquoi une boucle for (var i = 0; i <= tableau.Length; i++) est-elle dangereuse ?",
        back: "Elle dépasse le dernier indice valide (Length - 1) et lève une IndexOutOfRangeException. Il faut i < tableau.Length.",
      },
      {
        id: "m319-f5",
        moduleId: "m319",
        front: "Quels noms donner à une bonne fonction ?",
        back: "Un verbe ou une question qui décrit son rôle : calculerTotal, estValide, compterErreurs.",
      },
    ],
    exercises: [
      {
        id: "m319-e1",
        moduleId: "m319",
        type: "qcm",
        difficulty: "facile",
        title: "Choisir la bonne structure",
        prompt:
          "Tu dois calculer la moyenne d'un tableau de 12 notes. Quelle structure est la plus adaptée pour additionner les notes ?",
        hint: "On répète la même opération pour chaque élément du tableau.",
        options: [
          "Une boucle qui parcourt le tableau",
          "Une instruction if / else",
          "Une fonction sans paramètre ni valeur de retour",
          "Une suite de 12 variables séparées",
        ],
        correct: 0,
        explanation:
          "Une boucle parcourt les 12 éléments avec le même code, sans duplication. Un if / else sert à choisir entre des chemins, pas à répéter. Des variables séparées rendraient le code long et impossible à adapter si le tableau change de taille.",
      },
      {
        id: "m319-e2",
        moduleId: "m319",
        type: "truefalse",
        difficulty: "facile",
        title: "return ou Console.WriteLine ?",
        prompt:
          "Une méthode qui calcule un résultat doit toujours l'afficher avec Console.WriteLine pour que le reste du programme puisse l'utiliser.",
        hint: "Pense à ce que la méthode renvoie à l'appelant.",
        correct: false,
        explanation:
          "Faux. C'est return qui transmet la valeur à l'appelant. Console.WriteLine affiche seulement le résultat dans la console : la valeur n'est pas récupérable par le reste du programme.",
      },
      {
        id: "m319-e3",
        moduleId: "m319",
        type: "order",
        difficulty: "moyen",
        title: "La démarche de résolution",
        prompt: "Remets dans l'ordre les étapes pour résoudre un problème de programmation.",
        items: [
          "Reformuler l'énoncé : quelles entrées, quel résultat attendu ?",
          "Découper le problème en sous-problèmes plus simples.",
          "Écrire un pseudo-code ou un algorithme en français.",
          "Dérouler l'algorithme à la main sur un petit exemple.",
          "Traduire l'algorithme en code dans le langage choisi.",
          "Tester le programme avec des cas normaux et limites.",
        ],
        explanation:
          "On comprend et on découpe avant de coder. Le déroulement à la main repère les erreurs de logique avant qu'elles ne se cachent dans le code. Les tests arrivent en dernier, mais ils sont préparés dès l'analyse.",
      },
      {
        id: "m319-e4",
        moduleId: "m319",
        type: "fill",
        difficulty: "moyen",
        title: "Somme d'un tableau",
        prompt:
          "Complète la méthode pour qu'elle retourne la somme de toutes les notes du tableau. Utilise la banque de mots ou tape ta réponse.",
        hint: "Initialise le total à l'élément neutre de l'addition, puis ajoute chaque note.",
        text: "static double SommeNotes(int[] notes)\n{\n  var total = [[1]];\n  foreach (var note in [[2]])\n  {\n    total [[3]] note;\n  }\n  return [[4]];\n}",
        lang: "csharp",
        blanks: [
          { accept: ["0"], width: 4, placeholder: "?" },
          { accept: ["notes"], width: 7, placeholder: "?" },
          { accept: ["+=", "= total +"], width: 12, placeholder: "?" },
          { accept: ["total"], width: 7, placeholder: "?" },
        ],
        bank: ["0", "1", "note", "notes", "+=", "-=", "total"],
        explanation:
          "On initialise total à 0 (l'élément neutre de l'addition), on parcourt le tableau notes avec foreach, on ajoute chaque note avec +=, puis on retourne total. Écrire total = note écraserait la somme précédente.",
      },
      {
        id: "m319-e5",
        moduleId: "m319",
        type: "debug",
        difficulty: "moyen",
        title: "La moyenne qui plante",
        prompt:
          "Cette méthode devrait retourner la moyenne des notes, mais elle lève une IndexOutOfRangeException dès que le tableau contient des nombres. Clique sur la ligne qui contient l'erreur.",
        hint: "L'exception apparaît quand l'accès dépasse le dernier indice. Combien de tours fait réellement la boucle ?",
        code: `static double Moyenne(int[] notes)
{
    var total = 0.0;
    for (var i = 0; i <= notes.Length; i++)
    {
        total += notes[i];
    }
    return total / notes.Length;
}`,
        lang: "csharp",
        buggyLine: 4,
        fixedCode: `static double Moyenne(int[] notes)
{
    var total = 0.0;
    for (var i = 0; i < notes.Length; i++)
    {
        total += notes[i];
    }
    return total / notes.Length;
}`,
        explanation:
          "Ligne 4, la condition i <= notes.Length fait un tour de trop : notes[notes.Length] est en dehors du tableau et lève une IndexOutOfRangeException. Il faut i < notes.Length. Vérifie toujours la condition d'arrêt d'une boucle for.",
      },
      {
        id: "m319-e6",
        moduleId: "m319",
        type: "fill",
        difficulty: "moyen",
        title: "Compter les positifs",
        prompt:
          "Complète la méthode CompterPositifs pour qu'elle retourne le nombre de valeurs strictement positives du tableau. Zéro et les nombres négatifs ne comptent pas.",
        hint: "Parcours le tableau avec une boucle et incrémente un compteur seulement si la valeur est > 0.",
        text: "static int CompterPositifs(int[] nombres)\n{\n  var compteur = [[1]];\n  foreach (var nombre in nombres)\n  {\n    if (nombre [[2]] 0)\n    {\n      compteur[[3]];\n    }\n  }\n  return [[4]];\n}",
        lang: "csharp",
        blanks: [
          { accept: ["0"], width: 4, placeholder: "?" },
          { accept: [">"], width: 4, placeholder: "?" },
          { accept: ["++", "+= 1"], width: 6, placeholder: "?" },
          { accept: ["compteur"], width: 9, placeholder: "?" },
        ],
        bank: ["0", "1", ">", ">=", "++", "--", "compteur", "nombre"],
        explanation:
          "Le compteur démarre à 0 et n'augmente que si nombre > 0. Attention au piège nombre >= 0, qui compterait zéro à tort. Le cas du tableau vide retourne bien 0 sans erreur.",
      },
      {
        id: "m319-e7",
        moduleId: "m319",
        type: "fill",
        difficulty: "difficile",
        title: "Fusionner sans doublons",
        prompt:
          "Complète la méthode FusionnerSansDoublons qui retourne une nouvelle List<int> contenant les éléments de a puis ceux de b, sans doublons et en gardant l'ordre de première apparition.",
        hint: "Crée une liste résultat vide. Parcours a puis b ; ajoute un élément seulement s'il n'est pas déjà dans le résultat (Contains).",
        text: "static List<int> FusionnerSansDoublons(int[] a, int[] b)\n{\n  var resultat = new List<int>();\n  foreach (var element in a)\n  {\n    if (!resultat.[[1]](element))\n    {\n      resultat.[[2]](element);\n    }\n  }\n  foreach (var element in [[3]])\n  {\n    if (!resultat.Contains(element))\n    {\n      resultat.Add(element);\n    }\n  }\n  return [[4]];\n}",
        lang: "csharp",
        blanks: [
          { accept: ["Contains"], width: 9, placeholder: "?" },
          { accept: ["Add"], width: 5, placeholder: "?" },
          { accept: ["b"], width: 4, placeholder: "?" },
          { accept: ["resultat"], width: 9, placeholder: "?" },
        ],
        bank: ["Contains", "Add", "b", "a", "resultat", "Remove", "Insert"],
        explanation:
          "En parcourant a puis b et en testant Contains avant chaque Add, on conserve l'ordre de première apparition. Une autre solution serait de concaténer a et b puis d'utiliser Distinct() : cela fonctionne aussi et préserve l'ordre de première apparition, mais il faut vérifier que la concaténation ne modifie pas les tableaux d'origine.",
      },
    ],
  },
  {
    id: "m122",
    code: "122",
    title: "Automatiser des procédures à l'aide de scripts",
    tagline: "Faire faire à la machine ce que tu répètes dix fois par semaine.",
    year: 1,
    branch: "programmation",
    kind: "ecole",
    periods: "40 périodes",
    description:
      "Tu apprends à écrire de petits scripts PowerShell pour automatiser des tâches répétitives : trier des fichiers, lire des logs, sauvegarder un dossier. Tu verras aussi ce qui distingue un script bricolé d'un script fiable, planifiable et sans mauvaise surprise.",
    objectives: [
      "Reconnaître les tâches répétitives et risquées qui méritent d'être automatisées.",
      "Écrire un script PowerShell qui accepte des paramètres, parcourt des fichiers et affiche un résultat clair.",
      "Gérer les erreurs avec des codes de sortie et des messages sur la bonne sortie.",
      "Rendre un script idempotent, journalisé et testable avant de le planifier.",
    ],
    lessons: [
      {
        id: "m122-l1",
        title: "Un script, c'est un programme qui travaille pour toi",
        duration: 8,
        summary:
          "Du bon usage des scripts : repérer la tâche répétitive, découvrir PowerShell et passer des paramètres proprement.",
        blocks: [
          {
            type: "p",
            text: "Automatiser, c'est déléguer à l'ordinateur une procédure que tu répètes souvent : renommer cent factures, supprimer les fichiers de plus de trente jours, extraire les erreurs d'un fichier de log. Le gain n'est pas seulement le temps : un script fait la même chose à chaque fois, sans oubli.",
          },
          {
            type: "table",
            headers: ["Outil", "Points forts", "Quand le choisir"],
            rows: [
              ["PowerShell", "Langage à la fois shell et script : objets .NET, pipelines, accès au système Windows, aux fichiers, au réseau et au registre", "Automatisation sur Windows, Active Directory, postes et serveurs"],
              ["Cmdlets", "Commandes normalisées Verbe-Nom (Get-ChildItem, Copy-Item, Get-Content) avec des paramètres cohérents", "Lire, filtrer et transformer des objets dans un pipeline"],
              ["Modules", "Extensions (ActiveDirectory, SqlServer, Pester…) importables à la demande", "Automatiser un service précis sans réinventer les commandes"],
            ],
          },
          {
            type: "code",
            lang: "powershell",
            title: "Un script PowerShell qui reçoit un dossier en paramètre",
            code: `param(
    [Parameter(Mandatory = $true)]
    [string]$Dossier
)

$ErrorActionPreference = 'Stop'

if (-not (Test-Path -Path $Dossier -PathType Container)) {
    Write-Error "Dossier introuvable : $Dossier"
    exit 1
}

Get-ChildItem -Path $Dossier -Filter *.log | ForEach-Object {
    Write-Output "Fichier trouvé : $($_.FullName)"
}`,
          },
          {
            type: "callout",
            variant: "key",
            title: "Les paramètres nommés",
            text: "En PowerShell, un script déclare ses entrées avec param(...) : chaque paramètre a un nom et un type. On appelle ensuite le script avec -Dossier \"C:/Logs\" ou avec sa position. Les variables sont toujours précédées de $ et les chemins entre guillemets restent un seul argument.",
          },
          {
            type: "code",
            lang: "powershell",
            title: "Le même travail avec un pipeline",
            code: `param([string]$Dossier)

Get-ChildItem -Path $Dossier -Filter *.log |
    Select-Object -ExpandProperty Name |
    ForEach-Object { Write-Output "Fichier trouvé : $_" }`,
          },
          {
            type: "callout",
            variant: "warning",
            title: "Teste d'abord sur une copie",
            text: "Un script qui déplace ou supprime des fichiers ne se lance jamais directement sur le dossier de production. Fais un dossier de test, puis ajoute un commutateur -DryRun qui affiche ce qui serait fait sans rien modifier.",
          },
        ],
        takeaways: [
          "Automatise une procédure stable, répétitive et source d'erreurs humaines.",
          "PowerShell combine commandes système et logique de script grâce à ses objets et ses pipelines.",
          "Passe les chemins en paramètres (param) et mets-les entre guillemets pour gérer les espaces.",
        ],
      },
      {
        id: "m122-l2",
        title: "Des scripts fiables et planifiables",
        duration: 9,
        summary:
          "Un script qui marche une fois ne suffit pas. Tu apprends les codes de sortie, les logs, l'idempotence et la planification.",
        blocks: [
          {
            type: "p",
            text: "La différence entre un bricolage et un outil fiable tient à trois questions : que se passe-t-il si une étape échoue ? Que laisse le script comme trace ? Peut-on le relancer sans casser quelque chose ?",
          },
          {
            type: "table",
            headers: ["Mécanisme", "Rôle", "Exemple"],
            rows: [
              ["Code de sortie", "0 = succès, une valeur non nulle = échec", "exit 1 dans un script PowerShell"],
              ["Flux de sortie", "Séparer le résultat normal (sortie) des erreurs et avertissements", "Write-Output, Write-Error, Write-Warning"],
              ["Journal (log)", "Garder une trace datée de ce qui s'est passé", "2026-03-04 08:00 sauvegarde OK"],
              ["Idempotence", "Relancer le script donne le même état final", "Ne supprimer que si le fichier existe encore"],
            ],
          },
          {
            type: "code",
            lang: "powershell",
            title: "Échouer vite et proprement",
            code: `param(
    [Parameter(Mandatory = $true)][string]$SourceDir,
    [Parameter(Mandatory = $true)][string]$BackupDir
)

$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest

$horodatage = Get-Date -Format 'yyyyMMdd-HHmmss'
New-Item -ItemType Directory -Path $BackupDir -Force | Out-Null

$archive = Join-Path $BackupDir "sauvegarde-$horodatage.zip"
Compress-Archive -Path (Join-Path $SourceDir '*') -DestinationPath $archive -Force

$ligne = "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') sauvegarde OK : $SourceDir"
Add-Content -Path (Join-Path $BackupDir 'journal.log') -Value $ligne`,
          },
          {
            type: "h",
            text: "Planifier et surveiller",
          },
          {
            type: "list",
            items: [
              "Planifie le script avec le Planificateur de tâches (Register-ScheduledTask) ou cron sur Linux.",
              "Écris un journal daté et prévois sa rotation pour qu'il ne remplisse pas le disque.",
              "Envoie les erreurs sur le flux d'erreur (Write-Error) et fais en sorte qu'un échec soit visible (mail, alerte, code de sortie).",
              "Teste le cas normal, le cas « dossier absent » et une double exécution.",
            ],
          },
          {
            type: "callout",
            variant: "tip",
            title: "$ErrorActionPreference = 'Stop' et Set-StrictMode",
            text: "En PowerShell, $ErrorActionPreference = 'Stop' transforme les erreurs en exceptions et arrête le script ; Set-StrictMode -Version Latest refuse les variables non définies et les erreurs de syntaxe. Teste toujours tes scripts avec ces deux réglages activés.",
          },
          {
            type: "callout",
            variant: "warning",
            title: "Jamais de mot de passe dans le script",
            text: "Un script lisible par d'autres ne doit pas contenir de secret. Utilise des variables d'environnement ou un gestionnaire de secrets, et des permissions de fichier restrictives.",
          },
        ],
        takeaways: [
          "Un code de sortie non nul signale un échec aux autres programmes et au planificateur.",
          "Un script idempotent peut être relancé sans risque : vérifie l'état avant d'agir.",
          "Journalise, teste les erreurs et ne stocke jamais de secret en clair.",
        ],
      },
    ],
    flashcards: [
      {
        id: "m122-f1",
        moduleId: "m122",
        front: "Comment déclarer des paramètres dans un script PowerShell ?",
        back: "Avec un bloc param(...) en tête de script, par exemple param([string]$Dossier). On appelle ensuite le script avec -Dossier \"C:/Logs\" ou par position.",
      },
      {
        id: "m122-f2",
        moduleId: "m122",
        front: "Que signifie un code de sortie égal à 0 ?",
        back: "Le programme s'est terminé avec succès. Toute valeur différente de 0 signale une erreur.",
      },
      {
        id: "m122-f3",
        moduleId: "m122",
        front: "Qu'est-ce qu'un script idempotent ?",
        back: "Un script qu'on peut exécuter plusieurs fois de suite sans changer le résultat final ni abîmer les données.",
      },
      {
        id: "m122-f4",
        moduleId: "m122",
        front: "Pourquoi mettre un chemin entre guillemets en PowerShell ?",
        back: "Pour que les espaces et caractères spéciaux dans le chemin soient traités comme un seul argument.",
      },
      {
        id: "m122-f5",
        moduleId: "m122",
        front: "À quoi servent $ErrorActionPreference = 'Stop' et Set-StrictMode -Version Latest ?",
        back: "Le premier arrête le script à la première erreur en la transformant en exception ; le second refuse les variables non définies et les erreurs de syntaxe.",
      },
    ],
    exercises: [
      {
        id: "m122-e1",
        moduleId: "m122",
        type: "qcm",
        difficulty: "facile",
        title: "Automatiser ou pas ?",
        prompt:
          "Quel est le meilleur premier réflexe avant d'écrire un script pour automatiser une tâche ?",
        hint: "Automatiser une procédure floue ne fait que produire des erreurs plus vite.",
        options: [
          "Décrire précisément les étapes manuelles et vérifier qu'elles sont stables et répétitives.",
          "Écrire directement le script le plus court possible, puis le tester en production.",
          "Choisir le langage le plus récent avant de comprendre la tâche.",
          "Automatiser aussi les tâches qui demandent un jugement humain au cas par cas.",
        ],
        correct: 0,
        explanation:
          "On automatise bien ce qui est compris, stable et répétitif. Écrire sans analyse ou tester en production fait perdre du temps et peut abîmer des données. Les tâches qui exigent un jugement au cas par cas se prêtent mal à une automatisation complète.",
      },
      {
        id: "m122-e2",
        moduleId: "m122",
        type: "fill",
        difficulty: "moyen",
        title: "Un script PowerShell qui vérifie son paramètre",
        prompt: "Complète ce script pour qu'il s'arrête à la première erreur et refuse un dossier introuvable.",
        hint: "Le bloc param, la variable du dossier, puis la commande qui termine le script.",
        text: "[[1]](\n  [Parameter(Mandatory = $true)]\n  [string]$Dossier\n)\n\n$ErrorActionPreference = '[[2]]'\n\nif (-not (Test-Path -Path [[3]] -PathType Container)) {\n  Write-Error \"Dossier introuvable\"\n  exit 1\n}",
        lang: "powershell",
        blanks: [
          { accept: ["param"], width: 6, placeholder: "?" },
          { accept: ["Stop"], width: 6, placeholder: "?" },
          { accept: ["$Dossier"], width: 10, placeholder: "?" },
        ],
        bank: ["param", "Stop", "$Dossier", "Continue", "function", "$args"],
        explanation:
          "param(...) déclare le paramètre $Dossier. $ErrorActionPreference = 'Stop' transforme les erreurs en exceptions et arrête le script. Test-Path vérifie que le dossier existe, et exit 1 termine immédiatement le script avec un code d'échec, ce que le planificateur pourra détecter.",
      },
      {
        id: "m122-e3",
        moduleId: "m122",
        type: "order",
        difficulty: "moyen",
        title: "Déployer une automatisation fiable",
        prompt: "Remets dans l'ordre les étapes de mise en place d'un script de sauvegarde planifié.",
        items: [
          "Décrire la tâche et le résultat attendu (quoi sauvegarder, où, à quelle fréquence).",
          "Préparer un dossier de test avec des copies de fichiers.",
          "Écrire le script avec des paramètres validés et un mode -DryRun (simulation).",
          "Ajouter la gestion des erreurs, les codes de sortie et le journal.",
          "Tester le cas normal, le dossier absent et une double exécution.",
          "Planifier le script et vérifier régulièrement le journal et les alertes.",
        ],
        explanation:
          "On spécifie avant de coder, on développe sur une copie, on blinde le script (erreurs, journal), on le teste y compris dans les cas d'échec, puis seulement on le planifie. Surveiller le journal fait partie de l'automatisation : un script qui échoue en silence est pire qu'une tâche manuelle.",
      },
      {
        id: "m122-e4",
        moduleId: "m122",
        type: "debug",
        difficulty: "moyen",
        title: "Le compteur qui écrase tout",
        prompt:
          "Ce script PowerShell devrait afficher le nombre total de lignes de tous les fichiers .log du dossier, mais il n'affiche que le nombre de lignes du dernier fichier lu. Clique sur la ligne fautive.",
        hint: "Regarde comment $total évolue à chaque tour de boucle.",
        code: `$dossier = 'logs'
$total = 0
foreach ($fichier in Get-ChildItem -Path $dossier -Filter *.log) {
    $lignes = Get-Content -Path $fichier.FullName
    $total = $lignes.Count
}
Write-Output "Total : $total lignes"`,
        lang: "powershell",
        buggyLine: 5,
        fixedCode: `$dossier = 'logs'
$total = 0
foreach ($fichier in Get-ChildItem -Path $dossier -Filter *.log) {
    $lignes = Get-Content -Path $fichier.FullName
    $total += $lignes.Count
}
Write-Output "Total : $total lignes"`,
        explanation:
          "Ligne 5, $total = $lignes.Count écrase la valeur accumulée à chaque fichier. Il faut $total += $lignes.Count pour additionner. Le résultat final ne comptait donc que le dernier fichier parcouru par Get-ChildItem.",
      },
      {
        id: "m122-e5",
        moduleId: "m122",
        type: "truefalse",
        difficulty: "moyen",
        title: "Idempotence d'une sauvegarde",
        prompt:
          "Un script de sauvegarde planifié doit pouvoir être relancé deux fois le même jour sans créer de doublons gênants ni écraser une sauvegarde valide.",
        hint: "Pense au nom des archives et à ce qui se passe si le script échoue à mi-parcours puis est relancé.",
        correct: true,
        explanation:
          "Vrai. Un bon script planifié est idempotent : il vérifie ce qui existe déjà (par exemple un fichier nommé avec la date du jour), écrit dans un fichier temporaire puis le renomme, et peut être relancé sans effet indésirable. Sans cela, une relance après incident peut corrompre ou dupliquer des données.",
      },
      {
        id: "m122-e6",
        moduleId: "m122",
        type: "fill",
        difficulty: "moyen",
        title: "Extraire les erreurs d'un journal",
        prompt:
          "Complète le script PowerShell qui reçoit une liste de lignes de journal et compte celles qui commencent par ERROR, après avoir retiré les espaces au début et à la fin.",
        hint: "Pour chaque ligne, utilise .Trim() puis .StartsWith('ERROR').",
        text: "$compteur = 0\nforeach ($ligne in $lignes) {\n  if ($ligne.[[1]]().StartsWith('[[2]]')) {\n    $compteur[[3]]\n  }\n}\nWrite-Output [[4]]",
        lang: "powershell",
        blanks: [
          { accept: ["Trim"], width: 6, placeholder: "?" },
          { accept: ["ERROR"], width: 8, placeholder: "?" },
          { accept: ["++", "+= 1"], width: 6, placeholder: "?" },
          { accept: ["$compteur"], width: 11, placeholder: "?" },
        ],
        bank: ["Trim", "ERROR", "++", "$compteur", "ToUpper", "ERREUR", "--"],
        explanation:
          ".Trim() enlève les espaces de début et de fin, puis .StartsWith('ERROR') vérifie le préfixe exact. On ne compte ni ERREUR ni une ligne où ERROR apparaît au milieu du message. Une erreur classique est d'utiliser -match 'ERROR', qui compte aussi la ligne INFO : aucune ERROR.",
      },
    ],
  },
  {
    id: "m320",
    code: "320",
    title: "Programmer orienté objet",
    tagline: "Modéliser le monde en objets qui protègent leurs données et exposent des comportements clairs.",
    year: 2,
    branch: "programmation",
    kind: "ecole",
    periods: "40 périodes",
    description:
      "Tu passes d'une programmation de fonctions à une programmation d'objets qui collaborent en C#. Tu verras comment une classe protège son état, comment l'héritage et la composition permettent de réutiliser du code, et comment modéliser un domaine proprement.",
    objectives: [
      "Distinguer classe, objet et instance, et écrire une classe avec constructeur, attributs et méthodes.",
      "Appliquer l'encapsulation pour protéger les invariants d'un objet.",
      "Choisir entre héritage et composition, et exploiter le polymorphisme.",
      "Esquisser un diagramme de classes UML et appliquer les principes de responsabilité unique.",
    ],
    lessons: [
      {
        id: "m320-l1",
        title: "Objets, classes et encapsulation",
        duration: 9,
        summary:
          "Une classe est un moule, un objet est une instance concrète. Tu apprends à lui donner des responsabilités et à protéger son état interne.",
        blocks: [
          {
            type: "p",
            text: "En programmation orientée objet, tu regroupes dans une même unité les données qui décrivent une chose et les opérations qui la concernent. Une classe est le plan de fabrication ; un objet (ou une instance) est une réalisation concrète de ce plan, avec ses propres valeurs.",
          },
          {
            type: "code",
            lang: "csharp",
            title: "Une classe qui protège son solde",
            code: `public class Compte
{
    private decimal solde;

    public string Titulaire { get; }

    public decimal Solde => solde;

    public Compte(string titulaire, decimal soldeInitial = 0m)
    {
        if (soldeInitial < 0)
        {
            throw new ArgumentException("Le solde initial ne peut pas être négatif");
        }

        Titulaire = titulaire;
        solde = soldeInitial;
    }

    public void Deposer(decimal montant)
    {
        if (montant <= 0)
        {
            throw new ArgumentException("Montant invalide");
        }
        solde += montant;
    }

    public void Retirer(decimal montant)
    {
        if (montant <= 0 || montant > solde)
        {
            throw new InvalidOperationException("Retrait impossible");
        }
        solde -= montant;
    }
}`,
          },
          {
            type: "h",
            text: "L'encapsulation, pourquoi faire ?",
          },
          {
            type: "list",
            items: [
              "L'objet garantit ses règles : ici, le solde ne devient jamais négatif.",
              "L'extérieur utilise des méthodes (Deposer, Retirer) au lieu de bricoler les données directement.",
              "Tu peux changer l'intérieur de la classe sans casser les codes qui l'utilisent, tant que l'interface reste la même.",
              "Une propriété en lecture seule comme Solde permet la lecture sans autoriser l'écriture sauvage.",
            ],
          },
          {
            type: "callout",
            variant: "key",
            title: "Un objet responsable de ses propres règles",
            text: "Si un code extérieur doit vérifier trois conditions avant de modifier un attribut, cet attribut devrait probablement être privé et la vérification déplacée dans une méthode.",
          },
          {
            type: "table",
            headers: ["Terme", "Définition", "Exemple"],
            rows: [
              ["Classe", "Le moule qui décrit attributs et méthodes", "Compte"],
              ["Objet / instance", "Une valeur concrète créée avec new", "var c = new Compte(\"Ana\", 100m);"],
              ["Attribut / champ", "Une donnée portée par l'objet", "Titulaire, solde (privé)"],
              ["Méthode", "Une action que l'objet sait faire", "c.Deposer(50m);"],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Évite la classe « sac de données »",
            text: "Une classe qui n'a que des attributs publics et aucun comportement oblige le reste du programme à gérer ses règles. En orienté objet, les données et les règles qui les protègent vont ensemble.",
          },
        ],
        takeaways: [
          "Une classe est un moule ; un objet est une instance créée avec new.",
          "L'encapsulation protège l'état interne et garantit les invariants de l'objet.",
          "Une méthode valide ses entrées et maintient l'objet dans un état cohérent.",
        ],
      },
      {
        id: "m320-l2",
        title: "Héritage, polymorphisme et composition",
        duration: 10,
        summary:
          "Réutiliser du code sans créer de dépendances fragiles : comprendre « est-un », « a-un », et le polymorphisme.",
        blocks: [
          {
            type: "p",
            text: "Deux classes peuvent partager du code de deux façons. L'héritage exprime une relation « est-un » : un Chien est un Animal. La composition exprime une relation « a-un » : une Voiture a un Moteur. Les deux sont utiles, mais elles n'ont pas le même coût en couplage.",
          },
          {
            type: "code",
            lang: "csharp",
            title: "Héritage et polymorphisme",
            code: `public abstract class Animal
{
    public string Nom { get; }

    protected Animal(string nom)
    {
        Nom = nom;
    }

    public abstract string Parler();
}

public class Chien : Animal
{
    public Chien(string nom) : base(nom) { }

    public override string Parler() => Nom + " aboie";
}

public class Chat : Animal
{
    public Chat(string nom) : base(nom) { }

    public override string Parler() => Nom + " miaule";
}

public static class Program
{
    public static void Main()
    {
        var animaux = new List<Animal> { new Chien("Rex"), new Chat("Mina") };
        foreach (var animal in animaux)
        {
            Console.WriteLine(animal.Parler());
        }
    }
}`,
          },
          {
            type: "table",
            headers: ["Critère", "Héritage (est-un)", "Composition (a-un)"],
            rows: [
              ["Relation", "La sous-classe est une spécialisation de la classe parente", "La classe utilise un autre objet pour remplir une partie de son rôle"],
              ["Couplage", "Fort : la sous-classe dépend des détails du parent", "Plus souple : on dépend d'une interface ou d'un contrat"],
              ["Exemple", "Chien : Animal", "Voiture possède un Moteur"],
              ["Risque", "Hiérarchies profondes et fragiles", "Délégation parfois plus verbeuse"],
            ],
          },
          {
            type: "h",
            text: "Le polymorphisme en une idée",
          },
          {
            type: "p",
            text: "Dans la boucle ci-dessus, on appelle animal.Parler() sans savoir si l'objet est un Chien ou un Chat. Chaque objet choisit sa propre version de Parler(). C'est le polymorphisme : un même appel, des comportements différents selon le type réel de l'objet. Pour que cela reste sain, une sous-classe doit pouvoir remplacer son parent sans surprendre l'appelant (principe de substitution de Liskov).",
          },
          {
            type: "callout",
            variant: "tip",
            title: "Compose plutôt que d'hériter… quand la relation n'est pas « est-un »",
            text: "Si tu hérites juste pour récupérer deux méthodes utilitaires, tu crées un faux « est-un ». Préfère un objet collaborateur injecté dans le constructeur : c'est plus facile à tester et à remplacer.",
          },
          {
            type: "callout",
            variant: "warning",
            title: "Héritage = couplage fort",
            text: "Modifier une méthode du parent peut casser silencieusement toutes les sous-classes. Ne crée une hiérarchie que si la spécialisation est réelle et si chaque sous-classe honore le contrat du parent.",
          },
        ],
        takeaways: [
          "L'héritage exprime « est-un » ; la composition exprime « a-un ».",
          "Le polymorphisme permet d'appeler la même méthode sur des objets de types différents.",
          "Une sous-classe doit pouvoir remplacer son parent sans casser le programme.",
        ],
      },
      {
        id: "m320-l3",
        title: "Modéliser proprement",
        duration: 9,
        summary:
          "Du diagramme UML au code maintenable : responsabilités, principes SOLID et injection de dépendances.",
        blocks: [
          {
            type: "p",
            text: "Avant d'écrire une classe, demande-toi de quoi elle est responsable. Un diagramme de classes UML sert à discuter de cette conception : classes, attributs, méthodes, relations et cardinalités (1, 0..1, 1..*, etc.). Un bon modèle tient sur une page et se lit sans explication.",
          },
          {
            type: "table",
            headers: ["Principe (SOLID)", "Idée clé", "En pratique"],
            rows: [
              ["S — Responsabilité unique", "Une classe n'a qu'une raison de changer", "Une classe Facture ne calcule pas aussi les e-mails"],
              ["O — Ouvert / fermé", "On étend sans modifier l'existant", "Ajouter un mode de paiement sans toucher au panier"],
              ["L — Substitution de Liskov", "Une sous-classe remplace le parent", "Pas de méthode héritée qui lève « non supporté »"],
              ["I — Ségrégation des interfaces", "Mieux vaut plusieurs interfaces ciblées qu'une interface fourre-tout", "Un contrat imprimable n'oblige pas à implémenter payer()"],
              ["D — Inversion des dépendances", "Dépendre d'abstractions, pas d'implémentations concrètes", "Injecter un service de notification plutôt que l'instancier en dur"],
            ],
          },
          {
            type: "code",
            lang: "csharp",
            title: "Injection de dépendance simple",
            code: `public interface INotificateur
{
    void Envoyer(string message);
}

public class Commande
{
    public int Id { get; set; }
    public string Statut { get; set; } = "";
}

public class ServiceCommande
{
    private readonly INotificateur notificateur;

    public ServiceCommande(INotificateur notificateur)
    {
        this.notificateur = notificateur;
    }

    public void Valider(Commande commande)
    {
        commande.Statut = "validée";
        notificateur.Envoyer("Commande " + commande.Id + " validée");
    }
}

public class NotificateurConsole : INotificateur
{
    public void Envoyer(string message) => Console.WriteLine(message);
}

public class NotificateurMemoire : INotificateur
{
    private readonly List<string> messages;
    public NotificateurMemoire(List<string> messages) => this.messages = messages;
    public void Envoyer(string message) => messages.Add(message);
}

public static class Program
{
    public static void Main()
    {
        // En production
        var service = new ServiceCommande(new NotificateurConsole());

        // En test : un faux notificateur qui enregistre les messages
        var messages = new List<string>();
        var serviceTest = new ServiceCommande(new NotificateurMemoire(messages));
    }
}`,
          },
          {
            type: "list",
            items: [
              "Nomme les classes au singulier et les méthodes par un verbe à l'infinitif (PascalCase en C#).",
              "Une méthode de plus de 15-20 lignes ou une classe de plus de 200 lignes mérite d'être questionnée.",
              "Modélise les relations importantes, pas chaque attribut : le diagramme est un outil de communication.",
              "Vérifie les cardinalités : un client passe-t-il 0..1 ou 1..* commandes ?",
            ],
          },
          {
            type: "callout",
            variant: "info",
            title: "UML sans bureaucratie",
            text: "Trois boîtes et quatre flèches suffisent souvent à clarifier un design. L'objectif n'est pas de produire un document parfait, mais de repérer les responsabilités floues avant de coder.",
          },
        ],
        takeaways: [
          "Une classe doit avoir une responsabilité claire et unique.",
          "Dépendre d'un contrat (interface, objet injecté) rend le code plus testable et plus souple.",
          "UML sert à communiquer une conception : classes, relations et cardinalités essentielles.",
        ],
      },
    ],
    flashcards: [
      {
        id: "m320-f1",
        moduleId: "m320",
        front: "Quelle est la différence entre une classe et un objet ?",
        back: "La classe est le moule (attributs + méthodes) ; l'objet est une instance concrète créée à partir de ce moule avec new.",
      },
      {
        id: "m320-f2",
        moduleId: "m320",
        front: "Que protège l'encapsulation ?",
        back: "L'état interne d'un objet : il n'est modifié que par ses propres méthodes, qui garantissent les règles (invariants).",
      },
      {
        id: "m320-f3",
        moduleId: "m320",
        front: "Héritage ou composition : quelle relation chacune exprime-t-elle ?",
        back: "L'héritage exprime « est-un » ; la composition exprime « a-un ».",
      },
      {
        id: "m320-f4",
        moduleId: "m320",
        front: "Qu'est-ce que le polymorphisme ?",
        back: "La capacité d'appeler la même méthode sur des objets de types différents, chacun exécutant sa propre version.",
      },
      {
        id: "m320-f5",
        moduleId: "m320",
        front: "Que dit le principe de responsabilité unique ?",
        back: "Une classe ne doit avoir qu'une seule raison de changer : elle assume une responsabilité claire.",
      },
    ],
    exercises: [
      {
        id: "m320-e1",
        moduleId: "m320",
        type: "qcm",
        difficulty: "facile",
        title: "Le rôle de l'encapsulation",
        prompt: "Que signifie encapsuler les données dans une classe ?",
        hint: "Pense à ce que le code extérieur est autorisé à faire.",
        options: [
          "Regrouper les données et les méthodes et n'exposer que ce qui est nécessaire.",
          "Rendre tous les attributs publics pour que n'importe qui puisse les modifier.",
          "Supprimer les méthodes pour ne garder que les attributs.",
          "Créer une classe parente pour chaque attribut.",
        ],
        correct: 0,
        explanation:
          "Encapsuler, c'est cacher l'état interne derrière une interface contrôlée : des méthodes valident les modifications. Des attributs publics laissent le code extérieur violer les règles de l'objet. Il ne s'agit ni de supprimer les méthodes ni d'hériter de chaque attribut.",
      },
      {
        id: "m320-e2",
        moduleId: "m320",
        type: "multi",
        difficulty: "moyen",
        title: "Vrai ou faux sur l'héritage et le polymorphisme",
        prompt: "Sélectionne toutes les affirmations correctes.",
        hint: "Il y a trois bonnes réponses.",
        options: [
          "L'héritage exprime une relation « est-un ».",
          "La composition crée toujours un couplage plus fort que l'héritage.",
          "Le polymorphisme permet de remplacer un objet par un autre qui respecte le même contrat.",
          "Une sous-classe doit pouvoir remplacer sa classe parente sans casser le programme.",
          "Pour réutiliser deux lignes de code, il faut toujours créer une classe parente.",
        ],
        correct: [0, 2, 3],
        explanation:
          "L'héritage est bien une relation « est-un » (1), et le polymorphisme repose sur la substituabilité (3 et 4, principe de Liskov). La composition est en général moins couplée que l'héritage (2 est faux). Et on ne crée pas une hiérarchie pour économiser deux lignes : la composition ou une simple fonction suffit souvent (5 est faux).",
      },
      {
        id: "m320-e3",
        moduleId: "m320",
        type: "match",
        difficulty: "moyen",
        title: "Associe chaque concept à sa définition",
        prompt: "Relie chaque terme de gauche à la bonne définition.",
        hint: "Le polymorphisme concerne un même appel avec des comportements différents.",
        pairs: [
          { left: "Classe", right: "Moule qui définit attributs et méthodes" },
          { left: "Instance", right: "Objet concret créé à partir d'une classe" },
          { left: "Encapsulation", right: "Protection de l'état interne derrière une interface" },
          { left: "Polymorphisme", right: "Même appel, comportements différents selon l'objet" },
        ],
        explanation:
          "La classe décrit, l'instance existe. L'encapsulation contrôle l'accès à l'état. Le polymorphisme permet d'écrire animal.Parler() sans connaître le type exact de l'animal.",
      },
      {
        id: "m320-e4",
        moduleId: "m320",
        type: "order",
        difficulty: "moyen",
        title: "Créer et utiliser un objet",
        prompt: "Remets dans l'ordre les étapes de création et d'utilisation d'un compte en banque.",
        items: [
          "Définir la classe Compte avec ses attributs et son constructeur.",
          "Valider les paramètres dans le constructeur (solde initial non négatif).",
          "Créer une instance avec new Compte(\"Ana\", 100m).",
          "Appeler une méthode comme Deposer(50m) pour faire évoluer l'état.",
          "Lire le résultat avec la propriété Solde.",
        ],
        explanation:
          "On définit d'abord le moule et ses règles, puis on crée l'instance. Les méthodes transforment l'état de façon contrôlée et les propriétés en lecture seule permettent de le consulter. Une méthode ne s'appelle pas sur la classe elle-même mais sur une instance.",
      },
      {
        id: "m320-e5",
        moduleId: "m320",
        type: "debug",
        difficulty: "moyen",
        title: "Le panier fantôme",
        prompt:
          "La méthode Ajouter lève une NullReferenceException. Clique sur la ligne où l'erreur se produit.",
        hint: "Un champ List<string> déclaré sans new() vaut null tant que rien ne l'initialise.",
        code: `public class Panier
{
    private List<string> articles;

    public void Ajouter(string article)
    {
        articles.Add(article);
    }

    public int Total()
    {
        return articles.Count;
    }
}`,
        lang: "csharp",
        buggyLine: 7,
        fixedCode: `public class Panier
{
    private List<string> articles = new();

    public void Ajouter(string article)
    {
        articles.Add(article);
    }

    public int Total()
    {
        return articles.Count;
    }
}`,
        explanation:
          "Ligne 7, articles vaut null car le champ n'a jamais été initialisé : articles.Add(article) lève une NullReferenceException. Il faut créer la liste à la déclaration (private List<string> articles = new();) ou dans le constructeur.",
      },
      {
        id: "m320-e6",
        moduleId: "m320",
        type: "fill",
        difficulty: "moyen",
        title: "Un compte qui refuse le découvert",
        prompt:
          "Complète la classe Compte pour qu'un retrait supérieur au solde soit refusé : le solde ne doit jamais devenir négatif. Le solde est privé et exposé en lecture seule par la propriété Solde.",
        hint: "Vérifie montant > 0 et montant <= solde avant de soustraire dans Retirer.",
        text: "public class Compte\n{\n  private decimal solde;\n\n  public decimal Solde => solde;\n\n  public Compte(decimal soldeInitial)\n  {\n    solde = soldeInitial;\n  }\n\n  public void Deposer(decimal montant)\n  {\n    if (montant > 0)\n    {\n      solde [[1]] montant;\n    }\n  }\n\n  public void Retirer(decimal montant)\n  {\n    if (montant > 0 && montant [[2]] solde)\n    {\n      solde [[3]] montant;\n    }\n  }\n}",
        lang: "csharp",
        blanks: [
          { accept: ["+="], width: 5, placeholder: "?" },
          { accept: ["<="], width: 5, placeholder: "?" },
          { accept: ["-="], width: 5, placeholder: "?" },
        ],
        bank: ["+=", "-=", "<=", ">=", ">", "="],
        explanation:
          "Deposer ajoute le montant avec += ; Retirer vérifie que le montant est positif et inférieur ou égal au solde avant de soustraire avec -=. Le solde ne peut donc jamais devenir négatif. Une erreur fréquente est d'utiliser >= ou de soustraire sans vérifier le découvert possible.",
      },
      {
        id: "m320-e7",
        moduleId: "m320",
        type: "open",
        difficulty: "difficile",
        title: "Modéliser une réservation de cinéma",
        prompt:
          "Rédige la conception d'une classe Reservation pour un cinéma : ses attributs (en précisant lesquels sont privés), ses méthodes principales et au moins une règle d'invariance qu'elle doit garantir. Ajoute une phrase sur la relation avec la classe Séance.",
        hint: "Pense aux états possibles d'une réservation et aux actions : réserver des places, confirmer, annuler.",
        modelAnswer:
          "Classe Reservation : champs privés id, places (entier > 0) et statut (\"en attente\", \"confirmée\", \"annulée\") ; propriétés en lecture seule Film et Seance. Méthodes : Confirmer() (passe de « en attente » à « confirmée »), Annuler() (passe à « annulée », interdit si déjà annulée), ModifierPlaces(int n) (valide n > 0 et disponible). Invariants : places >= 0, une réservation annulée ne peut plus être confirmée, le nombre de places réservées ne dépasse jamais la capacité de la séance. Relation : une Reservation est liée à une Seance (association 1..* réservations pour une séance) ; la Seance gère les places disponibles et Reservation lui demande la disponibilité via une méthode, sans modifier directement ses attributs. Exemple juste : une réservation n'est pas une séance (pas d'héritage : pas de Reservation : Seance), mais elle possède une référence vers sa séance (composition/association).",
        explanation:
          "On attend une classe cohérente avec des champs privés, des méthodes qui portent les règles métier et au moins un invariant clair. Les pièges classiques : mettre tous les champs publics, créer un héritage Reservation : Seance (faux « est-un »), ou laisser l'appelant vérifier lui-même la capacité de la salle. Compare ta réponse à la correction et note ce que tu dois revoir.",
      },
    ],
  },
  {
    id: "m323",
    code: "323",
    title: "Programmer de manière fonctionnelle",
    tagline: "Des fonctions pures, des données transformées sans effet de bord, des programmes plus faciles à tester.",
    year: 3,
    branch: "programmation",
    kind: "ecole",
    periods: "40 périodes",
    description:
      "Le style fonctionnel consiste à composer des fonctions pures et à transformer des données sans les modifier. Tu apprends les records immuables, LINQ (Where, Select, Aggregate), la composition, les closures et la récursivité, avec des exemples concrets en C#.",
    objectives: [
      "Reconnaître et écrire des fonctions pures, et éviter de modifier les données reçues.",
      "Transformer des collections avec LINQ (Where, Select, Aggregate) et enchaîner les opérations.",
      "Écrire une fonction récursive avec un cas de base et un cas récursif.",
      "Utiliser les closures et choisir comment signaler une erreur dans un style fonctionnel.",
    ],
    lessons: [
      {
        id: "m323-l1",
        title: "Fonctions pures et immutabilité",
        duration: 8,
        summary:
          "Une fonction pure dépend uniquement de ses paramètres et ne modifie rien autour d'elle. C'est la base de tout le reste.",
        blocks: [
          {
            type: "p",
            text: "Une fonction pure possède deux propriétés : pour les mêmes arguments, elle retourne toujours le même résultat, et elle ne produit aucun effet de bord. Un effet de bord, c'est tout ce qui touche au monde extérieur : modifier une liste reçue, changer une variable globale, écrire dans un fichier, appeler Console.WriteLine ou Random.Shared.",
          },
          {
            type: "code",
            lang: "csharp",
            title: "Impur contre pur",
            code: `// Impure : modifie la liste reçue
static List<string> AjouterImpur(List<string> panier, string article)
{
    panier.Add(article);
    return panier;
}

// Pure : retourne une nouvelle liste
static List<string> AjouterPur(List<string> panier, string article)
{
    return panier.Append(article).ToList();
}

var panier = new List<string> { "pain" };
var nouveau = AjouterPur(panier, "lait");
// panier vaut toujours ["pain"]`,
          },
          {
            type: "table",
            headers: ["Fonction pure", "Fonction impure"],
            rows: [
              ["Même entrée → même sortie", "Le résultat peut dépendre de l'heure, du hasard ou d'une variable globale"],
              ["Aucune mutation des arguments", "Modifie les objets reçus ou l'état extérieur"],
              ["Testable sans mise en place complexe", "Nécessite des mocks, un état initial, un ordre d'appel"],
              ["Facile à mettre en cache ou à paralléliser", "Difficile à isoler et à raisonner"],
            ],
          },
          {
            type: "callout",
            variant: "key",
            title: "Effet de bord",
            text: "Toute modification qui dépasse la valeur retournée par la fonction est un effet de bord. Les programmes réels en ont besoin (afficher, enregistrer, appeler une API) : l'idée est de les concentrer aux frontières du programme et de garder le cœur métier pur.",
          },
          {
            type: "callout",
            variant: "tip",
            title: "Copier avant de modifier",
            text: "Avec une liste : var copie = original.ToList(). Avec un record : var copie = original with { Prix = 10 }; le record d'origine reste intact. Attention : la copie est superficielle ; si l'objet contient une liste imbriquée, il faut aussi la copier.",
          },
          {
            type: "p",
            text: "Pourquoi se donner cette discipline ? Parce qu'un cœur de code pur se teste avec de simples entrées/sorties et se comprend sans connaître tout le programme. Les bugs liés aux modifications imprévues d'un objet partagé disparaissent.",
          },
        ],
        takeaways: [
          "Une fonction pure retourne toujours le même résultat pour les mêmes arguments et ne modifie rien d'extérieur.",
          "Évite de muter les listes et objets reçus : crée des copies avec ToList() ou with sur un record.",
          "Concentre les effets de bord (I/O, affichage, réseau) aux frontières du programme.",
        ],
      },
      {
        id: "m323-l2",
        title: "Where, Select, Aggregate et composition",
        duration: 10,
        summary:
          "Trois opérateurs LINQ pour transformer des collections sans boucle manuelle : chacun exprime une intention différente.",
        blocks: [
          {
            type: "p",
            text: "En style fonctionnel, on décrit ce que l'on veut obtenir plutôt que comment parcourir la collection. Select transforme chaque élément, Where garde ceux qui passent un test, Aggregate agrège toute la collection en une seule valeur. Les opérateurs LINQ retournent une nouvelle séquence ou une nouvelle valeur, sans modifier l'original.",
          },
          {
            type: "code",
            lang: "csharp",
            title: "Un pipeline lisible",
            code: `var commandes = new[]
{
    new Commande("Ana", 100m, 2, Payee: true),
    new Commande("Léo", 50m, 1, Payee: false),
    new Commande("Zoé", 20m, 3, Payee: true),
};

var totalPaye = commandes
    .Where(c => c.Payee)
    .Select(c => c.PrixHT * c.Quantite)
    .Aggregate(0m, (total, montant) => total + montant);

Console.WriteLine(totalPaye); // 260

public record Commande(string Client, decimal PrixHT, int Quantite, bool Payee);`,
          },
          {
            type: "table",
            headers: ["Méthode", "Rôle", "Résultat"],
            rows: [
              ["Select(fn)", "Transformer chaque élément", "Nouvelle séquence de même longueur"],
              ["Where(fn)", "Garder les éléments pour lesquels fn retourne true", "Nouvelle séquence, longueur ≤ originale"],
              ["Aggregate(initial, fn)", "Agréger les éléments en une valeur (somme, objet, chaîne…)", "La valeur accumulée"],
              ["FirstOrDefault(fn)", "Trouver le premier élément qui correspond", "L'élément ou null par défaut"],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Trois pièges fréquents",
            text: "1) Un Select dont la lambda ne retourne rien ne compile pas ou produit des valeurs par défaut. 2) foreach sert à produire un effet, pas à transformer : utilise Select pour créer une nouvelle séquence. 3) List<T>.Sort() modifie la liste d'origine : écris commandes.OrderBy(...).ToList() ou trie une copie pour rester immutable.",
          },
          {
            type: "code",
            lang: "csharp",
            title: "Composer de petites fonctions",
            code: `Func<Personne, bool> estAdulte = p => p.Age >= 18;
Func<Personne, string> nomComplet = p => p.Prenom + " " + p.Nom;
Func<string, string> enMajuscules = t => t.ToUpper();

var adultes = personnes
    .Where(estAdulte)
    .Select(nomComplet)
    .Select(enMajuscules)
    .ToList();`,
          },
          {
            type: "callout",
            variant: "tip",
            title: "Nomme tes fonctions intermédiaires",
            text: "Une lambda de trois lignes est moins lisible qu'une méthode nommée EstAdulte ou NomComplet. Les noms servent aussi de documentation et se réutilisent dans les tests.",
          },
        ],
        takeaways: [
          "Where sélectionne, Select transforme, Aggregate agrège : chacun a une intention claire.",
          "LINQ ne modifie pas la collection d'origine ; attention toutefois à List<T>.Sort() qui, lui, mute.",
          "Découpe les pipelines en petites fonctions pures nommées et réutilisables.",
        ],
      },
      {
        id: "m323-l3",
        title: "Récursivité, closures et erreurs",
        duration: 10,
        summary:
          "Une fonction peut s'appeler elle-même, capturer son environnement ou signaler un problème. Trois outils puissants, trois pièges à connaître.",
        blocks: [
          {
            type: "p",
            text: "La récursivité consiste à résoudre un problème en le ramenant à une version plus petite du même problème. Toute fonction récursive a besoin de deux éléments : un cas de base (qui s'arrête) et un cas récursif (qui progresse vers le cas de base).",
          },
          {
            type: "code",
            lang: "csharp",
            title: "Sommer un tableau imbriqué",
            code: `static int SommeProfonde(object valeur)
{
    if (valeur is int nombre)
    {
        return nombre; // cas de base
    }

    var total = 0;
    foreach (var element in (IEnumerable<object>)valeur)
    {
        total += SommeProfonde(element); // cas récursif
    }
    return total;
}

// Exemple : SommeProfonde(new object[] { 1, new object[] { 2, new object[] { 3, 4 } }, 5 }) == 15`,
          },
          {
            type: "h",
            text: "Closures : une fonction qui se souvient",
          },
          {
            type: "code",
            lang: "csharp",
            title: "Un compteur privé grâce à une closure",
            code: `static Func<int> CreerCompteur()
{
    var compte = 0;
    return () =>
    {
        compte += 1;
        return compte;
    };
}

var suivant = CreerCompteur();
Console.WriteLine(suivant()); // 1
Console.WriteLine(suivant()); // 2
// compte reste inaccessible de l'extérieur`,
          },
          {
            type: "list",
            items: [
              "Une closure capture les variables de son environnement au moment de sa création.",
              "En C#, une closure capture la variable elle-même, pas une copie de sa valeur au moment de la création.",
              "Pour signaler une erreur : retourne une valeur explicite (null, résultat de type Result<T>) ou lève une exception avec throw.",
              "N'utilise pas d'exception pour un cas normal de contrôle de flux ; réserve-la aux situations vraiment exceptionnelles.",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Toute récursion doit progresser",
            text: "Si chaque appel ne réduit pas le problème, la pile d'appels grandit jusqu'au débordement (StackOverflowException). Vérifie toujours que le cas de base est atteignable, y compris pour une entrée vide.",
          },
        ],
        takeaways: [
          "Une fonction récursive a un cas de base et un cas récursif qui progresse vers lui.",
          "Une closure capture les variables de son environnement et permet d'encapsuler un état privé.",
          "Retourne un résultat explicite ou lève une exception pour les cas réellement exceptionnels.",
        ],
      },
    ],
    flashcards: [
      {
        id: "m323-f1",
        moduleId: "m323",
        front: "Quelles sont les deux propriétés d'une fonction pure ?",
        back: "Pour les mêmes arguments, elle retourne toujours le même résultat, et elle ne produit aucun effet de bord.",
      },
      {
        id: "m323-f2",
        moduleId: "m323",
        front: "Quel opérateur LINQ utiliser pour garder seulement les éléments d'une collection qui vérifient une condition ?",
        back: "Where. Select transforme tous les éléments, Aggregate les agrège en une seule valeur.",
      },
      {
        id: "m323-f3",
        moduleId: "m323",
        front: "Quel est le piège de foreach quand on veut transformer une collection ?",
        back: "foreach sert à produire un effet, pas à créer une nouvelle collection. Utilise Select (LINQ) pour transformer.",
      },
      {
        id: "m323-f4",
        moduleId: "m323",
        front: "Quelles sont les deux parties obligatoires d'une fonction récursive ?",
        back: "Un cas de base qui arrête les appels, et un cas récursif qui appelle la fonction sur un problème plus petit.",
      },
      {
        id: "m323-f5",
        moduleId: "m323",
        front: "Qu'est-ce qu'une closure ?",
        back: "Une fonction qui capture et peut utiliser les variables de son environnement de création, même après la fin de la fonction externe.",
      },
    ],
    exercises: [
      {
        id: "m323-e1",
        moduleId: "m323",
        type: "qcm",
        difficulty: "facile",
        title: "Repérer la fonction pure",
        prompt: "Parmi ces quatre méthodes, laquelle est pure ?",
        hint: "Cherche celle qui ne modifie rien d'extérieur et ne dépend que de ses paramètres.",
        code: `static List<int> A(List<int> t) { t.Add(1); return t; }
static List<int> B(List<int> t) { return t.Append(1).ToList(); }
static int C(List<int> t) { Console.WriteLine(t.Count); return t.Count; }
static double D(List<int> t) { return t.Count + Random.Shared.NextDouble(); }`,
        lang: "csharp",
        options: ["A", "B", "C", "D"],
        correct: 1,
        explanation:
          "B retourne une nouvelle liste sans modifier t : elle est pure. A mute la liste reçue (effet de bord). C affiche dans la console (effet de bord). D dépend de Random.Shared, donc deux appels avec le même argument peuvent donner des résultats différents.",
      },
      {
        id: "m323-e2",
        moduleId: "m323",
        type: "fill",
        difficulty: "moyen",
        title: "Le pipeline à compléter",
        prompt:
          "Complète le pipeline pour garder les employés actifs, récupérer leurs noms et les concaténer en une chaîne séparée par des espaces.",
        hint: "Garder = Where, transformer = Select, agréger en une seule valeur = Aggregate.",
        text: "var noms = employes\n  .[[1]](e => e.Actif)\n  .[[2]](e => e.Nom)\n  .[[3]](\"\", (total, nom) => total + \" \" + nom);",
        lang: "csharp",
        blanks: [
          { accept: ["Where"], width: 8, placeholder: "?" },
          { accept: ["Select"], width: 8, placeholder: "?" },
          { accept: ["Aggregate"], width: 10, placeholder: "?" },
        ],
        bank: ["Where", "Select", "Aggregate", "ForEach", "FirstOrDefault"],
        explanation:
          "Where garde les employés actifs, Select extrait les noms, Aggregate les assemble en une seule chaîne avec la valeur initiale \"\". ForEach ne retourne pas de séquence et FirstOrDefault ne retourne qu'un seul élément.",
      },
      {
        id: "m323-e3",
        moduleId: "m323",
        type: "order",
        difficulty: "moyen",
        title: "Pipeline de commandes",
        prompt:
          "Remets dans l'ordre d'exécution les étapes du calcul du total TTC des commandes payées.",
        items: [
          "var payees = commandes.Where(c => c.Payee).ToList();",
          "var montants = payees.Select(c => c.PrixHT * c.Quantite).ToList();",
          "var totalHT = montants.Aggregate(0m, (a, b) => a + b);",
          "var totalTTC = totalHT * 1.081m;",
          "return Math.Round(totalTTC, 2);",
        ],
        lang: "csharp",
        explanation:
          "Chaque ligne dépend du résultat de la précédente : on filtre d'abord les commandes payées, on calcule leurs montants HT, on les additionne, on applique la TVA puis on arrondit. Enchaîner les opérateurs LINQ dans un seul pipeline revient au même, dans cet ordre.",
      },
      {
        id: "m323-e4",
        moduleId: "m323",
        type: "debug",
        difficulty: "moyen",
        title: "La liste d'origine modifiée",
        prompt:
          "Cette méthode devait garder la liste des scores intacte, mais l'appelant constate que scores a été triée après l'appel. Clique sur la ligne qui crée le problème.",
        hint: "En C#, affecter une liste à une autre variable ne la copie pas : les deux noms pointent vers le même objet.",
        code: `static List<int> ClasserMeilleurs(List<int> scores)
{
    // On veut garder la liste d'origine intacte
    var copie = scores;
    copie.Sort((a, b) => b - a);
    return copie.GetRange(0, 3);
}`,
        lang: "csharp",
        buggyLine: 4,
        fixedCode: `static List<int> ClasserMeilleurs(List<int> scores)
{
    // On veut garder la liste d'origine intacte
    var copie = scores.ToList();
    copie.Sort((a, b) => b - a);
    return copie.GetRange(0, 3);
}`,
        explanation:
          "Ligne 4, var copie = scores ne copie pas la liste : copie et scores référencent le même objet. Le Sort() modifie donc aussi scores. Il faut créer une nouvelle liste avec scores.ToList() (ou écrire scores.OrderByDescending(s => s).Take(3).ToList()).",
      },
      {
        id: "m323-e5",
        moduleId: "m323",
        type: "fill",
        difficulty: "moyen",
        title: "Analyser des commandes en style fonctionnel",
        prompt:
          "Complète la méthode AnalyserCommandes qui retourne un record Resultat (Nombre, Total) pour les commandes payées : Nombre = nombre de commandes payées, Total = somme des Prix × Quantite. Utilise Where, Select et Aggregate, sans modifier la collection reçue.",
        hint: "Filtre les commandes payées, transforme-les en montants avec Select, puis additionne avec Aggregate en partant de 0m.",
        text: "public record Commande(decimal Prix, int Quantite, bool Payee);\npublic record Resultat(int Nombre, decimal Total);\n\nstatic Resultat AnalyserCommandes(IEnumerable<Commande> commandes)\n{\n  var payees = commandes.[[1]](c => c.Payee).ToList();\n  var total = payees\n    .[[2]](c => c.Prix * c.Quantite)\n    .[[3]](0m, (somme, montant) => somme + montant);\n  return new Resultat([[4]], total);\n}",
        lang: "csharp",
        blanks: [
          { accept: ["Where"], width: 8, placeholder: "?" },
          { accept: ["Select"], width: 8, placeholder: "?" },
          { accept: ["Aggregate"], width: 10, placeholder: "?" },
          { accept: ["payees.Count"], width: 13, placeholder: "?" },
        ],
        bank: ["Where", "Select", "Aggregate", "payees.Count", "ForEach", "Sum"],
        explanation:
          "On filtre une seule fois avec Where, puis on calcule le total sur les commandes payées avec Select et Aggregate. Le premier argument de Aggregate (0m) est essentiel : sans valeur initiale, une séquence vide lèverait une exception. Les commandes non payées sont ignorées dans les deux calculs.",
      },
      {
        id: "m323-e6",
        moduleId: "m323",
        type: "fill",
        difficulty: "difficile",
        title: "Aplatir un tableau imbriqué (récursivité)",
        prompt:
          "Complète la méthode Aplatir qui retourne une nouvelle liste contenant tous les entiers, à n'importe quelle profondeur d'imbrication. Chaque élément est soit un int, soit un object[] imbriqué.",
        hint: "Si l'élément courant est un object[], appelle Aplatir sur lui ; sinon ajoute-le au résultat.",
        text: "static List<int> Aplatir(object[] tableau)\n{\n  var resultat = new List<int>();\n  foreach (var element in tableau)\n  {\n    if (element is object[] sousTableau)\n    {\n      resultat.[[1]](Aplatir([[2]]));\n    }\n    else\n    {\n      resultat.[[3]](([[4]])element);\n    }\n  }\n  return resultat;\n}",
        lang: "csharp",
        blanks: [
          { accept: ["AddRange"], width: 9, placeholder: "?" },
          { accept: ["sousTableau"], width: 12, placeholder: "?" },
          { accept: ["Add"], width: 5, placeholder: "?" },
          { accept: ["int"], width: 5, placeholder: "?" },
        ],
        bank: ["AddRange", "sousTableau", "Add", "int", "tableau", "ToList", "string"],
        explanation:
          "Le cas de base est implicite : un tableau sans sous-tableau renvoie ses entiers tels quels. Le cas récursif traite chaque sous-tableau avec Aplatir et ajoute son résultat avec AddRange. Chaque appel travaille sur un tableau plus petit, donc la récursion s'arrête toujours.",
      },
      {
        id: "m323-e7",
        moduleId: "m323",
        type: "open",
        difficulty: "moyen",
        title: "Select contre foreach, et l'intérêt des fonctions pures",
        prompt:
          "Explique en quelques phrases la différence entre Select et foreach. Puis explique pourquoi une fonction pure est plus facile à tester qu'une fonction qui modifie une variable globale.",
        hint: "Pense au résultat retourné par chaque construction, et à ce dont un test a besoin comme entrées.",
        modelAnswer:
          "Select retourne une nouvelle séquence (paresseuse, transformée en liste avec ToList()) contenant les résultats de la fonction appliquée à chaque élément ; foreach exécute un bloc pour chaque élément mais ne retourne rien et sert donc à produire un effet (afficher, enregistrer), pas à transformer des données. Une fonction pure dépend uniquement de ses arguments et ne modifie rien d'extérieur : pour la tester, il suffit de l'appeler avec une entrée et de comparer la sortie attendue, sans initialiser d'état global ni de mock. Une fonction qui lit ou modifie une variable globale dépend d'un contexte caché : le test doit recréer cet état avant chaque appel et peut être perturbé par l'ordre des tests.",
        explanation:
          "Les points attendus : Select retourne une séquence, foreach non ; foreach est destiné aux effets. Pour les tests : fonction pure = entrées/sorties déterministes, pas d'état caché, pas de mock ; fonction impure = dépend d'un état extérieur, résultats variables, tests plus fragiles et dépendants de l'ordre.",
      },
    ],
  },
  {
    id: "m321",
    code: "321",
    title: "Programmer des systèmes distribués",
    tagline: "Faire collaborer plusieurs machines sans perdre la tête quand le réseau tousse.",
    year: 4,
    branch: "programmation",
    kind: "ecole",
    periods: "40 périodes",
    description:
      "Un système distribué répartit le travail sur plusieurs machines qui communiquent par le réseau. Tu apprends les échanges client-serveur et asynchrones, les API REST avec C# (HttpClient), puis les réflexes de résilience et d'observabilité indispensables quand une panne est toujours possible.",
    objectives: [
      "Expliquer les caractéristiques d'un système distribué : latence, pannes partielles, absence d'état partagé.",
      "Concevoir et consommer une API REST en respectant les verbes HTTP et les codes de statut.",
      "Expliquer le rôle des files de messages et de l'asynchronisme pour découpler des services.",
      "Appliquer timeout, retry avec backoff, idempotence, circuit breaker et observabilité.",
    ],
    lessons: [
      {
        id: "m321-l1",
        title: "Du client-serveur aux API",
        duration: 9,
        summary:
          "Les composants d'un système distribué communiquent par messages. Tu apprends le modèle HTTP/REST et ce que change l'asynchronisme.",
        blocks: [
          {
            type: "p",
            text: "Dans un système distribué, un programme situé sur une machine A demande quelque chose à un programme situé sur une machine B. Entre les deux, il y a le réseau : plus lent qu'un appel de fonction, jamais parfaitement fiable. Un appel peut réussir, échouer, ou rester sans réponse (on ne sait pas s'il a été traité).",
          },
          {
            type: "table",
            headers: ["Méthode HTTP", "Usage typique", "Sûre ?", "Idempotente ?"],
            rows: [
              ["GET", "Lire une ressource", "Oui", "Oui"],
              ["POST", "Créer une ressource / déclencher un traitement", "Non", "Non (par défaut)"],
              ["PUT", "Remplacer une ressource connue", "Non", "Oui"],
              ["PATCH", "Modifier partiellement une ressource", "Non", "Souvent, pas toujours"],
              ["DELETE", "Supprimer une ressource", "Non", "Oui"],
            ],
          },
          {
            type: "code",
            lang: "csharp",
            title: "Appeler une API et vérifier la réponse",
            code: `static async Task<string> ChargerArticleAsync(int id, HttpClient http)
{
    using var controleur = new CancellationTokenSource(TimeSpan.FromSeconds(3));

    try
    {
        using var reponse = await http.GetAsync(
            "https://api.exemple.ch/articles/" + id,
            controleur.Token);

        reponse.EnsureSuccessStatusCode();
        return await reponse.Content.ReadAsStringAsync(controleur.Token);
    }
    catch (OperationCanceledException)
    {
        throw new TimeoutException("L'API n'a pas répondu en 3 secondes");
    }
}`,
          },
          {
            type: "callout",
            variant: "key",
            title: "Toujours vérifier le statut HTTP",
            text: "Avec HttpClient, EnsureSuccessStatusCode() lève une HttpRequestException pour tout statut hors 2xx (404, 500…). Tu peux aussi tester reponse.IsSuccessStatusCode avant de lire le corps. Un statut d'erreur n'est pas une exception réseau : c'est à toi de le traiter.",
          },
          {
            type: "h",
            text: "Messages asynchrones et files",
          },
          {
            type: "p",
            text: "Au lieu que A attende la réponse de B, A peut publier un message dans une file (RabbitMQ, Kafka, SQS…). B le consomme plus tard. On découple ainsi les services : un pic de charge se met en attente au lieu de faire tomber B, et A continue son travail. En contrepartie, la livraison est souvent « au moins une fois » : un message peut être reçu deux fois, donc le traitement doit être idempotent.",
          },
          {
            type: "callout",
            variant: "warning",
            title: "Le réseau n'est pas un appel de fonction local",
            text: "Un appel local réussit ou lève immédiatement. Un appel réseau peut prendre du temps, expirer, ou réussir côté serveur alors que la réponse s'est perdue. Ne bloque jamais indéfiniment et ne suppose jamais que l'autre machine est disponible.",
          },
        ],
        takeaways: [
          "Un système distribué connaît la latence, les pannes partielles et les réponses perdues.",
          "REST s'appuie sur les verbes HTTP ; GET, PUT et DELETE sont idempotents, POST ne l'est pas par défaut.",
          "Les files de messages découplent producteur et consommateur, mais imposent de gérer les doublons.",
        ],
      },
      {
        id: "m321-l2",
        title: "Résilience, idempotence et observabilité",
        duration: 10,
        summary:
          "Quand une panne est certaine, on conçoit pour limiter son impact : timeouts, retries intelligents, idempotence et traces.",
        blocks: [
          {
            type: "p",
            text: "Dans un système distribué, « ça finira par tomber » n'est pas une opinion mais une hypothèse de travail. La résilience consiste à limiter la casse quand un composant ralentit ou échoue, sans provoquer d'effet de domino.",
          },
          {
            type: "list",
            items: [
              "Timeout : borne chaque appel réseau. Sans timeout, un service lent épuise les threads ou connexions du client.",
              "Retry avec backoff exponentiel et jitter : réessaie seulement les erreurs transitoires (timeout, 503), en espaçant les tentatives et en ajoutant un délai aléatoire.",
              "Idempotence : permets de rejouer une requête sans doubler l'effet. Le client envoie une clé d'idempotence ; le serveur mémorise le résultat.",
              "Circuit breaker : après trop d'échecs, arrête temporairement les appels vers un service malade pour lui laisser respirer et échouer vite.",
              "Dead-letter queue : les messages qui échouent plusieurs fois sont mis de côté pour analyse au lieu de bloquer la file.",
            ],
          },
          {
            type: "table",
            headers: ["Concept", "Problème résolu", "Piège si on l'oublie"],
            rows: [
              ["Timeout", "Attente infinie", "Saturation des ressources du client"],
              ["Backoff + jitter", "Tempête de retries", "Tous les clients réessaient en même temps"],
              ["Idempotence", "Doublons après retry", "Paiement débité deux fois"],
              ["Circuit breaker", "Propagation de la panne", "Un service lent fait tomber toute la chaîne"],
              ["Observabilité", "Diagnostic à l'aveugle", "Impossible de savoir quel service a échoué"],
            ],
          },
          {
            type: "callout",
            variant: "key",
            title: "Idempotence : la règle d'or des retries",
            text: "On ne réessaie sans risque que ce qui est idempotent. Pour un POST de paiement, le client génère une clé unique ; si la requête est rejouée, le serveur reconnaît la clé et renvoie le même résultat sans débiter à nouveau.",
          },
          {
            type: "h",
            text: "Observer avant de deviner",
          },
          {
            type: "p",
            text: "L'observabilité repose sur trois piliers : les journaux (logs structurés avec un identifiant de corrélation), les métriques (latence p95, taux d'erreur, débit, saturation) et les traces distribuées (le parcours d'une requête à travers chaque service). Sans ces données, un incident devient une chasse au trésor.",
          },
          {
            type: "callout",
            variant: "warning",
            title: "Microservices : pas une baguette magique",
            text: "Découper en microservices permet des déploiements indépendants et une mise à l'échelle ciblée, mais ajoute des appels réseau, de la latence, des problèmes de cohérence des données et une complexité d'exploitation. Commence souvent par un monolithe bien structuré et découpe seulement quand un besoin réel le justifie.",
          },
        ],
        takeaways: [
          "Tout appel réseau a besoin d'un timeout et d'une stratégie d'erreur explicite.",
          "Les retries ne sont sûrs que sur les erreurs transitoires et les opérations idempotentes.",
          "Logs, métriques et traces distribuées permettent de diagnostiquer une panne en production.",
        ],
      },
    ],
    flashcards: [
      {
        id: "m321-f1",
        moduleId: "m321",
        front: "Que signifie « API REST sans état » (stateless) ?",
        back: "Chaque requête est autonome : elle contient tout ce dont le serveur a besoin (jeton, paramètres). Le serveur ne dépend pas d'une session stockée localement entre deux requêtes.",
      },
      {
        id: "m321-f2",
        moduleId: "m321",
        front: "Qu'est-ce qu'une opération idempotente ?",
        back: "Une opération qu'on peut répéter une ou plusieurs fois avec le même effet final. Exemples : GET, PUT, DELETE ; POST ne l'est pas par défaut.",
      },
      {
        id: "m321-f3",
        moduleId: "m321",
        front: "Pourquoi ajouter du jitter à un retry avec backoff ?",
        back: "Pour éviter que tous les clients réessaient exactement en même temps et créent un pic de charge (tempête de retries).",
      },
      {
        id: "m321-f4",
        moduleId: "m321",
        front: "Quel est le rôle d'une file de messages ?",
        back: "Découpler producteur et consommateur : le producteur dépose un message et continue, le consommateur le traite plus tard, ce qui absorbe les pics et isole les pannes.",
      },
      {
        id: "m321-f5",
        moduleId: "m321",
        front: "Quels sont les trois piliers de l'observabilité ?",
        back: "Les logs (journaux), les métriques (latence, erreurs, débit) et les traces distribuées (parcours d'une requête).",
      },
    ],
    exercises: [
      {
        id: "m321-e1",
        moduleId: "m321",
        type: "qcm",
        difficulty: "moyen",
        title: "API sans état",
        prompt: "Pourquoi dit-on qu'une API REST bien conçue est « sans état » (stateless) ?",
        hint: "Si le serveur redémarre entre deux requêtes du même client, que doit-il se passer ?",
        options: [
          "Chaque requête contient les informations nécessaires (jeton, paramètres) et le serveur ne dépend pas d'une session locale entre deux requêtes.",
          "Le serveur ne stocke jamais aucune donnée, pas même en base de données.",
          "Le client doit envoyer toute la base de données à chaque requête.",
          "Les réponses du serveur ne contiennent jamais d'état HTTP.",
        ],
        correct: 0,
        explanation:
          "Sans état signifie que le serveur n'a pas besoin de se souvenir de la requête précédente pour traiter la suivante : l'authentification et le contexte voyagent avec la requête. Les données persistent bien en base (2 est faux), et le client n'envoie pas toute la base (3 est faux). « Sans état » n'a rien à voir avec le code de statut HTTP (4 est faux).",
      },
      {
        id: "m321-e2",
        moduleId: "m321",
        type: "truefalse",
        difficulty: "moyen",
        title: "Retenter un paiement",
        prompt:
          "Un client peut réessayer automatiquement une requête POST de paiement sans risque, car toutes les méthodes HTTP sont idempotentes.",
        hint: "Que se passe-t-il si le premier POST a réussi mais que la réponse s'est perdue ?",
        correct: false,
        explanation:
          "Faux. POST n'est pas idempotent par défaut : si le premier paiement a été traité mais que la réponse s'est perdue, le second POST peut débiter une deuxième fois. Il faut une clé d'idempotence côté serveur (ou un mécanisme équivalent) pour rendre le retry sûr.",
      },
      {
        id: "m321-e3",
        moduleId: "m321",
        type: "match",
        difficulty: "moyen",
        title: "Les outils de la résilience",
        prompt: "Associe chaque mécanisme à ce qu'il apporte.",
        hint: "La trace distribuée n'empêche pas la panne : elle aide à la comprendre.",
        pairs: [
          { left: "Timeout", right: "Limite le temps d'attente pour ne pas bloquer indéfiniment" },
          { left: "Backoff exponentiel", right: "Espace les tentatives de plus en plus longtemps" },
          { left: "Clé d'idempotence", right: "Permet de rejouer une requête sans doubler son effet" },
          { left: "Trace distribuée", right: "Suit une requête à travers plusieurs services" },
        ],
        explanation:
          "Chaque outil répond à un problème distinct : le timeout protège les ressources, le backoff évite les tempêtes de retries, la clé d'idempotence protège contre les doublons, la trace distribuée donne une visibilité sur le parcours d'une requête.",
      },
      {
        id: "m321-e4",
        moduleId: "m321",
        type: "order",
        difficulty: "moyen",
        title: "Un appel réseau qui se remet d'un timeout",
        prompt: "Remets dans l'ordre les étapes d'un appel résilient qui a perdu sa première réponse.",
        items: [
          "Le client envoie la requête avec une clé d'idempotence et un identifiant de corrélation.",
          "Le serveur traite l'opération et enregistre le résultat associé à la clé.",
          "Le délai d'attente expire avant que la réponse n'atteigne le client.",
          "Le client réessaie avec la même clé et un délai d'attente plus long.",
          "Le serveur reconnaît la clé et renvoie le résultat déjà enregistré, sans retraiter l'opération.",
          "Le client journalise l'appel et met à jour ses métriques.",
        ],
        explanation:
          "Le serveur a bien traité la première requête ; c'est la réponse qui s'est perdue. Grâce à la clé d'idempotence, le second appel ne crée pas de doublon : le serveur retrouve le résultat mémorisé et le renvoie. Les logs et métriques gardent une trace de l'incident.",
      },
      {
        id: "m321-e5",
        moduleId: "m321",
        type: "fill",
        difficulty: "moyen",
        title: "Les codes de statut HTTP",
        prompt: "Complète avec le code HTTP adapté à chaque situation.",
        hint: "Succès : 2xx. Erreur du client : 4xx. 401 = non authentifié, 404 = introuvable.",
        text: "Lecture réussie : [[1]] — Ressource créée : [[2]] — Requête invalide : [[3]] — Authentification requise : [[4]] — Ressource introuvable : [[5]].",
        blanks: [
          { accept: ["200"], width: 4, placeholder: "2xx" },
          { accept: ["201"], width: 4, placeholder: "2xx" },
          { accept: ["400"], width: 4, placeholder: "4xx" },
          { accept: ["401"], width: 4, placeholder: "4xx" },
          { accept: ["404"], width: 4, placeholder: "4xx" },
        ],
        bank: ["200", "201", "204", "400", "401", "403", "404", "500"],
        explanation:
          "200 OK pour une lecture, 201 Created après création, 400 Bad Request si le client envoie des données invalides, 401 Unauthorized s'il faut s'authentifier, 404 Not Found si la ressource n'existe pas. 403 signifie authentifié mais interdit, et 500 est une erreur du serveur.",
      },
      {
        id: "m321-e6",
        moduleId: "m321",
        type: "open",
        difficulty: "difficile",
        title: "Diagnostiquer un service qui tombe",
        prompt:
          "Le service de réservation subit 30 % de requêtes en erreur à cause de timeouts vers le service de paiement, et les autres services commencent à ralentir. Propose trois mesures concrètes et explique l'effet attendu de chacune.",
        hint: "Pense à protéger le client (timeout, circuit breaker), à rendre le retry sûr (idempotence) et à découpler le flux (file d'attente, statut en attente).",
        modelAnswer:
          "1) Timeout court + retry avec backoff exponentiel et jitter uniquement sur les erreurs transitoires : les appels bloqués libèrent vite les ressources et les tentatives ne s'accumulent pas en tempête. 2) Clé d'idempotence sur les paiements et déduplication côté serveur : un retry après timeout ne débite pas deux fois le client. 3) Circuit breaker autour du service de paiement avec comportement de repli (mettre la réservation en statut « paiement en attente » et publier un message dans une file pour retraitement) : quand le paiement est trop lent, le service de réservation échoue vite au lieu de s'épuiser, et les réservations ne sont pas perdues. 4) En complément : ajouter des métriques (latence p95, taux d'erreur), des traces distribuées avec identifiant de corrélation et une alerte, pour vérifier l'effet des mesures et localiser le goulet. On évite de retenter les erreurs 4xx (non transitoires) et on limite le nombre de tentatives.",
        explanation:
          "Les réponses attendues combinent au moins trois leviers parmi : timeout, retry avec backoff/jitter, idempotence, circuit breaker, file d'attente/découplage, repli dégradé, observabilité et limitation des retries. L'essentiel est d'expliquer le lien de cause à effet : protéger les ressources, éviter les doublons, empêcher la panne de se propager, rendre l'incident visible.",
      },
    ],
  },
];
