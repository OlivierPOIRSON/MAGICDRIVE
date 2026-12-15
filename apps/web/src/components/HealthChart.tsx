import { EXEMPLE } from '../data/maquette';
import { at } from '../lib/position';
import './Charts.css';

const W = 537, H = 189;
const X0 = 95, X1 = 374, Y_TOP = 57, Y_BOT = 156; // zone de tracé (px maquette, relatifs à la carte)
const yDe = (v: number) => Y_BOT - ((v - 60) / 40) * (Y_BOT - Y_TOP);

export function HealthChart() {
  const { semaines, pro, perso } = EXEMPLE.evolution;
  const xDe = (i: number) => X0 + (i * (X1 - X0)) / (semaines.length - 1);
  const ligne = (vals: readonly number[]) => vals.map((v, i) => `${xDe(i)},${yDe(v)}`).join(' ');

  return (
    <section className="graph glass abs" style={at(773, 505, W, H)} aria-labelledby="evo-titre">
      <h2 id="evo-titre" className="graph__titre">Évolution de la santé de tes Drives</h2>
      <svg className="courbes" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Évolution du score santé (exemple)">
        {[100, 90, 80, 70, 60].map((v) => (
          <g key={v}>
            <line x1={X0 - 12} x2={X1 + 18} y1={yDe(v)} y2={yDe(v)} className="courbes__grille" />
            <text x={X0 - 22} y={yDe(v) + 6} className="courbes__axe" textAnchor="end">{v}</text>
          </g>
        ))}
        {semaines.map((s, i) => (
          <g key={s}>
            <line x1={xDe(i)} x2={xDe(i)} y1={Y_TOP} y2={Y_BOT} className="courbes__grille" />
            <text x={xDe(i)} y={H - 14} className="courbes__axe" textAnchor="middle">{s}</text>
          </g>
        ))}
        <line x1={X0 - 12} x2={X0 - 12} y1={Y_TOP - 6} y2={Y_BOT} className="courbes__cadre" />
        <line x1={X0 - 12} x2={X1 + 18} y1={Y_BOT} y2={Y_BOT} className="courbes__cadre" />
        {([['pro', pro], ['perso', perso]] as const).map(([cle, vals]) => (
          <g key={cle} className={`serie serie--${cle}`}>
            <polyline points={ligne(vals)} />
            {vals.map((v, i) => (
              <circle key={i} cx={xDe(i)} cy={yDe(v)} r={6} />
            ))}
          </g>
        ))}
        <g className="courbes__legende">
          <circle cx={430} cy={72} r={7} className="pt-pro" />
          <text x={446} y={78}>Drive PRO</text>
          <circle cx={430} cy={104} r={7} className="pt-perso" />
          <text x={446} y={110}>Drive PERSO</text>
        </g>
      </svg>
    </section>
  );
}
