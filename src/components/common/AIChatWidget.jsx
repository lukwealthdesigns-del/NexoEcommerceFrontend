import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bot, Send, Square, Trash2, X } from 'lucide-react';
import { aiService } from '../../services/ai_assistant';
import { useAuthStore } from '../../store/authStore';
import { optimized } from '../../lib/media';
import { naira } from '../../lib/ui';

const SUGGESTIONS = ['Phones under 100k', 'Where is my order?', 'How do returns work?', 'Delivery fee to Lagos'];

export default function AIChatWidget() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const controller = useRef(null);
  const end = useRef(null);
  const box = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    setMessages([]);
    if (open && isAuthenticated) aiService.history().then(setMessages).catch(() => {});
  }, [open, isAuthenticated]);
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [messages]);
  useEffect(() => { if (open) box.current?.focus(); }, [open]);
  useEffect(() => () => controller.current?.abort(), []);

  if (pathname.startsWith('/admin') || pathname.startsWith('/super-admin') || pathname === '/checkout') return null;

  const close = () => { setOpen(false); setTimeout(() => trigger.current?.focus(), 0); };

  const send = async (text) => {
    const message = text.trim();
    if (!message || busy) return;
    const history = messages.filter((m) => !m.error && m.content).slice(-10).map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));
    setMessages((list) => [...list, { role: 'user', content: message }, { role: 'assistant', content: '' }]);
    setInput('');
    setBusy(true);
    const update = (change) => setMessages((list) => [...list.slice(0, -1), change(list[list.length - 1])]);
    controller.current = new AbortController();
    try {
      const result = await aiService.stream({
        message, history, signal: controller.current.signal,
        onToken: (token) => update((m) => ({ ...m, content: m.content + token })),
      });
      update((m) => ({ ...m, products: result?.products || [], handoff: result?.handoff }));
    } catch (error) {
      update((m) => (error.name === 'AbortError' ? { ...m, content: m.content || 'Stopped.' } : { ...m, content: 'Chat is temporarily unavailable. Please try again shortly.', error: true }));
    } finally {
      setBusy(false);
    }
  };

  const clear = () => {
    setMessages([]);
    if (isAuthenticated) aiService.clear().catch(() => {});
  };

  if (!open) {
    return (
      <button ref={trigger} type="button" onClick={() => setOpen(true)} aria-label="Open shopping assistant"
        className="fixed bottom-20 right-4 z-40 h-14 w-14 rounded-full bg-[#ff6b35] text-white shadow-xl flex items-center justify-center">
        <Bot className="h-6 w-6" aria-hidden="true" />
      </button>
    );
  }

  return (
    <section role="dialog" aria-label="Nexo shopping assistant" onKeyDown={(e) => e.key === 'Escape' && close()}
      className="fixed z-[80] inset-0 sm:inset-auto sm:bottom-4 sm:right-4 sm:h-[36rem] sm:w-96 sm:rounded-2xl sm:border sm:border-gray-300 sm:dark:border-gray-700 flex flex-col bg-white dark:bg-gray-900 shadow-2xl overflow-hidden">
      <header className="flex items-center gap-2 bg-[#ff6b35] text-white px-3 py-3">
        <Bot className="h-5 w-5" aria-hidden="true" />
        <div className="flex-1"><h2 className="font-semibold leading-tight">Nexo assistant</h2><p className="text-xs">AI replies can be wrong</p></div>
        <button type="button" onClick={clear} aria-label="Clear chat" className="p-2" disabled={busy}><Trash2 className="h-4 w-4" aria-hidden="true" /></button>
        <button type="button" onClick={close} aria-label="Close assistant" className="p-2"><X className="h-5 w-5" aria-hidden="true" /></button>
      </header>

      <div className="flex-1 overflow-y-auto p-3 space-y-3" aria-live="polite" tabIndex={0}>
        {messages.length === 0 && (
          <div className="space-y-2 text-gray-800 dark:text-gray-200">
            <p>Hi! I can find products, check your orders and explain delivery, returns and payments.</p>
            <div className="flex flex-wrap gap-2">{SUGGESTIONS.map((s) => (
              <button type="button" key={s} onClick={() => send(s)} className="rounded-full border border-gray-300 dark:border-gray-600 px-3 py-1.5 text-sm">{s}</button>
            ))}</div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'flex justify-end' : ''} style={{ contentVisibility: 'auto' }}>
            <div className="max-w-[85%] space-y-2">
              <p className={`rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap break-words ${m.role === 'user' ? 'bg-[#ff6b35] text-white' : m.error ? 'bg-red-100 text-red-900' : 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100'}`}>
                {m.content || (busy ? 'Thinking…' : '')}
              </p>
              {m.products?.map((p) => (
                <Link key={p.id} to={p.link} onClick={close} className="flex gap-2 items-center rounded-xl border border-gray-200 dark:border-gray-700 p-2 text-sm dark:text-gray-100">
                  {p.image && <img loading="lazy" src={optimized(p.image, 160)} alt="" className="h-12 w-12 rounded-lg object-cover" />}
                  <span className="min-w-0"><span className="block truncate font-medium">{p.title}</span><span className="font-bold text-brand-orange">{naira(p.price)}</span></span>
                </Link>
              ))}
              {m.handoff && <Link to={isAuthenticated ? '/dashboard/messages' : '/contact'} onClick={close} className="inline-block text-sm underline dark:text-gray-100">Talk to customer care</Link>}
            </div>
          </div>
        ))}
        <div ref={end} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="border-t border-gray-200 dark:border-gray-700 p-3 flex gap-2">
        <textarea ref={box} rows={1} maxLength={1500} value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input); } }}
          aria-label="Message the assistant" placeholder="Ask about products or orders"
          className="flex-1 resize-none rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-2 text-base" />
        {busy
          ? <button type="button" onClick={() => controller.current?.abort()} aria-label="Stop reply" className="rounded-xl bg-gray-700 text-white px-4"><Square className="h-4 w-4" aria-hidden="true" /></button>
          : <button aria-label="Send" disabled={!input.trim()} className="rounded-xl bg-[#ff6b35] text-white px-4 disabled:opacity-50"><Send className="h-4 w-4" aria-hidden="true" /></button>}
      </form>
    </section>
  );
}
