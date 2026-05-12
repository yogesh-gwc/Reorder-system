import React, { useState, useCallback } from 'react';
import { Route, Switch, useHistory, Redirect } from 'react-router-dom';
import { Security, LoginCallback, useOktaAuth } from '@okta/okta-react';
import { OktaAuth, toRelativeUrl } from '@okta/okta-auth-js';
import config from './config';

import Layout from './components/Layout';
import Login from './Login';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Customers from './pages/Customers';
import PredictionLog from './pages/PredictionLog';

// Single OktaAuth instance created once at module level using the hardcoded config.oidc values
const oktaAuth = new OktaAuth(config.oidc);

// Guard: redirect unauthenticated users to /login
function RequireAuth({ children }) {
  const { authState } = useOktaAuth();

  if (!authState) {
    return (
      <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', color: '#6b7280' }}>
        Loading…
      </div>
    );
  }
  return authState.isAuthenticated ? children : <Redirect to="/login" />;
}

// Main dashboard shell (protected)
function AppShell() {
  const { oktaAuth: auth } = useOktaAuth();
  const [activePage, setActivePage] = useState('dashboard');

  const handleLogout = () =>
    auth.signOut({ postLogoutRedirectUri: window.location.origin });

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard />;
      case 'inventory': return <Inventory />;
      case 'customers': return <Customers />;
      case 'logs':      return <PredictionLog />;
      default:          return <Dashboard />;
    }
  };

  return (
    <Layout activePage={activePage} setActivePage={setActivePage} onLogout={handleLogout}>
      {renderPage()}
    </Layout>
  );
}

// Root App
export default function App() {
  const history = useHistory();

  const customAuthHandler = () => history.push('/login');

  const restoreOriginalUri = useCallback(
    async (_oktaAuth, originalUri) => {
      history.replace(toRelativeUrl(originalUri || '/', window.location.origin));
    },
    [history]
  );

  return (
    <Security
      oktaAuth={oktaAuth}
      onAuthRequired={customAuthHandler}
      restoreOriginalUri={restoreOriginalUri}
    >
      <Switch>
        {/* Okta callback — processes tokens after redirect */}
        <Route path="/login/callback" component={LoginCallback} />

        {/* Login page — hosts the embedded Sign-In Widget */}
        <Route path="/login" component={Login} />

        {/* All other routes — protected */}
        <Route
          path="/"
          render={() => (
            <RequireAuth>
              <AppShell />
            </RequireAuth>
          )}
        />
      </Switch>
    </Security>
  );
}