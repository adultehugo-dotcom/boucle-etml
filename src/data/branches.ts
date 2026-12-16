import type { BranchId } from './types';

export interface Branch {
  id: BranchId;
  name: string;
  short: string;
  index: string;
  color: string;
  soft: string;
  description: string;
}

export const BRANCHES: Branch[] = [
  {
    id: 'programmation',
    name: 'Programmation & algorithmique',
    short: 'Programmation',
    index: '01',
    color: '#E94E24',
    soft: '#FBE3D9',
    description: 'Algorithmes, scripts, objets, fonctionnel et systèmes distribués.',
  },
  {
    id: 'web',
    name: 'Web & interfaces',
    short: 'Web',
    index: '02',
    color: '#2C55E6',
    soft: '#E1E7FC',
    description: 'HTML, CSS, JavaScript, front-end, back-end et mobile.',
  },
  {
    id: 'donnees',
    name: 'Données & bases de données',
    short: 'Données',
    index: '03',
    color: '#0B8467',
    soft: '#D9F1E9',
    description: 'Modélisation, SQL, NoSQL, analyse et représentation des données.',
  },
  {
    id: 'systemes',
    name: 'Systèmes, réseaux & cloud',
    short: 'Systèmes',
    index: '04',
    color: '#6A43D8',
    soft: '#E9E1FA',
    description: 'Poste de travail, réseaux, cloud, conteneurs et DevOps.',
  },
  {
    id: 'securite',
    name: 'Sécurité & codage',
    short: 'Sécurité',
    index: '05',
    color: '#C92A63',
    soft: '#F9DFE8',
    description: 'Protection des données, codification, chiffrement et sécurité applicative.',
  },
  {
    id: 'projet',
    name: 'Projet, agile & qualité',
    short: 'Projet',
    index: '06',
    color: '#A66C0A',
    soft: '#F8EBCF',
    description: 'Mandats, processus métier, méthodes agiles, tests et petits projets.',
  },
  {
    id: 'innovation',
    name: 'Innovation & technologies émergentes',
    short: 'Innovation',
    index: '07',
    color: '#0B7F96',
    soft: '#D8EFF4',
    description: 'Veille, prototypage, machine learning et solutions innovantes.',
  },
  {
    id: 'general',
    name: 'Branches générales',
    short: 'Général',
    index: '08',
    color: '#56645C',
    soft: '#E5E9E5',
    description: 'Mathématiques, anglais technique et culture générale.',
  },
];

export const BRANCH_MAP: Record<BranchId, Branch> = Object.fromEntries(
  BRANCHES.map((b) => [b.id, b]),
) as Record<BranchId, Branch>;

export const KIND_LABEL: Record<string, string> = {
  ecole: 'Module école',
  cie: 'Module CIE',
  option: 'Option',
  general: 'Branche générale',
};

export const YEAR_LABEL: Record<number, string> = {
  1: '1re année',
  2: '2e année',
  3: '3e année',
  4: '4e année',
};
