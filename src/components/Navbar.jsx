import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiHome, FiSearch, FiLogIn, FiLogOut, FiUser, FiList, FiMenu, FiX } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
    setMenuOpen(false);
  };

  const navItems = [
    { label: 'Buy', to: '/listings?type=sale' },
    { label: 'Rent', to: '/listings?type=rent' },
    { label: 'Projects', to: '/listings?type=project' },
    { label: 'About', to: '/about' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container flex-between" style={{ gap: '16px' }}>
        {/* Brand */}
        <Link to="/" className="nav-brand" style={{ textDecoration: 'none' }}>
          <div className="nav-logo-mark">VL</div>
          <div>
            <div className="brand-name">Val Luxe</div>
            <div className="brand-sub">Ltd · Real Estate</div>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="nav-links">
          {navItems.map(item => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-link ${pathname === item.to.split('?')[0] ? 'active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="nav-actions">
          {user ? (
            <>
              <Link to="/my-listings" className="btn btn-ghost btn-sm">
                <FiList size={15} /> My Listings
              </Link>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">
                <FiLogOut size={15} /> Logout
              </button>
              <Link to="/create" className="btn btn-accent btn-sm">
                + Post Property
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">
                <FiLogIn size={15} /> Login
              </Link>
              <Link to="/create" className="btn btn-accent btn-sm">
                + Post Property
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
