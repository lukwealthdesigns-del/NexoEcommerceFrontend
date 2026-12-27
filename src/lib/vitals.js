import { API_URL } from '../services/api';
import { readConsent } from './consent';

export const startVitals = () => {
  let started = false;
  const start = async () => {
    if (started || !readConsent()?.analytics) return;
    started = true;
    const { onCLS, onINP, onLCP, onTTFB } = await import('web-vitals');
    const send = (metric) => {
      if (!readConsent()?.analytics) return;
      const body = JSON.stringify({ name: metric.name, value: metric.value, path: location.pathname.replace(/[0-9a-f-]{16,}/g, ':id') });
      navigator.sendBeacon(`${API_URL}/metrics/vitals`, body);
    };
    [onCLS, onINP, onLCP, onTTFB].forEach((observe) => observe(send));
  };
  window.addEventListener('consent-changed', start);
  start();
};
