import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { AdminAuthProvider, useAdminAuth } from '../context/AdminAuthContext';
import { AdminDataProvider } from '../context/AdminDataContext';
import AdminLogin from '../components/admin/AdminLogin';
import ServicesPanel from '../components/admin/ServicesPanel';
import BusinessAnalysisPanel from '../components/admin/BusinessAnalysisPanel';
import CustomerManagementPanel from '../components/admin/CustomerManagementPanel';
import UserManagementPanel from '../components/admin/UserManagementPanel';
import './Admin.css';

const tiles = [
  {
    id: 'services',
    title: 'Services',
    subtitle: 'Manage price list',
    panel: <ServicesPanel />,
  },
  {
    id: 'analysis',
    title: 'Business Analysis',
    subtitle: 'Charts & insights',
    panel: <BusinessAnalysisPanel />,
  },
  {
    id: 'customers',
    title: 'Customer Management',
    subtitle: 'Visit registry & ratings',
    panel: <CustomerManagementPanel />,
  },
  {
    id: 'users',
    title: 'User Management',
    subtitle: 'Accounts & access',
    panel: <UserManagementPanel />,
  },
] as const satisfies ReadonlyArray<{
  id: string;
  title: string;
  subtitle: string;
  panel: ReactNode;
}>;

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const DURATION_MS = 480;

const morphTransition = [
  `top ${DURATION_MS}ms ${EASE}`,
  `left ${DURATION_MS}ms ${EASE}`,
  `width ${DURATION_MS}ms ${EASE}`,
  `height ${DURATION_MS}ms ${EASE}`,
  `border-radius ${DURATION_MS}ms ${EASE}`,
].join(', ');

const fullscreenStyle = (): CSSProperties => ({
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100dvh',
  borderRadius: 0,
  zIndex: 20,
  transition: morphTransition,
});

const fromRectStyle = (rect: DOMRect): CSSProperties => ({
  position: 'fixed',
  top: rect.top,
  left: rect.left,
  width: rect.width,
  height: rect.height,
  borderRadius: '1.1rem',
  zIndex: 20,
  transition: morphTransition,
});

const AdminDashboard = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [phase, setPhase] = useState<'idle' | 'open' | 'closing'>('idle');
  const [animStyle, setAnimStyle] = useState<CSSProperties | undefined>();
  const slotRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const closingTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (closingTimer.current) window.clearTimeout(closingTimer.current);
    };
  }, []);

  const expand = (id: string) => {
    if (expandedId || phase !== 'idle') return;

    const slot = slotRefs.current[id];
    if (!slot) return;
    const rect = slot.getBoundingClientRect();

    setExpandedId(id);
    setPhase('open');
    setAnimStyle({
      ...fromRectStyle(rect),
      transition: 'none',
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setAnimStyle(fullscreenStyle());
      });
    });
  };

  const collapse = () => {
    if (!expandedId || phase !== 'open') return;

    const slot = slotRefs.current[expandedId];
    if (!slot) {
      setExpandedId(null);
      setPhase('idle');
      setAnimStyle(undefined);
      return;
    }

    const rect = slot.getBoundingClientRect();
    setPhase('closing');
    setAnimStyle(fromRectStyle(rect));

    if (closingTimer.current) window.clearTimeout(closingTimer.current);
    closingTimer.current = window.setTimeout(() => {
      setExpandedId(null);
      setPhase('idle');
      setAnimStyle(undefined);
      closingTimer.current = null;
    }, DURATION_MS);
  };

  const isExpandedView = phase === 'open' || phase === 'closing';
  const { user, logout } = useAdminAuth();

  if (!user) {
    return <AdminLogin />;
  }

  return (
    <AdminDataProvider>
      <div className={`admin ${isExpandedView ? 'admin--expanded' : ''}`}>
        <header className="admin-topbar">
          {isExpandedView ? (
            <button
              type="button"
              className="admin-back"
              onClick={collapse}
              disabled={phase === 'closing'}
            >
              ← Back
            </button>
          ) : (
            <div className="admin-topbar-row">
              <h1 className="admin-heading">Admin</h1>
              <div className="admin-user-chip">
                <span>{user.displayName}</span>
                <button type="button" className="admin-logout" onClick={logout}>
                  Logout
                </button>
              </div>
            </div>
          )}
        </header>

        <div className="admin-grid">
          {tiles.map((tile) => {
            const isActive = expandedId === tile.id;
            const isDimmed = isExpandedView && !isActive;

            return (
              <div
                key={tile.id}
                className={`admin-tile-slot ${isActive ? 'admin-tile-slot--active' : ''} ${isDimmed ? 'admin-tile-slot--dimmed' : ''}`}
                ref={(node) => {
                  slotRefs.current[tile.id] = node;
                }}
              >
                <div
                  className={`admin-tile ${isActive ? 'admin-tile--expanded' : ''}`}
                  style={isActive ? animStyle : undefined}
                  onClick={() => {
                    if (!isExpandedView) expand(tile.id);
                  }}
                  onKeyDown={(event) => {
                    if (isExpandedView) return;
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      expand(tile.id);
                    }
                  }}
                  role={isActive ? undefined : 'button'}
                  tabIndex={isActive ? -1 : 0}
                  aria-expanded={isActive && phase === 'open'}
                >
                  <div className="admin-tile-label">
                    <span className="admin-tile-title">{tile.title}</span>
                    <span className="admin-tile-subtitle">{tile.subtitle}</span>
                  </div>

                  {isActive ? (
                    <div
                      className={`admin-tile-body ${phase === 'open' ? 'admin-tile-body--visible' : ''}`}
                      onClick={(event) => event.stopPropagation()}
                    >
                      {tile.panel}
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AdminDataProvider>
  );
};

export default function Admin() {
  return (
    <AdminAuthProvider>
      <AdminDashboard />
    </AdminAuthProvider>
  );
}
