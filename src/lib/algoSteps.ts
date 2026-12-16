export interface AlgoStep {
  array: number[];
  compare: number[];
  swapped: number[];
  sorted: number[];
  activeRange?: [number, number];
  found?: number;
  message: string;
  comparisons: number;
  swaps: number;
}

function initialStep(array: number[], message: string): AlgoStep {
  return { array: [...array], compare: [], swapped: [], sorted: [], message, comparisons: 0, swaps: 0 };
}

export function bubbleSteps(input: number[]): AlgoStep[] {
  const a = [...input];
  const n = a.length;
  const steps: AlgoStep[] = [initialStep(a, 'On compare les voisins deux par deux et on échange s’ils sont dans le mauvais ordre.')];
  let comparisons = 0;
  let swaps = 0;
  const sorted = new Set<number>();
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      if (a[j] > a[j + 1]) {
        const left = a[j];
        const right = a[j + 1];
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swaps++;
        steps.push({
          array: [...a],
          compare: [],
          swapped: [j, j + 1],
          sorted: [...sorted],
          message: `${left} > ${right} : on échange les deux valeurs.`,
          comparisons,
          swaps,
        });
      } else {
        steps.push({
          array: [...a],
          compare: [j, j + 1],
          swapped: [],
          sorted: [...sorted],
          message: `${a[j]} ≤ ${a[j + 1]} : ils sont déjà dans le bon ordre, on ne change rien.`,
          comparisons,
          swaps,
        });
      }
    }
    sorted.add(n - 1 - i);
    steps.push({
      array: [...a],
      compare: [],
      swapped: [],
      sorted: [...sorted],
      message: `Fin de la passe ${i + 1} : la plus grande valeur restante est à sa place définitive.`,
      comparisons,
      swaps,
    });
  }
  for (let k = 0; k < n; k++) sorted.add(k);
  steps.push({
    array: [...a],
    compare: [],
    swapped: [],
    sorted: [...sorted],
    message: `Tableau trié en ${comparisons} comparaisons et ${swaps} échanges.`,
    comparisons,
    swaps,
  });
  return steps;
}

export function insertionSteps(input: number[]): AlgoStep[] {
  const a = [...input];
  const n = a.length;
  const steps: AlgoStep[] = [initialStep(a, 'On construit une partie triée à gauche, puis on insère chaque nouvel élément à sa place.')];
  let comparisons = 0;
  let swaps = 0;
  const sorted = new Set<number>();
  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;
    steps.push({
      array: [...a],
      compare: [i],
      swapped: [],
      sorted: [...sorted],
      message: `On prend ${key} (indice ${i}) et on le compare aux éléments triés à sa gauche.`,
      comparisons,
      swaps,
    });
    while (j >= 0) {
      comparisons++;
      if (a[j] > key) {
        a[j + 1] = a[j];
        swaps++;
        steps.push({
          array: [...a],
          compare: [],
          swapped: [j, j + 1],
          sorted: [...sorted],
          message: `${a[j]} > ${key} : on décale ${a[j]} d’une case vers la droite.`,
          comparisons,
          swaps,
        });
        j--;
      } else {
        steps.push({
          array: [...a],
          compare: [j, j + 1],
          swapped: [],
          sorted: [...sorted],
          message: `${a[j]} ≤ ${key} : on s’arrête, ${key} va s’insérer juste après ${a[j]}.`,
          comparisons,
          swaps,
        });
        break;
      }
    }
    a[j + 1] = key;
    sorted.add(i);
    steps.push({
      array: [...a],
      compare: [],
      swapped: [j + 1],
      sorted: [...sorted],
      message: `${key} est inséré à la position ${j + 1}. La partie triée s’agrandit.`,
      comparisons,
      swaps,
    });
  }
  for (let k = 0; k < n; k++) sorted.add(k);
  steps.push({
    array: [...a],
    compare: [],
    swapped: [],
    sorted: [...sorted],
    message: `Tableau trié en ${comparisons} comparaisons et ${swaps} décalages.`,
    comparisons,
    swaps,
  });
  return steps;
}

export function binarySearchSteps(input: number[], target: number): AlgoStep[] {
  const a = [...input].sort((x, y) => x - y);
  const n = a.length;
  const steps: AlgoStep[] = [
    {
      array: [...a],
      compare: [],
      swapped: [],
      sorted: [],
      activeRange: [0, n - 1],
      message: `Tableau trié. On cherche ${target} : on regarde toujours le milieu de l’intervalle restant.`,
      comparisons: 0,
      swaps: 0,
    },
  ];
  let lo = 0;
  let hi = n - 1;
  let comparisons = 0;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    comparisons++;
    if (a[mid] === target) {
      steps.push({
        array: [...a],
        compare: [],
        swapped: [],
        sorted: [],
        activeRange: [lo, hi],
        found: mid,
        message: `a[${mid}] = ${a[mid]} : c’est la valeur cherchée ! Trouvée en ${comparisons} comparaison${comparisons > 1 ? 's' : ''}.`,
        comparisons,
        swaps: 0,
      });
      return steps;
    }
    if (a[mid] < target) {
      steps.push({
        array: [...a],
        compare: [mid],
        swapped: [],
        sorted: [],
        activeRange: [lo, hi],
        message: `a[${mid}] = ${a[mid]} < ${target} : la valeur cherchée est à droite. On élimine la moitié gauche.`,
        comparisons,
        swaps: 0,
      });
      lo = mid + 1;
    } else {
      steps.push({
        array: [...a],
        compare: [mid],
        swapped: [],
        sorted: [],
        activeRange: [lo, hi],
        message: `a[${mid}] = ${a[mid]} > ${target} : la valeur cherchée est à gauche. On élimine la moitié droite.`,
        comparisons,
        swaps: 0,
      });
      hi = mid - 1;
    }
  }
  steps.push({
    array: [...a],
    compare: [],
    swapped: [],
    sorted: [],
    activeRange: [lo, hi],
    message: `${target} n’est pas dans le tableau. L’intervalle est vide après ${comparisons} comparaisons.`,
    comparisons,
    swaps: 0,
  });
  return steps;
}
