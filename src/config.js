// config.js
const issuer = 'https://trial-9422591.okta.com/oauth2/default';
const clientId = '0oa12w627hbAlUOch698';

// Use window.location.origin to make the URL dynamic
const redirectUri = `${window.location.origin}/login/callback`;
const scopes = ['openid', 'profile', 'email'];

const oktaAppConfig = {
  oidc: {
    issuer,
    clientId,
    redirectUri,
    scopes,
    pkce: true,
  },
  widget: {
    issuer,
    clientId,
    redirectUri,
    scopes,
    baseUrl: 'https://trial-9422591.okta.com',
  },
};

export default oktaAppConfig;