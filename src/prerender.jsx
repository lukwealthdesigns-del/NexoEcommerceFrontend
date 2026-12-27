// Renders the static pages to HTML at build time (see scripts/prerender.mjs).
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import Legal from './pages/legal/Legal';

export const routes = ['/terms', '/privacy', '/refunds', '/cookies', '/subprocessors', '/copyright', '/faq', '/sitemap'];

export const render = (url) => renderToStaticMarkup(<StaticRouter location={url}><Legal /></StaticRouter>);
