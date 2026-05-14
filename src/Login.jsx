import React from 'react';
import { Redirect } from 'react-router-dom';
import OktaSignInWidget from './OktaSignInWidget';
import { useOktaAuth } from '@okta/okta-react';

const Login = () => {
  const { authState } = useOktaAuth();

  const onError = (err) => {
    console.error('Sign in error:', err);
  };

  if (!authState) {
    return <div>Loading...</div>;
  }

  return authState.isAuthenticated
    ? <Redirect to="/" />
    : <OktaSignInWidget onError={onError} />;
};

export default Login;