/* Data, helpers and small components used by AdminMessages. */


export const EMPTY_AI_STATE = {
  paused: false,
  human_takeover: false,
  needs_human: false,
  auto_resume_at: null,
};

export const parseUtc = (value) => {
  if (!value) return null;
  const hasZone = /[zZ]|[+-]\d\d:?\d\d$/.test(value);
  const date = new Date(hasZone ? value : `${value}Z`);
  return Number.isNaN(date.getTime()) ? null : date;
};
