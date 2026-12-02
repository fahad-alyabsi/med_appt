
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { HeartPulse, Menu, LogOut } from 'lucide-react';
import { showNotification } from './Notification';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isLoggedIn = Boolean(localStorage.getItem('token'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    showNotification('You have been logged out successfully.');

    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="brand">
          <HeartPulse size={27} />
          <span>StayHealthy</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/appointments">Appointments</NavLink>
        </nav>

        <div className="nav-actions">
          {isLoggedIn ? (
            <button className="logout-btn" onClick={handleLogout}>
              <LogOut size={17} />
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="login-link">Login</Link>
              <Link to="/signup" className="signup-btn">Sign Up</Link>
            </>
          )}
        </div>

        <button className="mobile-menu" aria-label="Open menu">
          <Menu size={24} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
