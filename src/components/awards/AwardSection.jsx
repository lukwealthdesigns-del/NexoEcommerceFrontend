import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { card, ghost, naira, when } from '../../lib/ui';

const PHASES = { upcoming: 'Opens soon', live: 'Live now', judging: 'Judging', finalized: 'Winners announced' };

function TimeLeft({ to, offset }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const seconds = Math.max(0, Math.floor((new Date(to).getTime() - now - offset) / 1000));
  return <span className="font-mono tabular-nums">{Math.floor(seconds / 86400)}d {Math.floor(seconds / 3600) % 24}h {Math.floor(seconds / 60) % 60}m {seconds % 60}s</span>;
}

function Competition({ item, offset }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [board, setBoard] = useState(null);
  const [expandedRows, setExpandedRows] = useState({});
  const open = item.phase === 'upcoming' || item.phase === 'live';



  const toggleBoard = async () => {
    if (board) return setBoard(null);
    try { setBoard((await api.get(`/awards/${item.id}/leaderboard`)).data); }
    catch (error) { toast.error(getErrorMessage(error)); }
  };

  return (
    <article className={`${card} space-y-4`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{item.title}</h3>
        <span className="rounded-full bg-orange-100 text-orange-900 px-3 py-1 text-xs font-semibold">{PHASES[item.phase] || item.phase}</span>
      </div>
      {item.description && <p className="text-gray-700 dark:text-gray-300">{item.description}</p>}
      <p className="text-sm text-gray-600 dark:text-gray-400">
        {when(item.starts_at)} to {when(item.ends_at)}
        {open && <> · {item.phase === 'live' ? 'Ends in ' : 'Starts in '}<TimeLeft to={item.phase === 'live' ? item.ends_at : item.starts_at} offset={offset} /></>}
      </p>
      <ol className="grid gap-2 sm:grid-cols-3">
        {item.prizes.map((prize) => (
          <li key={prize.rank} className="rounded-lg bg-gray-50 dark:bg-gray-900 p-3 text-center">
            <p className="text-xs text-gray-500">Position {prize.rank}</p>
            <p className="font-semibold dark:text-white">{prize.title}</p>
            {prize.amount > 0 && <p className="text-lg font-bold text-[#ff6b35]">{naira(prize.amount)}</p>}
          </li>
        ))}
      </ol>
      <p className="text-sm dark:text-gray-300">
        <strong>How winners are chosen:</strong>{' '}
        2 points per new follower, 2 points per product approved during the season, and 10 points per qualifying completed order. Premium members receive a one-time 10,000-point season bonus. {item.criteria.filter((c) => !['new_followers','followers','total_followers','products_listed','sales_count','completed_orders'].includes(c.key)).map((c) => `${c.name} (${c.weight} points per qualifying unit)`).join(', ')}
      </p>
      {item.rules && <details className="text-sm dark:text-gray-300"><summary className="cursor-pointer underline">Full rules</summary><p className="whitespace-pre-line mt-2">{item.rules}</p></details>}
      {item.winners.length > 0 && (
        <ul className="space-y-1">{item.winners.map((w) => (
          <li key={w.id} className="dark:text-gray-200">🏆 <Link className="underline" to={`/profile/${w.user_id}`}>{w.username}</Link>: {w.prize_title}</li>
        ))}</ul>
      )}
      {item.joined && open && <p className="text-sm font-semibold text-green-700 dark:text-green-400">You are automatically entered in this award.</p>}
      {item.show_premium_invitation && <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-500/30 dark:bg-amber-500/10"><p className="text-sm leading-6 text-gray-800 dark:text-amber-100">{item.premium_invitation}</p><Link to="/dashboard/premium" className="mt-3 inline-flex rounded-full bg-[#ff6b35] px-4 py-2 text-sm font-bold text-white">Become Premium — Claim Your 10,000 Points</Link></div>}
      <div className="flex flex-wrap gap-2 items-center">
        {item.phase !== 'upcoming' && <button type="button" className={ghost} onClick={toggleBoard} aria-expanded={Boolean(board)}>{board ? 'Hide' : 'Show'} leaderboard</button>}
        <span className="text-sm text-gray-500">{item.entrants} participant{item.entrants === 1 ? '' : 's'}</span>
        <Link to="/awards/transparency" className="text-sm font-semibold text-orange-600 underline">Scoring transparency</Link>
      </div>
      {board && (board.length === 0 ? <p className="text-sm text-gray-500">No entries yet.</p> : (
        <table className="w-full text-sm dark:text-gray-200">
          <thead><tr className="text-left"><th className="py-1">#</th><th>Seller</th><th className="text-right">Score</th><th className="text-right">Breakdown</th></tr></thead>
          <tbody>{board.map((row) => (
            <React.Fragment key={row.user_id}>
              <tr className="border-t border-gray-200 dark:border-gray-700">
                <td className="py-2">{row.rank}</td><td><Link to={`/profile/${row.user_id}`} className="underline">{row.username}</Link></td><td className="text-right">{row.score} pts</td>
                <td className="text-right"><button type="button" className="text-orange-600 underline" aria-expanded={Boolean(expandedRows[row.user_id])} onClick={() => setExpandedRows((old) => ({ ...old, [row.user_id]: !old[row.user_id] }))}>{expandedRows[row.user_id] ? 'Hide' : 'Why?'}</button></td>
              </tr>
              {expandedRows[row.user_id] && <tr className="bg-gray-50 dark:bg-gray-900"><td colSpan={4} className="p-3"><div className="space-y-2"><p className="text-xs text-gray-500">Last calculated: {row.last_updated ? new Date(row.last_updated).toLocaleString() : 'On this leaderboard refresh'}</p>{(row.breakdown || []).length ? (row.breakdown || []).map((metric) => <div key={metric.key} className="border-b border-gray-200 pb-2 text-xs dark:border-gray-700"><div className="flex justify-between gap-2"><strong>{metric.name}</strong><strong>{metric.points} pts</strong></div><p className="mt-1 text-gray-600 dark:text-gray-400">{metric.reason}</p></div>) : <p className="text-xs text-gray-500">Detailed explanations are not available for this historical result.</p>}<p className="font-bold">Total: {row.score} points</p></div></td></tr>}
            </React.Fragment>
          ))}</tbody>
        </table>
      ))}
    </article>
  );
}

export default function AwardSection() {
  const [data, setData] = useState(null);
  const offset = useRef(0);
  const load = () => api.get('/awards')
    .then(({ data: result }) => { offset.current = new Date(result.server_time).getTime() - Date.now(); setData(result.competitions); })
    .catch(() => setData([]));
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  useEffect(() => { load(); }, [isAuthenticated]);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12" aria-labelledby="awards-heading">
      <header className="text-center mb-8">
        <Trophy className="mx-auto h-10 w-10 text-[#E8621A]" aria-hidden="true" />
        <h2 id="awards-heading" className="text-3xl font-bold text-gray-900 dark:text-white">Award Section</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-300">Compete for prizes. <strong>Every active member is automatically entered—no joining required.</strong> Premium members also unlock a 10,000-point season bonus.</p>
        <Link to="/dashboard/premium" className="underline text-[#ff6b35]">See premium plans</Link>
      </header>
      {data === null ? (
        <div className="grid gap-6 lg:grid-cols-2" aria-busy="true">{[0, 1].map((i) => <div key={i} className="h-64 animate-pulse rounded-xl bg-gray-200 dark:bg-gray-800" />)}</div>
      ) : data.length === 0 ? (
        <p className="text-center text-gray-500">No competition is running right now. Check back soon.</p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">{data.map((item) => <Competition key={item.id} item={item} offset={offset.current} />)}</div>
      )}
    </section>
  );
}
