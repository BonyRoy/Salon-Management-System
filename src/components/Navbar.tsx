import { useCallback, useEffect, useRef } from 'react';
import type { MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import butterfly from '../assets/butterfly.png';
import './Navbar.css';

const links = [
  { to: '/', label: 'HOME' },
  { to: '/contact', label: 'CONTACT' },
];

const ADMIN_CLICKS = 10;
const CLICK_WINDOW_MS = 4000;

const Navbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const clickCount = useRef(0);
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    };
  }, []);

  const handleButterflyClick = useCallback(
    (event: MouseEvent<HTMLSpanElement>) => {
      event.stopPropagation();

      if (pathname !== '/') {
        navigate('/');
        return;
      }

      clickCount.current += 1;

      if (resetTimer.current) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => {
        clickCount.current = 0;
        resetTimer.current = null;
      }, CLICK_WINDOW_MS);

      if (clickCount.current >= ADMIN_CLICKS) {
        clickCount.current = 0;
        if (resetTimer.current) window.clearTimeout(resetTimer.current);
        navigate('/admin');
      }
    },
    [navigate, pathname],
  );

  return (
    <nav className="navbar">
      <button type="button" className="navbar-brand" onClick={() => navigate('/')}>
        <span
          className="navbar-butterfly-wrap"
          onClick={handleButterflyClick}
          role="presentation"
        >
          <img src={butterfly} alt="" className="navbar-butterfly" />
        </span>
        <span className="navbar-name">Kiss My Nails</span>
      </button>
      <div className="navbar-links">
        {links.map(({ to, label }) => (
          <button
            key={to}
            type="button"
            className={pathname === to ? 'nav-link active' : 'nav-link'}
            onClick={() => navigate(to)}
          >
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
