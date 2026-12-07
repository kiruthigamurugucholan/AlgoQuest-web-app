import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Sparkles, Target, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { authService } from '../services/authService';

const GOALS = [
  { id: 'Build foundations', subtitle: 'Core concepts, one step at a time' },
  { id: 'Crack interviews', subtitle: 'Master patterns & coding rounds' },
  { id: 'Master competitive DSA', subtitle: 'Optimize speed and edge cases' },
];

const LEVELS = ['Beginner', 'Some experience', 'Advanced'];

const DAILY_TIMES = [
  { minutes: 10, label: '10 min', tag: 'Casual' },
  { minutes: 15, label: '15 min', tag: 'Steady' },
  { minutes: 30, label: '30 min', tag: 'Focused' },
];

export default function Personalize() {
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();
  const { showToast } = useToast();

  const [goal, setGoal] = useState(user?.goal || GOALS[0].id);
  const [level, setLevel] = useState(user?.skill_level || LEVELS[0]);
  const [dailyMinutes, setDailyMinutes] = useState(user?.daily_minutes || 15);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleContinue = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await authService.personalize({
        goal,
        level,
        daily_minutes: dailyMinutes,
      });
      const uid = user?.id || user?.email || 'guest';
      localStorage.setItem(`algoquest_onboarding_done_${uid}`, 'true');
      await refreshUser();
      showToast('Preferences Saved', 'Your personalized DSA roadmap is ready!', 'gold');
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message || 'Could not save preferences.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <form
        onSubmit={handleContinue}
        className="aq-card aq-card-featured"
        style={{ maxWidth: 560, width: '100%', padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}
      >
        <div>
          <span className="aq-badge aq-badge-cyan" style={{ marginBottom: 8 }}>
            <Sparkles size={12} /> Personalize Your Plan
          </span>
          <h1 className="aq-title" style={{ fontSize: '1.55rem' }}>Tailor AlgoQuest to Your Goals</h1>
          <p className="aq-subtitle" style={{ marginTop: 4 }}>
            Choose your focus, skill level, and daily pace. You can update these anytime.
          </p>
        </div>

        {error && (
          <div className="aq-badge aq-badge-red" style={{ alignSelf: 'flex-start', textTransform: 'none', padding: '6px 12px' }}>
            {error}
          </div>
        )}

        {/* Learning Goal */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.86rem', fontWeight: 700, color: 'var(--aq-text-secondary)' }}>
            <Target size={15} color="var(--aq-purple-light)" /> Learning Goal
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {GOALS.map((g) => {
              const selected = goal === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGoal(g.id)}
                  className="aq-card"
                  style={{
                    padding: '12px 14px',
                    textAlign: 'left',
                    borderColor: selected ? 'var(--aq-cyan)' : undefined,
                    background: selected ? 'rgba(40, 199, 217, 0.1)' : 'var(--aq-bg-elevated)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{g.id}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--aq-text-muted)', marginTop: 2 }}>{g.subtitle}</div>
                  </div>
                  {selected && <CheckCircle2 size={18} color="var(--aq-cyan)" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skill Level */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.86rem', fontWeight: 700, color: 'var(--aq-text-secondary)' }}>
            <TrendingUp size={15} color="var(--aq-green)" /> Current Skill Level
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
            {LEVELS.map((lv) => (
              <button
                key={lv}
                type="button"
                className={level === lv ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-secondary aq-btn-sm'}
                onClick={() => setLevel(lv)}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>

        {/* Daily Learning Time */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.86rem', fontWeight: 700, color: 'var(--aq-text-secondary)' }}>
            <Clock size={15} color="var(--aq-gold)" /> Daily Learning Time
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
            {DAILY_TIMES.map((t) => (
              <button
                key={t.minutes}
                type="button"
                className={dailyMinutes === t.minutes ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-secondary aq-btn-sm'}
                onClick={() => setDailyMinutes(t.minutes)}
                style={{ flexDirection: 'column', gap: 2, padding: '10px 8px' }}
              >
                <span style={{ fontWeight: 700 }}>{t.label}</span>
                <span style={{ fontSize: '0.7rem', opacity: 0.85 }}>{t.tag}</span>
              </button>
            ))}
          </div>
        </div>

        <button type="submit" className="aq-btn-primary" disabled={saving} style={{ padding: '13px 20px' }}>
          {saving ? 'Saving Preferences...' : 'Start Learning'} <ArrowRight size={16} />
        </button>
      </form>
    </div>
  );
}
