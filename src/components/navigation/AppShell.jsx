import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Bot,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Flame,
  HelpCircle,
  Home as HomeIcon,
  LogOut,
  Map,
  Menu,
  Moon,
  Puzzle,
  Sun,
  Target,
  User,
  X,
  Zap,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: HomeIcon, end: true },
  { to: '/quest-map', label: 'Quest Map', icon: Map },
  { to: '/daily-quest', label: 'Daily Quest', icon: Target },
  { to: '/quiz-hub', label: 'Quizzes', icon: HelpCircle },
  { to: '/visualizer', label: 'Visualizer', icon: Cpu },
  { to: '/puzzles', label: 'Puzzles', icon: Puzzle },
  { to: '/ai-ally', label: 'AI Ally', icon: Bot },
  { to: '/profile', label: 'Profile', icon: User },
];

const MOBILE_BOTTOM_ITEMS = [
  { to: '/', label: 'Home', icon: HomeIcon, end: true },
  { to: '/quest-map', label: 'Map', icon: Map },
  { to: '/quiz-hub', label: 'Quizzes', icon: HelpCircle },
  { to: '/visualizer', label: 'Viz Lab', icon: Cpu },
  { to: '/ai-ally', label: 'AI Ally', icon: Bot },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function AppShell() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [themeMode, setThemeMode] = useState(() => localStorage.getItem('algoquest_theme_mode') || 'dark');

  useEffect(() => {
    setMobileDrawerOpen(false);
  }, [location.pathname]);

  const toggleTheme = () => {
    const next = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(next);
    localStorage.setItem('algoquest_theme_mode', next);
    document.documentElement.setAttribute('data-theme', next);
  };

  const handleLogout = async () => {
    setConfirmLogout(false);
    setMobileDrawerOpen(false);
    await logout();
    navigate('/login', { replace: true });
  };

  const streakCount = user?.streak ?? user?.streak_days ?? 0;
  const xpCount = user?.xp ?? 0;
  const displayName = user?.name || 'Explorer';
  const initials = displayName
    .trim()
    .split(/\s+/)
    .map((p) => p[0]?.toUpperCase() || '')
    .slice(0, 2)
    .join('') || 'AQ';

  const renderNavLinks = (isCollapsed = false, onNavigate = undefined) => (
    <nav aria-label="Main navigation" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onNavigate}
          title={isCollapsed ? label : undefined}
          className="aq-sidebar-link"
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            justifyContent: isCollapsed ? 'center' : 'flex-start',
            gap: 11,
            padding: isCollapsed ? '10px' : '10px 12px',
            borderRadius: 'var(--aq-radius-md)',
            fontSize: '0.88rem',
            fontWeight: isActive ? 700 : 500,
            color: isActive ? '#ffffff' : 'var(--aq-text-secondary)',
            background: isActive
              ? 'linear-gradient(135deg, var(--aq-purple), #6042E5)'
              : 'transparent',
            boxShadow: isActive ? '0 4px 14px rgba(118, 87, 246, 0.32)' : 'none',
            border: isActive ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid transparent',
            transition: 'all 0.18s ease',
            whiteSpace: 'nowrap',
          })}
        >
          <Icon size={18} style={{ flexShrink: 0 }} />
          {!isCollapsed && <span className="aq-sidebar-hide-tablet">{label}</span>}
        </NavLink>
      ))}
    </nav>
  );

  return (
    <div className="aq-shell">
      {/* Persistent Desktop / Tablet Left Sidebar */}
      <aside className={`aq-sidebar ${collapsed ? 'is-collapsed' : ''}`}>
        {/* Top Brand + Nav */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'space-between',
            gap: 8,
            padding: '2px 4px',
          }}>
            <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: 'linear-gradient(135deg, var(--aq-purple), var(--aq-cyan))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(118, 87, 246, 0.32)',
              }}>
                <Code2 size={18} color="#fff" />
              </div>
              {!collapsed && (
                <div className="aq-sidebar-hide-tablet" style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 800, fontSize: '1.05rem', letterSpacing: '-0.025em', lineHeight: 1.1 }}>AlgoQuest</div>
                  <div style={{ fontSize: '0.66rem', color: 'var(--aq-cyan)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    DSA LAB
                  </div>
                </div>
              )}
            </NavLink>

            <button
              type="button"
              className="aq-btn-ghost aq-sidebar-hide-tablet"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              onClick={() => setCollapsed((c) => !c)}
              style={{ padding: 6, borderRadius: 8 }}
            >
              {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
          </div>

          {collapsed && (
            <button
              type="button"
              className="aq-btn-ghost"
              aria-label="Expand sidebar"
              onClick={() => setCollapsed(false)}
              style={{ padding: 6, borderRadius: 8, alignSelf: 'center' }}
            >
              <ChevronRight size={16} />
            </button>
          )}

          {renderNavLinks(collapsed)}
        </div>

        {/* Bottom User Summary, Theme Toggle & Logout */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, borderTop: '1px solid var(--aq-border)', paddingTop: 14 }}>
          {!collapsed && (
            <div className="aq-sidebar-hide-tablet" style={{
              background: 'var(--aq-bg-elevated)',
              border: '1px solid var(--aq-border)',
              borderRadius: 'var(--aq-radius-md)',
              padding: '10px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: '50%', flexShrink: 0,
                  background: 'linear-gradient(135deg, var(--aq-purple), var(--aq-cyan))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.8rem', fontWeight: 800, color: '#fff',
                }}>
                  {initials}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.86rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {displayName}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--aq-text-muted)' }}>
                    Level {user?.level ?? 1}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span className="aq-badge aq-badge-cyan" style={{ fontSize: '0.68rem', padding: '3px 8px' }}>
                  <Zap size={11} /> {xpCount} XP
                </span>
                <span className="aq-badge aq-badge-gold" style={{ fontSize: '0.68rem', padding: '3px 8px' }}>
                  <Flame size={11} /> {streakCount}d
                </span>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: collapsed ? 'column' : 'row', gap: 6 }}>
            <button
              type="button"
              className="aq-btn-secondary aq-btn-sm"
              onClick={toggleTheme}
              title={themeMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              style={{ flex: 1, justifyContent: 'center', padding: collapsed ? '9px' : '8px 10px' }}
            >
              {themeMode === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              {!collapsed && <span className="aq-sidebar-hide-tablet">{themeMode === 'dark' ? 'Light' : 'Dark'}</span>}
            </button>
            <button
              type="button"
              className="aq-btn-secondary aq-btn-sm"
              onClick={() => setConfirmLogout(true)}
              title="Sign out"
              style={{ flex: 1, justifyContent: 'center', padding: collapsed ? '9px' : '8px 10px' }}
            >
              <LogOut size={15} />
              {!collapsed && <span className="aq-sidebar-hide-tablet">Logout</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="aq-main">
        {/* Compact Mobile Top Bar */}
        <header className="aq-mobile-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="aq-btn-secondary aq-btn-sm"
              aria-label="Open navigation menu"
              onClick={() => setMobileDrawerOpen(true)}
              style={{ padding: '7px 9px' }}
            >
              <Menu size={18} />
            </button>
            <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 30, height: 30, borderRadius: 8,
                background: 'linear-gradient(135deg, var(--aq-purple), var(--aq-cyan))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Code2 size={15} color="#fff" />
              </div>
              <span style={{ fontWeight: 800, fontSize: '0.98rem' }}>AlgoQuest</span>
            </NavLink>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className="aq-badge aq-badge-cyan" style={{ fontSize: '0.68rem', padding: '3px 8px' }}>
              <Zap size={11} /> {xpCount}
            </span>
            <span className="aq-badge aq-badge-gold" style={{ fontSize: '0.68rem', padding: '3px 8px' }}>
              <Flame size={11} /> {streakCount}d
            </span>
          </div>
        </header>

        <main style={{ flex: 1, minWidth: 0 }}>
          <Outlet />
        </main>
      </div>

      {/* Mobile Slide-Out Navigation Drawer */}
      {mobileDrawerOpen && (
        <div
          className="aq-modal-backdrop"
          style={{ justifyContent: 'flex-start', padding: 0, zIndex: 70 }}
          onClick={() => setMobileDrawerOpen(false)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 268,
              height: '100%',
              background: 'var(--aq-surface)',
              borderRight: '1px solid var(--aq-border-strong)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: 18,
              boxShadow: 'var(--aq-shadow-lg)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 34, height: 34, borderRadius: 9,
                    background: 'linear-gradient(135deg, var(--aq-purple), var(--aq-cyan))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Code2 size={17} color="#fff" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '1rem' }}>AlgoQuest</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--aq-cyan)', fontWeight: 700, letterSpacing: '0.08em' }}>DSA LAB</div>
                  </div>
                </div>
                <button
                  type="button"
                  className="aq-btn-ghost"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileDrawerOpen(false)}
                  style={{ padding: 6 }}
                >
                  <X size={18} />
                </button>
              </div>

              {renderNavLinks(false, () => setMobileDrawerOpen(false))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, borderTop: '1px solid var(--aq-border)', paddingTop: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--aq-purple), var(--aq-cyan))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.8rem', fontWeight: 800, color: '#fff',
                }}>
                  {initials}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{displayName}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--aq-text-muted)' }}>
                    {xpCount} XP • {streakCount}d streak
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="aq-btn-secondary aq-btn-sm" style={{ flex: 1 }} onClick={toggleTheme}>
                  {themeMode === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
                  {themeMode === 'dark' ? 'Light' : 'Dark'}
                </button>
                <button type="button" className="aq-btn-secondary aq-btn-sm" style={{ flex: 1 }} onClick={() => setConfirmLogout(true)}>
                  <LogOut size={14} /> Logout
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {confirmLogout && (
        <div className="aq-modal-backdrop" onClick={() => setConfirmLogout(false)}>
          <div className="aq-modal" onClick={(e) => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: 'rgba(240, 82, 82, 0.12)', border: '1px solid rgba(240, 82, 82, 0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--aq-red)',
              }}>
                <LogOut size={18} />
              </div>
              <h2 style={{ fontSize: '1.12rem', fontWeight: 700 }}>Sign out of AlgoQuest?</h2>
            </div>
            <p style={{ color: 'var(--aq-text-secondary)', fontSize: '0.9rem', lineHeight: 1.55 }}>
              Your XP, streak, completed lessons, and quiz attempts remain safely saved in your account.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button className="aq-btn-secondary" onClick={() => setConfirmLogout(false)}>Cancel</button>
              <button className="aq-btn-primary" onClick={handleLogout}>Yes, Logout</button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Floating Pill Bottom Navigation */}
      <nav className="aq-mobile-nav" aria-label="Mobile quick navigation" style={{
        position: 'fixed', bottom: 12, left: '50%', transform: 'translateX(-50%)', zIndex: 50,
        alignItems: 'center', gap: 2,
        background: 'var(--aq-header-bg)', backdropFilter: 'blur(18px)',
        border: '1px solid var(--aq-border-strong)', borderRadius: 999, padding: '5px 8px',
        boxShadow: 'var(--aq-shadow-lg)', maxWidth: '96vw', overflowX: 'auto',
      }}>
        {MOBILE_BOTTOM_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            style={({ isActive }) => ({
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
              padding: '5px 10px', borderRadius: 999, fontSize: '0.66rem', fontWeight: 600,
              color: isActive ? '#fff' : 'var(--aq-text-muted)',
              background: isActive ? 'linear-gradient(135deg, var(--aq-purple), #6042E5)' : 'transparent',
              whiteSpace: 'nowrap',
            })}
          >
            <Icon size={16} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <style>{`
        .aq-sidebar-link:hover {
          background: rgba(118, 87, 246, 0.12) !important;
          color: var(--aq-text-primary) !important;
        }
      `}</style>
    </div>
  );
}
