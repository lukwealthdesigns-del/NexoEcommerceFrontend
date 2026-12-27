import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { button, card, ghost } from '../../lib/ui';

/* Accounts that have not accepted the current policies are asked before carrying on. */
export default function ConsentGate() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const { pathname } = useLocation();
  const [needed, setNeeded] = useState(false);
  const [terms, setTerms] = useState(false);
  const [adult, setAdult] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) return setNeeded(false);
    api.get('/privacy/consent').then((r) => setNeeded(r.data.required)).catch(() => {});
    return undefined;
  }, [isAuthenticated, user?.id]);

  if (!needed || ['/terms', '/privacy', '/refunds'].includes(pathname)) return null;
  const accept = async (e) => {
    e.preventDefault();
    try { await api.post('/privacy/consent', { accept_terms: terms, age_confirmed: adult }); setNeeded(false); }
    catch (error) { toast.error(getErrorMessage(error)); }
  };
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="consent-title" className="fixed inset-0 z-[110] bg-black/70 flex items-center justify-center p-4">
      <form onSubmit={accept} className={`${card} max-w-md space-y-3 dark:text-gray-100`}>
        <h2 id="consent-title" className="text-lg font-bold">Please review our policies</h2>
        <label className="flex gap-2"><input type="checkbox" required autoFocus checked={terms} onChange={(e) => setTerms(e.target.checked)} />
          <span>I accept the <Link className="underline" to="/terms" target="_blank">Terms of Service</Link> and <Link className="underline" to="/privacy" target="_blank">Privacy Policy</Link>.</span></label>
        <label className="flex gap-2"><input type="checkbox" required checked={adult} onChange={(e) => setAdult(e.target.checked)} />I am 18 years or older.</label>
        <div className="flex gap-2"><button className={button}>Continue</button><button type="button" className={ghost} onClick={logout}>Sign out</button></div>
      </form>
    </div>
  );
}
