import Select from '../ui/Select';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { button, card, input } from '../../lib/ui';

export default function Reviews({ productId }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [data, setData] = useState(null);
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState('');
  const load = useCallback(() => api.get(`/products/${productId}/reviews`).then((r) => setData(r.data)).catch(() => {}), [productId]);
  useEffect(() => { load(); }, [load]);

  const submit = async (e) => {
    e.preventDefault();
    try { await api.post(`/products/${productId}/reviews`, { rating, content }); toast.success('Review posted'); setContent(''); load(); }
    catch (error) { toast.error(getErrorMessage(error)); }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-6 space-y-3 dark:text-gray-100" aria-labelledby="reviews-title">
      <h2 id="reviews-title" className="text-xl font-bold">Buyer reviews {data?.total ? `· ${data.average} ★ (${data.total})` : ''}</h2>
      {data?.total === 0 && <p className="text-gray-500">No reviews yet. Only buyers who received the item can write one.</p>}
      {data?.reviews.map((r) => (
        <article key={r.id} className={card}>
          <p className="font-semibold">{r.name} <span aria-label={`${r.rating} out of 5`}>{'★'.repeat(r.rating)}</span>
            {r.verified_purchase && <span className="ml-2 text-xs text-green-700 dark:text-green-400">Verified purchase</span>}</p>
          <p>{r.content}</p>
        </article>
      ))}
      {isAuthenticated && (
        <form onSubmit={submit} className="space-y-2 max-w-lg">
          <label className="block text-sm">Your rating
            <Select className={input} value={rating} onChange={(e) => setRating(Number(e.target.value))}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}</Select></label>
          <label className="block text-sm">Your review
            <textarea className={input} required minLength={5} maxLength={2000} value={content} onChange={(e) => setContent(e.target.value)} /></label>
          <button className={button}>Post review</button>
        </form>
      )}
    </section>
  );
}
