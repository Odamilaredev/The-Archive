import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar({ onTopicSelect }) {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        <a className="navbar-brand" href="#" onClick={() => onTopicSelect && onTopicSelect(null)}>
          <img src="/logo.png" alt="The Archive" className="navbar-logo" />
          <span className="navbar-name">The Archive</span>
        </a>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <span className="nav-greeting">Hello, {user?.name?.split(' ')[0]}</span>
          <button className="btn-logout" onClick={logout}>Sign Out</button>
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
