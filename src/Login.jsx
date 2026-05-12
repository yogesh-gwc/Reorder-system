import React from 'react';
import { Redirect } from 'react-router-dom';
import OktaSignInWidget from './OktaSignInWidget';
import { useOktaAuth } from '@okta/okta-react';

const Login = () => {
  const { oktaAuth, authState } = useOktaAuth();

  const onSuccess = (tokens) => {
    // Store tokens and set the user to authenticated immediately
    oktaAuth.handleLoginRedirect(tokens);
  };

  const onError = (err) => {
    console.error('Sign in error:', err);
  };

  if (!authState) return <div>Loading...</div>;

  return authState.isAuthenticated
    ? <Redirect to="/" />
    : <OktaSignInWidget onSuccess={onSuccess} onError={onError} />;
};

export default Login;