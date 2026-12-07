import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Compass, Cpu, Flame, Sparkles, Target, Trophy, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { dashboardService } from '../services/dashboardService';
import { EmptyState, ErrorState, LoadingState } from '../components/common/StateFeedback';
import { getQuestForDate, getQuestProgress } from '../utils/dailyQuest';

export default function Home() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await dashboardService.getDashboard();
      setDashboard(data);
      if (data?.user) {
        setUser((prev) => ({ ...prev, ...data.user }));
      }
    } catch (err) {
      setError(err.message || 'Unable to load dashboard.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="aq-page">
        <LoadingState message="Loading your AlgoQuest dashboard..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="aq-page">
        <ErrorState message={error} onRetry={loadDashboard} />
      </div>
    );
  }

  const profile = dashboard?.user || user || {};
  const xp = profile.xp ?? dashboard?.xp ?? 0;
  const level = profile.level ?? dashboard?.level ?? 1;
  const streak = dashboard?.daily_streak ?? profile.streak ?? 0;
  const activeToday = Boolean(dashboard?.active_today);
  const completedLessons = dashboard?.completed_lessons ?? profile.total_lessons_solved ?? 0;
  const totalLessons = dashboard?.total_lessons ?? 0;
  const todaysQuest = getQuestForDate();
  const questProgress = getQuestProgress(profile?.id || profile?.email || 'guest', todaysQuest.questId);
  const currentChapter = dashboard?.current_chapter || dashboard?.currentChapter || dashboard?.active_topic || null;
  const recentTopics = dashboard?.recent_topics || dashboard?.recentTopics || [];
  const progressPct = dashboard?.learning_progress ?? dashboard?.overall_progress_percent ?? 0;

  const levelBaseXp = Math.max(0, (level - 1) * 500);
  const nextLevelXp = level * 500;
  const xpIntoLevel = Math.max(0, xp - levelBaseXp);
  const levelPct = Math.min(100, Math.round((xpIntoLevel / 500) * 100));

  const miniSteps = [
    { label: 'Intro', done: questProgress.introViewed },
    { label: 'Learn', done: questProgress.learnCompleted },
    { label: 'Visualize', done: questProgress.visualizeCompleted },
    { label: 'Complete', done: questProgress.questCompleted },
  ];

  return (
    <div className="aq-page" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Hero Welcome Section */}
      <section className="aq-card" style={{
        background: 'linear-gradient(135deg, rgba(118, 87, 246, 0.16), rgba(40, 199, 217, 0.08) 60%, var(--aq-surface) 100%)',
        borderColor: 'var(--aq-border-glow)',
        padding: '26px 24px',
        display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20
      }}>
        <div style={{ maxWidth: 600 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
            <span className="aq-badge aq-badge-cyan">
              <Sparkles size={12} /> Welcome back
            </span>
            <span className="aq-badge aq-badge-purple">
              Level {level} Explorer
            </span>
          </div>
          <h1 className="aq-title" style={{ marginBottom: 6 }}>
            {profile.name || 'Algorithm Explorer'}
          </h1>
          <p className="aq-subtitle">
            Build lasting algorithmic intuition with interactive visualizations, structured chapters, and AI-guided practice.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="aq-btn-primary" onClick={() => navigate('/visualizer')}>
            <Cpu size={16} /> Open Visualizer Lab
          </button>
          <button className="aq-btn-secondary" onClick={() => navigate('/quest-map')}>
            <Compass size={16} /> Explore Quest Map
          </button>
          <button className="aq-btn-secondary" onClick={() => navigate('/quiz-hub')}>
            <Trophy size={16} /> Explore Quizzes
          </button>
        </div>
      </section>

      {/* Core Metrics Grid */}
      <section className="aq-grid-3">
        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--aq-text-secondary)', fontSize: '0.84rem', fontWeight: 600 }}>Total XP</span>
            <div style={{
              width: 34, height: 34, borderRadius: 10, background: 'rgba(40, 199, 217, 0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--aq-cyan)'
            }}>
              <Zap size={17} />
            </div>
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, letterSpacing: '-0.02em' }}>{xp} XP</div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--aq-text-muted)', marginBottom: 5 }}>
              <span>Level {level}</span>
              <span>{xp} / {nextLevelXp} XP</span>
            </div>
            <div className="aq-progress-track" style={{ height: 6 }}>
              <div className="aq-progress-fill" style={{ width: `${Math.max(4, levelPct)}%` }} />
            </div>
          </div>
        </div>

        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--aq-text-secondary)', fontSize: '0.84rem', fontWeight: 600 }}>Daily Streak</span>
            <div style={{
              width: 34, height: 34, borderRadius: 10, background: 'rgba(255, 184, 77, 0.14)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--aq-gold)'
            }}>
              <Flame size={17} />
            </div>
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, letterSpacing: '-0.02em', color: streak > 0 ? 'var(--aq-gold)' : 'var(--aq-text-primary)' }}>
            {streak} {streak === 1 ? 'Day' : 'Days'}
          </div>
          <div style={{ fontSize: '0.82rem', color: activeToday ? 'var(--aq-green)' : 'var(--aq-text-muted)', fontWeight: 500 }}>
            {activeToday
              ? 'Active today ✓'
              : streak > 0
                ? 'Complete a lesson or quiz today to extend!'
                : 'Complete a lesson or quiz to start your streak'}
          </div>
        </div>

        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--aq-text-secondary)', fontSize: '0.84rem', fontWeight: 600 }}>Learning Progress</span>
            <div style={{
              width: 34, height: 34, borderRadius: 10, background: 'rgba(50, 201, 151, 0.14)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--aq-green)'
            }}>
              <Trophy size={17} />
            </div>
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, letterSpacing: '-0.02em' }}>{progressPct}%</div>
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--aq-text-muted)', marginBottom: 5 }}>
              {completedLessons} of {totalLessons} lessons completed
            </div>
            <div className="aq-progress-track" style={{ height: 6 }}>
              <div className="aq-progress-fill" style={{
                width: `${Math.min(100, Math.max(0, progressPct))}%`,
                background: 'linear-gradient(90deg, var(--aq-green), var(--aq-cyan))'
              }} />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Daily Quest & Current Chapter */}
      <section className="aq-grid-2">
        <div className="aq-card aq-card-featured" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="aq-badge aq-badge-purple">
                <Target size={12} /> Daily Quest
              </span>
              <span className={`aq-badge ${questProgress.questCompleted ? 'aq-badge-green' : 'aq-badge-cyan'}`}>
                {questProgress.completedCount} of {questProgress.totalSteps} steps
              </span>
            </div>

            <div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: 6 }}>{todaysQuest.title}</h2>
              <p className="aq-subtitle" style={{ fontSize: '0.9rem' }}>{todaysQuest.description}</p>
            </div>

            {/* 4-Step Mini Pill Bar */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8 }}>
              {miniSteps.map((st, idx) => (
                <div
                  key={st.label}
                  style={{
                    padding: '7px 8px',
                    borderRadius: 10,
                    background: st.done ? 'rgba(50, 201, 151, 0.14)' : 'var(--aq-bg-elevated)',
                    border: `1px solid ${st.done ? 'rgba(50, 201, 151, 0.35)' : 'var(--aq-border)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
                    fontSize: '0.74rem', fontWeight: 600,
                    color: st.done ? 'var(--aq-green)' : 'var(--aq-text-muted)'
                  }}
                >
                  {st.done ? <CheckCircle2 size={12} /> : <span>{idx + 1}.</span>}
                  <span>{st.label}</span>
                </div>
              ))}
            </div>
          </div>

          <button className="aq-btn-primary" onClick={() => navigate('/daily-quest')}>
            Continue Quest <ArrowRight size={16} />
          </button>
        </div>

        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="aq-badge aq-badge-green" style={{ alignSelf: 'flex-start' }}>
              <BookOpen size={12} /> Current Chapter
            </span>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>
              {currentChapter?.title || 'DSA Learning Roadmap'}
            </h2>
            <p className="aq-subtitle" style={{ fontSize: '0.9rem' }}>
              {currentChapter?.subtitle || currentChapter?.description || 'Continue your structured chapter-by-chapter progression across core Data Structures & Algorithms.'}
            </p>
            {currentChapter?.total_lessons > 0 && (
              <div style={{ marginTop: 4 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--aq-text-muted)', marginBottom: 6 }}>
                  <span>Chapter Progress</span>
                  <span>{currentChapter.completed_lessons ?? 0} / {currentChapter.total_lessons} lessons</span>
                </div>
                <div className="aq-progress-track" style={{ height: 6 }}>
                  <div className="aq-progress-fill" style={{
                    width: `${Math.round(((currentChapter.completed_lessons ?? 0) / currentChapter.total_lessons) * 100)}%`
                  }} />
                </div>
              </div>
            )}
          </div>
          <button className="aq-btn-secondary" onClick={() => navigate('/quest-map')}>
            <BookOpen size={16} /> View Chapters
          </button>
        </div>
      </section>

      {/* Recently Accessed Topics */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Recently Accessed Topics</h2>
          <button className="aq-btn-ghost aq-btn-sm" onClick={() => navigate('/quest-map')}>
            Browse All <ArrowRight size={14} />
          </button>
        </div>
        {recentTopics.length === 0 ? (
          <EmptyState
            title="No recent topics yet"
            description="Open Quest Map to start your first Data Structures & Algorithms lesson."
          />
        ) : (
          <div className="aq-grid-3">
            {recentTopics.map((topic, idx) => (
              <div
                key={topic.id || idx}
                className="aq-card aq-card-interactive"
                onClick={() => navigate('/quest-map')}
                style={{ cursor: 'pointer' }}
              >
                <div style={{ fontWeight: 700, marginBottom: 4 }}>{topic.title || topic.name}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--aq-text-muted)' }}>
                  {topic.category || 'DSA Topic'}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
