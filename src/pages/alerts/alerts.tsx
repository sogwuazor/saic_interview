import { useState } from 'react';

export default function Alerts({notifications}) {
  const [alerts, setAlerts] = useState(notifications);
  return (
    <>
      <div className="main-head">
        <div>
          <h1>Alerts</h1>
          <p>Alerts and Notifications Dashboard</p>
        </div>
      </div>
      <div className="search-container">
        <h4>Alerts Page</h4>
      </div>
    </>
  );
}