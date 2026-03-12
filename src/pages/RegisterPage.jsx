import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', whatsapp: '', password: '', role: 'individual', agency: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    setLoading(true);
    try {
      await register(form);
      toast.success('🎉 Account created! Welcome to Val Luxe.');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page" style={{ marginTop: '68px' }}>
      <div className="auth-visual">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '16px' }}>🏡</div>
          <h2 className="display" style={{ color: '#fff', fontSize: '2rem', marginBottom: '12px' }}>
            Join <span style={{ color: 'var(--accent-light)' }}>Val Luxe</span><br />Today — Free
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.7 }}>
            Post unlimited property listings for free. Connect directly with buyers and renters via WhatsApp.
          </p>
        </motion.div>
      </div>

      <div className="auth-form-side">
        <motion.div className="auth-box" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <div className="nav-logo-mark" style={{ marginBottom: '20px', width: '44px', height: '44px', fontSize: '1.2rem' }}>VL</div>
          <h2>Create Account</h2>
          <p className="sub">Already have an account? <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600 }}>Log in</Link></p>

          <form onSubmit={handleSubmit} style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {/* Account Type */}
            <div className="form-group">
              <label className="form-label">I am a...</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {[{ v: 'individual', l: '👤 Individual' }, { v: 'agent', l: '🏢 Agent / Agency' }].map(r => (
                  <button key={r.v} type="button"
                    className={`btn btn-sm ${form.role === r.v ? 'btn-accent' : 'btn-outline'}`}
                    onClick={() => set('role', r.v)} style={{ flex: 1 }}>
                    {r.l}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <div className="input-icon-wrap">
                <FiUser className="input-icon" size={15} />
                <input className="form-input" placeholder="John Kamau" value={form.name} onChange={e => set('name', e.target.value)} required />
              </div>
            </div>

            {form.role === 'agent' && (
              <div className="form-group">
                <label className="form-label">Agency / Company Name</label>
                <input className="form-input" placeholder="e.g. Kariuki Properties" value={form.agency} onChange={e => set('agency', e.target.value)} />
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <div className="input-icon-wrap">
                <FiMail className="input-icon" size={15} />
                <input type="email" className="form-input" placeholder="you@email.com" value={form.email} onChange={e => set('email', e.target.value)} required />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Phone Number *</label>
                <div className="input-icon-wrap">
                  <FiPhone className="input-icon" size={15} />
                  <input className="form-input" placeholder="+254 7XX XXX XXX" value={form.phone} onChange={e => set('phone', e.target.value)} required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">WhatsApp</label>
                <div className="input-icon-wrap">
                  <FiPhone className="input-icon" size={15} />
                  <input className="form-input" placeholder="Same as phone" value={form.whatsapp} onChange={e => set('whatsapp', e.target.value)} />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password *</label>
              <div className="input-icon-wrap" style={{ position: 'relative' }}>
                <FiLock className="input-icon" size={15} />
                <input type={showPw ? 'text' : 'password'} className="form-input" placeholder="Min. 6 characters" value={form.password} onChange={e => set('password', e.target.value)} required style={{ paddingRight: '44px' }} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                  {showPw ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-accent btn-lg btn-block" disabled={loading} style={{ marginTop: '8px' }}>
              {loading ? 'Creating account...' : '🚀 Create Free Account'}
            </button>
          </form>

          <p style={{ marginTop: '16px', fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.6 }}>
            By signing up, you agree to our Terms of Use and Privacy Policy.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
