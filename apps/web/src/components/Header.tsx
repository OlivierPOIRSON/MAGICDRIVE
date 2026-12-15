import avatarUrl from '../assets/avatar-olivier.png';
import { EXEMPLE } from '../data/maquette';
import { at } from '../lib/position';
import { BellIcon, ChevronDownIcon, DriveLogo } from './Icons';
import './Header.css';

export function Header() {
  const prenom = EXEMPLE.utilisateur.prenom;
  return (
    <>
      <div className="logo abs" style={at(62, 6, 520, 92)}>
        <span className="logo__cloud" aria-hidden>
          <svg viewBox="0 0 120 80">
            <defs>
              <linearGradient id="cloudFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#3fd5e6" stopOpacity="0.55" />
                <stop offset="1" stopColor="#05434b" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <path
              d="M30 74h62a22 22 0 0 0 3-43.8A30 30 0 0 0 38.5 22 24 24 0 0 0 30 74z"
              fill="url(#cloudFill)"
              stroke="#7ff3fb"
              strokeWidth="3"
            />
          </svg>
          <DriveLogo className="logo__drive" />
        </span>
        <span className="logo__texte">
          <span className="logo__titre">
            MAGIC<span className="logo__or">DRIVE</span>
          </span>
          <span className="logo__slogan">La magie d’un Drive parfaitement organisé !</span>
        </span>
      </div>

      <div className="bulle abs" style={at(712, 28, 500, 140)}>
        <svg className="bulle__forme" viewBox="0 0 500 140" preserveAspectRatio="none" aria-hidden>
          <path
            d="M88 8h358a46 46 0 0 1 46 46v32a46 46 0 0 1-46 46H96a46 46 0 0 1-46-46v-6L6 76l46-22V54A46 46 0 0 1 88 8z"
            fill="rgba(2, 28, 32, 0.92)"
            stroke="#ffd54a"
            strokeWidth="4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <p className="bulle__texte">
          <strong>
            Bonjour <span className="txt-or">{prenom}</span> !
          </strong>
          <span>Prêt à faire un peu de magie</span>
          <span>sur tes Drives ? ✨</span>
        </p>
      </div>

      <button className="cloche glass abs" style={at(1325, 18, 70, 55)} aria-label="Notifications (3, exemple)">
        <BellIcon />
        <span className="badge cloche__badge">{EXEMPLE.notifications}</span>
      </button>

      <button className="profil glass abs" style={at(1418, 13, 218, 62)} aria-label={`Profil de ${prenom}`}>
        <img src={avatarUrl} alt="" className="profil__avatar" />
        <span className="profil__nom">{prenom}</span>
        <ChevronDownIcon className="profil__chevron" />
      </button>
    </>
  );
}
