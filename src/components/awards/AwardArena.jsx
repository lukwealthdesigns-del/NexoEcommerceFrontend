import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, Medal, Trophy } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import Select from '../ui/Select';
import { naira, when } from '../../lib/ui';
import { loadCompetitions, loadRanking } from './awards';

const MEDALS = { 1: ['text-yellow-500', 'from-yellow-400/25', '1st'], 2: ['text-slate-400', 'from-slate-300/30', '2nd'], 3: ['text-amber-700', 'from-amber-600/25', '3rd'] };
const PHASES = { live: 'Live now', upcoming: 'Opens soon', judging: 'Judging', finalized: 'Winners announced' };

function Countdown({ to, offset }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((new Date(to).getTime() - now - offset) / 1000));
  return (
    <div className="flex gap-2">
      {[['Days', Math.floor(s / 86400)], ['Hrs', Math.floor(s / 3600) % 24], ['Min', Math.floor(s / 60) % 60], ['Sec', s % 60]].map(([label, value]) => (
        <span key={label} className="min-w-[3.5rem] rounded-xl bg-gray-900 dark:bg-black px-2 py-1.5 text-center text-white">
          <span className="block text-lg font-extrabold tabular-nums">{String(value).padStart(2, '0')}</span>
          <span className="block text-[10px] uppercase tracking-wider text-gray-300">{label}</span>
        </span>
      ))}
    </div>
  );
}

