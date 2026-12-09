import {quickLinks} from '../../utils/data.ts';
import Icon from '../../utils/icons';
import './QuickLinks.css';

export default function QuickLinks() {
  return (
    <>
      <div className="card panel quick">
        <h3 className="panel-title">Quick Links</h3>
        <div className="quick-grid">
          {quickLinks.map((q) => (
            <button key={q.id} className="quick-item" onClick={() => console.log(`Quick link: ${q.label}`)}>
              <Icon name={q.icon} size={26} style={{ color: q.color }} />
              <span>{q.label}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}