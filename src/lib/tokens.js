// The access token is kept in memory only. The refresh token is an httpOnly cookie that scripts cannot read.
let accessToken = null;
const FLAG = 'has_session';

export const tokens = {
  get: () => accessToken,
  set: (value) => {
    accessToken = value;
    localStorage.setItem(FLAG, '1');
  },
  hasSession: () => Boolean(accessToken) || localStorage.getItem(FLAG) === '1',
  clear: () => {
    accessToken = null;
    [FLAG, 'user', 'access_token', 'refresh_token'].forEach((key) => localStorage.removeItem(key));
  },
};

// Tokens stored by the previous version are removed.
['access_token', 'refresh_token'].forEach((key) => localStorage.removeItem(key));
