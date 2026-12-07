import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, History, Play, Sparkles } from 'lucide-react';
import { quizService } from '../services/quizService';
import { EmptyState, ErrorState, LoadingState } from '../components/common/StateFeedback';

const DIFFICULTIES = ['easy', 'medium', 'hard'];

export default function QuizHub() {
  const navigate = useNavigate();
  const [topics, setTopics] = useState([]);
  const [history, setHistory] = useState([]);
  const [difficulty, setDifficulty] = useState('easy');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadHub = async () => {
    setLoading(true);
    setError('');
    try {
      const [topicsData, historyData] = await Promise.all([
        quizService.getTopics(),
        quizService.getHistory().catch(() => ({ history: [] })),
      ]);
      setTopics(Array.isArray(topicsData) ? topicsData : topicsData?.topics || []);
      setHistory(Array.isArray(historyData) ? historyData : historyData?.history || []);
    } catch (err) {
      setError(err.message || 'Failed to load Quiz Hub.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHub();
  }, []);

  if (loading) return <div className="aq-page"><LoadingState message="Loading 20 DSA Quiz Topics..." /></div>;
  if (error) return <div className="aq-page"><ErrorState message={error} onRetry={loadHub} /></div>;

  const diffBadgeClass = difficulty === 'hard'
    ? 'aq-badge-red'
    : difficulty === 'medium'
      ? 'aq-badge-gold'
      : 'aq-badge-green';

  return (
    <div className="aq-page" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
        <div>
          <span className="aq-badge aq-badge-purple" style={{ marginBottom: 8 }}>
            <Sparkles size={12} /> Quiz Hub
          </span>
          <h1 className="aq-title">DSA Topic Quizzes</h1>
          <p className="aq-subtitle" style={{ marginTop: 4 }}>
            Select a difficulty level and test your mastery across {topics.length} DSA topics.
          </p>
        </div>

        <div style={{
          display: 'inline-flex', gap: 6,
          background: 'var(--aq-surface)', border: '1px solid var(--aq-border)',
          borderRadius: 'var(--aq-radius-md)', padding: 5
        }}>
          {DIFFICULTIES.map((d) => (
            <button
              key={d}
              className={difficulty === d ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-ghost aq-btn-sm'}
              style={{ textTransform: 'capitalize' }}
              onClick={() => setDifficulty(d)}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {topics.length === 0 ? (
        <EmptyState title="No quiz topics available" description="Check your backend quiz seed data." />
      ) : (
        <div className="aq-grid-3">
          {topics.map((topic) => {
            const slug = topic.slug || topic.topic_slug || topic.id;
            return (
              <div
                key={slug}
                className="aq-card aq-card-interactive"
                onClick={() => navigate(`/quiz/${slug}/${difficulty}`)}
                style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span className={`aq-badge ${diffBadgeClass}`} style={{ textTransform: 'capitalize' }}>{difficulty}</span>
                    <Award size={16} color="var(--aq-gold)" />
                  </div>
                  <h3 style={{ fontSize: '1.04rem', fontWeight: 700 }}>{topic.name || topic.title}</h3>
                  <p style={{ color: 'var(--aq-text-secondary)', fontSize: '0.84rem', marginTop: 5 }}>
                    {topic.description || `${topic.question_count ?? 5} questions`}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--aq-cyan)', fontSize: '0.85rem', fontWeight: 600 }}>
                  <Play size={14} /> Start Quiz
                </div>
              </div>
            );
          })}
        </div>
      )}

      {history.length > 0 && (
        <section>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <History size={18} color="var(--aq-cyan)" /> Recent Quiz Attempts
          </h2>
          <div className="aq-grid-2">
            {history.slice(0, 6).map((item, idx) => {
              const pct = item.percentage ?? item.score_percent ?? 0;
              const passed = item.passed ?? pct >= 60;
              return (
                <div key={item.id || idx} className="aq-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{item.topic_name || item.topic_slug}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--aq-text-muted)', textTransform: 'capitalize', marginTop: 2 }}>
                      {item.difficulty || 'easy'} • {item.completed_at || item.created_at || ''}
                    </div>
                  </div>
                  <span className={passed ? 'aq-badge aq-badge-green' : 'aq-badge aq-badge-gold'}>
                    {pct}% {passed ? '• Passed' : ''}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
