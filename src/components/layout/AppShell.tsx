import { useEffect, useState, type ReactNode } from 'react';
import { developerProfile } from '../../data/profile';
import type { NavGroup } from '../../data/types';
import type { Theme } from '../../hooks/useTheme';

interface AppShellProps {
  navGroups: NavGroup[];
  activeId: string;
  onSelectNav: (id: string) => void;
  theme: Theme;
  onToggleTheme: () => void;
  completedCount: number;
  headerCenter?: ReactNode;
  children: ReactNode;
}

export function AppShell({
  navGroups,
  activeId,
  onSelectNav,
  theme,
  onToggleTheme,
  completedCount,
  headerCenter,
  children,
}: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setScrollPct(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: string) => {
    onSelectNav(id);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-left">
          <button
            type="button"
            className="icon-btn menu-toggle"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
          <a
            href="#home"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
          >
            <span className="brand-badge">{developerProfile.initials}</span>
            <span>{developerProfile.name}</span>
            <span className="brand-tag">Zero → Pro</span>
          </a>
        </div>

        <div className="topbar-right">
          {headerCenter}
          <div className="progress-pill" title="Completed tutorial stages saved in localStorage">
            <strong>{completedCount}</strong>
            <span className="progress-label">stages done</span>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? '☀ Light' : '☾ Dark'}
          </button>
        </div>
      </header>

      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ width: `${scrollPct}%` }} />
      </div>

      <div className="shell-body">
        <div
          className={`sidebar-backdrop ${mobileOpen ? 'open' : ''}`}
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />

        <aside className={`sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Portfolio navigation">
          {navGroups.map((group) => (
            <div className="sidebar-group" key={group.title}>
              <p className="sidebar-group-title">{group.title}</p>
              {group.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`sidebar-link ${activeId === item.id ? 'active' : ''}`}
                  onClick={() => handleNav(item.id)}
                >
                  <span>{item.label}</span>
                  {item.badge && <span className="sidebar-badge">{item.badge}</span>}
                </button>
              ))}
            </div>
          ))}
        </aside>

        <main className="main-content">
          <div className="content-container">{children}</div>
        </main>
      </div>

      <footer className="footer">
        <p>
          {developerProfile.name} · {developerProfile.title} · Built as a static Cloudflare
          Workers handbook (Vite + React + TypeScript).
        </p>
      </footer>
    </div>
  );
}
