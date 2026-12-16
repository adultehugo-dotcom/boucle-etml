import { useSearchParams } from 'react-router-dom';
import { Code2, Database, ShieldCheck, Workflow } from 'lucide-react';
import { cx } from '../lib/utils';
import { JsLab } from './labs/JsLab';
import { SqlLab } from './labs/SqlLab';
import { AlgoLab } from './labs/AlgoLab';

type LabId = 'js' | 'sql' | 'algo';

const LAB_TABS: Array<{ id: LabId; label: string; kicker: string; icon: typeof Code2 }> = [
  { id: 'js', label: 'Bac à sable JS', kicker: 'Code libre', icon: Code2 },
  { id: 'sql', label: 'Labo SQL', kicker: 'Base SQLite', icon: Database },
  { id: 'algo', label: 'Labo algorithmes', kicker: 'Pas à pas', icon: Workflow },
];

export function LabPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const labParam = searchParams.get('lab');
  const lab: LabId = labParam === 'sql' || labParam === 'algo' ? labParam : 'js';

  const setLab = (next: LabId) => {
    const params = new URLSearchParams(searchParams);
    if (next === 'js') params.delete('lab');
    else params.set('lab', next);
    setSearchParams(params, { replace: true });
  };

  return (
    <div className="lab-page">
      <header className="page-head">
        <div>
          <span className="eyebrow">Atelier</span>
          <h1 className="page-title">
            Un vrai terrain de jeu <em>pour comprendre.</em>
          </h1>
          <p className="page-lead">
            Trois labos pour expérimenter sans risque : exécute du JavaScript, interroge une base SQLite et visualise
            un algorithme pas à pas. Tout se passe dans ton navigateur.
          </p>
        </div>
        <div className="lab-safe-note">
          <ShieldCheck size={19} />
          <div>
            <strong>Zéro installation</strong>
            <span>Ton code et tes requêtes s’exécutent localement, en sandbox.</span>
          </div>
        </div>
      </header>

      <div className="lab-tabs" role="tablist" aria-label="Labos">
        {LAB_TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              type="button"
              role="tab"
              id={`lab-tab-${tab.id}`}
              aria-controls="lab-panel"
              aria-selected={lab === tab.id}
              key={tab.id}
              className={cx('lab-tab', lab === tab.id && 'is-active')}
              onClick={() => setLab(tab.id)}
            >
              <span className="lab-tab-icon"><Icon size={20} /></span>
              <span className="lab-tab-text">
                <small>{tab.kicker}</small>
                <strong>{tab.label}</strong>
              </span>
            </button>
          );
        })}
      </div>

      <div id="lab-panel" role="tabpanel" aria-labelledby={`lab-tab-${lab}`} tabIndex={0}>
        {lab === 'js' && <JsLab />}
        {lab === 'sql' && <SqlLab />}
        {lab === 'algo' && <AlgoLab />}
      </div>
    </div>
  );
}
