import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Bot, Code2, Cpu, Sparkles } from 'lucide-react';

const SLIDES = [
  {
    badge: 'Step 1 of 3',
    title: 'Master Algorithms Visually',
    description:
      'Build real algorithmic intuition through structured chapters, 65 interactive topics, and guided Daily Quests.',
    icon: Code2,
    accent: 'var(--aq-purple-light)',
  },
  {
    badge: 'Step 2 of 3',
    title: 'Visualize Every Step',
    description:
      'Step forward and backward through 65 DSA scenarios—arrays, trees, graphs, dynamic programming, and more.',
    icon: Cpu,
    accent: 'var(--aq-cyan)',
  },
  {
    badge: 'Step 3 of 3',
    title: 'Learn With Your AI Ally',
    description:
      'Get instant, context-aware explanations for any algorithm step or code line from your local Qwen3:4b AI tutor.',
    icon: Bot,
    accent: 'var(--aq-green)',
  },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const current = SLIDES[step];
  const Icon = current.icon;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div className="aq-card aq-card-featured" style={{ maxWidth: 480, width: '100%', padding: 28, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="aq-badge aq-badge-purple">
            <Sparkles size={12} /> {current.badge}
          </span>
          <button type="button" className="aq-btn-ghost aq-btn-sm" onClick={() => navigate('/login')}>
            Skip
          </button>
        </div>

        <div style={{
          width: 68, height: 68, borderRadius: 18,
          background: 'var(--aq-bg-elevated)', border: '1px solid var(--aq-border-strong)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: current.accent,
        }}>
          <Icon size={32} />
        </div>

        <div>
          <h1 className="aq-title" style={{ fontSize: '1.6rem', marginBottom: 8 }}>{current.title}</h1>
          <p className="aq-subtitle">{current.description}</p>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          {SLIDES.map((_, idx) => (
            <div
              key={idx}
              style={{
                height: 6,
                flex: idx === step ? 2 : 1,
                borderRadius: 999,
                background: idx === step ? 'var(--aq-cyan)' : 'var(--aq-bg-elevated)',
                transition: 'all 0.25s ease',
              }}
            />
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'space-between', flexWrap: 'wrap' }}>
          {step < SLIDES.length - 1 ? (
            <button type="button" className="aq-btn-primary" style={{ flex: 1 }} onClick={() => setStep((s) => s + 1)}>
              Next <ArrowRight size={16} />
            </button>
          ) : (
            <button type="button" className="aq-btn-primary" style={{ flex: 1 }} onClick={() => navigate('/register')}>
              Get Started <ArrowRight size={16} />
            </button>
          )}
          <button type="button" className="aq-btn-secondary" onClick={() => navigate('/login')}>
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
