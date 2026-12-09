import { useState } from 'react';

export default function Alerts({notifications}) {
  const [alerts, setAlerts] = useState(notifications);
  return (
    <>
      <div className="alerts-container">
        <h1>Alerts Page</h1>
      </div>
    </>
  );
}