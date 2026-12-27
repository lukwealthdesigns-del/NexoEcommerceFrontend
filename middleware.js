/* Server rendering for the home, shop and product pages (Vercel Routing Middleware).
   The HTML carries the real content and share tags; React takes over once it has loaded. */
export const config = { matcher: ['/', '/shop', '/product/:id'] };

const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const naira = (value) => `₦${Number(value || 0).toLocaleString('en-NG')}`;
const price = (p) => p.effective_price ?? p.price;

const card = (p) => `<li><a href="/product/${encodeURIComponent(p.id)}">${escape(p.title)}</a> — <strong>${naira(price(p))}</strong></li>`;

export async function content(path, apiUrl, get = fetch) {
  const read = async (route) => {
    const response = await get(`${apiUrl}${route}`, { signal: AbortSignal.timeout(2500) });
    if (!response.ok) throw Object.assign(new Error('api'), { status: response.status });
    return response.json();
  };
  const match = path.match(/^\/product\/([\w-]{1,64})$/);
  if (match) {
    const p = await read(`/products/${match[1]}`);
    const image = p.images?.[0] || '';
    const description = String(p.description || '').slice(0, 160);
    const data = {
      '@context': 'https://schema.org', '@type': 'Product', name: p.title, description, image: p.images || [],
      offers: { '@type': 'Offer', priceCurrency: 'NGN', price: price(p), availability: p.stock_qty > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock' },
    };
    return {
      title: `${p.title} - NexoLeolite`, description, image,
      head: `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
      body: `<article><h1>${escape(p.title)}</h1><p><strong>${naira(price(p))}</strong></p>${image.startsWith('https://') ? `<img src="${escape(image)}" alt="${escape(p.title)}" width="360">` : ''}<p>${escape(p.description)}</p><p><a href="/shop">More products</a></p></article>`,
    };
  }
  const products = await read('/products/?limit=24');
  const home = path === '/';
  const heading = home ? 'NexoLeolite: buy and sell in Nigeria' : 'Shop all products';
  return {
    title: home ? 'NexoLeolite - Buy and sell anything' : 'Shop - NexoLeolite',
    description: 'Browse products from sellers across Nigeria.', image: '',
    head: '', body: `<h1>${heading}</h1><ul>${products.map(card).join('')}</ul>`,
  };
}

export function inject(shell, page, url) {
  const tags = [
    ['name', 'description', page.description], ['property', 'og:title', page.title], ['property', 'og:description', page.description],
    ['property', 'og:url', url], ['property', 'og:image', page.image],
  ].filter(([, , v]) => v).map(([attr, key, value]) => `<meta ${attr}="${key}" content="${escape(value)}">`).join('');
  return shell
    .replace(/<meta name="description"[^>]*>/, '')
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escape(page.title)}</title>${tags}${page.head}`)
    .replace(/<div id="root">[\s\S]*?<\/div><!--\/root-->/, () => `<div id="ssr" style="font-family:system-ui,sans-serif;max-width:60rem;margin:0 auto;padding:1rem">${page.body}</div><div id="root"></div><!--/root-->`);
}

export default async function middleware(request) {
  const url = new URL(request.url);
  const apiUrl = process.env.VITE_API_URL;
  if (!apiUrl) return undefined;                      // serve the normal page
  try {
    const [shell, page] = await Promise.all([
      fetch(new URL('/index.html', url)).then((r) => r.text()),
      content(url.pathname, apiUrl),
    ]);
    return new Response(inject(shell, page, url.href), {
      headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, s-maxage=60, stale-while-revalidate=300' },
    });
  } catch {
    return undefined;                                 // never block the page on a slow or failing API
  }
}
