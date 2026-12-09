import {aging} from '../../utils/data';
import './RecommendationAging.css';


const MAX = 12;
export default function RecommendationAging() {
  return (
    <>
      <div className="card panel">
        <h3 className="panel-title">Recommendation Aging</h3>
        <ul className="aging">
          {aging.map((age) => (
            <li key={age.label} className="aging-row">
              <span className="aging-label">{age.label}</span>
              <div className="aging-track">
                <div
                  className="aging-bar"
                  style={{ width: `${(age.value / MAX) * 100}%`, background: age.color }}
                  title={`${age.label}: ${age.value}`}
                />
              </div>
              <span className="aging-value">{age.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </>

  );
}