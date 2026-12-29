import api from '../../services/api';

const ORDER = { live: 0, judging: 1, finalized: 2, upcoming: 3 };

export const loadCompetitions = async () => {
  const { data } = await api.get('/awards');
  const list = [...data.competitions].sort((a, b) => ORDER[a.phase] - ORDER[b.phase]);
  return { list, serverTime: data.server_time };
};

/* Winners once announced; until then the current standings. */
export const loadRanking = async (competition) => {
  if (!competition || competition.phase === 'upcoming') return [];
  if (competition.winners.length) {
    return competition.winners.map((w) => ({ rank: w.rank, user_id: w.user_id, username: w.username, avatar_url: w.avatar_url, score: w.score, prize: w.prize_title }));
  }
  return (await api.get(`/awards/${competition.id}/leaderboard`)).data;
};
