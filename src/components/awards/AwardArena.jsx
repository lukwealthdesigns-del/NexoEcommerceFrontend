import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, Medal, Trophy, Crown, Users, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { naira, when } from '../../lib/ui';
import { loadCompetitions, loadRanking } from './awards';

const MEDALS = {
  1: { color: 'text-yellow-500', bg: 'from-yellow-400/25', label: '1st' },
  2: { color: 'text-slate-400', bg: 'from-slate-300/30', label: '2nd' },
  3: { color: 'text-amber-700', bg: 'from-amber-600/25', label: '3rd' },
};
const PHASES = { live: 'Live now', upcoming: 'Opens soon', judging: 'Judging', finalized: 'Winners announced' };

function Countdown({ to, offset = 0 }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const seconds = Math.max(0, Math.floor((new Date(to).getTime() - now - offset) / 1000));
  return (
    <div className="flex flex-wrap gap-2">
      {[['Days', Math.floor(seconds / 86400)], ['Hrs', Math.floor(seconds / 3600) % 24], ['Min', Math.floor(seconds / 60) % 60], ['Sec', seconds % 60]].map(([label, value]) => (
        <span key={label} className="min-w-[3.25rem] rounded-xl bg-gray-900 px-2 py-1.5 text-center text-white">
          <span className="block text-lg font-extrabold tabular-nums">{String(value).padStart(2, '0')}</span>
          <span className="block text-[10px] uppercase tracking-wider text-gray-300">{label}</span>
        </span>
      ))}
    </div>
  );
}

function Avatar({ row, large = false }) {
  const size = large ? 'h-16 w-16 sm:h-20 sm:w-20' : 'h-10 w-10';
  return row.avatar_url
    ? <img src={row.avatar_url} alt={`${row.username || 'Member'} profile`} loading="lazy" className={`${size} shrink-0 rounded-full border-2 border-current object-cover`} />
    : <span className={`${size} shrink-0 flex items-center justify-center rounded-full border-2 border-current bg-gray-900 text-xl font-extrabold text-white`}>{row.username?.[0]?.toUpperCase() || '?'}</span>;
}

