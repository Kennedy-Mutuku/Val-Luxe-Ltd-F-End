import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiEye } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { formatPrice, formatPriceUnit, categoryLabel, categoryIcon, timeAgo } from '../utils/helpers';
import toast from 'react-hot-toast';

export default function MyListingsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/listings/user/my-listings');
        setListings(data.listings);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this listing? This cannot be undone.')) return;
    try {
      await api.delete(`/listings/${id}`);
      setListings(ls => ls.filter(l => l._id !== id));
      toast.success('Listing deleted.');
    } catch { toast.error('Failed to delete listing.'); }
  };

  const statusColor = { active: '#2E7D32', sold: '#C62828', rented: '#1565C0', draft: '#757575', inactive: '#757575' };

  return (
    <main style={{ marginTop: '68px' }}>
      <div className="page-header">
        <div className="container flex-between" style={{ flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h1 className="heading-1" style={{ color: '#fff' }}>My Listings</h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '4px' }}>
              Welcome back, {user?.name?.split(' ')[0]} 👋
            </p>
          </div>
          <Link to="/create" className="btn btn-accent">
            <FiPlus size={16} /> Post New Property
          </Link>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 16px', minHeight: '60vh' }}>
        {/* User Info Card */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', padding: '20px 24px', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ width: '56px', height: '56px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '1.4rem' }}>
            {user?.name?.[0]}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)' }}>{user?.name}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              {user?.role === 'agent' ? `🏢 ${user?.agency || 'Real Estate Agent'}` : '👤 Individual'} · {user?.phone}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent)' }}>{listings.length}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Active Listings</div>
          </div>
        </div>

        {loading ? (
          <div className="loader-center"><div className="spinner" /></div>
        ) : listings.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🏠</div>
            <h3>No Listings Yet</h3>
            <p>You haven't posted any properties. Post your first listing for free and reach thousands of buyers and renters.</p>
            <Link to="/create" className="btn btn-accent btn-lg">+ Post Your First Property</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {listings.map((l, i) => (
              <motion.div key={l._id}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                style={{ background: 'var(--surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>

                {/* Thumbnail */}
                <img src={l.images?.[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=200'}
                  alt={l.title} style={{ width: '80px', height: '64px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', flexShrink: 0 }} />

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9375rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{l.title}</div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {categoryIcon(l.category)} {categoryLabel(l.category)} · {l.location?.area}, {l.location?.county}
                  </div>
                  <div style={{ display: 'flex', gap: '12px', marginTop: '6px', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 700, color: 'var(--accent)', fontSize: '0.9375rem' }}>
                      {formatPrice(l.price)}{formatPriceUnit(l.priceUnit)}
                    </span>
                    <span style={{ fontSize: '0.75rem', background: statusColor[l.status] + '22', color: statusColor[l.status], padding: '2px 8px', borderRadius: 'var(--radius-full)', fontWeight: 600 }}>
                      {l.status?.toUpperCase()}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>👁 {l.views || 0} views · {timeAgo(l.createdAt)}</span>
                  </div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/listings/${l._id}`)} title="View listing">
                    <FiEye size={15} />
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => toast('Edit coming soon')} title="Edit listing">
                    <FiEdit2 size={15} />
                  </button>
                  <button className="btn btn-sm" style={{ color: 'var(--error)', background: 'none', border: '1.5px solid var(--error)' }}
                    onClick={() => handleDelete(l._id)} title="Delete listing">
                    <FiTrash2 size={15} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
