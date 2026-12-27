import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { openCookieSettings } from '../../lib/consent';
import { button, card, ghost, input } from '../../lib/ui';
import SecuritySettings from '../../components/site/SecuritySettings';

export function Unsubscribe() {
  const { token } = useParams();
  const [message, setMessage] = useState('');
  const run = () => api.post(`/privacy/unsubscribe/${token}`)
    .then(({ data }) => setMessage(data.message)).catch((e) => setMessage(getErrorMessage(e)));
  return (
    <div className="max-w-md mx-auto p-6 text-center space-y-4 dark:text-gray-100">
      <h1 className="text-2xl font-bold">Marketing emails</h1>
      {message ? <p role="status">{message}</p> : <button type="button" className={button} onClick={run}>Unsubscribe me</button>}
    </div>
  );
}

export default function PrivacySettings() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const navigate = useNavigate();
  const [marketing, setMarketing] = useState(false);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  useEffect(() => {
    if (!isAuthenticated) return;
    api.get('/privacy/marketing').then(({ data }) => setMarketing(data.marketing_opt_in)).catch(() => {});
  }, [isAuthenticated]);

  const toggle = async (value) => {
    setMarketing(value);
    try { await api.put('/privacy/marketing', { marketing_opt_in: value }); toast.success('Saved'); }
    catch (e) { setMarketing(!value); toast.error(getErrorMessage(e)); }
  };

  const download = async () => {
    try {
      const { data } = await api.get('/privacy/export', { responseType: 'blob' });
      const url = URL.createObjectURL(data);
      Object.assign(document.createElement('a'), { href: url, download: 'my-data.json' }).click();
      URL.revokeObjectURL(url);
    } catch (e) { toast.error(getErrorMessage(e)); }
  };

  const remove = async (e) => {
    e.preventDefault();
    try {
      await api.post('/privacy/delete-account', { password, confirm });
      localStorage.clear();
      toast.success('Your account was deleted');
      window.location.href = '/';
    } catch (error) { toast.error(getErrorMessage(error)); }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-4 dark:text-gray-100">
      <h1 className="text-2xl font-bold">Privacy and security</h1>
      <div className={card}><button type="button" className={ghost} onClick={openCookieSettings}>Change cookie choices</button></div>
      {!isAuthenticated ? (
        <button type="button" className={button} onClick={() => navigate('/signin', { state: { from: '/privacy-settings' } })}>Sign in to manage your data</button>
      ) : (
        <>
          <SecuritySettings />
          <label className={`${card} flex gap-3 items-center`}>
            <input type="checkbox" className="h-5 w-5" checked={marketing} onChange={(e) => toggle(e.target.checked)} />
            Email me offers and news
          </label>
          <div className={card}>
            <h2 className="font-semibold mb-2">Download your data</h2>
            <button type="button" className={ghost} onClick={download}>Download JSON</button>
          </div>
          <form onSubmit={remove} className={`${card} space-y-3`}>
            <h2 className="font-semibold">Delete your account</h2>
            <p className="text-sm">This removes your personal details. Order records required by law are kept.</p>
            <label className="block text-sm">Password (leave empty if you only use Google)
              <input type="password" className={input} value={password} onChange={(e) => setPassword(e.target.value)} />
            </label>
            <label className="block text-sm">Type DELETE to confirm
              <input className={input} value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            </label>
            <button className={button} disabled={confirm !== 'DELETE'}>Delete my account</button>
          </form>
        </>
      )}
    </div>
  );
}
