import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { APP_ROUTES } from '../../router/routes';

import Header from "../../components/header/Header";
import Sidebar from '../../components/sidebar/Sidebar';

import './Landing.css';
import Dashboard from '../dashboard/Dashboard.tsx';
import Alerts from '../alerts/alerts.tsx';
import Reports from '../reports/reports.tsx';
import Search from '../search/search.tsx';


// function will be async when API is complete
function getUserInfo() {
  return {
    firstName: 'John',
    lastName: 'Doe',
    role: ['liaison', 'pa_staff'],
  };
}

function getListOfUsers() {
  return [];
}

function Landing() {
  const [active, setActive] = useState('dashboard');
  const [alertBadge, setAlertBadge] = useState(0);

  const updateActiveWidget = (id) => {
    console.log('current id is... ', id);
    setActive(id);
    console.log('current active is... ', active);
  }
  const updateAlertBadge = (newCount) => {
    setAlertBadge(newCount);
  }

  const allAppsMap = {
    dashboard: <Dashboard/>,
    alerts: <Alerts/>,
    reports: <Reports/>,
    search: <Search/>

  };


  return (
    <>
      <div className='app'>
        <Header
          user={getUserInfo()}
          notifications={{count:alertBadge, messages: []}}
          onNotificationUpdate={updateAlertBadge}
        />
        <div className="app-body">
          <Sidebar activeWidget={active} updateActive={updateActiveWidget} />
          <main className="main-view">
            {allAppsMap[active] ?? <h1>No Widget Selected!</h1>}
            {/*<Outlet />*/}
          </main>
        </div>
      </div>
    </>
  );
}

export default Landing;