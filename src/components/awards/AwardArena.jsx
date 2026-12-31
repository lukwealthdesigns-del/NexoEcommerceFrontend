import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, Crown, Medal, Trophy, Zap, Info } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { naira, when } from '../../lib/ui';
import { loadCompetitions, loadRanking, REFRESH_INTERVAL } from './awards';

const MEDAL = {
  1: { label: '1ST', color: 'text-sky-300', ring: 'border-sky-400', badge: 'bg-sky-500', podium: 'from-sky-500/30 to-sky-900/30' },
  2: { label: '2ND', color: 'text-slate-300', ring: 'border-slate-400', badge: 'bg-slate-400', podium: 'from-slate-400/20 to-slate-900/30' },
  3: { label: '3RD', color: 'text-cyan-300', ring: 'border-cyan-400', badge: 'bg-cyan-500', podium: 'from-cyan-500/20 to-cyan-900/30' },
};
const avatar = (row) => row?.avatar_url || row?.avatar || row?.profile_picture || row?.profile_image;
const initials = (name = '?') => name.trim().slice(0, 1).toUpperCase();

function ProfileAvatar({ row, size = 'h-14 w-14' }) {
  const src = avatar(row);
  return src
    ? <img src={src} alt={`${row.username || 'Member'} profile`} className={`${size} rounded-full object-cover`} loading="lazy" />
    : <span className={`${size} flex shrink-0 items-center justify-center rounded-full bg-slate-800 text-xl font-black text-white`}>{initials(row.username)}</span>;
}

function Podium({ rows }) {
  const first = rows.find((row) => row.rank === 1) || rows[0];
  const second = rows.find((row) => row.rank === 2) || rows[1];
  const third = rows.find((row) => row.rank === 3) || rows[2];
  const positions = [{ row: second, rank: 2 }, { row: first, rank: 1 }, { row: third, rank: 3 }];
  return (
    <div className="grid grid-cols-3 items-end gap-2 sm:gap-4">
      {positions.map(({ row, rank }) => {
        const style = MEDAL[rank];
        return <div key={rank} className="min-w-0 text-center">
          {row ? <Link to={`/profile/${row.user_id}`} className="group flex flex-col items-center">
            <div className={`relative mb-2 rounded-full border-[3px] ${style.ring} p-1 ${rank === 1 ? 'shadow-[0_0_30px_rgba(56,189,248,.25)]' : ''}`}>
              <ProfileAvatar row={row} size={rank === 1 ? 'h-20 w-20 sm:h-24 sm:w-24' : 'h-16 w-16 sm:h-20 sm:w-20'} />
              <span className={`absolute -bottom-2 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full ${style.badge} text-sm font-black text-white shadow-lg`}>{rank}</span>
            </div>
            <span className="mt-3 max-w-full truncate text-sm font-extrabold text-white group-hover:text-sky-300 sm:text-base">{row.username}</span>
            <span className={`text-sm font-black tabular-nums ${style.color}`}>{Number(row.score || 0).toLocaleString()}</span>
          </Link> : <div className="h-28" />}
          <div className={`mt-3 flex h-16 items-center justify-center rounded-t-[24px] bg-gradient-to-b ${style.podium} text-xs font-black tracking-[.2em] text-slate-300 sm:h-20`}>{style.label}</div>
        </div>;
      })}
    </div>
  );
}

