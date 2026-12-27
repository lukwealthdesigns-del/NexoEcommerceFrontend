const KEY = 'cookie_consent';
export const readConsent = () => {
  try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; }
};
export const saveConsent = (analytics) => {
  localStorage.setItem(KEY, JSON.stringify({ analytics, at: new Date().toISOString() }));
  window.dispatchEvent(new CustomEvent('consent-changed'));
};
export const openCookieSettings = () => window.dispatchEvent(new CustomEvent('open-cookie-settings'));
