import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { readGoogleResponse } from '../../lib/google';
import { completeSignIn } from '../../lib/session';

export default function GoogleCallback() {
  const navigate = useNavigate();
  const request = useRef(null);
  const started = useRef(false);
  const [needsCode, setNeedsCode] = useState(false);
  const [code, setCode] = useState('');

  const signIn = async (totp) => {
    const { idToken, acceptedTerms } = request.current;
    try {
      const { data } = await api.post('/auth/google', {
        id_token: idToken, accept_terms: acceptedTerms, age_confirmed: acceptedTerms, totp_code: totp || null,
      });
      toast.success(`Welcome, ${data.user.first_name || data.user.username}!`);
      completeSignIn(data, navigate);
    } catch (error) {
      const message = getErrorMessage(error);
      if (message === 'two_factor_required') return setNeedsCode(true);
      if (error.response?.status === 428) {
        toast('New here? Tick the Terms box, then tap "Continue with Google".');
        return navigate('/signup', { replace: true });
      }
      toast.error(message);
      if (!totp) navigate('/signin', { replace: true });
    }
  };

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    try {
      request.current = readGoogleResponse(window.location.hash);
      window.history.replaceState(null, '', window.location.pathname);
      signIn();
    } catch (error) {
      toast.error(getErrorMessage(error));
      navigate('/signin', { replace: true });
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50 dark:bg-gray-900">
      {needsCode ? (
        <form onSubmit={(e) => { e.preventDefault(); signIn(code); }} className="w-full max-w-sm rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-xl space-y-4">
          <label className="block text-sm font-medium dark:text-gray-200">Code from your authenticator app
            <input className="input-field mt-1" inputMode="numeric" autoFocus required value={code} onChange={(e) => setCode(e.target.value)} />
          </label>
          <button className="btn-primary w-full py-3">Continue</button>
        </form>
      ) : (
        <p role="status" className="flex items-center gap-3 text-gray-700 dark:text-gray-200"><Loader2 className="animate-spin" aria-hidden="true" />Signing you in with Google…</p>
      )}
    </div>
  );
}
