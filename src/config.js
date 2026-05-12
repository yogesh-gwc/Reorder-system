const issuer = 'https://trial-9422591.okta.com/oauth2/default';
const clientId = '0oa12w627hbAlUOch698';
const redirectUri = 'http://localhost:3000/login/callback'; // ✅ Hardcoded exactly to match Okta configuration
const scopes = ['openid', 'profile', 'email'];

const oktaAppConfig = {
  oidc: {
    issuer,
    clientId,
    redirectUri,
    scopes,
    pkce: true,
    // disableHttpsCheck: true,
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