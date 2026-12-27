import { useState } from 'react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { button, card, ghost, input } from '../../lib/ui';

export default function SecuritySettings() {
  const user = useAuthStore((state) => state.user);
  const refreshUser = useAuthStore((state) => state.refreshUser);
  const [setup, setSetup] = useState(null);
  const [code, setCode] = useState('');
  const [phone, setPhone] = useState(user?.phone || '');
  const [sent, setSent] = useState(false);
  const [sms, setSms] = useState('');

  const run = async (request, done) => {
    try { const { data } = await request(); done?.(data); if (data.message) toast.success(data.message); }
    catch (error) { toast.error(getErrorMessage(error)); }
  };
  const after = () => { setCode(''); setSetup(null); refreshUser(); };

  return (
    <>
      <div className={`${card} space-y-3`}>
        <h2 className="font-semibold">Two-factor login {user?.totp_enabled ? '(on)' : '(off)'}</h2>
        {!user?.totp_enabled && !setup && <button type="button" className={ghost} onClick={() => run(() => api.post('/auth/2fa/setup'), setSetup)}>Set up with an authenticator app</button>}
        {setup && (
          <p className="text-sm break-all">In Google Authenticator or a similar app, add this key: <code className="font-bold">{setup.secret}</code>.{' '}
            <a className="underline" href={setup.uri}>Open in my authenticator</a></p>
        )}
        {(setup || user?.totp_enabled) && (
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); run(() => api.post(`/auth/2fa/${user?.totp_enabled ? 'disable' : 'enable'}`, { code }), after); }}>
            <input className={input} inputMode="numeric" autoComplete="one-time-code" required pattern="\d{6}" placeholder="6-digit code" aria-label="Authenticator code" value={code} onChange={(e) => setCode(e.target.value)} />
            <button className={button}>{user?.totp_enabled ? 'Turn off' : 'Turn on'}</button>
          </form>
        )}
      </div>
      <div className={`${card} space-y-3`}>
        <h2 className="font-semibold">Phone number {user?.phone_verified ? '(verified)' : '(not verified)'}</h2>
        <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); run(() => api.post('/auth/phone/send-code', { phone }), () => setSent(true)); }}>
          <input type="tel" className={input} required aria-label="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <button className={ghost}>Send code</button>
        </form>
        {sent && (
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); run(() => api.post('/auth/phone/verify', { email: phone, otp: sms }), () => { setSent(false); refreshUser(); }); }}>
            <input className={input} inputMode="numeric" autoComplete="one-time-code" required placeholder="Code from the text message" aria-label="Text message code" value={sms} onChange={(e) => setSms(e.target.value)} />
            <button className={button}>Verify</button>
          </form>
        )}
      </div>
    </>
  );
}
