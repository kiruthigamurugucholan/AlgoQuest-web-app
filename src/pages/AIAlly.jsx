import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bot, Check, Copy, History, Loader2, Plus, RefreshCw, Send, Sparkles, Trash2, User, X } from 'lucide-react';
import { aiService } from '../services/aiService';

const SUGGESTED_QUESTIONS = [
  'How does Binary Search achieve O(log n) time?',
  'When should I use Two Pointers instead of nested loops?',
  'Why is Bubble Sort O(n^2) in the worst case?',
  'Explain BFS vs DFS with a simple example.',
];

function renderInlineMarkdown(text) {
  const tokens = String(text).split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith('**') && tok.endsWith('**')) {
      return <strong key={i} style={{ color: '#fff', fontWeight: 700 }}>{tok.slice(2, -2)}</strong>;
    }
    if (tok.startsWith('`') && tok.endsWith('`')) {
      return (
        <code
          key={i}
          style={{
            fontFamily: 'var(--aq-font-mono)',
            fontSize: '0.84em',
            background: 'rgba(0, 210, 255, 0.12)',
            color: 'var(--aq-cyan)',
            padding: '2px 6px',
            borderRadius: 5,
          }}
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    if (tok.startsWith('*') && tok.endsWith('*') && tok.length > 2) {
      return <em key={i}>{tok.slice(1, -1)}</em>;
    }
    return tok;
  });
}

function renderMarkdownText(block) {
  const lines = block.split('\n');
  const elements = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) {
      i++;
      continue;
    }
    const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = renderInlineMarkdown(headingMatch[2]);
      const sizes = { 1: '1.22rem', 2: '1.12rem', 3: '1.02rem', 4: '0.96rem', 5: '0.92rem', 6: '0.88rem' };
      const HeadingTag = `h${level}`;
      elements.push(
        <HeadingTag
          key={i}
          style={{
            fontSize: sizes[level] || '0.95rem',
            fontWeight: 700,
            color: level === 1 ? '#fff' : 'var(--aq-cyan)',
            marginTop: 4,
            marginBottom: 0,
          }}
        >
          {content}
        </HeadingTag>
      );
      i++;
    } else if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(<li key={i}>{renderInlineMarkdown(lines[i].trim().replace(/^[-*]\s+/, ''))}</li>);
        i++;
      }
      elements.push(<ul key={`ul-${i}`} style={{ paddingLeft: 20, margin: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>{items}</ul>);
    } else if (/^\d+[.)]\s+/.test(trimmed)) {
      const firstNum = Number(trimmed.match(/^(\d+)[.)]/)[1]);
      const items = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
        const itemText = lines[i].trim().replace(/^\d+[.)]\s+/, '');
        i++;
        const subBullets = [];
        while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
          subBullets.push(<li key={`sub-${i}`}>{renderInlineMarkdown(lines[i].trim().replace(/^[-*]\s+/, ''))}</li>);
          i++;
        }
        items.push(
          <li key={`ol-li-${i}`}>
            <span>{renderInlineMarkdown(itemText)}</span>
            {subBullets.length > 0 && (
              <ul style={{ paddingLeft: 20, marginTop: 4, display: 'flex', flexDirection: 'column', gap: 3 }}>
                {subBullets}
              </ul>
            )}
          </li>
        );
      }
      elements.push(
        <ol key={`ol-${i}`} start={firstNum} style={{ paddingLeft: 20, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {items}
        </ol>
      );
    } else {
      elements.push(<p key={i} style={{ margin: 0 }}>{renderInlineMarkdown(trimmed)}</p>);
      i++;
    }
  }
  return elements;
}

