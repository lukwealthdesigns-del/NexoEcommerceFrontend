import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Trophy, Info, LockKeyhole } from 'lucide-react';
import api from '../../services/api';

const fmt = (value) => value ? new Date(value).toLocaleString() : 'Not recorded';
let transparencyCache = null;
let transparencyCacheAt = 0;

export default function AwardTransparency() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useLayoutEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => {
    let active = true;
    if (transparencyCache && Date.now() - transparencyCacheAt < 15000) setData(transparencyCache);
    api.get('/awards/transparency').then(({ data: result }) => {
      transparencyCache = result;
      transparencyCacheAt = Date.now();
      if (active) { setData(result); setError(''); }
    }).catch(() => {
      if (active && !transparencyCache) setError('Award transparency information is temporarily unavailable. Please try again shortly.');
    });
    return () => { active = false; };
  }, []);

  return <main className="mx-auto max-w-5xl px-4 py-10 text-gray-900 dark:text-white">
    <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-orange-600"><ArrowLeft className="h-4 w-4"/> Back to NexoEcommerce</Link>
    <header className="mb-8 rounded-3xl bg-slate-950 p-6 text-white sm:p-9">
      <div className="flex items-center gap-3"><ShieldCheck className="h-9 w-9 text-amber-300"/><span className="text-xs font-black uppercase tracking-[.2em] text-amber-200">Public award policy</span></div>
      <h1 className="mt-4 text-3xl font-black sm:text-4xl">Award transparency</h1>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">See who is eligible, how points are calculated, what counts toward each category and how published competition rules are protected.</p>
    </header>
    {error && <p role="alert" className="rounded-xl border border-red-300 p-4 text-red-700">{error}</p>}
    {!data && !error && <div className="h-48 animate-pulse rounded-2xl bg-gray-100 dark:bg-gray-800"/>}
    {data?.overall_award && <section className="mb-8 rounded-2xl border border-gray-200 p-5 dark:border-gray-700 sm:p-6">
      <div className="flex items-center gap-3"><Trophy className="h-6 w-6 text-amber-500"/><h2 className="text-xl font-extrabold">{data.overall_award.name}</h2></div>
      <p className="mt-3 text-sm"><strong>Eligibility:</strong> {data.overall_award.eligibility}</p>
      <p className="mt-2 text-sm"><strong>Ranking:</strong> {data.overall_award.ranking}</p>
      <div className="mt-5 grid gap-3 md:grid-cols-3">{data.overall_award.metrics.map((metric) => <article key={metric.key} className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800">
        <h3 className="font-bold">{metric.name}</h3><p className="mt-1 text-2xl font-black text-orange-600">{metric.points_per_unit} pts <span className="text-xs font-semibold text-gray-500">per unit</span></p><p className="mt-3 text-sm leading-5 text-gray-600 dark:text-gray-300">{metric.qualification}</p>
      </article>)}</div>
      <p className="mt-4 text-xs text-gray-500">{data.overall_award.updated_frequency}</p>
    </section>}
    <section className="mb-8 rounded-2xl border border-gray-200 p-5 dark:border-gray-700 sm:p-6">
      <div className="flex items-center gap-3"><Trophy className="h-6 w-6 text-orange-500"/><h2 className="text-xl font-extrabold">Award season scoring and Premium bonus</h2></div>
      <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">Every active, non-suspended NexoEcommerce account is automatically entered when an award is published. No manual joining is required.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[['Followers gained','2 points for each new follower'],['Approved products','2 points for each product approved during the season'],['Completed orders','10 points for each qualifying delivered, paid order'],['Premium bonus','10,000 points once per season after Premium activation']].map(([label,description]) => <div key={label} className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800"><h3 className="font-bold">{label}</h3><p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{description}</p></div>)}
      </div>
      <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">The Premium bonus is retained until the season ends, even if the Premium subscription expires. It is added only once per user for each award season.</p>
    </section>
    <section className="mb-8 rounded-2xl border border-gray-200 p-5 dark:border-gray-700 sm:p-6">
      <div className="flex items-center gap-3"><LockKeyhole className="h-6 w-6 text-emerald-600"/><h2 className="text-xl font-extrabold">Competition rule protection</h2></div>
      <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">{data?.rule_change_policy || 'Scoring rules are published before a competition starts and are locked when judging begins.'}</p>
      <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">Published competition criteria and any pre-start changes are displayed below. Administrators cannot edit a competition after it has started through the normal update process.</p>
    </section>
    <section>
      <h2 className="mb-4 text-xl font-extrabold">Published competitions</h2>
      {!data?.competitions?.length && data && <p className="rounded-xl bg-gray-50 p-5 text-sm text-gray-500 dark:bg-gray-800">There are no published competitions to display at the moment.</p>}
      <div className="space-y-4">{(data?.competitions || []).map((competition) => <article key={competition.id} className="rounded-2xl border border-gray-200 p-5 dark:border-gray-700">
        <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-lg font-extrabold">{competition.title}</h3><p className="mt-1 text-xs text-gray-500">{competition.phase} · {fmt(competition.starts_at)} – {fmt(competition.ends_at)}</p></div><span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold dark:bg-gray-800">{competition.entrants} participants</span></div>
        {competition.description && <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{competition.description}</p>}
        <p className="mt-3 text-sm"><strong>Eligibility:</strong> {competition.participant_eligibility || 'See the published award rules.'}</p>
        <p className="mt-2 text-sm"><strong>Tie-breaker:</strong> {competition.tie_breaker || competition.scoring_rules_snapshot?.tie_breaker || 'See the published award rules.'}</p>
        <h4 className="mt-4 text-sm font-bold">Published scoring criteria</h4>
        <div className="mt-2 divide-y divide-gray-100 dark:divide-gray-800">{(competition.scoring_rules_snapshot?.criteria || competition.criteria || []).filter((criterion) => !['new_followers','followers','total_followers','products_listed','sales_count','completed_orders'].includes(criterion.key)).map((criterion) => <div key={criterion.key} className="flex justify-between gap-3 py-2 text-sm"><span>{criterion.name}</span><strong>{criterion.weight} points per qualifying unit</strong></div>)}</div>
        {!(competition.scoring_rules_snapshot?.criteria || competition.criteria || []).some((criterion) => !['new_followers','followers','total_followers','products_listed','sales_count','completed_orders'].includes(criterion.key)) && <p className="mt-2 text-sm text-gray-500">This award uses the standard season activity scoring shown above.</p>}
        {competition.rules && <details className="mt-3 text-sm"><summary className="cursor-pointer font-semibold">Read full rules</summary><p className="mt-2 whitespace-pre-line text-gray-600 dark:text-gray-300">{competition.rules}</p></details>}
        <p className="mt-3 text-xs text-gray-500">Scoring rules scheduled to lock at: {fmt(competition.scoring_locked_at)}</p>
        {(competition.scoring_change_log || []).length > 0 && <details className="mt-3 text-sm"><summary className="cursor-pointer font-semibold">View published rule-change history</summary><div className="mt-2 space-y-3">{competition.scoring_change_log.map((change, index) => <div key={`${change.changed_at}-${index}`} className="rounded-lg bg-gray-50 p-3 dark:bg-gray-800"><p className="font-semibold">Changed by {change.changed_by} · {fmt(change.changed_at)}</p><p className="mt-1 text-gray-600 dark:text-gray-300">Reason: {change.reason}</p><div className="mt-2 grid gap-2 sm:grid-cols-2"><div><p className="text-xs font-bold">Previous criteria</p>{(change.previous?.criteria || []).map((item) => <p key={item.key} className="mt-1 text-xs text-gray-600 dark:text-gray-300">{item.name}: {item.weight} pts/unit</p>)}</div><div><p className="text-xs font-bold">Updated criteria</p>{(change.current?.criteria || []).map((item) => <p key={item.key} className="mt-1 text-xs text-gray-600 dark:text-gray-300">{item.name}: {item.weight} pts/unit</p>)}</div></div></div>)}</div></details>}
      </article>)}</div>
    </section>
    <p className="mt-8 flex items-start gap-2 text-xs leading-5 text-gray-500"><Info className="mt-0.5 h-4 w-4 shrink-0"/>Public breakdowns show qualifying counts and point calculations, not private customer or transaction details.</p>
  </main>;
}
