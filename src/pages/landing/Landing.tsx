import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { APP_ROUTES } from '../../router/routes';

import Header from "../../components/header/Header";
import Sidebar from '../../components/sidebar/Sidebar';

import './Landing.css';


// function will be async when API is complete
function getUserInfo() {
  return {
    firstName: 'John',
    lastName: 'Doe',
    role: ['liaison', 'pa_staff'],
  };
}

function Landing() {
  const [active, setActive] = useState(APP_ROUTES[0].id);
  const [alertBadge, setAlertBadge] = useState(0);

  const updateActiveWidget = (id) => {
    console.log('current id is... ', id);
    setActive(id);
    console.log('current active is... ', active);
  }
  const updateAlertBadge = (newCount) => {
    setAlertBadge(newCount);
  }


  return (
    <>
      <div className='app'>
        <Header
          user={getUserInfo()}
          notifications={{count:alertBadge, messages: []}}
          onNotificationUpdate={updateAlertBadge}
        />
        <div className="app-body">
          <Sidebar updateActive={updateActiveWidget} />
          <main className="main-view">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}

export default Landing;