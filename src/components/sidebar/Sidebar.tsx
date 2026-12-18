import {useState, type ReactNode, type JSX} from 'react';
// import { useNavigate } from 'react-router-dom';

import './Sidebar.css';
import { APP_ROUTES } from '../../router/routes.tsx';
import Icon from '../../utils/icons.tsx';


interface SidebarProps {
  // Define any props you want to pass to the Sidebar component
  updateActive?: (id: string) => void;
  activeWidget?: string
}

interface SidebarState {
  // Define any state variables you want to use in the Sidebar component
  active: string;
}

const hasBadge = ['/alerts'];
const badgeMaps: Record<string, number> = {
  '/alerts': 3, // badge count for the alerts route
}


export default function Sidebar(props: SidebarProps): ReactNode|JSX.Element {
  const [active, setActive] = useState(props.activeWidget || null);
  // const navigate = useNavigate();

  const handleClick = (id) => {
    const route = APP_ROUTES.find(route => route.id === id);
    if (route) {
      setActive(id);
      // navigate(route.path);
    } else {
      setActive(APP_ROUTES[0].id);
      // navigate(APP_ROUTES[0].path);
    }
    props.updateActive?.(id);
  }
  return (
    <>
      <aside className="sidebar" aria-label="Primary navigation">
        <nav className="sidebar-nav">
          {APP_ROUTES.map((item) => {
            if (item.id !== 'landing') {
              return (
                <button
                  key={item.id}
                  className={`nav-item ${active === item.id ? 'nav-item-active' : ''}`}
                  onClick={() => handleClick(item.id)}
                >
                  <Icon name={item.icon} size={20} />
                  <span>{item.label}</span>
                  {hasBadge.indexOf(item.path) !== -1 ? <span className="nav-item-badge">{badgeMaps[item.path]}</span> : null}
                </button>
              )}
            }
          )}
        </nav>


        <div className="sidebar-bottom">
          <button className="nav-item nav-item-small">
            <Icon name="settings" size={20} />
            <span>Settings</span>
          </button>
          <button className="nav-item nav-item-small">
            <Icon name="help" size={20} />
            <span>Help</span>
          </button>

          <div className="sidebar-divider" />

          <div className="fda">
            <div className="fda-logo">FDA</div>
            <div className="fda-text">
              <span>U.S. Food and Drug</span>
              <span>Administration</span>
            </div>
          </div>
          <div className="fda-internal">Internal Use Only</div>
        </div>
      </aside>
    </>
  );
}