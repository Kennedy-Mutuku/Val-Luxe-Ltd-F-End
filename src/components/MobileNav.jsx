import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiHome, FiSearch, FiPlusCircle, FiHeart, FiUser } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

export default function MobileNav() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const items = [
    { icon: <FiHome />, label: 'Home', to: '/' },
    { icon: <FiSearch />, label: 'Search', to: '/listings' },
    { icon: <FiPlusCircle />, label: 'Post', to: '/create', isPost: true },
    { icon: <FiHeart />, label: 'Saved', to: user ? '/my-listings' : '/login' },
    { icon: <FiUser />, label: user ? 'Account' : 'Login', to: user ? '/my-listings' : '/login' },
  ];

  return (
    <nav className="mobile-nav">
      <div className="mobile-nav-items">
        {items.map(item => (
          <button
            key={item.label}
            className={`mobile-nav-item ${item.isPost ? 'mobile-nav-post' : ''} ${pathname === item.to ? 'active' : ''}`}
            onClick={() => navigate(item.to)}
          >
            <span className="nav-icon">{item.icon}</span>
            {!item.isPost && <span>{item.label}</span>}
          </button>
        ))}
      </div>
    </nav>
  );
}
