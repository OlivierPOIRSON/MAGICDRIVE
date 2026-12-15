import basGauche from '../assets/feuillage-bas-gauche.png';
import hautCentre from '../assets/feuillage-haut-centre.png';
import hautGauche from '../assets/feuillage-haut-gauche.png';
import { at } from '../lib/position';
import './Foliage.css';

/** Une feuille tropicale vectorielle (pour les bords sans illustration source). */
function Feuille({ style, flip }: { style: React.CSSProperties; flip?: boolean }) {
  return (
    <svg className="feuille abs" style={style} viewBox="0 0 100 160" aria-hidden>
      <g transform={flip ? 'translate(100 0) scale(-1 1)' : undefined}>
        <defs>
          <linearGradient id="fg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#b7e23a" />
            <stop offset="0.55" stopColor="#3f9a1c" />
            <stop offset="1" stopColor="#0f4a12" />
          </linearGradient>
        </defs>
        <path d="M50 2C88 30 96 92 52 156 8 100 12 34 50 2z" fill="url(#fg)" />
        <path d="M50 8 52 154M51 40l24-14M51 66l28-14M51 92l26-12M50 50 26 34M50 78 22 62M50 106 26 92" stroke="#1b5a12" strokeWidth="2" fill="none" />
      </g>
    </svg>
  );
}

/** Végétation tropicale discrète en bordure de l'écran (décor, non interactif). */
export function Foliage() {
  return (
    <div className="feuillage" aria-hidden>
      <img src={hautGauche} alt="" className="abs" style={at(0, 0, 66, 190)} />
      <img src={hautCentre} alt="" className="abs" style={at(580, 0, 155, 72)} />
      <img src={basGauche} alt="" className="abs" style={at(0, 736, 282, 205)} />
      <Feuille style={{ ...at(1450, 40, 90, 140), transform: 'rotate(-35deg)' }} />
      <Feuille style={{ ...at(1560, 70, 90, 140), transform: 'rotate(40deg)' }} flip />
      <Feuille style={{ ...at(1628, 640, 70, 120), transform: 'rotate(-20deg)' }} />
      <Feuille style={{ ...at(1250, 880, 110, 150), transform: 'rotate(-70deg)' }} />
      <Feuille style={{ ...at(1520, 860, 120, 160), transform: 'rotate(60deg)' }} flip />
      <Feuille style={{ ...at(1600, 330, 80, 130), transform: 'rotate(-15deg)' }} />
    </div>
  );
}
