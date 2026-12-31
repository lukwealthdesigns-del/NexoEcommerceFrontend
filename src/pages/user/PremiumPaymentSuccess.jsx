import React, { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Loader2, RefreshCw, Crown } from 'lucide-react';
import { premiumService } from '../../services/premium';
import { useAuthStore } from '../../store/authStore';
import { getErrorMessage } from '../../services/api';

export default function PremiumPaymentSuccess() {
  const [params] = useSearchParams();
  const updateUser = useAuthStore((state) => state.updateUser);
  const [state, setState] = useState('verifying');
  const [message, setMessage] = useState('We’re confirming your payment and activating your Premium benefits.');
  const [subscription, setSubscription] = useState(null);
  const reference = params.get('reference') || params.get('trxref') || '';

  const verify = useCallback(async () => {
    if (!reference) {
      setState('error');
      setMessage('We couldn’t find a payment reference. If your payment was completed, please return to Premium and contact support with your payment receipt.');
      return;
    }
    setState('verifying');
    setMessage('We’re confirming your payment and activating your Premium benefits.');
    try {
      let saved = null;
      try { saved = JSON.parse(sessionStorage.getItem('nexoleolite_premium_payment') || 'null'); } catch { saved = null; }
      const referenceMatches = saved?.reference && saved.reference === reference;
      const match = reference.match(/NEXOLEOLITE_PREMIUM_([A-Z]+)_/i);
      const plan = (referenceMatches ? saved?.plan : null) || match?.[1]?.toLowerCase() || null;
      await premiumService.purchasePremium(plan, reference);
      const current = await premiumService.getMySubscription();
      if (!current?.is_premium || !current?.subscription) {
        throw new Error('Your payment was received, but Premium activation is still being confirmed. Please try again in a moment.');
      }
      const active = current.subscription;
      setSubscription(active);
      updateUser({
        is_premium: true,
        premium_plan: active.plan || plan,
        premium_started_at: active.started_at || new Date().toISOString(),
        premium_expires_at: active.expires_at || null,
      });
      try { sessionStorage.removeItem('nexoleolite_premium_payment'); } catch { /* Storage is optional. */ }
      setState('success');
      setMessage('Your payment was confirmed and your Premium membership is now active.');
    } catch (error) {
      console.error('Premium payment confirmation failed:', error);
      setState('error');
      setMessage(getErrorMessage(error) || 'We couldn’t confirm your payment yet. Please try again.');
    }
  }, [reference, updateUser]);

  useEffect(() => { verify(); }, [verify]);

  return (
    <main className="mx-auto flex min-h-[65vh] max-w-2xl items-center justify-center px-4 py-12">
      <section className="w-full rounded-3xl border border-gray-200 bg-white p-7 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:p-10">
        {state === 'verifying' ? <Loader2 className="mx-auto h-14 w-14 animate-spin text-orange-500" /> : state === 'success' ? <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-500" /> : <AlertCircle className="mx-auto h-16 w-16 text-amber-500" />}
        <h1 className="mt-5 text-2xl font-black text-gray-900 dark:text-white">{state === 'verifying' ? 'Activating Premium' : state === 'success' ? 'Premium activated successfully' : 'Payment confirmation needed'}</h1>
        <p role="status" className="mx-auto mt-3 max-w-lg text-sm leading-6 text-gray-600 dark:text-gray-300">{message}</p>
        {state === 'success' && <div className="mt-5 rounded-xl bg-emerald-50 p-4 text-left text-sm text-emerald-900 dark:bg-emerald-900/20 dark:text-emerald-200"><div className="flex items-center gap-2 font-bold"><Crown className="h-4 w-4" /> {subscription?.plan ? `${subscription.plan} Premium` : 'Premium membership'}</div>{subscription?.expires_at && <p className="mt-1">Active until {new Date(subscription.expires_at).toLocaleDateString()}.</p>}</div>}
        {state === 'error' && <button type="button" onClick={verify} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700"><RefreshCw className="h-4 w-4" /> Try confirmation again</button>}
        {state === 'success' && <Link to="/dashboard/premium" className="mt-6 inline-flex rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700">Continue to Premium dashboard</Link>}
        {state === 'error' && <p className="mt-5 text-xs text-gray-500">If you were charged, don’t pay again yet. Keep your payment receipt and contact support so the transaction can be checked.</p>}
      </section>
    </main>
  );
}
