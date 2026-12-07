import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  History,
  Lock,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  currentLocalDateKey,
  getActiveQuestStep,
  getQuestById,
  getQuestForDate,
  getQuestHistory,
  markQuestCompleted,
  markQuestIntroViewed,
} from '../utils/dailyQuest';

export default function DailyQuest() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const userId = user?.id || user?.email || 'guest';
  const dateKey = currentLocalDateKey();
  const quest = getQuestForDate(dateKey);

  const [progress, setProgress] = useState(() =>
    markQuestIntroViewed(userId, quest.questId, dateKey)
  );
  const [showHistory, setShowHistory] = useState(false);
  const [showCompletionCard, setShowCompletionCard] = useState(false);

  useEffect(() => {
    const updated = markQuestIntroViewed(userId, quest.questId, dateKey);
    setProgress(updated);
  }, [userId, quest.questId, dateKey]);

  const activeStep = getActiveQuestStep(progress);
  const history = getQuestHistory(userId);

  const handleResumeAction = () => {
    if (!progress.learnCompleted) {
      navigate(`/lesson/${quest.lessonTopicId}/${quest.lessonId}?quest=${quest.questId}`);
      return;
    }
    if (!progress.visualizeCompleted) {
      navigate(`/visualizer?alg=${quest.visualizerId}&quest=${quest.questId}`);
      return;
    }
    const doneProg = markQuestCompleted(userId, quest.questId, dateKey);
    setProgress(doneProg);
    setShowCompletionCard(true);
  };

  const ctaLabel = !progress.learnCompleted
    ? 'Start Learning'
    : !progress.visualizeCompleted
    ? `Visualize ${quest.algorithmName}`
    : progress.questCompleted
    ? 'Review Quest Completion'
    : 'Finish Daily Quest';

  const steps = [
    {
      num: 1,
      title: 'Quest Introduction',
      subtitle: `Understand the ${quest.algorithmName} objective`,
      isDone: progress.introViewed,
      isCurrent: activeStep === 1,
      isLocked: false,
      onClick: () => {},
    },
    {
      num: 2,
      title: `Learn ${quest.algorithmName}`,
      subtitle: 'Read the concept, working steps and time complexity',
      isDone: progress.learnCompleted,
      isCurrent: activeStep === 2,
      isLocked: !progress.introViewed,
      onClick: () => navigate(`/lesson/${quest.lessonTopicId}/${quest.lessonId}?quest=${quest.questId}`),
    },
    {
      num: 3,
      title: `Visualize ${quest.algorithmName}`,
      subtitle: 'Step through the algorithm in Visualizer Lab',
      isDone: progress.visualizeCompleted,
      isCurrent: activeStep === 3,
      isLocked: !progress.learnCompleted,
      onClick: () => {
        if (progress.learnCompleted) {
          navigate(`/visualizer?alg=${quest.visualizerId}&quest=${quest.questId}`);
        }
      },
    },
    {
      num: 4,
      title: 'Quest Completion',
      subtitle: "Review completed steps and finish today's quest",
      isDone: progress.questCompleted,
      isCurrent: activeStep === 4 && !progress.questCompleted,
      isLocked: !(progress.learnCompleted && progress.visualizeCompleted),
      onClick: () => {
        if (progress.learnCompleted && progress.visualizeCompleted) {
          const doneProg = markQuestCompleted(userId, quest.questId, dateKey);
          setProgress(doneProg);
          setShowCompletionCard(true);
        }
      },
    },
  ];

  return (
    <div className="aq-page" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Top Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="aq-btn-secondary aq-btn-sm" onClick={() => navigate('/')}>
            <ArrowLeft size={15} /> Back
          </button>
          <div>
            <h1 className="aq-title" style={{ fontSize: '1.55rem' }}>Daily Quest</h1>
            <span style={{ fontSize: '0.8rem', color: 'var(--aq-text-muted)', fontWeight: 500 }}>{dateKey}</span>
          </div>
        </div>

        <button className="aq-btn-secondary aq-btn-sm" onClick={() => setShowHistory((h) => !h)}>
          <History size={15} /> {showHistory ? 'Hide History' : `History (${history.length})`}
        </button>
      </div>

      {/* History Panel */}
      {showHistory && (
        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <History size={17} color="var(--aq-cyan)" />
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Completed Daily Quest History</h2>
          </div>
          {history.length === 0 ? (
            <p style={{ color: 'var(--aq-text-muted)', fontSize: '0.88rem' }}>
              No completed daily quests recorded yet. Finish all 4 steps today to record your first entry.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {history.map((item, idx) => {
                const q = getQuestById(item.questId);
                return (
                  <div
                    key={`${item.dateKey}-${idx}`}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 'var(--aq-radius-md)',
                      border: '1px solid var(--aq-border)',
                      background: 'var(--aq-bg-elevated)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 8,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{q.title} ({q.algorithmName})</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--aq-text-muted)', marginTop: 2 }}>Date: {item.dateKey}</div>
                    </div>
                    <span className="aq-badge aq-badge-green"><CheckCircle2 size={12} /> Completed</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Hero Card */}
      <div className="aq-card aq-card-featured" style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <span className="aq-badge aq-badge-purple">
            <Target size={12} /> {quest.algorithmName.toUpperCase()}
          </span>
          <span className={`aq-badge ${progress.questCompleted ? 'aq-badge-green' : 'aq-badge-cyan'}`}>
            {progress.completedCount} of {progress.totalSteps} steps
          </span>
        </div>

        <div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 6 }}>{quest.title}</h2>
          <p className="aq-subtitle">{quest.description}</p>
        </div>

        {/* Progress Bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--aq-text-secondary)', fontWeight: 600, marginBottom: 6 }}>
            <span>Quest Progress</span>
            <span>{progress.progressPercent}%</span>
          </div>
          <div className="aq-progress-track">
            <div
              className="aq-progress-fill"
              style={{
                width: `${Math.max(8, progress.progressPercent)}%`,
                background: progress.questCompleted
                  ? 'linear-gradient(90deg, var(--aq-green), var(--aq-cyan))'
                  : 'linear-gradient(90deg, var(--aq-purple), var(--aq-cyan))',
              }}
            />
          </div>
        </div>
      </div>

      {/* Completion Celebration Card */}
      {(showCompletionCard || progress.questCompleted) && (
        <div
          className="aq-card"
          style={{
            borderColor: 'rgba(50, 201, 151, 0.45)',
            background: 'linear-gradient(135deg, rgba(50, 201, 151, 0.12), var(--aq-surface))',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: 'rgba(50, 201, 151, 0.16)', border: '1px solid rgba(50, 201, 151, 0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--aq-green)'
            }}>
              <Trophy size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.08rem', color: 'var(--aq-green)' }}>
                Daily Quest Completed!
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--aq-text-secondary)' }}>
                You finished all 4 steps for {quest.algorithmName} ({quest.title}).
              </div>
            </div>
          </div>
          <button className="aq-btn-secondary aq-btn-sm" onClick={() => navigate('/')}>
            Back to Home
          </button>
        </div>
      )}

      {/* 4-Step Learning Journey */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h3 style={{ fontSize: '1.08rem', fontWeight: 700 }}>4-Step Learning Journey</h3>
        {steps.map((s) => (
          <div
            key={s.num}
            className={`aq-card ${!s.isLocked ? 'aq-card-interactive' : ''}`}
            onClick={() => !s.isLocked && s.onClick()}
            style={{
              cursor: s.isLocked ? 'not-allowed' : 'pointer',
              opacity: s.isLocked ? 0.58 : 1,
              borderColor: s.isDone
                ? 'rgba(50, 201, 151, 0.4)'
                : s.isCurrent
                ? 'var(--aq-cyan)'
                : undefined,
              background: s.isCurrent
                ? 'linear-gradient(135deg, rgba(40, 199, 217, 0.08), var(--aq-surface))'
                : undefined,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  flexShrink: 0,
                  background: s.isDone
                    ? 'rgba(50, 201, 151, 0.16)'
                    : s.isCurrent
                    ? 'rgba(40, 199, 217, 0.16)'
                    : 'var(--aq-bg-elevated)',
                  border: `1px solid ${s.isDone ? 'rgba(50, 201, 151, 0.3)' : s.isCurrent ? 'rgba(40, 199, 217, 0.35)' : 'var(--aq-border)'}`,
                  color: s.isDone
                    ? 'var(--aq-green)'
                    : s.isCurrent
                    ? 'var(--aq-cyan)'
                    : 'var(--aq-text-muted)',
                }}
              >
                {s.isDone ? <CheckCircle2 size={19} /> : s.isLocked ? <Lock size={15} /> : s.num}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>
                  {s.num}. {s.title}
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--aq-text-secondary)', marginTop: 2 }}>
                  {s.subtitle}
                </div>
              </div>
            </div>

            <span
              className={
                s.isDone
                  ? 'aq-badge aq-badge-green'
                  : s.isCurrent
                  ? 'aq-badge aq-badge-cyan'
                  : 'aq-badge aq-badge-neutral'
              }
            >
              {s.isDone ? 'Completed' : s.isCurrent ? 'Active' : s.isLocked ? 'Locked' : 'Pending'}
            </span>
          </div>
        ))}
      </div>

      {/* Primary CTA */}
      <button
        className="aq-btn-primary"
        style={{ padding: '14px 22px', fontSize: '0.98rem', justifyContent: 'center' }}
        onClick={handleResumeAction}
      >
        {!progress.learnCompleted ? (
          <BookOpen size={18} />
        ) : !progress.visualizeCompleted ? (
          <Cpu size={18} />
        ) : (
          <Sparkles size={18} />
        )}
        {ctaLabel} <ArrowRight size={17} />
      </button>
    </div>
  );
}
