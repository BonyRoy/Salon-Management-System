import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { AdminAuthProvider, useAdminAuth } from '../context/AdminAuthContext';
import { AdminDataProvider } from '../context/AdminDataContext';
import AdminLogin from '../components/admin/AdminLogin';
import ConfirmModal from '../components/admin/user-management/ConfirmModal';
import ServicesPanel from '../components/admin/ServicesPanel';
import BusinessAnalysisPanel from '../components/admin/BusinessAnalysisPanel';
import CustomerManagementPanel from '../components/admin/CustomerManagementPanel';
import UserManagementPanel from '../components/admin/UserManagementPanel';
import './Admin.css';

const getGreeting = (date: Date) => {
  const hour = date.getHours();
  if (hour >= 5 && hour < 12) return 'Good Morning';
  if (hour >= 12 && hour < 17) return 'Good Afternoon';
  if (hour >= 17 && hour < 21) return 'Good Evening';
  return 'Good Night';
};

const getMeridiem = (date: Date) => (date.getHours() >= 12 ? 'PM' : 'AM');

const formatDigitalTime = (date: Date) => {
  const hours24 = date.getHours();
  const hours12 = hours24 % 12 || 12;
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours12}:${minutes}`;
};

const CartoonClock = ({ date }: { date: Date }) => {
  const time = formatDigitalTime(date);
  const meridiem = getMeridiem(date);

  return (
    <time
      className="admin-clock"
      dateTime={date.toISOString()}
      title={`${time} ${meridiem}`}
      aria-label={`${time} ${meridiem}`}
      aria-live="polite"
    >
      <span className="admin-clock-bell admin-clock-bell--left" aria-hidden="true" />
      <span className="admin-clock-bell admin-clock-bell--right" aria-hidden="true" />
      <span className="admin-clock-button" aria-hidden="true" />
      <span className="admin-clock-screen">
        <span className="admin-clock-digits">{time}</span>
        <span className="admin-clock-meridiem">{meridiem}</span>
      </span>
    </time>
  );
};

const tiles = [
  {
    id: 'services',
    title: 'Services',
    subtitle: 'Manage price list',
    image: '/admin/admin-tile-services.png',
    panel: <ServicesPanel />,
  },
  {
    id: 'analysis',
    title: 'Business Analysis',
    subtitle: 'Charts & insights',
    image: '/admin/admin-tile-analysis.png',
    panel: <BusinessAnalysisPanel />,
  },
  {
    id: 'customers',
    title: 'Customer Management',
    subtitle: 'Visit registry & ratings',
    image: '/admin/admin-tile-customers.png',
    panel: <CustomerManagementPanel />,
  },
  {
    id: 'users',
    title: 'User Management',
    subtitle: 'Accounts & access',
    image: '/admin/admin-tile-users.png',
    panel: <UserManagementPanel />,
  },
] as const satisfies ReadonlyArray<{
  id: string;
  title: string;
  subtitle: string;
  image: string;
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
  const [now, setNow] = useState(() => new Date());
  const [logoutOpen, setLogoutOpen] = useState(false);

  useEffect(() => {
    const tick = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(tick);
  }, []);

  if (!user) {
    return <AdminLogin />;
  }

  return (
    <AdminDataProvider>
      <div className={`admin ${isExpandedView ? 'admin--expanded' : ''}`}>
        {!isExpandedView ? (
          <div className="admin-decor" aria-hidden="true">
            <img
              src="/decor-leaf-3.png"
              alt=""
              className="admin-decor-img admin-decor-img--3"
            />
            <img
              src="/decor-leaf-2.png"
              alt=""
              className="admin-decor-img admin-decor-img--2"
            />
          </div>
        ) : null}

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
              <h1 className="admin-heading">
                {getGreeting(now)}, {user.displayName}
              </h1>
              <div className="admin-topbar-actions">
                <CartoonClock date={now} />
                <button
                  type="button"
                  className="admin-logout"
                  onClick={() => setLogoutOpen(true)}
                >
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
                  style={
                    {
                      ...(isActive ? animStyle : undefined),
                      '--tile-image': `url(${tile.image})`,
                    } as CSSProperties
                  }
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

        <ConfirmModal
          open={logoutOpen}
          title="Log out?"
          message="Are you sure you want to log out of the admin dashboard?"
          confirmLabel="Logout"
          cancelLabel="Stay"
          tone="danger"
          onCancel={() => setLogoutOpen(false)}
          onConfirm={() => {
            setLogoutOpen(false);
            logout();
          }}
        />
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
