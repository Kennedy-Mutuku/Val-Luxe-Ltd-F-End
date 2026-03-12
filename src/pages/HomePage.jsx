import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch, FiArrowRight, FiMapPin } from 'react-icons/fi';
import PropertyCard from '../components/PropertyCard';
import api from '../utils/api';
import { CATEGORIES, formatPrice } from '../utils/helpers';

const HERO_BG = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80';

export default function HomePage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('rent');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');
  const [featured, setFeatured] = useState([]);
  const [latest, setLatest] = useState([]);
  const [stats, setStats] = useState({ totalListings: 0, forSale: 0, forRent: 0, projects: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [f, l, s] = await Promise.all([
          api.get('/listings/featured'),
          api.get('/listings/latest'),
          api.get('/listings/stats'),
        ]);
        setFeatured(f.data.listings);
        setLatest(l.data.listings);
        setStats(s.data.stats);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (tab !== 'all') params.set('type', tab);
    if (location) params.set('area', location);
    if (category) params.set('category', category);
    navigate(`/listings?${params.toString()}`);
  };

  const browseCategory = (cat) => navigate(`/listings?category=${cat}`);

  const topCategories = CATEGORIES.slice(0, 8);

  return (
    <main style={{ marginTop: '68px' }}>
      {/* ─── HERO ──────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <span className="label" style={{ color: 'var(--accent-light)', marginBottom: '12px', display: 'block' }}>
              🇰🇪 Kenya's Premium Property Marketplace
            </span>
            <h1 className="display">
              Find Your<br />
              <span style={{ color: 'var(--accent-light)' }}>Dream Property</span><br />
              in Kenya
            </h1>
            <p className="subtitle" style={{ color: 'rgba(255,255,255,0.82)', marginTop: '16px', fontSize: '1.05rem' }}>
              Browse thousands of verified listings — apartments, houses, land & commercial spaces across all 47 counties.
            </p>

            {/* Search Box */}
            <motion.div
              className="search-box"
              style={{ marginTop: '32px', maxWidth: '660px' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <div className="search-tabs">
                {['rent', 'sale', 'project'].map(t => (
                  <button key={t} className={`search-tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                    {t === 'rent' ? 'For Rent' : t === 'sale' ? 'For Sale' : 'New Projects'}
                  </button>
                ))}
              </div>
              <div className="search-fields">
                <div style={{ position: 'relative', borderRight: '1px solid var(--border-light)', display: 'flex', alignItems: 'center' }}>
                  <FiMapPin size={16} style={{ position: 'absolute', left: '16px', color: 'var(--text-muted)' }} />
                  <input
                    className="search-field"
                    style={{ paddingLeft: '40px' }}
                    placeholder="County or Area (e.g. Kilimani)"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSearch()}
                  />
                </div>
                <select className="search-field" value={category} onChange={e => setCategory(e.target.value)}>
                  <option value="">All Property Types</option>
                  {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.icon} {c.label}</option>)}
                </select>
                <button className="search-btn" onClick={handleSearch}>
                  <FiSearch size={18} /> Search
                </button>
              </div>
            </motion.div>

            {/* Stats */}
            <div className="hero-stats">
              <div className="hero-stat">
                <div className="num">{stats.totalListings.toLocaleString()}+</div>
                <div className="lbl">Active Listings</div>
              </div>
              <div className="hero-stat">
                <div className="num">47</div>
                <div className="lbl">Counties Covered</div>
              </div>
              <div className="hero-stat">
                <div className="num">100%</div>
                <div className="lbl">Free to List</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── CATEGORIES ─────────────────────────────────────── */}
      <section className="section-sm" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-header">
            <span className="label">Browse by Type</span>
            <h2 className="heading-2">What Are You Looking For?</h2>
          </div>
          <div className="category-grid">
            {topCategories.map((cat, i) => (
              <motion.button
                key={cat.value}
                className="category-pill"
                onClick={() => browseCategory(cat.value)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <span className="cat-icon">{cat.icon}</span>
                <span className="cat-label">{cat.label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED ────────────────────────────────────────── */}
      {featured.length > 0 && (
        <section className="section" style={{ background: 'var(--bg)' }}>
          <div className="container">
            <div className="flex-between" style={{ marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <span className="label">Hand-picked For You</span>
                <h2 className="heading-2" style={{ marginTop: '4px' }}>Featured Properties</h2>
              </div>
              <Link to="/listings?featured=true" className="btn btn-outline btn-sm">
                View All <FiArrowRight size={14} />
              </Link>
            </div>
            {loading ? (
              <div className="loader-center"><div className="spinner" /></div>
            ) : (
              <div className="grid-4">
                {featured.map((l, i) => (
                  <motion.div key={l._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                    <PropertyCard listing={l} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ─── STATS STRIP ─────────────────────────────────────── */}
      <section style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))', padding: '48px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px' }}>
            {[
              { num: `${stats.forSale}+`, label: 'Properties for Sale' },
              { num: `${stats.forRent}+`, label: 'Properties for Rent' },
              { num: `${stats.projects || 0}+`, label: 'New Projects' },
              { num: '47', label: 'Counties' },
            ].map((s, i) => (
              <motion.div key={i} className="stat-card" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}>
                <div className="stat-num" style={{ color: '#fff', fontSize: '2.25rem' }}>{s.num}</div>
                <div className="stat-label" style={{ color: 'rgba(255,255,255,0.8)' }}>{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LATEST LISTINGS ─────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="flex-between" style={{ marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <span className="label">Just Added</span>
              <h2 className="heading-2" style={{ marginTop: '4px' }}>Latest Listings</h2>
            </div>
            <Link to="/listings" className="btn btn-outline btn-sm">
              See All <FiArrowRight size={14} />
            </Link>
          </div>
          {loading ? (
            <div className="loader-center"><div className="spinner" /></div>
          ) : (
            <div className="grid-4">
              {latest.map((l, i) => (
                <motion.div key={l._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                  <PropertyCard listing={l} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── CTA BANNER ──────────────────────────────────────── */}
      <section style={{ background: 'var(--bg)', padding: '72px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="label">List for Free</span>
          <h2 className="heading-1" style={{ marginTop: '8px', marginBottom: '16px' }}>
            Have a Property to Sell or Rent?
          </h2>
          <p className="subtitle" style={{ maxWidth: '520px', margin: '0 auto 32px' }}>
            Post your listing in minutes. Reach thousands of buyers and renters across Kenya — completely free.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/create" className="btn btn-accent btn-lg">
              + Post a Property
            </Link>
            <Link to="/listings" className="btn btn-outline btn-lg">
              Browse Properties
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
