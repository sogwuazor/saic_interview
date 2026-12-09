import {studiesByCenter} from '../../utils/data.ts';
import './StudiesByCenter.css';

const WIDTH = 300;
const HEIGHT = 190;
const PAD = { top: 14, right: 8, bottom: 26, left: 26 };
const MAX = 10;
export default function StudiesByCenter() {
  const plotW = WIDTH - PAD.left - PAD.right;
  const plotH = HEIGHT - PAD.top - PAD.bottom;
  const band = plotW / studiesByCenter.length;
  const barW = band * 0.58;
  const y = (v) => PAD.top + plotH - (v / MAX) * plotH;
  const ticks = [0, 2, 4, 6, 8, 10];
  
  return (
    <>
      <div className="card panel">
        <h3 className="panel-title">Studies by FDA Center/Office</h3>
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="chart" role="img" aria-label="Studies by FDA center bar chart">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={PAD.left} x2={WIDTH - PAD.right} y1={y(t)} y2={y(t)} className="grid-line" />
              <text x={PAD.left - 8} y={y(t)} textAnchor="end" dominantBaseline="middle" className="axis-text">
                {t}
              </text>
            </g>
          ))}
          {studiesByCenter.map((d, i) => {
            const x = PAD.left + band * i + (band - barW) / 2;
            return (
              <g key={d.label}>
                <rect x={x} y={y(d.value)} width={barW} height={PAD.top + plotH - y(d.value)} fill={d.color} rx="1.5">
                  <title>{`${d.label}: ${d.value}`}</title>
                </rect>
                <text x={x + barW / 2} y={y(d.value) - 5} textAnchor="middle" className="bar-value">
                  {d.value}
                </text>
                <text x={x + barW / 2} y={HEIGHT - 8} textAnchor="middle" className="axis-text">
                  {d.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </>
  );
}