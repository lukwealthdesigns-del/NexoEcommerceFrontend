import api from '../../services/api';

const PHASE_ORDER = { live: 0, judging: 1, upcoming: 2, finalized: 3 };
const REFRESH_INTERVAL = 15000;

export const normalizeParticipant = (row = {}, index = 0) => ({
  rank: Number(row.rank) || index + 1,
  user_id: row.user_id || row.id,
  username: row.username || row.full_name || row.name || 'Nexo member',
  avatar_url: row.avatar_url || row.avatar || row.profile_picture || row.profile_image || null,
  score: Number(row.score ?? row.points ?? 0),
  values: row.values || {},
  breakdown: Array.isArray(row.breakdown) ? row.breakdown : (Array.isArray(row.score_breakdown) ? row.score_breakdown : []),
  last_updated: row.last_updated || row.recorded_at || null,
  verified_seller: Boolean(row.verified_seller),
  prize: row.prize_title || row.prize || null,
});

export const loadCompetitions = async () => {
  const { data } = await api.get('/awards');
  const list = [...(data?.competitions || [])].sort(
    (a, b) => (PHASE_ORDER[a.phase] ?? 99) - (PHASE_ORDER[b.phase] ?? 99)
  );
  return { list, serverTime: data?.server_time || new Date().toISOString() };
};

export const loadRanking = async (competition) => {
  if (!competition) return [];
  if (competition.phase === 'finalized' && competition.winners?.length) {
    return competition.winners.map(normalizeParticipant).sort((a, b) => a.rank - b.rank);
  }
  if (competition.phase === 'upcoming' || competition.phase === 'draft' || competition.phase === 'cancelled') return [];
  const { data } = await api.get(`/awards/${competition.id}/leaderboard`);
  return (Array.isArray(data) ? data : data?.standings || [])
    .map(normalizeParticipant)
    .sort((a, b) => a.rank - b.rank);
};

export const refreshAwardData = async (competition) => {
  const [competitions, ranking] = await Promise.all([
    loadCompetitions(),
    loadRanking(competition),
  ]);
  const current = competitions.list.find((item) => item.id === competition?.id)
    || competitions.list.find((item) => item.phase === 'live')
    || competitions.list.find((item) => item.phase === 'judging')
    || competitions.list[0]
    || null;
  const currentRanking = current?.id === competition?.id
    ? ranking
    : await loadRanking(current);
  return { ...competitions, current, ranking: currentRanking };
};

export { REFRESH_INTERVAL };
