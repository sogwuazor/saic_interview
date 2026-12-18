import { useState, useRef } from 'react';
import moment from 'moment';
import { DateRangePicker, type DateRange } from '../../utils/date';

import KpiCards from '../../components/card/KpiCards';
import StudiesByType from '../../components/graphs/StudiesByType';
import StudiesByCenter from '../../components/graphs/StudiesByCenter.tsx';
import RecommendationAging from '../../components/graphs/RecommendationAging';
import QuickLinks from '../../components/card/QuickLinks';
import Alerts from '../../components/alerts/Alerts';
import Icon from '../../utils/icons';

import './Dashboard.css';


const initialRange: DateRange = {
  start: moment('2026-04-19'),
  end: moment('2026-04-25'),
};
export default function Dashboard() {
  const [updated, setUpdated] = useState(moment(Date.now()).format('MMM D, YYYY h:mm A'));
  const hiddenInput = useRef(null);
  const [range, setRange] = useState<DateRange>(initialRange);
  const refresh = () => {
    console.log('Refresh button clicked');
    setUpdated(moment(Date.now()).format('MMM D, YYYY h:mm A'));
  };

  const toggleDateFieldSelector = () => {
    hiddenInput.current.click();
  };

  return (
    <>
      <div className="main-head">
        <div>
          <h1>Program Dashboard</h1>
          <p>Studies and Recommendations Overview</p>
        </div>
        <div className="main-controls">
          <span className="updated">Last Updated: {updated}</span>
          <button className="icon-btn" onClick={refresh} aria-label="Refresh">
            <Icon name="refresh" size={17} />
          </button>
          <DateRangePicker value={range} onChange={setRange} />
          {/*<button className="date-range" onClick={toggleDateFieldSelector}>*/}
          {/*  <Icon name="calendar" size={18} />*/}
          {/*  <span><label className='txtDateFrom'><input ref={hiddenInput} type='date' className="hidden-date-field"/>DEC 01, 2026</label> – <span*/}
          {/*    className={'txtDateTo'}><input ref={hiddenInput} type='date' className="hidden-date-field"/>{moment(Date.now()).format('MMM D, YYYY')}</span></span>*/}
          {/*  <Icon name="chevronDown" size={16} />*/}
          {/*</button>*/}
        </div>
      </div>

      {/*body*/}
      <KpiCards />

      {/*Footer*/}
      <div className="grid">
        <div className="grid-charts">
          <StudiesByType />
          <StudiesByCenter />
          <RecommendationAging />
          <div className="grid-quick">
            <QuickLinks />
          </div>
        </div>
        <Alerts />
      </div>
    </>
  );
}