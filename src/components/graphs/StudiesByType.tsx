import {useState} from 'react';
import { studiesByType } from '../../utils/data.ts';

import './StudiesByType.css';

const SIZE = 180;
const RADIUS = 70;
const STROKE = 40;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function StudiesByType() {
  const [hover, setHover] = useState(null);
  const total = studiesByType.reduce((index, data) => index + data.value, 0);

  let offset = 0;
  const arcs = studiesByType.map((data) => {
    const len = (data.value / total) * CIRCUMFERENCE;
    const arc = { ...data, len: len, offset, pct: Math.round((data.value / total) * 100) };
    offset += len;
    return arc;
  });

  return (
    <>
      <div className="card panel">
        <h3 className="panel-title">Studies by Type</h3>
        <div className="donut-wrap">
          <div className="donut">
            <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} role="img"
                 aria-label="Studies by type donut chart">
              <g transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}>
                {arcs.map((a) => (
                  <circle
                    key={a.label}
                    cx={SIZE / 2}
                    cy={SIZE / 2}
                    r={RADIUS}
                    fill="none"
                    stroke={a.color}
                    strokeWidth={hover === a.label ? STROKE + 6 : STROKE}
                    strokeDasharray={`${a.len} ${CIRCUMFERENCE - a.len}`}
                    strokeDashoffset={-a.offset}
                    onMouseEnter={() => setHover(a.label)}
                    onMouseLeave={() => setHover(null)}
                    style={{ transition: 'stroke-width .15s' }}
                  />
                ))}
              </g>
              {arcs.map((a) => {
                const mid = ((a.offset + a.len / 2) / CIRCUMFERENCE) * 2 * Math.PI - Math.PI / 2;
                const x = SIZE / 2 + RADIUS * Math.cos(mid);
                const y = SIZE / 2 + RADIUS * Math.sin(mid);
                return (
                  <text key={a.label} x={x} y={y} className="donut-pct" textAnchor="middle" dominantBaseline="middle">
                    {a.pct}%
                  </text>
                );
              })}
            </svg>
            <div className="donut-center">
              <strong>{total}</strong>
              <span>Active</span>
            </div>
          </div>

          <ul className="legend">
            {arcs.map((a) => (
              <li key={a.label}>
                <span className="legend-dot" style={{ background: a.color }} />
                <span className="legend-label">{a.label}</span>
                <span className="legend-value">{a.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}