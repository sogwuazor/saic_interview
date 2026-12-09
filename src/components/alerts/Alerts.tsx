import { MouseEvent } from 'react';
import Icon from '../../utils/icons';
import {alerts} from '../../utils/data';

import './Alerts.css';

const iconsDef = {
  danger: { name: 'alert', cls: 'alert-icon-danger' },
  warning: { name: 'alert', cls: 'alert-icon-warning' },
  info: { name: 'info', cls: 'alert-icon-info' },
  success: { name: 'check', cls: 'alert-icon-success' },
  mail: { name: 'mail', cls: 'alert-icon-mail' },
};

export default function Alerts() {
  const handleAnchorClick = (e: MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
  }

  return (
    <>
      <div className="card panel alerts">
        <div className="panel-head">
          <h3 className="panel-title">Alerts &amp; Notifications</h3>
          <a href="#" className="link" onClick={() => handleAnchorClick}>
            View all <Icon name="arrow" size={13} />
          </a>
        </div>
        <ul className="alerts-list">
          {alerts.map((a) => {
            const ic = iconsDef[a.type];
            return (
              <li key={a.id} className="alert">
                <div className={`alert-icon ${ic.cls}`}>
                  <Icon name={ic.name} size={22} />
                </div>
                <div className="alert-body">
                  <div className="alert-title">{a.title}</div>
                  <div className="alert-sub">{a.sub}</div>
                </div>
                <div className="alert-time">{a.time}</div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}