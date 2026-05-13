import React, { useEffect, useRef } from 'react';
import OktaSignIn from '@okta/okta-signin-widget';
import '@okta/okta-signin-widget/dist/css/okta-sign-in.min.css';
import config from './config';

// OktaSignInWidget.jsx
const OktaSignInWidget = ({ onSuccess, onError }) => { // Destructure onSuccess
  const widgetRef = useRef();

  useEffect(() => {
    if (!widgetRef.current) return;

    const widget = new OktaSignIn({
      baseUrl: config.widget.baseUrl,
      clientId: config.widget.clientId,
      redirectUri: config.widget.redirectUri,
      authParams: {
        issuer: config.widget.issuer,
        scopes: config.widget.scopes,
        pkce: true,
        responseType: ['code', 'id_token'], // Ensure id_token is requested
      },
    });

    // Use renderEl instead of showSignInAndRedirect for better React integration
    widget.renderEl(
      { el: widgetRef.current },
      (res) => {
        if (res.status === 'SUCCESS') {
          onSuccess(res.tokens);
        }
      },
      (err) => {
        onError(err);
      }
    );

    return () => widget.remove();
  }, [onSuccess, onError]);

  return <div ref={widgetRef} />;
};

export default OktaSignInWidget;