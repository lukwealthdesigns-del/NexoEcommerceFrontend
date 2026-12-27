import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { loadScript } from '../../lib/script';

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

export default function GoogleButton({ onSignedIn, consent }) {
  const box = useRef(null);
  const latest = useRef({ onSignedIn, consent });
  latest.current = { onSignedIn, consent };
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!CLIENT_ID) return;
    let active = true;
    loadScript('https://accounts.google.com/gsi/client')
      .then(() => {
        if (!active || !box.current) return;
        window.google.accounts.id.initialize({
          client_id: CLIENT_ID,
          callback: async ({ credential }) => {
            try {
              const agreed = Boolean(latest.current.consent);
              const body = { id_token: credential, accept_terms: agreed, age_confirmed: agreed };
              let data;
              try {
                ({ data } = await api.post('/auth/google', body));
              } catch (error) {
                if (error.response?.data?.detail !== 'two_factor_required') throw error;
                const code = window.prompt('Enter the code from your authenticator app');
                ({ data } = await api.post('/auth/google', { ...body, totp_code: code }));
              }
              latest.current.onSignedIn(data);
            } catch (error) {
              toast.error(error.response?.status === 428
                ? 'New here? Open Sign up, tick the Terms and age boxes, then continue with Google.'
                : getErrorMessage(error));
            }
          },
        });
        window.google.accounts.id.renderButton(box.current, { theme: 'outline', size: 'large', width: 320 });
      })
      .catch(() => setFailed(true));
    return () => { active = false; };
  }, []);

  if (!CLIENT_ID) return null;
  return failed
    ? <p className="text-sm text-gray-500">Google sign-in could not load.</p>
    : <div ref={box} className="flex justify-center min-h-11" />;
}
