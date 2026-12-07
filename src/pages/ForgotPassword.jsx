import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Code2, Loader2 } from 'lucide-react';
import { authService } from '../services/authService';

export default function ForgotPassword() {
  const [step, setStep] = useState('request'); // 'request' | 'reset' | 'done'
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [info, setInfo] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleRequestLink = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setSubmitting(true);
    try {
      const data = await authService.forgotPassword(trimmed);
      if (data?.reset_token) setToken(data.reset_token);
      setInfo(data?.message || 'Reset instructions sent. Enter your reset token and new password below.');
      setStep('reset');
    } catch (err) {
      setError(err.message || 'Unable to process password reset request.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    if (!token.trim()) {
      setError('Please enter the reset token.');
      return;
    }
    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setSubmitting(true);
    try {
      await authService.resetPassword(token.trim(), newPassword);
      setStep('done');
    } catch (err) {
      setError(err.message || 'Failed to reset password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div className="aq-card" style={{ width: '100%', maxWidth: 440, padding: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: 'linear-gradient(135deg, var(--aq-purple-light), var(--aq-purple))',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Code2 size={22} color="#fff" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.35rem', fontWeight: 700 }}>Reset Password</h1>
            <p style={{ color: 'var(--aq-text-muted)', fontSize: '0.84rem' }}>Recover access to your AlgoQuest account</p>
          </div>
        </div>

        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.14)', border: '1px solid rgba(239, 68, 68, 0.4)',
            color: '#fca5a5', borderRadius: 10, padding: '10px 14px', fontSize: '0.88rem', marginBottom: 14
          }}>
            {error}
          </div>
        )}
        {info && (
          <div style={{
            background: 'rgba(0, 210, 255, 0.12)', border: '1px solid rgba(0, 210, 255, 0.35)',
            color: 'var(--aq-cyan)', borderRadius: 10, padding: '10px 14px', fontSize: '0.86rem', marginBottom: 14
          }}>
            {info}
          </div>
        )}

        {step === 'request' && (
          <form onSubmit={handleRequestLink} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--aq-text-secondary)', marginBottom: 6 }}>
                Account Email Address
              </label>
              <input
                type="email"
                className="aq-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="aq-btn-primary" disabled={submitting}>
              {submitting ? <><Loader2 size={16} /> Sending...</> : 'Send Reset Token'}
            </button>
          </form>
        )}

        {step === 'reset' && (
          <form onSubmit={handleResetPassword} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--aq-text-secondary)', marginBottom: 6 }}>
                Reset Token
              </label>
              <input
                className="aq-input"
                placeholder="Paste reset token"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                required
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--aq-text-secondary)', marginBottom: 6 }}>
                New Password
              </label>
              <input
                type="password"
                className="aq-input"
                placeholder="At least 6 characters"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--aq-text-secondary)', marginBottom: 6 }}>
                Confirm New Password
              </label>
              <input
                type="password"
                className="aq-input"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="aq-btn-primary" disabled={submitting}>
              {submitting ? <><Loader2 size={16} /> Updating...</> : 'Update Password'}
            </button>
          </form>
        )}

        {step === 'done' && (
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: '10px 0' }}>
            <CheckCircle2 size={38} color="var(--aq-green)" />
            <p style={{ color: 'var(--aq-text-secondary)', fontSize: '0.92rem' }}>
              Your password has been updated. You can now sign in with your new password.
            </p>
            <Link to="/login" className="aq-btn-primary">Go to Sign In</Link>
          </div>
        )}

        <p style={{ marginTop: 18, textAlign: 'center', fontSize: '0.88rem' }}>
          <Link to="/login" style={{ color: 'var(--aq-cyan)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <ArrowLeft size={14} /> Back to Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
