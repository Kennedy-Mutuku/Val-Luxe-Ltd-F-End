import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid email or password');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page" style={{ marginTop: '68px' }}>
      {/* Visual Side */}
      <div className="auth-visual">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '16px' }}>🏠</div>
          <h2 className="display" style={{ color: '#fff', fontSize: '2rem', marginBottom: '12px' }}>
            Welcome Back to<br /><span style={{ color: 'var(--accent-light)' }}>Val Luxe</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.7 }}>
            Kenya's premium property marketplace — buy, sell and rent with ease.
          </p>
          <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {['✓ Free property listings', '✓ WhatsApp-first contact', '✓ 47 counties covered'].map(t => (
              <div key={t} style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem' }}>{t}</div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Form Side */}
      <div className="auth-form-side">
        <motion.div className="auth-box" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <div className="nav-logo-mark" style={{ marginBottom: '20px', width: '44px', height: '44px', fontSize: '1.2rem' }}>VL</div>
          <h2>Log In</h2>
          <p className="sub">Don't have an account? <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 600 }}>Sign up free</Link></p>

          <form onSubmit={handleSubmit} style={{ marginTop: '28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-icon-wrap">
                <FiMail className="input-icon" size={16} />
                <input type="email" className="form-input" placeholder="you@email.com" value={form.email} onChange={e => set('email', e.target.value)} required autoComplete="email" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-icon-wrap" style={{ position: 'relative' }}>
                <FiLock className="input-icon" size={16} />
                <input type={showPw ? 'text' : 'password'} className="form-input" placeholder="••••••••" value={form.password} onChange={e => set('password', e.target.value)} required style={{ paddingRight: '44px' }} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                  {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-accent btn-lg btn-block" disabled={loading} style={{ marginTop: '8px' }}>
              {loading ? 'Logging in...' : 'Log In →'}
            </button>
          </form>

          {/* Demo credentials */}
          <div style={{ marginTop: '24px', background: 'var(--accent-dim)', borderRadius: 'var(--radius-md)', padding: '14px 16px', fontSize: '0.8125rem' }}>
            <div style={{ fontWeight: 700, color: 'var(--primary)', marginBottom: '6px' }}>🔑 Demo Credentials</div>
            <div style={{ color: 'var(--text-body)', lineHeight: 1.8 }}>
              <div>Agent: <strong>james@valluxe.co.ke</strong> / <strong>password123</strong></div>
              <div>User: <strong>david@example.com</strong> / <strong>password123</strong></div>
            </div>
          </div>

          <p style={{ marginTop: '24px', fontSize: '0.8125rem', color: 'var(--text-muted)', textAlign: 'center' }}>
            New here? <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 600 }}>Create a free account</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
