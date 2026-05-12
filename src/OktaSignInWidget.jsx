import React, { useEffect, useRef } from 'react';
import OktaSignIn from '@okta/okta-signin-widget';
import '@okta/okta-signin-widget/dist/css/okta-sign-in.min.css';
import config from './config';

const OktaSignInWidget = ({ onError }) => {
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
        responseType: ['code'],
      },
    });

    widget
      .showSignInAndRedirect({
        el: widgetRef.current,
      })
      .catch((err) => {
        console.error('OKTA ERROR:', err);

        if (onError) {
          onError(err);
        }
      });

    return () => widget.remove();
  }, [onError]);

  return <div ref={widgetRef} />;
};

export default OktaSignInWidget;