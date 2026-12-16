import { useEffect, useState } from 'react';
import { Database, Eraser, Loader2, Play } from 'lucide-react';
import { runSql, type SqlResult } from '../../lib/sqlRunner';
import { cx } from '../../lib/utils';
import { ResultTable } from '../../components/ResultTable';

export const LAB_SCHEMA = `CREATE TABLE auteurs (
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL,
  pays TEXT NOT NULL
);

CREATE TABLE livres (
  id INTEGER PRIMARY KEY,
  titre TEXT NOT NULL,
  auteur_id INTEGER NOT NULL REFERENCES auteurs(id),
  annee INTEGER NOT NULL,
  genre TEXT NOT NULL,
  pages INTEGER NOT NULL
);

CREATE TABLE emprunts (
  id INTEGER PRIMARY KEY,
  livre_id INTEGER NOT NULL REFERENCES livres(id),
  membre TEXT NOT NULL,
  date_emprunt TEXT NOT NULL,
  retourne INTEGER NOT NULL DEFAULT 0
);`;

export const LAB_SEED = `INSERT INTO auteurs (id, nom, pays) VALUES
  (1, 'Ursula K. Le Guin', 'États-Unis'),
  (2, 'Amélie Nothomb', 'Belgique'),
  (3, 'Joël Dicker', 'Suisse'),
  (4, 'Fatou Diome', 'Sénégal'),
  (5, 'Haruki Murakami', 'Japon');

INSERT INTO livres (id, titre, auteur_id, annee, genre, pages) VALUES
  (1, 'La Main gauche de la nuit', 1, 1969, 'Science-fiction', 320),
  (2, 'Stupeur et tremblements', 2, 1999, 'Roman', 180),
  (3, 'La Vérité sur l''affaire Harry Quebert', 3, 2012, 'Thriller', 670),
  (4, 'Le Ventre de l''Atlantique', 4, 2003, 'Roman', 250),
  (5, 'Kafka sur le rivage', 5, 2002, 'Roman', 620),
  (6, 'Les Contes de Terremer', 1, 1968, 'Fantasy', 280),
  (7, 'Métaphysique des tubes', 2, 2000, 'Roman', 150),
  (8, 'L''Énigme de la chambre 622', 3, 2018, 'Thriller', 560),
  (9, 'Norwegian Wood', 5, 1987, 'Roman', 400),
  (10, '1Q84', 5, 2009, 'Science-fiction', 900);

INSERT INTO emprunts (id, livre_id, membre, date_emprunt, retourne) VALUES
  (1, 1, 'Maya', '2026-11-03', 1),
  (2, 3, 'Léo', '2026-11-12', 0),
  (3, 5, 'Maya', '2026-11-18', 0),
  (4, 2, 'Nora', '2026-11-20', 1),
  (5, 10, 'Léo', '2026-12-01', 0),
  (6, 4, 'Sam', '2026-12-05', 1),
  (7, 1, 'Nora', '2026-12-09', 0),
  (8, 7, 'Sam', '2026-12-10', 0);`;

const TABLES = [
  { name: 'auteurs', columns: ['id', 'nom', 'pays'] },
  { name: 'livres', columns: ['id', 'titre', 'auteur_id', 'annee', 'genre', 'pages'] },
  { name: 'emprunts', columns: ['id', 'livre_id', 'membre', 'date_emprunt', 'retourne'] },
];

const EXAMPLES = [
  {
    label: 'Tous les livres, du plus ancien au plus récent',
    sql: `SELECT titre, annee, genre\nFROM livres\nORDER BY annee ASC;`,
  },
  {
    label: 'Nombre de livres par genre',
    sql: `SELECT genre, COUNT(*) AS nombre\nFROM livres\nGROUP BY genre\nORDER BY nombre DESC, genre ASC;`,
  },
  {
    label: 'Emprunts en cours (non retournés)',
    sql: `SELECT l.titre, e.membre, e.date_emprunt\nFROM emprunts e\nJOIN livres l ON l.id = e.livre_id\nWHERE e.retourne = 0\nORDER BY e.date_emprunt ASC;`,
  },
  {
    label: 'Moyenne des pages par auteur',
    sql: `SELECT a.nom, COUNT(l.id) AS livres, ROUND(AVG(l.pages)) AS pages_moyennes\nFROM auteurs a\nJOIN livres l ON l.auteur_id = a.id\nGROUP BY a.id, a.nom\nORDER BY pages_moyennes DESC;`,
  },
  {
    label: 'Top 3 des livres les plus empruntés',
    sql: `SELECT l.titre, COUNT(e.id) AS emprunts\nFROM livres l\nJOIN emprunts e ON e.livre_id = l.id\nGROUP BY l.id, l.titre\nORDER BY emprunts DESC, l.titre ASC\nLIMIT 3;`,
  },
];