export default function AwardArena() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();
  const [list, setList] = useState(null);
  const [id, setId] = useState('');
  const [ranking, setRanking] = useState([]);
  const [expanded, setExpanded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [serverOffset, setServerOffset] = useState(0);
  const item = useMemo(() => list?.find((competition) => competition.id === id) || list?.[0], [list, id]);
  const isPremium = Boolean(user?.is_premium || user?.premium_active || user?.premium?.active);

  const refreshAll = useCallback(async (quiet = false) => {
    if (!quiet) setRefreshing(true);
    try {
      const result = await loadCompetitions();
      setServerOffset(new Date(result.serverTime).getTime() - Date.now());
      setList(result.list);
      const selected = result.list.find((competition) => competition.id === id) || result.list[0];
      if (selected) {
        const rows = await loadRanking(selected);
        setRanking(rows);
      } else {
        setRanking([]);
      }
    } catch (error) {
      if (!quiet) toast.error('Unable to refresh award standings');
      setList((previous) => previous ?? []);
    } finally {
      if (!quiet) setRefreshing(false);
    }
  }, [id]);

  useEffect(() => { refreshAll(); }, []); // Initial request only.
  useEffect(() => {
    const timer = setInterval(() => refreshAll(true), 15000);
    return () => clearInterval(timer);
  }, [refreshAll]);
  useEffect(() => {
    setExpanded(false);
    if (!item) { setRanking([]); return; }
    let active = true;
    loadRanking(item).then((rows) => { if (active) setRanking(rows); }).catch(() => { if (active) setRanking([]); });
    return () => { active = false; };
  }, [item?.id, item?.phase]);

  if (list === null) return <div className="mt-8 h-48 animate-pulse rounded-[28px] bg-orange-100/60 dark:bg-gray-800" />;
  if (!item) return (
    <div className="mt-8 rounded-[28px] border border-dashed border-orange-300 p-8 text-center text-gray-600 dark:border-gray-700 dark:text-gray-400">
      <Trophy className="mx-auto mb-3 h-10 w-10 text-[#ff6b35]" aria-hidden="true" />
      No challenge is running right now. Previous seller highlights remain featured above.
    </div>
  );

  const open = item.phase === 'live' || item.phase === 'upcoming';
  const join = async () => {
    if (!isAuthenticated) return navigate('/signin', { state: { from: '/' } });
    if (!isPremium) return navigate('/dashboard/premium');
    setBusy(true);
    try {
      await api.post(`/awards/${item.id}/join`);
      toast.success('You are in. Good luck!');
      await refreshAll(true);
    } catch (error) {
      toast.error(getErrorMessage(error));
      if (error.response?.status === 403) navigate('/dashboard/premium');
    } finally { setBusy(false); }
  };
  const podium = ranking.slice(0, 3);
  const visibleRows = expanded ? ranking : ranking.slice(0, 10);

  return (
    <section className="mt-8 space-y-5" aria-label="Award competitions">
      {list.length > 0 && (
        <div className="-mx-1 overflow-x-auto pb-2" aria-label="Choose an award">
          <div className="flex min-w-max gap-2 px-1" role="tablist">
            {list.map((competition) => {
              const active = competition.id === item.id;
              return (
                <button key={competition.id} type="button" role="tab" aria-selected={active} onClick={() => {
                  setId(competition.id);
                  if (!isPremium && !competition.joined) navigate('/dashboard/premium');
                }}
                  className={`rounded-full border px-5 py-3 text-sm font-bold transition ${active ? 'border-[#ff6b35] bg-[#ff6b35] text-white shadow-md' : 'border-gray-200 bg-white text-gray-700 hover:border-orange-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200'}`}>
                  <span className="block">{competition.title}</span>
                  <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-wider opacity-80">
                    {competition.joined ? '✓ Participant' : isPremium ? 'Premium entry' : 'Click to join'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-[28px] border border-orange-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-[#ff6b35] to-amber-500 px-5 py-4 text-white sm:px-8">
          <h3 className="flex items-center gap-2 text-xl font-extrabold sm:text-2xl"><Trophy className="h-6 w-6" aria-hidden="true" />{item.title}</h3>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-white/25 px-3 py-1 text-xs font-bold uppercase tracking-wider">{PHASES[item.phase] || item.phase}</span>
            <button type="button" onClick={() => refreshAll()} disabled={refreshing} className="rounded-full p-2 hover:bg-white/20 disabled:opacity-60" aria-label="Refresh award standings">
              <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
        <div className="space-y-5 p-5 sm:p-8">
          {item.description && <p className="text-gray-700 dark:text-gray-300">{item.description}</p>}
          <div className="grid gap-3 sm:grid-cols-3">
            {item.prizes.map((prize) => (
              <div key={prize.rank} className={`rounded-2xl border border-gray-100 bg-gradient-to-b ${MEDALS[prize.rank]?.bg || 'from-orange-100/40'} to-transparent p-4 text-center dark:border-gray-700`}>
                <Medal className={`mx-auto h-8 w-8 ${MEDALS[prize.rank]?.color || 'text-[#ff6b35]'}`} aria-hidden="true" />
                <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">{prize.title}</p>
                {prize.amount > 0 && <p className="text-xl font-extrabold text-[#ff6b35]">{naira(prize.amount)}</p>}
              </div>
            ))}
          </div>
          {open && <div className="flex flex-wrap items-center gap-3"><span className="text-xs font-bold uppercase tracking-wider text-gray-500">{item.phase === 'live' ? 'Time remaining' : 'Starts in'}</span><Countdown to={item.phase === 'live' ? item.ends_at : item.starts_at} offset={serverOffset} /></div>}
          <p className="text-sm text-gray-600 dark:text-gray-400"><strong>How winners are chosen:</strong> {item.criteria.map((criterion) => criterion.name).join(', ')}. {when(item.starts_at)} to {when(item.ends_at)}.</p>
          {item.rules && <details className="text-sm text-gray-600 dark:text-gray-400"><summary className="cursor-pointer font-semibold text-[#ff6b35]">Read the rules</summary><p className="mt-2 whitespace-pre-line">{item.rules}</p></details>}

          {podium.length > 0 && (
            <div className="grid grid-cols-3 items-end gap-2 pt-2 sm:gap-4" aria-label="Current top three">
              {[podium[1], podium[0], podium[2]].map((row, index) => {
                if (!row) return <div key={`empty-${index}`} />;
                const rank = row.rank;
                return (
                  <Link key={row.user_id} to={`/profile/${row.user_id}`} className={`flex min-w-0 flex-col items-center rounded-t-[24px] border-t-4 bg-gradient-to-b ${MEDALS[rank]?.bg || 'from-orange-100/30'} to-transparent px-2 pt-4 text-center ${rank === 1 ? 'min-h-[210px] border-blue-400' : 'min-h-[175px] border-gray-400'} hover:bg-orange-50 dark:hover:bg-gray-700`}>
                    <Avatar row={row} large />
                    <span className="mt-2 rounded-full bg-gray-900 px-3 py-1 text-sm font-extrabold text-white">{rank}</span>
                    <span className="mt-2 max-w-full truncate text-sm font-bold text-gray-900 dark:text-white">{row.username}</span>
                    <span className="text-xs font-bold text-[#ff6b35]">{row.score} pts</span>
                  </Link>
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"><Users className="h-4 w-4" />{item.entrants} participants · Live public standings</div>
            {open && (item.joined
              ? <span className="rounded-full bg-green-100 px-5 py-3 font-bold text-green-800">✓ You are a participant</span>
              : <button type="button" onClick={join} disabled={busy} className="btn-primary px-8 py-3 disabled:opacity-60">{busy ? 'Please wait…' : isPremium ? 'Join the challenge' : 'Click to join · Premium'}</button>)}
          </div>
          <p className="text-xs text-gray-500">Everyone can view the live statistics. Active premium members are automatically entered when an award is published.</p>
        </div>
      </div>

      {ranking.length > 0 && (
        <div className="rounded-[28px] border border-gray-200 bg-white p-4 shadow-lg dark:border-gray-700 dark:bg-gray-800 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-extrabold text-gray-900 dark:text-white">{item.phase === 'finalized' ? 'Award winners' : 'Live leaderboard'}</h3>
            <span className="text-xs text-gray-500">Updates automatically</span>
          </div>
          <ol className="space-y-2">
            {visibleRows.map((row) => (
              <li key={row.user_id}>
                <Link to={`/profile/${row.user_id}`} className={`flex items-center gap-3 rounded-2xl p-3 transition hover:bg-orange-50 dark:hover:bg-gray-700 ${MEDALS[row.rank] ? `bg-gradient-to-r ${MEDALS[row.rank].bg} to-transparent` : ''}`}>
                  <span className="flex w-8 shrink-0 justify-center font-extrabold text-gray-500">{row.rank}</span>
                  <Avatar row={row} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-gray-900 dark:text-white">{row.username}</span>
                    {row.prize && <span className="block text-xs font-normal text-gray-500">{row.prize}</span>}
                    {row.values && <span className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-medium text-gray-500 dark:text-gray-400">
                      {item.criteria.filter((criterion) => row.values[criterion.key] !== undefined).map((criterion) => (
                        <span key={criterion.key}>{criterion.name}: {row.values[criterion.key]}</span>
                      ))}
                    </span>}
                  </span>
                  <span className="shrink-0 text-sm font-bold text-gray-700 dark:text-gray-300">{row.score} pts</span>
                  {row.rank <= 3 && <Crown className={`h-4 w-4 ${MEDALS[row.rank].color}`} />}
                </Link>
              </li>
            ))}
          </ol>
          {ranking.length > 10 && <button type="button" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded} className="mx-auto mt-4 flex items-center gap-1 font-semibold text-[#ff6b35]">{expanded ? 'Show top 10 only' : `See more · ${ranking.length} participants`}<ChevronDown className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" /></button>}
        </div>
      )}
    </section>
  );
}