export default function AwardArena() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const navigate = useNavigate();
  const [competitions, setCompetitions] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [ranking, setRanking] = useState([]);
  const [expanded, setExpanded] = useState(false);
  const [expandedBreakdowns, setExpandedBreakdowns] = useState({});
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [serverOffset, setServerOffset] = useState(0);
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(timer); }, []);
  const selected = useMemo(() => competitions.find((item) => item.id === selectedId) || competitions[0] || null, [competitions, selectedId]);

  const reload = useCallback(async (quiet = false) => {
    try {
      const { list, serverTime } = await loadCompetitions();
      if (serverTime) setServerOffset(new Date(serverTime).getTime() - Date.now());
      setCompetitions(list);
      const active = list.find((item) => item.id === selectedId) || list.find((item) => item.phase === 'live') || list.find((item) => item.phase === 'judging') || list.find((item) => item.winners?.length) || list[0] || null;
      if (active) {
        setSelectedId(active.id);
        const rows = await loadRanking(active);
        setRanking(rows);
      } else setRanking([]);
    } catch (error) {
      if (!quiet) toast.error(getErrorMessage(error));
    } finally { setLoading(false); }
  }, [selectedId]);

  useEffect(() => { reload(); }, []); // initial request
  useEffect(() => {
    const timer = window.setInterval(() => reload(true), REFRESH_INTERVAL);
    const onFocus = () => reload(true);
    window.addEventListener('focus', onFocus);
    return () => { window.clearInterval(timer); window.removeEventListener('focus', onFocus); };
  }, [reload]);

  useEffect(() => {
    if (!selected) return;
    let cancelled = false;
    loadRanking(selected).then((rows) => { if (!cancelled) setRanking(rows); }).catch(() => { if (!cancelled) setRanking([]); });
    setExpanded(false);
    return () => { cancelled = true; };
  }, [selected?.id, selected?.phase]);

  const join = async () => {
    if (!isAuthenticated) return navigate('/signin', { state: { from: '/' } });
    setJoining(true);
    try {
      await api.post(`/awards/${selected.id}/join`);
      toast.success('You have joined this award. Good luck!');
      await reload(true);
    } catch (error) {
      toast.error(getErrorMessage(error));
      if (error.response?.status === 403) toast.error('You are not eligible to join this award.');
    } finally { setJoining(false); }
  };

  if (loading) return <div className="mt-8 h-72 animate-pulse rounded-3xl bg-slate-900" />;
  if (!competitions.length) return <section className="mt-8 rounded-3xl bg-[#171c26] p-6 text-center text-white"><Trophy className="mx-auto mb-3 h-9 w-9 text-sky-400"/><p className="font-bold">No award is currently running.</p><p className="mt-1 text-sm text-slate-400">Previous award winners will appear here when available.</p></section>;

  const visibleRows = expanded ? ranking : ranking.slice(0, 10);
  const isParticipant = Boolean(selected?.joined);
  const isOpen = ['live', 'upcoming'].includes(selected?.phase);
  const target = selected ? new Date(selected.phase === 'upcoming' ? selected.starts_at : selected.ends_at).getTime() : 0;
  const remaining = Math.max(0, target - (now + serverOffset));
  const countdown = `${Math.floor(remaining / 86400000)}d ${String(Math.floor(remaining / 3600000) % 24).padStart(2, '0')}:${String(Math.floor(remaining / 60000) % 60).padStart(2, '0')}:${String(Math.floor(remaining / 1000) % 60).padStart(2, '0')}`;

  return <section className="mt-8 overflow-hidden rounded-3xl bg-[#171c26] p-4 text-white shadow-2xl sm:p-6">
    <div className="mb-5 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3"><span className="rounded-full bg-sky-500/15 p-3 text-sky-300"><Crown className="h-5 w-5"/></span><h2 className="text-sm font-black tracking-[.22em]">CHAMPIONS</h2></div>
      <span className="text-right text-sm text-slate-400">{selected?.phase === 'finalized' ? 'Previous winners' : <><span className="block">{selected?.phase === 'upcoming' ? 'Starts in' : 'Ends in'}</span><strong className="font-mono text-sky-300 tabular-nums">{countdown}</strong></>}</span>
    </div>

    <div className="mb-5 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Awards">
      {competitions.map((item) => <button key={item.id} type="button" role="tab" aria-selected={selected?.id === item.id} onClick={() => setSelectedId(item.id)} className={`shrink-0 rounded-xl border px-4 py-3 text-left text-sm font-bold transition ${selected?.id === item.id ? 'border-sky-400 bg-sky-500/20 text-sky-200' : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'}`}>
        <span className="block max-w-[190px] truncate">{item.title}</span><span className="mt-1 block text-[11px] font-medium text-slate-400">{item.joined ? '✓ Automatically entered / participant' : 'Premium members auto-enter'}</span>
      </button>)}
    </div>

    {selected && <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><h3 className="text-lg font-extrabold">{selected.title}</h3><p className="mt-1 text-xs text-slate-400">{selected.criteria?.map((criterion) => criterion.name).join(' · ') || 'Award standings'} · {selected.entrants || 0} participants</p></div>
        {isOpen && <button type="button" onClick={join} disabled={joining || isParticipant} className="rounded-full bg-sky-500 px-5 py-2.5 text-sm font-extrabold text-white disabled:opacity-60">{joining ? 'Please wait…' : isParticipant ? 'You are participating' : 'Join award'}</button>}
      </div>
      {selected.description && <p className="mb-5 text-sm text-slate-300">{selected.description}</p>}
      {selected.prizes?.length > 0 && <div className="mb-6 flex flex-wrap gap-2">{selected.prizes.slice(0, 3).map((prize) => <span key={prize.rank} className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-slate-300"><Medal className="mr-1 inline h-3.5 w-3.5 text-amber-300"/>{prize.rank}{prize.rank === 1 ? 'st' : prize.rank === 2 ? 'nd' : 'rd'} · {prize.title}{prize.amount > 0 ? ` · ${naira(prize.amount)}` : ''}</span>)}</div>}
      {ranking.length ? <>
        <Podium rows={ranking.slice(0, 3)}/>
        <div className="mt-6 space-y-3">
          {visibleRows.map((row) => <article key={row.user_id} className={`rounded-xl border-l-[5px] px-3 py-4 transition hover:bg-white/10 sm:px-4 ${row.rank === 1 ? 'border-sky-400 bg-sky-500/10' : row.rank === 2 ? 'border-slate-400 bg-white/[.03]' : row.rank === 3 ? 'border-cyan-400 bg-cyan-500/[.06]' : 'border-slate-700 bg-white/[.02]'}`}>
            <div className="flex items-center gap-3"><span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-black ${MEDAL[row.rank]?.badge || 'bg-slate-700'} text-white`}>{row.rank}</span><ProfileAvatar row={row} size="h-11 w-11"/><Link to={`/profile/${row.user_id}`} className="min-w-0 flex-1 truncate font-bold hover:text-sky-300">{row.username}</Link><span className="shrink-0 text-right"><strong className="block tabular-nums text-sky-300">{Number(row.score || 0).toLocaleString()}</strong><small className="text-slate-500">points</small></span></div>
            <div className="ml-[6.8rem] mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-300" style={{ width: `${Math.max(2, ranking[0]?.score ? (row.score / ranking[0].score) * 100 : 0)}%` }}/></div>
            <button type="button" onClick={() => setExpandedBreakdowns((old) => ({ ...old, [row.user_id]: !old[row.user_id] }))} aria-expanded={Boolean(expandedBreakdowns[row.user_id])} className="ml-[6.8rem] mt-3 inline-flex items-center gap-1 text-xs font-bold text-sky-300 hover:text-white"><Info className="h-3.5 w-3.5"/>{expandedBreakdowns[row.user_id] ? 'Hide points and reasons' : 'How these points were earned'}<ChevronDown className={`h-3.5 w-3.5 transition ${expandedBreakdowns[row.user_id] ? 'rotate-180' : ''}`}/></button>
            {expandedBreakdowns[row.user_id] && <div className="ml-[6.8rem] mt-2 space-y-2 rounded-lg bg-black/20 p-3"><p className="text-[10px] text-slate-500">Score last calculated: {row.last_updated ? new Date(row.last_updated).toLocaleString() : (selected.phase === 'finalized' ? 'At award finalization' : 'On this leaderboard refresh')}</p>{(row.breakdown || []).map((metric) => <div key={metric.key} className="border-b border-white/10 pb-2 last:border-0 last:pb-0"><div className="flex justify-between gap-2 text-xs"><strong>{metric.name}</strong><strong className="text-sky-300">{Number(metric.points || 0).toLocaleString()} pts</strong></div><p className="mt-1 text-xs text-slate-400">{metric.reason || `${metric.value} × ${metric.weight} points per unit`}</p></div>)}<div className="flex justify-between text-xs font-black"><span>Total score</span><span className="text-sky-300">{Number(row.score || 0).toLocaleString()} pts</span></div></div>}
          </article>)}
        </div>
        {ranking.length > 10 && <button type="button" onClick={() => setExpanded((value) => !value)} className="mx-auto mt-5 flex items-center gap-2 rounded-full border border-white/15 px-5 py-2 text-sm font-bold text-sky-300">{expanded ? 'Show top 10' : `See more (${ranking.length})`}<ChevronDown className={`h-4 w-4 transition ${expanded ? 'rotate-180' : ''}`}/></button>}
      </> : <div className="rounded-2xl border border-dashed border-white/15 p-8 text-center text-sm text-slate-400"><Zap className="mx-auto mb-2 h-6 w-6 text-sky-400"/>Standings will appear when participants have qualifying activity.</div>}
      <p className="mt-5 text-xs text-slate-500">{selected.phase === 'finalized' ? 'Final award winners.' : `Standings refresh approximately every ${REFRESH_INTERVAL / 1000} seconds. Each category shows qualifying activity × its published points weight.`} {when(selected.starts_at)} – {when(selected.ends_at)}.</p>
      <Link to="/awards/transparency" className="mt-2 inline-block text-xs font-bold text-sky-300 underline">Read award rules, eligibility and scoring policy</Link>
    </>}
  </section>;
}
