import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import GoogleButton from '../../components/site/GoogleButton';
import { completeSignIn } from '../../lib/session';
import { button, card, input } from '../../lib/ui';

export default function SignIn() {
  const navigate = useNavigate();
  const from = useLocation().state?.from;
  const [form, setForm] = useState({ email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [needsCode, setNeedsCode] = useState(false);
  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { data } = await api.post('/auth/login', form);
      completeSignIn(data, navigate, from);
    } catch (error) {
      const message = getErrorMessage(error);
      if (message === 'two_factor_required') return setNeedsCode(true);
      toast.error(message);
      if (message.includes('not verified')) navigate('/verify-otp', { state: { email: form.email } });
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className={`${card} m-4 space-y-4`}>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Sign in</h1>
      <form onSubmit={submit} className="space-y-3">
        <label className="block text-sm font-medium dark:text-gray-200">Email or username
          <input className={input} name="email" value={form.email} onChange={set} autoComplete="username" required />
        </label>
        <label className="block text-sm font-medium dark:text-gray-200">Password
          <input className={input} type="password" name="password" value={form.password} onChange={set}
            autoComplete="current-password" required />
        </label>
        {needsCode && (
          <label className="block text-sm font-medium dark:text-gray-200">Code from your authenticator app
            <input className={input} name="totp_code" inputMode="numeric" autoComplete="one-time-code" autoFocus required onChange={set} />
          </label>
        )}
        <button className={`${button} w-full`} disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
      <GoogleButton onSignedIn={(data) => completeSignIn(data, navigate, from)} />
      <p className="text-sm dark:text-gray-300 flex justify-between">
        <Link className="underline" to="/forgot-password">Forgot password?</Link>
        <Link className="underline" to="/signup">Create an account</Link>
      </p>
    </main>
  );
}
