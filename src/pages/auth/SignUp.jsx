import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import GoogleButton from '../../components/site/GoogleButton';
import { completeSignIn } from '../../lib/session';
import { button, card, input } from '../../lib/ui';

const FIELDS = [
  ['first_name', 'First name', 'text', 'given-name'],
  ['last_name', 'Last name', 'text', 'family-name'],
  ['username', 'Username (letters, numbers, _)', 'text', 'username'],
  ['email', 'Email', 'email', 'email'],
  ['phone', 'Phone (optional)', 'tel', 'tel'],
  ['password', 'Password (8+ with upper, lower, number, symbol)', 'password', 'new-password'],
  ['confirm_password', 'Confirm password', 'password', 'new-password'],
];

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({});
  const [accept, setAccept] = useState(false);
  const [adult, setAdult] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm_password) return toast.error('Passwords do not match');
    setBusy(true);
    try {
      await api.post('/auth/signup', { ...form, accept_terms: accept, age_confirmed: adult, marketing_opt_in: marketing });
      localStorage.setItem('pending_verification_email', form.email);
      navigate('/verify-otp', { state: { email: form.email } });
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setBusy(false);
    }
  };

  const check = (checked, setChecked, children, required) => (
    <label className="flex items-start gap-2 text-sm dark:text-gray-200">
      <input type="checkbox" className="mt-1 h-4 w-4" checked={checked} required={required}
        onChange={(e) => setChecked(e.target.checked)} />
      <span>{children}</span>
    </label>
  );

  return (
    <main className={`${card} m-4 space-y-4`}>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create your account</h1>
      <form onSubmit={submit} className="space-y-3">
        {FIELDS.map(([name, label, type, auto]) => (
          <label key={name} className="block text-sm font-medium dark:text-gray-200">{label}
            <input className={input} name={name} type={type} autoComplete={auto} required={name !== 'phone'}
              value={form[name] || ''} onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
          </label>
        ))}
        {check(accept, setAccept, <>I accept the <Link className="underline" to="/terms" target="_blank">Terms of Service</Link> and <Link className="underline" to="/privacy" target="_blank">Privacy Policy</Link>.</>, true)}
        {check(adult, setAdult, 'I am 18 years or older.', true)}
        {check(marketing, setMarketing, 'Send me offers and news by email (optional).', false)}
        <button className={`${button} w-full`} disabled={busy}>{busy ? 'Creating…' : 'Sign up'}</button>
      </form>
      <p className="text-xs text-gray-500">Signing up with Google uses the two required boxes above.</p>
      <GoogleButton consent={accept && adult} onSignedIn={(data) => completeSignIn(data, navigate)} />
      <p className="text-sm dark:text-gray-300">Already registered? <Link className="underline" to="/signin">Sign in</Link></p>
    </main>
  );
}