function MessageContent({ content }) {
  const [copiedIdx, setCopiedIdx] = useState(null);
  const sanitized = String(content || '')
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/<think>[\s\S]*$/gi, '')
    .trim();
  const parts = sanitized.split(/(```[\s\S]*?```)/g);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.92rem', lineHeight: 1.55 }}>
      {parts.map((part, idx) => {
        if (part.startsWith('```') && part.endsWith('```')) {
          const code = part.replace(/^```[a-zA-Z]*\n?/, '').replace(/```$/, '');
          return (
            <div key={idx} style={{ position: 'relative', background: 'rgba(11, 15, 25, 0.9)', borderRadius: 10, padding: 12, border: '1px solid var(--aq-border)' }}>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(code);
                  setCopiedIdx(idx);
                  setTimeout(() => setCopiedIdx(null), 1500);
                }}
                style={{
                  position: 'absolute', top: 8, right: 8, background: 'rgba(255,255,255,0.08)',
                  border: '1px solid var(--aq-border)', borderRadius: 6, padding: '4px 8px',
                  color: 'var(--aq-text-secondary)', fontSize: '0.72rem', display: 'inline-flex', alignItems: 'center', gap: 4
                }}
              >
                {copiedIdx === idx ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
              </button>
              <pre style={{ overflowX: 'auto', fontFamily: 'var(--aq-font-mono)', fontSize: '0.82rem', margin: 0 }}>
                <code>{code}</code>
              </pre>
            </div>
          );
        }
        return <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>{renderMarkdownText(part)}</div>;
      })}
    </div>
  );
}

