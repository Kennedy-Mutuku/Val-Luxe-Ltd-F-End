import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMaximize2, FiMapPin, FiPhone, FiShare2, FiArrowLeft, FiEye, FiCalendar } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import PropertyCard from '../components/PropertyCard';
import api from '../utils/api';
import {
  formatPrice, formatPriceUnit, buildWhatsAppLink,
  categoryLabel, categoryIcon, timeAgo
} from '../utils/helpers';
import toast from 'react-hot-toast';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/listings/${id}`);
        setListing(data.listing);
        setSimilar(data.similar || []);
      } catch { navigate('/listings'); }
      finally { setLoading(false); }
    };
    load();
  }, [id]);

  const handleInquiry = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) return toast.error('Please fill all fields');
    setSending(true);
    try {
      await api.post('/inquiries', { listing: id, ...form });
      toast.success('Message sent! The seller will contact you shortly.');
      setForm({ name: '', phone: '', message: '' });
    } catch { toast.error('Failed to send. Try WhatsApp instead.'); }
    finally { setSending(false); }
  };

  const share = () => {
    if (navigator.share) {
      navigator.share({ title: listing?.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied!');
    }
  };

  if (loading) return <div className="loader-center" style={{ minHeight: '80vh', marginTop: '68px' }}><div className="spinner" /></div>;
  if (!listing) return null;

  const { title, type, category, price, priceUnit, negotiable, location,
    bedrooms, bathrooms, size_sqft, description, images, phone, whatsapp,
    featured, views, createdAt, postedBy, internalFeatures = [],
    externalFeatures = [], nearbyFeatures = [] } = listing;

  const waLink = buildWhatsAppLink(whatsapp || phone, title, `${location?.area}, ${location?.county}`);
  const imgs = images?.length ? images : ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'];

  return (
    <main style={{ marginTop: '68px' }}>
      {/* Breadcrumb */}
      <div style={{ background: 'var(--surface)', padding: '12px 0', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container flex" style={{ gap: '8px', alignItems: 'center', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', color: 'var(--accent)', fontWeight: 600 }}>
            <FiArrowLeft size={14} /> Back
          </button>
          <span>/</span>
          <Link to="/listings" style={{ color: 'var(--text-muted)' }}>Listings</Link>
          <span>/</span>
          <span>{location?.county}</span>
          <span>/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{title?.slice(0, 50)}{title?.length > 50 ? '...' : ''}</span>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 16px' }}>
        <div className="listing-layout">
          {/* Left — Details */}
          <div>
            {/* Gallery */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
              <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '8px' }}>
                <img src={imgs[activeImg]} alt={title} style={{ width: '100%', height: '440px', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', top: '16px', left: '16px', display: 'flex', gap: '6px' }}>
                  {featured && <span className="badge badge-featured">⭐ Featured</span>}
                  <span className={`badge badge-${type === 'sale' ? 'sale' : type === 'rent' ? 'rent' : 'project'}`}>
                    {type === 'sale' ? 'For Sale' : type === 'rent' ? 'For Rent' : 'Project'}
                  </span>
                </div>
                <div style={{ position: 'absolute', top: '16px', right: '16px', display: 'flex', gap: '8px' }}>
                  <button onClick={share} style={{ background: 'rgba(255,255,255,0.92)', border: 'none', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backdropFilter: 'blur(4px)' }}>
                    <FiShare2 size={16} />
                  </button>
                </div>
              </div>
              {imgs.length > 1 && (
                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
                  {imgs.map((img, i) => (
                    <img key={i} src={img} alt="" onClick={() => setActiveImg(i)}
                      style={{ width: '90px', height: '64px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', cursor: 'pointer', flexShrink: 0, border: i === activeImg ? '3px solid var(--accent)' : '3px solid transparent', transition: 'all 0.2s' }} />
                  ))}
                </div>
              )}
            </motion.div>

            {/* Title & Price */}
            <div style={{ marginTop: '24px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                <span className="label">{categoryIcon(category)} {categoryLabel(category)}</span>
                <span style={{ color: 'var(--border)', fontSize: '1rem' }}>•</span>
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <FiEye size={13} /> {views?.toLocaleString() || 0} views
                </span>
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <FiCalendar size={13} /> {timeAgo(createdAt)}
                </span>
              </div>
              <h1 className="heading-1" style={{ marginBottom: '8px' }}>{title}</h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <FiMapPin size={14} style={{ color: 'var(--accent)' }} />
                {location?.address && <span>{location.address}, </span>}
                <span>{location?.area}, {location?.county}</span>
              </div>
            </div>

            {/* Price Bar */}
            <div style={{ background: 'var(--accent-dim)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '28px' }}>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Price</div>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent)', lineHeight: 1.2 }}>
                  {formatPrice(price)}<span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-muted)' }}>{formatPriceUnit(priceUnit)}</span>
                </div>
                {negotiable && <span style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: 600 }}>✓ Price Negotiable</span>}
              </div>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                {bedrooms > 0 && <div style={{ textAlign: 'center' }}><div style={{ fontSize: '1.375rem', fontWeight: 700, color: 'var(--primary)' }}>{bedrooms}</div><div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Bedrooms</div></div>}
                {bathrooms > 0 && <div style={{ textAlign: 'center' }}><div style={{ fontSize: '1.375rem', fontWeight: 700, color: 'var(--primary)' }}>{bathrooms}</div><div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Bathrooms</div></div>}
                {size_sqft && <div style={{ textAlign: 'center' }}><div style={{ fontSize: '1.375rem', fontWeight: 700, color: 'var(--primary)' }}>{size_sqft?.toLocaleString()}</div><div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sq. Ft</div></div>}
              </div>
            </div>

            {/* Description */}
            <div style={{ marginBottom: '28px' }}>
              <h3 className="heading-3" style={{ marginBottom: '12px' }}>About This Property</h3>
              <p style={{ color: 'var(--text-body)', lineHeight: 1.75, whiteSpace: 'pre-line' }}>{description}</p>
            </div>

            {/* Amenities */}
            {internalFeatures.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h3 className="heading-3" style={{ marginBottom: '12px' }}>🏠 Internal Features</h3>
                <div className="amenity-grid">
                  {internalFeatures.map(f => <span key={f} className="amenity-tag">✓ {f}</span>)}
                </div>
              </div>
            )}
            {externalFeatures.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h3 className="heading-3" style={{ marginBottom: '12px' }}>🌳 External Features</h3>
                <div className="amenity-grid">
                  {externalFeatures.map(f => <span key={f} className="amenity-tag">✓ {f}</span>)}
                </div>
              </div>
            )}
            {nearbyFeatures.length > 0 && (
              <div style={{ marginBottom: '28px' }}>
                <h3 className="heading-3" style={{ marginBottom: '12px' }}>📍 Nearby</h3>
                <div className="amenity-grid">
                  {nearbyFeatures.map(f => <span key={f} className="amenity-tag">📌 {f}</span>)}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT — Contact Sidebar */}
          <div>
            {/* Agent Card */}
            <div className="contact-sidebar" style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid var(--border-light)' }}>
                <div style={{ width: '48px', height: '48px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '1.1rem', flexShrink: 0 }}>
                  {postedBy?.name?.[0] || 'A'}
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{postedBy?.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {postedBy?.role === 'agent' ? `🏢 ${postedBy?.agency || 'Real Estate Agent'}` : '👤 Individual Seller'}
                  </div>
                </div>
              </div>

              {/* Primary CTA */}
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg btn-block" style={{ marginBottom: '10px', borderRadius: 'var(--radius-md)' }}>
                <FaWhatsapp size={20} /> Chat on WhatsApp
              </a>
              <a href={`tel:${phone || whatsapp}`} className="btn btn-outline btn-block" style={{ marginBottom: '20px', borderRadius: 'var(--radius-md)' }}>
                <FiPhone size={16} /> Call {postedBy?.name?.split(' ')[0]}
              </a>

              {/* Inquiry Form */}
              <h4 style={{ fontWeight: 700, marginBottom: '14px', color: 'var(--text-primary)', fontSize: '0.9375rem' }}>Or Send a Message</h4>
              <form onSubmit={handleInquiry} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input className="form-input" placeholder="Your Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
                <input className="form-input" placeholder="Your Phone / WhatsApp" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} required />
                <textarea className="form-textarea" placeholder="I'm interested in this property. Is it still available?" rows={4} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} style={{ minHeight: '90px' }} required />
                <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
                  {sending ? 'Sending...' : 'Send Inquiry'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Similar Listings */}
        {similar.length > 0 && (
          <div style={{ marginTop: '60px' }}>
            <div style={{ marginBottom: '24px' }}>
              <span className="label">You May Also Like</span>
              <h2 className="heading-2" style={{ marginTop: '4px' }}>Similar Properties</h2>
            </div>
            <div className="grid-4">
              {similar.map(l => <PropertyCard key={l._id} listing={l} />)}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
