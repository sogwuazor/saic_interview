import { ReactNode, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, type PathRouteProps } from 'react-router-dom';
import { APP_ROUTES, type AppRouteConfig } from './router/routes.tsx';
// import Default from "./pages/default/Default.tsx";
import Landing from "./pages/landing/Landing.tsx";
import './App.css'
import './components/modal/baseModal.css';
import Dashboard from './pages/dashboard/Dashboard.tsx';
import Alerts from './pages/alerts/alerts.tsx';
import Reports from './pages/reports/reports.tsx';
import Search from './pages/search/search.tsx';

function App() {
  return (
    <Landing/>
  );

  /*return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />}>
          <Route index element={<Navigate to="/" replace />} />
          {APP_ROUTES.map((route:AppRouteConfig) => (
            <Route
              key={route.path}
              path={route.path.replace(/^\//, '')}
              element={route.element}
            />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );*/
}

export default App
