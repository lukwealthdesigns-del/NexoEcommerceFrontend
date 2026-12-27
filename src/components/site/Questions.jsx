import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { button, card, input } from '../../lib/ui';

export default function Questions({ productId, sellerId }) {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [list, setList] = useState([]);
  const [text, setText] = useState('');
  const load = useCallback(() => api.get(`/products/${productId}/questions`).then((r) => setList(r.data)).catch(() => {}), [productId]);
  useEffect(() => { load(); }, [load]);
  const mine = user?.id && user.id === sellerId;

  const send = async (request) => {
    try { const { data } = await request(); toast.success(data.message); load(); return true; }
    catch (error) { toast.error(getErrorMessage(error)); return false; }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-6 space-y-3 dark:text-gray-100" aria-labelledby="qa-title">
      <h2 id="qa-title" className="text-xl font-bold">Questions and answers</h2>
      {list.length === 0 && <p className="text-gray-500">No questions yet.</p>}
      {list.map((q) => (
        <article key={q.id} className={card}>
          <p className="font-semibold">Q: {q.question} <span className="text-sm font-normal text-gray-500">({q.name})</span></p>
          {q.answer ? <p>A: {q.answer}</p> : mine ? (
            <form className="flex gap-2 mt-2" onSubmit={(e) => { e.preventDefault(); const answer = e.target.answer.value; send(() => api.put(`/questions/${q.id}/answer`, { answer })); }}>
              <input name="answer" className={input} required minLength={2} aria-label="Your answer" />
              <button className={button}>Answer</button>
            </form>
          ) : <p className="text-sm text-gray-500">Waiting for the seller.</p>}
        </article>
      ))}
      {isAuthenticated && !mine && (
        <form className="flex gap-2 max-w-lg" onSubmit={async (e) => { e.preventDefault(); if (await send(() => api.post(`/products/${productId}/questions`, { question: text }))) setText(''); }}>
          <input className={input} aria-label="Ask the seller a question" placeholder="Ask the seller a question" required minLength={5} maxLength={500} value={text} onChange={(e) => setText(e.target.value)} />
          <button className={button}>Ask</button>
        </form>
      )}
    </section>
  );
}
