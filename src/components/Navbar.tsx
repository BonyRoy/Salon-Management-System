import { useLocation, useNavigate } from 'react-router-dom';
import butterfly from '../assets/butterfly.png';
import './Navbar.css';

const links = [
  { to: '/', label: 'HOME' },
  { to: '/contact', label: 'CONTACT' },
];

const Navbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      <button type="button" className="navbar-brand" onClick={() => navigate('/')}>
        <span className="navbar-butterfly-wrap">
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
