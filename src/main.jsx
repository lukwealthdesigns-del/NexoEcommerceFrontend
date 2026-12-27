import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App';
import { startVitals } from './lib/vitals';
import './index.css';
import 'react-phone-number-input/style.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .catch((error) => {
        console.error('Offline registration failed:', error);
      });
  });
}

startVitals();

/* A server-rendered preview stays on screen until the app has its content ready. */
const preview = document.getElementById('ssr');
if (preview) {
  const root = document.getElementById('root');
  root.style.display = 'none';
  const swap = () => { observer.disconnect(); preview.remove(); root.style.display = ''; };
  const ready = () => root.querySelector('main') && !root.querySelector('[role="status"][aria-label^="Loading"]');
  const observer = new MutationObserver(() => ready() && swap());
  observer.observe(root, { childList: true, subtree: true });
  setTimeout(swap, 8000);
}
