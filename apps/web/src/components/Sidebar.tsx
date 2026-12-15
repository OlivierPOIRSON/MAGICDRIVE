import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../app/navigation';
import { at } from '../lib/position';
import './Sidebar.css';

export function Sidebar() {
  return (
    <nav className="sidebar glass abs" style={at(10, 120, 250, 615)} aria-label="Navigation principale">
      <ul>
        {NAV_ITEMS.map(({ path, label, Icon, badge, separatorBefore }) => (
          <li key={path} className={separatorBefore ? 'sidebar__sep' : undefined}>
            <NavLink
              to={path}
              end={path === '/'}
              className={({ isActive }) => `sidebar__link${isActive ? ' is-active' : ''}`}
            >
              <Icon className="sidebar__icon" />
              <span>{label}</span>
              {badge ? (
                <span className="badge sidebar__badge" aria-label={`${badge} notifications (exemple)`}>
                  {badge}
                </span>
              ) : null}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
