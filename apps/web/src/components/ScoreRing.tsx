import { useId } from 'react';

interface Props {
  score: number;
  variante: 'pro' | 'perso';
}

/** Anneau « Score santé » (dégradé vert pour PRO, jaune pour PERSO, comme sur la maquette). */
export function ScoreRing({ score, variante }: Props) {
  const id = useId();
  const r = 62;
  const c = 2 * Math.PI * r;
  const couleurs = variante === 'pro' ? ['#c6ff2e', '#3fdc2c', '#2fd06a'] : ['#ffe04a', '#ffc21a', '#f0a800'];
  return (
    <div className={`score score--${variante}`}>
      <svg viewBox="0 0 150 150" aria-hidden>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={couleurs[0]} />
            <stop offset="0.5" stopColor={couleurs[1]} />
            <stop offset="1" stopColor={couleurs[2]} />
          </linearGradient>
        </defs>
        <circle cx="75" cy="75" r="52" className="score__fond" />
        <circle cx="75" cy="75" r={r} className="score__piste" />
        <circle
          cx="75" cy="75" r={r}
          className="score__arc"
          stroke={`url(#${id})`}
          strokeDasharray={`${(score / 100) * c} ${c}`}
          transform="rotate(-90 75 75)"
        />
      </svg>
      <div className="score__texte">
        <span className="score__valeur">{score}</span>
        <span className="score__max">/ 100</span>
        <span className="score__libelle">Score santé</span>
      </div>
    </div>
  );
}
