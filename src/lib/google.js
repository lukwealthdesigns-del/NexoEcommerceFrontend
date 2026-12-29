// Google sign-in by redirect, so the app's own button can be used. The ID token is verified by the API.
const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const KEY = 'google_signin';

export const redirectUri = () => `${window.location.origin}/google-callback`;

export function startGoogleSignIn({ acceptedTerms = false } = {}) {
  if (!CLIENT_ID) throw new Error('Google sign-in is not set up yet. Add VITE_GOOGLE_CLIENT_ID to the frontend .env file and restart.');
  const state = crypto.randomUUID();
  const nonce = crypto.randomUUID();
  sessionStorage.setItem(KEY, JSON.stringify({ state, nonce, acceptedTerms }));
  const params = new URLSearchParams({
    client_id: CLIENT_ID, redirect_uri: redirectUri(), response_type: 'id_token', scope: 'openid email profile',
    state, nonce, prompt: 'select_account',
  });
  window.location.assign(`https://accounts.google.com/o/oauth2/v2/auth?${params}`);
}

/* Reads Google's answer and checks it belongs to the request this browser started. */
export function readGoogleResponse(hash) {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const saved = JSON.parse(sessionStorage.getItem(KEY) || 'null');
  sessionStorage.removeItem(KEY);
  const idToken = params.get('id_token');
  if (!saved || !idToken || params.get('state') !== saved.state) throw new Error('Google sign-in was cancelled or expired. Please try again.');
  const payload = JSON.parse(atob(idToken.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
  if (payload.nonce !== saved.nonce) throw new Error('Google sign-in could not be verified. Please try again.');
  return { idToken, acceptedTerms: saved.acceptedTerms };
}
