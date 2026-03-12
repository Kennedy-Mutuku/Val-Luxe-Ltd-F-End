import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiTwitter, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1.2fr', gap: '40px', marginBottom: '40px' }} className="footer-grid">
          {/* Brand */}
          <div>
            <div className="nav-brand footer-brand" style={{ marginBottom: '12px' }}>
              <div className="nav-logo-mark" style={{ background: 'rgba(255,255,255,0.15)' }}>VL</div>
              <div>
                <div className="brand-name">Val Luxe</div>
                <div className="brand-sub">Ltd · Real Estate</div>
              </div>
            </div>
            <p className="footer-tagline">Kenya's premium property marketplace — connecting buyers, renters, and sellers with ease.</p>
            <div className="social-links" style={{ marginTop: '20px' }}>
              <a href="#" className="social-link" aria-label="Facebook"><FiFacebook /></a>
              <a href="#" className="social-link" aria-label="Instagram"><FiInstagram /></a>
              <a href="#" className="social-link" aria-label="Twitter"><FiTwitter /></a>
            </div>
          </div>

          {/* Browse */}
          <div>
            <h4>Browse</h4>
            <Link className="footer-link" to="/listings?type=sale">Houses for Sale</Link>
            <Link className="footer-link" to="/listings?type=rent">Houses for Rent</Link>
            <Link className="footer-link" to="/listings?category=land">Land / Plots</Link>
            <Link className="footer-link" to="/listings?type=project">New Projects</Link>
            <Link className="footer-link" to="/listings?category=commercial">Commercial</Link>
          </div>

          {/* Company */}
          <div>
            <h4>Company</h4>
            <Link className="footer-link" to="/about">About Us</Link>
            <Link className="footer-link" to="/create">Post a Property</Link>
            <a className="footer-link" href="#">Privacy Policy</a>
            <a className="footer-link" href="#">Terms of Use</a>
            <a className="footer-link" href="#">Help Centre</a>
          </div>

          {/* Contact */}
          <div>
            <h4>Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a href="tel:+254200000000" className="footer-link" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FiPhone size={14} /> +254 20 000 0000
              </a>
              <a href="mailto:info@valluxe.co.ke" className="footer-link" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FiMail size={14} /> info@valluxe.co.ke
              </a>
              <span className="footer-link" style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'default' }}>
                <FiMapPin size={14} style={{ marginTop: '2px', flexShrink: 0 }} />
                Westlands, Nairobi, Kenya
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Val Luxe Ltd. All rights reserved.</p>
          <p style={{ fontSize: '0.75rem', opacity: 0.45 }}>🇰🇪 Proudly Kenyan</p>
        </div>
      </div>
    </footer>
  );
}
