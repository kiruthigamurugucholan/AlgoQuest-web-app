import { AlertCircle, Inbox, Loader2, RefreshCw } from 'lucide-react';

export function LoadingState({ message = 'Loading...' }) {
  return (
    <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 32 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
        <Loader2 size={20} className="aq-spin" style={{ color: 'var(--aq-cyan)' }} />
        <span style={{ color: 'var(--aq-text-secondary)', fontSize: '0.94rem', fontWeight: 500 }}>{message}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12 }}>
        <div className="aq-skeleton" style={{ height: 56 }} />
        <div className="aq-skeleton" style={{ height: 56 }} />
        <div className="aq-skeleton" style={{ height: 56 }} />
      </div>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="aq-card" style={{
      borderColor: 'rgba(240, 82, 82, 0.35)',
      background: 'linear-gradient(135deg, rgba(240, 82, 82, 0.08), var(--aq-surface))',
      display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--aq-red)' }}>
        <AlertCircle size={20} />
        <strong style={{ fontSize: '0.98rem' }}>Connection / Request Error</strong>
      </div>
      <p style={{ color: 'var(--aq-text-secondary)', fontSize: '0.9rem', lineHeight: 1.55 }}>{message}</p>
      {onRetry && (
        <button className="aq-btn-secondary aq-btn-sm" onClick={onRetry}>
          <RefreshCw size={14} /> Try Again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title = 'Nothing here yet', description = '' }) {
  return (
    <div className="aq-card" style={{ textAlign: 'center', padding: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div style={{
        width: 48, height: 48, borderRadius: 14, background: 'var(--aq-bg-elevated)',
        border: '1px solid var(--aq-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 4
      }}>
        <Inbox size={22} style={{ color: 'var(--aq-text-muted)' }} />
      </div>
      <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{title}</h3>
      {description && <p style={{ color: 'var(--aq-text-muted)', fontSize: '0.88rem', maxWidth: 420 }}>{description}</p>}
    </div>
  );
}