export default function AwardArena() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const navigate = useNavigate();
  const [list, setList] = useState(null);
  const [id, setId] = useState('');
  const [ranking, setRanking] = useState([]);
  const [expanded, setExpanded] = useState(false);
  const [busy, setBusy] = useState(false);
  const offset = useRef(0);
  const item = list?.find((c) => c.id === id) || list?.[0];

  const load = () => loadCompetitions()
    .then(({ list: found, serverTime }) => { offset.current = new Date(serverTime).getTime() - Date.now(); setList(found); })
    .catch(() => setList([]));
  useEffect(() => { load(); }, [isAuthenticated]);
  useEffect(() => {
    setExpanded(false);
    loadRanking(item).then(setRanking).catch(() => setRanking([]));
  }, [item?.id, item?.phase, item?.joined]);

  if (list === null) return <div className="mt-8 h-48 animate-pulse rounded-[28px] bg-orange-100/60 dark:bg-gray-800" />;
  if (!item) return (
    <div className="mt-8 rounded-[28px] border border-dashed border-orange-300 dark:border-gray-700 p-8 text-center text-gray-600 dark:text-gray-400">
      <Trophy className="mx-auto mb-3 h-10 w-10 text-[#ff6b35]" aria-hidden="true" />
      No challenge is running right now. Check back soon.
    </div>
  );

  const open = item.phase === 'live' || item.phase === 'upcoming';
  const join = async () => {
    if (!isAuthenticated) return navigate('/signin', { state: { from: '/' } });
    setBusy(true);
    try { await api.post(`/awards/${item.id}/join`); toast.success('You are in. Good luck!'); await load(); }
    catch (error) {
      toast.error(getErrorMessage(error));
      if (error.response?.status === 403) navigate('/dashboard/premium');
    } finally { setBusy(false); }
  };

  return (
    <div className="mt-8 space-y-6">
      {list.length > 1 && (
        <div className="max-w-sm">
          <Select aria-label="Choose a challenge" value={item.id} onChange={(e) => setId(e.target.value)}>
            {list.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </Select>
        </div>
      )}

      {/* JOIN THE CHALLENGE */}
      <div className="overflow-hidden rounded-[28px] border border-orange-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-xl">
        <div className="bg-gradient-to-r from-[#ff6b35] to-amber-500 px-5 py-4 sm:px-8 flex flex-wrap items-center justify-between gap-3 text-white">
          <h3 className="flex items-center gap-2 text-xl sm:text-2xl font-extrabold"><Trophy className="h-6 w-6" aria-hidden="true" />{item.title}</h3>
          <span className="rounded-full bg-white/25 px-3 py-1 text-xs font-bold uppercase tracking-wider">{PHASES[item.phase] || item.phase}</span>
        </div>
        <div className="p-5 sm:p-8 space-y-5">
          {item.description && <p className="text-gray-700 dark:text-gray-300">{item.description}</p>}
          <div className="grid gap-3 sm:grid-cols-3">
            {item.prizes.map((p) => (
              <div key={p.rank} className={`rounded-2xl border border-gray-100 dark:border-gray-700 bg-gradient-to-b ${MEDALS[p.rank]?.[1] || 'from-orange-100/40'} to-transparent p-4 text-center`}>
                <Medal className={`mx-auto h-8 w-8 ${MEDALS[p.rank]?.[0] || 'text-[#ff6b35]'}`} aria-hidden="true" />
                <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">{p.title}</p>
                {p.amount > 0 && <p className="text-xl font-extrabold text-[#ff6b35]">{naira(p.amount)}</p>}
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>How winners are chosen:</strong> {item.criteria.map((c) => c.name).join(', ')}. {when(item.starts_at)} to {when(item.ends_at)}.
          </p>
          {item.rules && <details className="text-sm text-gray-600 dark:text-gray-400"><summary className="cursor-pointer font-semibold text-[#ff6b35]">Read the rules</summary><p className="mt-2 whitespace-pre-line">{item.rules}</p></details>}
          {open && (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Countdown to={item.phase === 'live' ? item.ends_at : item.starts_at} offset={offset.current} />
              {item.joined
                ? <span className="rounded-full bg-green-100 text-green-800 px-5 py-3 font-bold">You have joined</span>
                : <button type="button" onClick={join} disabled={busy} className="btn-primary px-8 py-3 disabled:opacity-60">Join the challenge</button>}
            </div>
          )}
          <p className="text-xs text-gray-500">Only premium members can take part. {item.entrants} joined.</p>
        </div>
      </div>

      {/* TOP 10 */}
      {ranking.length > 0 && (
        <div className="rounded-[28px] border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-6 shadow-lg">
          <h3 className="mb-4 text-lg font-extrabold text-gray-900 dark:text-white">{item.winners.length ? 'Winners' : 'Top 10 leaderboard'}</h3>
          <ol className="space-y-2">
            {(expanded ? ranking : ranking.slice(0, 10)).map((row) => (
              <li key={row.user_id}>
                <Link to={`/profile/${row.user_id}`} className={`flex items-center gap-3 rounded-2xl p-3 transition hover:bg-orange-50 dark:hover:bg-gray-700 ${MEDALS[row.rank] ? `bg-gradient-to-r ${MEDALS[row.rank][1]} to-transparent` : ''}`}>
                  <span className="flex w-10 shrink-0 justify-center">
                    {MEDALS[row.rank]
                      ? <><Medal className={`h-7 w-7 ${MEDALS[row.rank][0]}`} aria-hidden="true" /><span className="sr-only">{MEDALS[row.rank][2]}</span></>
                      : <span className="font-bold text-gray-500">{row.rank}</span>}
                  </span>
                  {row.avatar_url
                    ? <img src={row.avatar_url} alt="" loading="lazy" className="h-10 w-10 rounded-full object-cover" />
                    : <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 font-bold text-[#ff6b35]">{row.username?.[0]?.toUpperCase()}</span>}
                  <span className="min-w-0 flex-1 truncate font-semibold text-gray-900 dark:text-white">{row.username}{row.prize && <span className="block text-xs font-normal text-gray-500">{row.prize}</span>}</span>
                  <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{row.score} pts</span>
                </Link>
              </li>
            ))}
          </ol>
          {ranking.length > 10 && (
            <button type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} className="mx-auto mt-4 flex items-center gap-1 font-semibold text-[#ff6b35]">
              {expanded ? 'Show top 10 only' : `Show all ${ranking.length}`}
              <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
