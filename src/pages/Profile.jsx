import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, CheckCircle2, Flame, Lock, Palette, Save, Sliders, User as UserIcon, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getWebSettings } from '../utils/webSettings';
import { profileService } from '../services/profileService';
import { ErrorState, LoadingState } from '../components/common/StateFeedback';

export default function Profile() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const { showToast } = useToast();
  const [profile, setProfile] = useState(null);
  const [nameInput, setNameInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [error, setError] = useState('');
  const [themeMode, setThemeMode] = useState(() => localStorage.getItem('algoquest_theme_mode') || 'dark');

  const handleThemeChange = (mode) => {
    setThemeMode(mode);
    localStorage.setItem('algoquest_theme_mode', mode);
    document.documentElement.setAttribute('data-theme', mode);
  };

  const loadProfile = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await profileService.getProfile();
      const userObj = data?.user || data;
      setProfile(data);
      setNameInput(userObj?.name || '');

      if (getWebSettings().achievementToasts && Array.isArray(data?.achievements)) {
        const uid = userObj?.id || userObj?.email || 'guest';
        const key = `algoquest_notified_ach_${uid}`;
        let notified = [];
        try {
          notified = JSON.parse(localStorage.getItem(key) || '[]');
        } catch {
          notified = [];
        }
        const newlyUnlocked = data.achievements.filter(
          (a) => a.is_unlocked && a.code && !notified.includes(a.code)
        );
        if (newlyUnlocked.length > 0) {
          newlyUnlocked.forEach((a) => {
            showToast(`Achievement Unlocked: ${a.title}`, a.description || `+${a.xp_reward ?? 0} XP`, 'gold');
          });
          localStorage.setItem(key, JSON.stringify([...notified, ...newlyUnlocked.map((a) => a.code)]));
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to load profile.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    if (nameInput.trim().length < 2) {
      setError('Display name must be at least 2 characters.');
      setStatusMsg('');
      return;
    }
    setSaving(true);
    setStatusMsg('');
    setError('');
    try {
      const updated = await profileService.updateProfile({ name: nameInput.trim() });
      const userObj = updated?.user || updated;
      setProfile((prev) => ({ ...prev, user: { ...(prev?.user || {}), ...userObj, name: userObj?.name || nameInput.trim() } }));
      setUser((prev) => ({ ...prev, name: userObj?.name || nameInput.trim() }));
      setStatusMsg('Profile updated successfully.');
    } catch (err) {
      setError(err.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="aq-page">
        <LoadingState message="Loading your profile..." />
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="aq-page">
        <ErrorState message={error} onRetry={loadProfile} />
      </div>
    );
  }

  const userObj = profile?.user || profile || {};
  const streak = userObj.streak ?? userObj.streak_days ?? 0;
  const completedLessons = profile?.completed_lessons_count ?? userObj.completed_lessons ?? userObj.solved_lessons ?? 0;
  const achievements = profile?.achievements || [];
  const skills = profile?.skills || profile?.skill_mastery || [];

  return (
    <div className="aq-page" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Profile Header */}
      <div className="aq-card aq-card-featured" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 18, padding: 24 }}>
        <div style={{
          width: 68, height: 68, borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--aq-purple), var(--aq-cyan))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.35rem', fontWeight: 800, color: '#fff',
          boxShadow: '0 8px 24px rgba(118, 87, 246, 0.35)'
        }}>
          {userObj.initials || <UserIcon size={28} color="#fff" />}
        </div>
        <div style={{ flex: 1, minWidth: 200 }}>
          <h1 className="aq-title" style={{ fontSize: '1.6rem' }}>{userObj.name || 'AlgoQuest Learner'}</h1>
          <p className="aq-subtitle" style={{ fontSize: '0.88rem', marginTop: 2 }}>
            {userObj.email || ''}{userObj.joined ? ` • ${userObj.joined}` : ''}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <span className="aq-badge aq-badge-purple">Level {userObj.level ?? 1}</span>
          {userObj.percentile && <span className="aq-badge aq-badge-gold">{userObj.percentile}</span>}
          <button type="button" className="aq-btn-secondary aq-btn-sm" onClick={() => navigate('/settings')}>
            <Sliders size={14} /> Settings
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="aq-grid-3">
        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--aq-text-secondary)', fontSize: '0.84rem', fontWeight: 600 }}>
            <span>Total XP</span>
            <Zap size={17} color="var(--aq-cyan)" />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{userObj.xp ?? 0} XP</div>
        </div>
        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--aq-text-secondary)', fontSize: '0.84rem', fontWeight: 600 }}>
            <span>Streak</span>
            <Flame size={17} color="var(--aq-gold)" />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: streak > 0 ? 'var(--aq-gold)' : 'var(--aq-text-primary)' }}>
            {streak} {streak === 1 ? 'Day' : 'Days'}
          </div>
        </div>
        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--aq-text-secondary)', fontSize: '0.84rem', fontWeight: 600 }}>
            <span>Completed Lessons</span>
            <CheckCircle2 size={17} color="var(--aq-green)" />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>
            {completedLessons}
          </div>
        </div>
      </div>

      <div className="aq-grid-2" style={{ alignItems: 'start' }}>
        {/* Account & Theme Settings */}
        <form className="aq-card" onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Profile & Theme Settings</h2>
          {statusMsg && <div className="aq-badge aq-badge-green" style={{ alignSelf: 'flex-start', textTransform: 'none', fontSize: '0.84rem', padding: '6px 12px' }}>{statusMsg}</div>}
          {error && <div className="aq-badge aq-badge-red" style={{ alignSelf: 'flex-start', textTransform: 'none', fontSize: '0.84rem', padding: '6px 12px' }}>{error}</div>}
          <div>
            <label style={{ display: 'block', fontSize: '0.84rem', color: 'var(--aq-text-secondary)', fontWeight: 600, marginBottom: 6 }}>
              Display Name
            </label>
            <input
              className="aq-input"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="aq-btn-primary" disabled={saving}>
            <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
          </button>

          <div style={{ borderTop: '1px solid var(--aq-border)', paddingTop: 14, marginTop: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.84rem', color: 'var(--aq-text-secondary)', fontWeight: 600, marginBottom: 10 }}>
              <Palette size={15} color="var(--aq-purple-light)" /> Theme Preference
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={themeMode === 'dark' ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-secondary aq-btn-sm'}
                onClick={() => handleThemeChange('dark')}
              >
                Futuristic Dark
              </button>
              <button
                type="button"
                className={themeMode === 'light' ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-secondary aq-btn-sm'}
                onClick={() => handleThemeChange('light')}
              >
                Light Mode
              </button>
            </div>
          </div>
        </form>

        {/* Skill Mastery */}
        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={18} color="var(--aq-cyan)" /> Skill Mastery
          </h2>
          {skills.length === 0 ? (
            <p style={{ color: 'var(--aq-text-muted)', fontSize: '0.9rem' }}>
              Complete lessons and visualizations to build skill mastery.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {skills.map((s, i) => {
                const label = s.title || s.name || s.topic || 'DSA Skill';
                const rawPct = String(s.percent ?? s.mastery ?? 0).replace('%', '');
                const pct = Math.min(100, Math.max(0, Number(rawPct) || 0));
                return (
                  <div key={`skill-${i}`} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 600 }}>
                      <span>{label}</span>
                      <span style={{ color: 'var(--aq-cyan)' }}>{pct}%</span>
                    </div>
                    <div className="aq-progress-track" style={{ height: 7 }}>
                      <div className="aq-progress-fill" style={{ width: `${Math.max(2, pct)}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Achievements */}
      <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Award size={18} color="var(--aq-gold)" /> Achievements
        </h2>
        {achievements.length === 0 ? (
          <p style={{ color: 'var(--aq-text-muted)', fontSize: '0.9rem' }}>
            Complete lessons, quizzes, and streaks to unlock achievements.
          </p>
        ) : (
          <div className="aq-grid-3">
            {achievements.map((a, i) => {
              const unlocked = Boolean(a.is_unlocked);
              return (
                <div
                  key={a.id || i}
                  style={{
                    padding: 14,
                    borderRadius: 'var(--aq-radius-md)',
                    background: unlocked ? 'rgba(255, 184, 77, 0.08)' : 'var(--aq-bg-elevated)',
                    border: `1px solid ${unlocked ? 'rgba(255, 184, 77, 0.35)' : 'var(--aq-border)'}`,
                    opacity: unlocked ? 1 : 0.65,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.25rem' }}>{a.icon_emoji || '🏆'}</span>
                    <span className={`aq-badge ${unlocked ? 'aq-badge-gold' : 'aq-badge-neutral'}`}>
                      {unlocked ? 'Unlocked' : <><Lock size={10} /> Locked</>}
                    </span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{a.title || a.name || a}</div>
                  {a.description && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--aq-text-secondary)' }}>{a.description}</div>
                  )}
                  {a.xp_reward > 0 && (
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: unlocked ? 'var(--aq-gold)' : 'var(--aq-text-muted)', marginTop: 2 }}>
                      +{a.xp_reward} XP
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
