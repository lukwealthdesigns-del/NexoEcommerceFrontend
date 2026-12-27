import api, { API_URL, refresh } from './api';
import { tokens } from '../lib/tokens';

export const aiService = {
  history: async () => (await api.get('/ai/history')).data,
  clear: async () => (await api.delete('/ai/history')).data,

  /* Reads the server's event stream; fetch is used because axios cannot stream in the browser. */
  async stream({ message, history, signal, onToken }) {
    if (!tokens.get() && tokens.hasSession()) await refresh().catch(() => {});
    const request = () => fetch(`${API_URL}/ai/chat/stream`, {
      method: 'POST',
      signal,
      headers: { 'Content-Type': 'application/json', ...(tokens.get() ? { Authorization: `Bearer ${tokens.get()}` } : {}) },
      body: JSON.stringify({ message, history }),
    });
    let response = await request();
    if (response.status === 401 || (tokens.hasSession() && !tokens.get())) {
      await refresh().catch(() => {});
      response = await request();
    }
    if (!response.ok || !response.body) {
      const body = await response.json().catch(() => ({}));
      throw new Error(typeof body.detail === 'string' ? body.detail : 'The assistant is unavailable right now.');
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let result = null;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return result;
      buffer += decoder.decode(value, { stream: true });
      const events = buffer.split('\n\n');
      buffer = events.pop();
      for (const event of events) {
        const data = JSON.parse(event.replace(/^data: /, ''));
        if (data.token) onToken(data.token);
        if (data.done) result = data;
      }
    }
  },
};
