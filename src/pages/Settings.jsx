import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Bell,
  Code2,
  Eye,
  Info,
  Palette,
  RotateCcw,
  Shield,
  Sliders,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { DEFAULT_WEB_SETTINGS, getWebSettings, saveWebSettings } from '../utils/webSettings';

const TABS = [
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'learning', label: 'Learning', icon: Code2 },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'accessibility', label: 'Accessibility', icon: Eye },
  { id: 'privacy', label: 'Privacy & Data', icon: Shield },
  { id: 'about', label: 'About', icon: Info },
];

export default function Settings() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('appearance');
  const [settings, setSettings] = useState(() => getWebSettings());

  const update = (partial, toastTitle = 'Settings saved') => {
    const next = saveWebSettings(partial);
    setSettings(next);
    showToast(toastTitle, '', 'info');
  };

  const handleResetDefaults = () => {
    const next = saveWebSettings(DEFAULT_WEB_SETTINGS);
    setSettings(next);
    showToast('Settings reset to defaults', '', 'info');
  };

  return (
    <div className="aq-page" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="aq-btn-secondary aq-btn-sm" onClick={() => navigate('/profile')}>
            <ArrowLeft size={15} /> Profile
          </button>
          <div>
            <h1 className="aq-title" style={{ fontSize: '1.55rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sliders size={20} color="var(--aq-cyan)" /> Settings
            </h1>
            <p className="aq-subtitle" style={{ fontSize: '0.86rem' }}>
              Customize appearance, visualizer defaults, notifications, and accessibility.
            </p>
          </div>
        </div>

        <button className="aq-btn-secondary aq-btn-sm" onClick={handleResetDefaults}>
          <RotateCcw size={14} /> Reset Defaults
        </button>
      </div>

      {/* Sub-page Tabs */}
      <div style={{
        display: 'inline-flex', gap: 6, flexWrap: 'wrap', alignSelf: 'flex-start',
        background: 'var(--aq-surface)', border: '1px solid var(--aq-border)',
        borderRadius: 'var(--aq-radius-md)', padding: 5,
      }}>
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={activeTab === id ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-ghost aq-btn-sm'}
            onClick={() => setActiveTab(id)}
          >
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>

      {activeTab === 'appearance' && (
        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 8 }}>Theme Mode</h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[
                { key: 'dark', label: 'Futuristic Dark' },
                { key: 'light', label: 'Light Mode' },
                { key: 'system', label: 'System Default' },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  className={settings.themeMode === opt.key ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-secondary aq-btn-sm'}
                  onClick={() => update({ themeMode: opt.key }, `Theme set to ${opt.label}`)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--aq-border)', paddingTop: 14 }}>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 8 }}>Code Syntax Scheme</h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['Neon Synth', 'Dracula Dusk', 'Cyber Solarized'].map((scheme) => (
                <button
                  key={scheme}
                  type="button"
                  className={settings.syntaxScheme === scheme ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-secondary aq-btn-sm'}
                  onClick={() => update({ syntaxScheme: scheme }, `Syntax scheme: ${scheme}`)}
                >
                  {scheme}
                </button>
              ))}
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--aq-border)', paddingTop: 14 }}>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 8 }}>Code Editor Font</h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['JetBrains Mono', 'Fira Code', 'Roboto Mono'].map((font) => (
                <button
                  key={font}
                  type="button"
                  className={settings.editorFont === font ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-secondary aq-btn-sm'}
                  onClick={() => update({ editorFont: font }, `Editor font: ${font}`)}
                >
                  {font}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'learning' && (
        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 8 }}>Default Code Language</h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['Kotlin', 'Python', 'Java'].map((lang) => (
                <button
                  key={lang}
                  type="button"
                  className={settings.defaultLanguage === lang ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-secondary aq-btn-sm'}
                  onClick={() => update({ defaultLanguage: lang }, `Default language: ${lang}`)}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--aq-border)', paddingTop: 14 }}>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 8 }}>Default Visualizer Playback Speed</h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[
                { idx: 0, label: '0.5x' },
                { idx: 1, label: '1x (Normal)' },
                { idx: 2, label: '1.5x' },
                { idx: 3, label: '2x (Fast)' },
              ].map((sp) => (
                <button
                  key={sp.idx}
                  type="button"
                  className={settings.defaultSpeedIdx === sp.idx ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-secondary aq-btn-sm'}
                  onClick={() => update({ defaultSpeedIdx: sp.idx }, `Default speed: ${sp.label}`)}
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>In-App Notifications</h2>
          <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, cursor: 'pointer' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>Achievement & Lesson Completion Toasts</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--aq-text-muted)' }}>Show celebratory toast notifications when completing lessons or earning XP.</div>
            </div>
            <input
              type="checkbox"
              checked={settings.achievementToasts}
              onChange={(e) => update({ achievementToasts: e.target.checked })}
            />
          </label>
          <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, cursor: 'pointer', borderTop: '1px solid var(--aq-border)', paddingTop: 12 }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>Quiz Result Toasts</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--aq-text-muted)' }}>Show instant score & XP summary toasts when submitting quizzes.</div>
            </div>
            <input
              type="checkbox"
              checked={settings.quizToasts}
              onChange={(e) => update({ quizToasts: e.target.checked })}
            />
          </label>
        </div>
      )}

      {activeTab === 'accessibility' && (
        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Accessibility Preferences</h2>
          <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, cursor: 'pointer' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>Reduce Animations</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--aq-text-muted)' }}>Minimize transitions and motion effects across the interface.</div>
            </div>
            <input
              type="checkbox"
              checked={settings.reduceAnimations}
              onChange={(e) => update({ reduceAnimations: e.target.checked })}
            />
          </label>
          <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, cursor: 'pointer', borderTop: '1px solid var(--aq-border)', paddingTop: 12 }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>High Contrast Borders</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--aq-text-muted)' }}>Increase card and control border contrast for better legibility.</div>
            </div>
            <input
              type="checkbox"
              checked={settings.highContrast}
              onChange={(e) => update({ highContrast: e.target.checked })}
            />
          </label>
        </div>
      )}

      {activeTab === 'privacy' && (
        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Session & Local Data</h2>
          <div style={{ fontSize: '0.88rem', color: 'var(--aq-text-secondary)' }}>
            Signed in as <strong>{user?.name || 'Explorer'}</strong> ({user?.email || 'active session'}).
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--aq-text-muted)', lineHeight: 1.55 }}>
            Your XP, completed lessons, quiz attempts, and AI chat sessions are securely stored in the centralized AlgoQuest MySQL database.
          </p>
        </div>
      )}

      {activeTab === 'about' && (
        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>About AlgoQuest Web</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--aq-text-secondary)', lineHeight: 1.6 }}>
            AlgoQuest Web brings the full Android DSA learning experience to desktop and mobile browsers: 65 interactive visualization scenarios, 65 authored theory lessons, 20-topic quizzes, curated study resources, and Qwen3:4b AI Ally tutoring.
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className="aq-badge aq-badge-cyan">React 19 + Vite</span>
            <span className="aq-badge aq-badge-purple">65 DSA Scenarios</span>
            <span className="aq-badge aq-badge-green">Qwen3:4b AI</span>
          </div>
        </div>
      )}
    </div>
  );
}
