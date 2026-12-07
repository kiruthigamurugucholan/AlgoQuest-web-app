import { apiRequest } from './api';

const AI_BASE_URL = (
  import.meta.env.VITE_AI_API_BASE_URL || 'http://127.0.0.1:5001'
).replace(/\/+$/, '');

export const aiService = {
  async health() {
    const res = await fetch(`${AI_BASE_URL}/health`, { method: 'GET' });
    if (!res.ok) throw new Error(`AI server health check failed (${res.status})`);
    const data = await res.json();
    if (data?.status && data.status !== 'success') {
      throw new Error(data.message || 'AI server reported unhealthy status');
    }
    return data;
  },

  async chatFlask(question, history = [], context = {}) {
    const res = await fetch(`${AI_BASE_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, history, ...context }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.message || data?.error || `AI server error (${res.status})`);
    return data;
  },

  async chatStream(question, history = [], context = {}, onChunk, signal) {
    const res = await fetch(`${AI_BASE_URL}/chat/stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, history, ...context }),
      signal,
    });

    if (!res.ok || !res.body) {
      throw new Error(`AI stream unavailable (${res.status})`);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    let fullText = '';

    const processLine = (line) => {
      const trimmed = line.trim();
      if (!trimmed || !trimmed.startsWith('data:')) return;
      const dataStr = trimmed.slice(5).trim();
      if (!dataStr || dataStr === '[DONE]') return;
      try {
        const parsed = JSON.parse(dataStr);
        if (parsed.error) {
          throw new Error(parsed.error);
        }
        if (parsed.done && parsed.answer) {
          fullText = parsed.answer;
          onChunk(fullText);
        } else if (parsed.token) {
          fullText += parsed.token;
          onChunk(fullText);
        } else if (parsed.answer && !fullText) {
          fullText = parsed.answer;
          onChunk(fullText);
        }
      } catch (e) {
        if (e instanceof SyntaxError) {
          fullText += dataStr;
          onChunk(fullText);
        } else {
          throw e;
        }
      }
    };

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';
      for (const line of lines) {
        processLine(line);
      }
    }
    if (buffer.trim()) {
      processLine(buffer);
    }
    return fullText;
  },

  async getHistory() {
    const res = await apiRequest('ai/history', { method: 'GET' });
    return res.data;
  },

  async saveToPhpHistory(message, context = {}) {
    const res = await apiRequest('ai/chat', {
      method: 'POST',
      body: { message, ...context },
    });
    return res.data;
  },

  async getSessions() {
    const res = await apiRequest('ai/sessions', { method: 'GET' });
    return res.data;
  },

  async createSession(title = 'New Conversation') {
    const res = await apiRequest('ai/sessions', {
      method: 'POST',
      body: { title },
    });
    return res.data;
  },

  async renameSession(sessionId, title) {
    const res = await apiRequest(`ai/sessions/${sessionId}`, {
      method: 'PUT',
      body: { title },
    });
    return res.data;
  },

  async deleteSession(sessionId) {
    const res = await apiRequest(`ai/sessions/${sessionId}`, { method: 'DELETE' });
    return res.data;
  },

  async getSessionMessages(sessionId) {
    const res = await apiRequest(`ai/sessions/${sessionId}/messages`, { method: 'GET' });
    return res.data;
  },

  async saveSessionMessage(sessionId, payload) {
    const res = await apiRequest(`ai/sessions/${sessionId}/messages`, {
      method: 'POST',
      body: payload,
    });
    return res.data;
  },
};