export function SqlLab() {
  const [query, setQuery] = useState(EXAMPLES[0].sql);
  const [result, setResult] = useState<SqlResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [duration, setDuration] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const [activeExample, setActiveExample] = useState<number | null>(0);
  const [activeTable, setActiveTable] = useState<string | null>(null);

  const execute = async (raw?: string) => {
    const q = (raw ?? query).trim();
    if (!q) {
      setError('Écris une requête SQL avant de l’exécuter.');
      return;
    }
    setRunning(true);
    setError(null);
    const start = performance.now();
    try {
      const res = await runSql(LAB_SCHEMA, LAB_SEED, q);
      setResult(res);
      setDuration(Math.round(performance.now() - start));
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setResult(null);
    } finally {
      setRunning(false);
    }
  };

  useEffect(() => {
    void execute(EXAMPLES[0].sql);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const chooseExample = (index: number) => {
    setActiveExample(index);
    setActiveTable(null);
    setQuery(EXAMPLES[index].sql);
    void execute(EXAMPLES[index].sql);
  };

  const previewTable = (name: string) => {
    setActiveExample(null);
    setActiveTable(name);
    const sql = `SELECT * FROM ${name};`;
    setQuery(sql);
    void execute(sql);
  };

  return (
    <div className="lab-grid lab-sql-grid">
      <div className="lab-side">
        <section className="lab-panel schema-panel">
          <div className="lab-panel-head lab-panel-head-compact">
            <div>
              <span className="eyebrow-mini">Base de démonstration</span>
              <h2><Database size={16} /> bibliotheque</h2>
            </div>
          </div>
          <p className="lab-side-note">Clique sur une table pour en voir un aperçu.</p>
          <div className="schema-tables">
            {TABLES.map((table) => (
              <button
                type="button"
                key={table.name}
                className={cx('schema-table', activeTable === table.name && 'is-active')}
                onClick={() => previewTable(table.name)}
              >
                <span className="schema-table-name">{table.name}</span>
                <span className="schema-table-cols">
                  {table.columns.map((col) => (
                    <code key={col}>{col}</code>
                  ))}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="lab-panel examples-panel">
          <div className="lab-panel-head lab-panel-head-compact">
            <div>
              <span className="eyebrow-mini">Requêtes prêtes</span>
              <h2>À tester et modifier</h2>
            </div>
          </div>
          <div className="example-list">
            {EXAMPLES.map((example, i) => (
              <button
                type="button"
                key={i}
                className={cx('example-item', activeExample === i && 'is-active')}
                onClick={() => chooseExample(i)}
              >
                <span>{String(i + 1).padStart(2, '0')}</span>
                {example.label}
              </button>
            ))}
          </div>
        </section>
      </div>

      <section className="lab-panel lab-sql-main">
        <div className="lab-panel-head">
          <div>
            <span className="eyebrow-mini">Labo SQL · SQLite dans ton navigateur</span>
            <h2>Interroge la base comme en vrai.</h2>
          </div>
          <button
            type="button"
            className="text-btn"
            onClick={() => { setQuery(''); setResult(null); setError(null); setActiveExample(null); setActiveTable(null); }}
          >
            <Eraser size={14} /> Effacer
          </button>
        </div>
        <div className="sql-shell">
          <div className="editor-top">
            <span className="editor-file">requete.sql</span>
            <span className="editor-tip">Ctrl + Entrée pour exécuter</span>
          </div>
          <textarea
            className="sql-input sql-lab-input"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActiveExample(null); setActiveTable(null); }}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                void execute();
              }
            }}
            placeholder="SELECT ...&#10;FROM ...&#10;WHERE ...;"
            rows={7}
            spellCheck={false}
            aria-label="Éditeur SQL du labo"
          />
          <div className="lab-run-bar">
            <span className="editor-tip">Essaie JOIN, GROUP BY, HAVING, ORDER BY…</span>
            <button type="button" className="btn btn-orange" onClick={() => void execute()} disabled={running}>
              {running ? <Loader2 size={16} className="spin" /> : <Play size={16} />}
              {running ? 'Exécution…' : 'Exécuter la requête'}
            </button>
          </div>
        </div>

        <div className="lab-result-panel">
          <div className="lab-result-head">
            <h3>Résultat</h3>
            {result && !error && (
              <span className="console-time">
                {result.rowCount} ligne{result.rowCount > 1 ? 's' : ''}
                {duration !== null ? ` · ${duration} ms` : ''}
              </span>
            )}
          </div>
          {error ? (
            <div className="run-error">{error}</div>
          ) : result ? (
            result.columns.length > 0 ? (
              <ResultTable columns={result.columns} rows={result.rows} emptyLabel="La requête ne renvoie aucune ligne." />
            ) : (
              <div className="result-empty">Requête exécutée. Elle ne renvoie aucune ligne (c’est normal pour un INSERT ou un UPDATE).</div>
            )
          ) : (
            <div className="result-empty">Le résultat de ta requête s’affichera ici.</div>
          )}
        </div>
      </section>
    </div>
  );
}
