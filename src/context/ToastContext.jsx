import { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, Info, Sparkles, X } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((title, message = '', variant = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-3), { id, title, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          style={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            zIndex: 90,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            maxWidth: 360,
            width: 'calc(100vw - 32px)',
          }}
        >
          {toasts.map((t) => {
            const color =
              t.variant === 'gold'
                ? 'var(--aq-gold)'
                : t.variant === 'info'
                  ? 'var(--aq-cyan)'
                  : 'var(--aq-green)';
            return (
              <div
                key={t.id}
                className="aq-card"
                style={{
                  padding: '12px 14px',
                  borderColor: color,
                  boxShadow: 'var(--aq-shadow-lg)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                }}
              >
                {t.variant === 'gold' ? (
                  <Sparkles size={18} color={color} style={{ flexShrink: 0, marginTop: 2 }} />
                ) : t.variant === 'info' ? (
                  <Info size={18} color={color} style={{ flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <CheckCircle2 size={18} color={color} style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color }}>{t.title}</div>
                  {t.message && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--aq-text-secondary)', marginTop: 2 }}>
                      {t.message}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  className="aq-btn-ghost"
                  aria-label="Dismiss notification"
                  onClick={() => dismissToast(t.id)}
                  style={{ padding: 2 }}
                >
                  <X size={14} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return { showToast: () => {}, dismissToast: () => {} };
  }
  return ctx;
}
