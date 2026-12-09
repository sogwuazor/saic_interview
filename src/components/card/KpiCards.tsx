import Icon from '../../utils/icons';
import {kpis, programHealth} from '../../utils/data';
import './KpiCards.css';

export default function KpiCards() {
  return (
    <>
      <section className="kpi-row">
        {kpis.map((k) => (
          <div className="card kpi" key={k.id}>
            <div className={`kpi-icon kpi-icon-${k.color}`}>
              <Icon name={k.icon} size={28} />
            </div>
            <div className="kpi-body">
              <div className="kpi-value">{k.value}</div>
              <div className="kpi-label">{k.label}</div>
              <a href="#" className="link kpi-link" onClick={(e) => e.preventDefault()}>
                {k.link} <Icon name="arrow" size={13} />
              </a>
            </div>
          </div>
        ))}

        <div className="card kpi kpi-health">
          <div className="kpi-icon kpi-icon-green">
            <Icon name="check" size={28} />
          </div>
          <div className="kpi-body">
            <div className="kpi-value">{programHealth.value}%</div>
            <div className="kpi-label">
              Program Health <Icon name="info" size={13} className="kpi-info" />
            </div>
          </div>
          <div className="health-bar">
            {programHealth.segments.map((s, i) => (
              <span key={i} style={{ width: `${s.pct}%`, background: s.color }} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}