export default function AIAlly() {
  const location = useLocation();
  const navigate = useNavigate();
  const incomingVisualizerContext = location.state?.visualizerContext || null;

  const [visualizerContext, setVisualizerContext] = useState(incomingVisualizerContext);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loadingHistory, setLoadingHistory] = useState(!incomingVisualizerContext);
  const [sending, setSending] = useState(false);
  const [flaskOnline, setFlaskOnline] = useState(null);
  const [healthError, setHealthError] = useState('');
  const [error, setError] = useState('');
  const [lastFailedPrompt, setLastFailedPrompt] = useState('');
  const [sessions, setSessions] = useState([]);
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [showSessions, setShowSessions] = useState(false);
  const bottomRef = useRef(null);

  const loadSessionsList = () => {
    aiService.getSessions()
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.sessions || [];
        setSessions(list);
      })
      .catch(() => {});
  };

  const handleSelectSession = async (sessionId) => {
    setActiveSessionId(sessionId);
    setShowSessions(false);
    setLoadingHistory(true);
    setError('');
    try {
      const data = await aiService.getSessionMessages(sessionId);
      const list = Array.isArray(data) ? data : data?.messages || [];
      const formatted = list.map((item, idx) => ({
        id: item.id || idx,
        role: item.role || (item.sender === 'user' ? 'user' : 'assistant'),
        content: item.message || item.content || item.reply || '',
        isComplete: true,
      })).filter((m) => m.content);
      setMessages(formatted);
    } catch {
      setMessages([]);
    } finally {
      setLoadingHistory(false);
    }
  };

  const handleDeleteSession = async (e, sessionId) => {
    e.stopPropagation();
    try {
      await aiService.deleteSession(sessionId);
      setSessions((prev) => prev.filter((s) => s.id !== sessionId));
      if (activeSessionId === sessionId) {
        setActiveSessionId(null);
        setMessages([]);
      }
    } catch {
      // ignore
    }
  };

  const loadGeneralHistory = () => {
    setLoadingHistory(true);
    aiService.getHistory()
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.history || data?.messages || [];
        const formatted = list.map((item, idx) => ({
          id: item.id || idx,
          role: item.role || (item.sender === 'user' ? 'user' : 'assistant'),
          content: item.message || item.content || item.reply || '',
          isComplete: true,
        })).filter((m) => m.content);
        setMessages(formatted);
      })
      .catch(() => {})
      .finally(() => setLoadingHistory(false));
  };

  useEffect(() => {
    aiService.health()
      .then(() => {
        setFlaskOnline(true);
        setHealthError('');
      })
      .catch((err) => {
        setFlaskOnline(false);
        setHealthError(err?.message || 'Unable to reach Flask server');
      });

    if (!incomingVisualizerContext) {
      loadGeneralHistory();
    } else {
      setLoadingHistory(false);
    }
    loadSessionsList();
  }, []);

  useEffect(() => {
    if (incomingVisualizerContext) {
      setVisualizerContext(incomingVisualizerContext);
      setMessages([]);
      setError('');
      setLastFailedPrompt('');
      setLoadingHistory(false);
    }
  }, [incomingVisualizerContext]);

  const handleClearVisualizerContext = () => {
    setVisualizerContext(null);
    setError('');
    setLastFailedPrompt('');
    setMessages([]);
    navigate('/ai-ally', { replace: true, state: null });
    loadGeneralHistory();
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  const sendMessage = async (textToSend, isRetry = false) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || sending) return;

    setError('');
    setLastFailedPrompt('');
    if (!isRetry) setInput('');

    const historyPayload = messages
      .filter((m) => m.isComplete !== false && m.content && m.content.trim().length > 0)
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    const assistantId = Date.now() + 1;
    if (isRetry) {
      setMessages((prev) => [...prev, { id: assistantId, role: 'assistant', content: '', isComplete: false }]);
    } else {
      const userMsg = { id: Date.now(), role: 'user', content: trimmed, isComplete: true };
      setMessages((prev) => [...prev, userMsg, { id: assistantId, role: 'assistant', content: '', isComplete: false }]);
    }
    setSending(true);

    const contextPayload = visualizerContext ? { visualizer_context: visualizerContext } : {};

    try {
      let finalReply = '';
      try {
        finalReply = await aiService.chatStream(
          trimmed,
          historyPayload,
          contextPayload,
          (partial) => {
            setMessages((prev) =>
              prev.map((m) => (m.id === assistantId ? { ...m, content: partial } : m))
            );
          }
        );
      } catch {
        const res = await aiService.chatFlask(trimmed, historyPayload, contextPayload);
        finalReply = res?.answer || res?.reply || res?.response || res?.message || '';
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, content: finalReply } : m))
        );
      }

      if (!finalReply) {
        throw new Error('Empty response from AI server.');
      }

      setMessages((prev) =>
        prev.map((m) => (m.id === assistantId ? { ...m, isComplete: true } : m))
      );

      aiService.saveToPhpHistory(trimmed, contextPayload).catch(() => {});
    } catch (err) {
      setMessages((prev) => prev.filter((m) => m.id !== assistantId));
      setLastFailedPrompt(trimmed);
      setError(err.message || 'AI Ally could not respond. Ensure Flask (port 5001) and Ollama are running.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="aq-page" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <span className="aq-badge aq-badge-purple" style={{ marginBottom: 8 }}>
            <Sparkles size={12} /> AI Tutor • Qwen 3 (4B)
          </span>
          <h1 className="aq-title">AI Ally</h1>
          <p className="aq-subtitle" style={{ marginTop: 4 }}>
            Connected to your Flask + Ollama AI backend.
            {flaskOnline === true && <span className="aq-badge aq-badge-green" style={{ marginLeft: 8, textTransform: 'none' }}>● Online</span>}
            {flaskOnline === false && (
              <span className="aq-badge aq-badge-gold" style={{ marginLeft: 8, textTransform: 'none' }}>
                ● Flask Offline (port 5001){healthError ? ` — ${healthError}` : ''}
              </span>
            )}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="aq-btn-secondary"
            onClick={() => setShowSessions((s) => !s)}
          >
            <History size={15} /> Sessions ({sessions.length})
          </button>
          <button
            className="aq-btn-secondary"
            onClick={() => {
              setActiveSessionId(null);
              setMessages([]);
              setError('');
            }}
          >
            <Plus size={15} /> New Conversation
          </button>
        </div>
      </div>

      {showSessions && (
        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: '0.9rem', color: 'var(--aq-cyan)' }}>Saved AI Sessions</strong>
            <button type="button" className="aq-btn-secondary" style={{ padding: '4px 8px', fontSize: '0.75rem' }} onClick={() => setShowSessions(false)}>
              <X size={13} />
            </button>
          </div>
          {sessions.length === 0 ? (
            <p style={{ fontSize: '0.84rem', color: 'var(--aq-text-muted)' }}>No saved sessions yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 180, overflowY: 'auto' }}>
              {sessions.map((s) => (
                <div
                  key={s.id}
                  onClick={() => handleSelectSession(s.id)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: 8,
                    border: activeSessionId === s.id ? '1px solid var(--aq-cyan)' : '1px solid var(--aq-border)',
                    background: 'var(--aq-bg-elevated)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    fontSize: '0.84rem',
                  }}
                >
                  <span>{s.title || `Session #${s.id}`}</span>
                  <button
                    type="button"
                    aria-label="Delete session"
                    onClick={(e) => handleDeleteSession(e, s.id)}
                    style={{ background: 'none', border: 'none', color: 'var(--aq-text-muted)', cursor: 'pointer' }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {visualizerContext && (
        <div
          className="aq-card"
          style={{
            borderColor: 'rgba(0, 210, 255, 0.4)',
            padding: 12,
            fontSize: '0.86rem',
            color: 'var(--aq-cyan)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div>
            Visualizer Context: <strong>{visualizerContext.algorithm}</strong>
            {visualizerContext.step ? ` • Step ${visualizerContext.step}` : ''}
            {visualizerContext.operation ? ` (${visualizerContext.operation})` : ''}
            {visualizerContext.language ? ` • ${visualizerContext.language}` : ''}
          </div>
          <button
            type="button"
            className="aq-btn-secondary"
            style={{ padding: '4px 10px', fontSize: '0.78rem' }}
            onClick={handleClearVisualizerContext}
          >
            <X size={13} /> Clear Context
          </button>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {SUGGESTED_QUESTIONS.map((q) => (
          <button
            key={q}
            className="aq-btn-secondary"
            style={{ fontSize: '0.8rem', padding: '7px 12px' }}
            onClick={() => sendMessage(q)}
          >
            {q}
          </button>
        ))}
      </div>

      {error && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.14)', border: '1px solid rgba(239, 68, 68, 0.4)',
          color: '#fca5a5', borderRadius: 12, padding: '10px 14px', fontSize: '0.88rem',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10
        }}>
          <span>{error}</span>
          {lastFailedPrompt && (
            <button className="aq-btn-secondary" style={{ padding: '4px 10px', fontSize: '0.78rem' }} onClick={() => sendMessage(lastFailedPrompt, true)}>
              <RefreshCw size={13} /> Retry
            </button>
          )}
        </div>
      )}

      <div className="aq-card" style={{ minHeight: 340, maxHeight: 480, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {loadingHistory ? (
          <div style={{ color: 'var(--aq-text-muted)', fontSize: '0.9rem' }}>Loading chat history...</div>
        ) : messages.length === 0 ? (
          <div style={{ textAlign: 'center', margin: 'auto', color: 'var(--aq-text-muted)', padding: 24 }}>
            <Bot size={32} style={{ color: 'var(--aq-cyan)', marginBottom: 10 }} />
            <p>Start a conversation with AI Ally or pick a suggested DSA question above.</p>
          </div>
        ) : (
          messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                style={{
                  alignSelf: isUser ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  background: isUser ? 'linear-gradient(135deg, var(--aq-purple), #6042E5)' : 'var(--aq-bg-elevated)',
                  color: isUser ? '#fff' : 'var(--aq-text-primary)',
                  border: isUser ? 'none' : '1px solid var(--aq-border)',
                  borderRadius: 'var(--aq-radius-md)',
                  padding: '12px 15px',
                  display: 'flex', gap: 10, alignItems: 'flex-start'
                }}
              >
                {isUser ? <User size={16} style={{ marginTop: 2, flexShrink: 0 }} /> : <Bot size={16} color="var(--aq-cyan)" style={{ marginTop: 2, flexShrink: 0 }} />}
                <MessageContent content={msg.content || (sending && !isUser ? 'Thinking...' : '')} />
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); sendMessage(); }} style={{ display: 'flex', gap: 10 }}>
        <input
          className="aq-input"
          placeholder="Ask AI Ally about any DSA concept..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="aq-btn-primary" disabled={sending || !input.trim()}>
          {sending ? <Loader2 size={16} className="aq-spin" /> : <Send size={16} />} Send
        </button>
      </form>
    </div>
  );
}
