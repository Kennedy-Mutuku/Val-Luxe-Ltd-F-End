import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FiUpload, FiX } from 'react-icons/fi';
import api from '../utils/api';
import { COUNTIES, NAIROBI_AREAS, CATEGORIES, INTERNAL_FEATURES, EXTERNAL_FEATURES, NEARBY_FEATURES } from '../utils/helpers';

const STEPS = ['Location', 'Details', 'Amenities', 'Contact & Photos'];

export default function CreateListingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '', type: 'rent', category: 'apartment', price: '', priceUnit: 'per_month', negotiable: false,
    county: 'Nairobi', area: '', address: '',
    bedrooms: '', bathrooms: '', size_sqft: '', description: '',
    internalFeatures: [], externalFeatures: [], nearbyFeatures: [],
    images: [], phone: '', whatsapp: '', email: '',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleFeature = (key, val) => {
    setForm(f => {
      const arr = f[key];
      return { ...f, [key]: arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val] };
    });
  };

  const addImageUrl = (url) => {
    if (url && !form.images.includes(url)) set('images', [...form.images, url]);
  };

  const handleSubmit = async () => {
    if (!form.title || !form.price || !form.phone) return toast.error('Please fill all required fields');
    setLoading(true);
    try {
      const { data } = await api.post('/listings', form);
      toast.success('🎉 Listing posted successfully!');
      navigate(`/listings/${data.listing._id}`);
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to post listing');
    } finally { setLoading(false); }
  };

  const next = () => { if (step < 3) setStep(s => s + 1); else handleSubmit(); };
  const back = () => setStep(s => Math.max(0, s - 1));

  return (
    <main style={{ marginTop: '68px', minHeight: '80vh', background: 'var(--bg)', paddingBottom: '60px' }}>
      <div className="page-header">
        <div className="container">
          <h1 className="heading-1" style={{ color: '#fff' }}>Post a Property</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '6px' }}>Free listing — reach thousands of buyers & renters</p>
        </div>
      </div>

      <div className="container" style={{ maxWidth: '720px', padding: '40px 16px' }}>
        {/* Wizard Steps */}
        <div className="wizard-steps" style={{ marginBottom: '40px' }}>
          {STEPS.map((s, i) => (
            <div key={s} className="wizard-step" style={{ flexDirection: 'column', alignItems: 'flex-start', position: 'relative' }}>
              <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                <div className={`step-dot ${i < step ? 'done' : i === step ? 'active' : ''}`}>
                  {i < step ? '✓' : i + 1}
                </div>
                {i < STEPS.length - 1 && <div className={`step-line ${i < step ? 'done' : ''}`} />}
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: i === step ? 'var(--accent)' : 'var(--text-muted)', marginTop: '6px', whiteSpace: 'nowrap' }}>{s}</span>
            </div>
          ))}
        </div>

        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
          {/* STEP 0 — Location */}
          {step === 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="form-group">
                <label className="form-label">Listing Type *</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {[{ v: 'rent', l: 'For Rent' }, { v: 'sale', l: 'For Sale' }, { v: 'project', l: 'New Project' }].map(t => (
                    <button key={t.v} type="button"
                      className={`btn btn-sm ${form.type === t.v ? 'btn-accent' : 'btn-outline'}`}
                      onClick={() => set('type', t.v)}>
                      {t.l}
                    </button>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Property Title *</label>
                <input className="form-input" placeholder="e.g. 3 Bed Apartment For Rent in Kilimani" value={form.title} onChange={e => set('title', e.target.value)} />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">County *</label>
                  <select className="form-select" value={form.county} onChange={e => set('county', e.target.value)}>
                    {COUNTIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Area / Neighborhood *</label>
                  {form.county === 'Nairobi' ? (
                    <select className="form-select" value={form.area} onChange={e => set('area', e.target.value)}>
                      <option value="">Select Area</option>
                      {NAIROBI_AREAS.map(a => <option key={a}>{a}</option>)}
                    </select>
                  ) : (
                    <input className="form-input" placeholder="e.g. Town Centre" value={form.area} onChange={e => set('area', e.target.value)} />
                  )}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Street / Address (optional)</label>
                <input className="form-input" placeholder="e.g. Off Ngong Road, near Junction Mall" value={form.address} onChange={e => set('address', e.target.value)} />
              </div>
            </div>
          )}

          {/* STEP 1 — Details */}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="form-group">
                <label className="form-label">Property Category *</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {CATEGORIES.map(c => (
                    <button key={c.value} type="button"
                      className={`filter-pill ${form.category === c.value ? 'active' : ''}`}
                      onClick={() => set('category', c.value)}>
                      {c.icon} {c.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Price (KSh) *</label>
                  <input type="number" className="form-input" placeholder="e.g. 35000" value={form.price} onChange={e => set('price', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Price Unit</label>
                  <select className="form-select" value={form.priceUnit} onChange={e => set('priceUnit', e.target.value)}>
                    <option value="per_month">Per Month</option>
                    <option value="per_year">Per Year</option>
                    <option value="total">Total Price</option>
                    <option value="per_sqft">Per Sq.Ft</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.negotiable} onChange={e => set('negotiable', e.target.checked)} style={{ width: '18px', height: '18px' }} />
                  <span className="form-label" style={{ margin: 0 }}>Price is Negotiable</span>
                </label>
              </div>
              <div className="grid-3">
                <div className="form-group">
                  <label className="form-label">Bedrooms</label>
                  <select className="form-select" value={form.bedrooms} onChange={e => set('bedrooms', e.target.value)}>
                    <option value="0">Bedsitter</option>
                    {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Bathrooms</label>
                  <select className="form-select" value={form.bathrooms} onChange={e => set('bathrooms', e.target.value)}>
                    {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Size (Sq. Ft)</label>
                  <input type="number" className="form-input" placeholder="e.g. 1200" value={form.size_sqft} onChange={e => set('size_sqft', e.target.value)} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea className="form-textarea" rows={6} placeholder="Describe the property — key features, access roads, special benefits..." value={form.description} onChange={e => set('description', e.target.value)} style={{ minHeight: '150px' }} />
              </div>
            </div>
          )}

          {/* STEP 2 — Amenities */}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              {[
                { key: 'internalFeatures', label: '🏠 Internal Features', list: INTERNAL_FEATURES },
                { key: 'externalFeatures', label: '🌳 External Features', list: EXTERNAL_FEATURES },
                { key: 'nearbyFeatures', label: '📍 Nearby', list: NEARBY_FEATURES },
              ].map(({ key, label, list }) => (
                <div key={key}>
                  <div className="filter-section-label" style={{ marginBottom: '10px' }}>{label}</div>
                  <div className="filter-options">
                    {list.map(f => (
                      <button key={f} type="button"
                        className={`filter-pill ${form[key].includes(f) ? 'active' : ''}`}
                        onClick={() => toggleFeature(key, f)}>
                        {form[key].includes(f) ? '✓ ' : ''}{f}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STEP 3 — Contact & Photos */}
          {step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <input className="form-input" placeholder="+254 7XX XXX XXX" value={form.phone} onChange={e => set('phone', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">WhatsApp Number</label>
                  <input className="form-input" placeholder="Same as phone if same" value={form.whatsapp} onChange={e => set('whatsapp', e.target.value)} />
                  <span className="form-hint">Leave blank to use same as phone</span>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email (optional)</label>
                <input type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={e => set('email', e.target.value)} />
              </div>

              {/* Image URLs */}
              <div className="form-group">
                <label className="form-label">Property Images</label>
                <span className="form-hint" style={{ marginBottom: '8px', display: 'block' }}>Paste image URLs (from Google Drive, Dropbox, etc.) — up to 10 images</span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <ImageUrlInput onAdd={addImageUrl} />
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
                  {form.images.map((url, i) => (
                    <div key={i} style={{ position: 'relative' }}>
                      <img src={url} alt="" style={{ width: '80px', height: '60px', objectFit: 'cover', borderRadius: '8px', border: '2px solid var(--border)' }} />
                      <button type="button" onClick={() => set('images', form.images.filter((_, idx) => idx !== i))}
                        style={{ position: 'absolute', top: '-8px', right: '-8px', background: 'var(--error)', color: '#fff', border: 'none', borderRadius: '50%', width: '20px', height: '20px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px' }}>
                        <FiX size={11} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div style={{ background: 'var(--accent-dim)', borderRadius: 'var(--radius-md)', padding: '16px 20px', border: '1px solid var(--border)' }}>
                <div style={{ fontWeight: 700, color: 'var(--primary)', marginBottom: '8px' }}>📋 Listing Summary</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-body)', lineHeight: '1.8' }}>
                  <div><strong>Title:</strong> {form.title || '-'}</div>
                  <div><strong>Type:</strong> {form.type} • {form.category}</div>
                  <div><strong>Location:</strong> {form.area}, {form.county}</div>
                  <div><strong>Price:</strong> KSh {Number(form.price || 0).toLocaleString()}</div>
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '36px', paddingTop: '24px', borderTop: '1px solid var(--border-light)' }}>
          <button className="btn btn-ghost" onClick={back} disabled={step === 0}>← Back</button>
          <button className="btn btn-accent btn-lg" onClick={next} disabled={loading}>
            {loading ? 'Posting...' : step === 3 ? '🚀 Post Listing' : 'Continue →'}
          </button>
        </div>
      </div>
    </main>
  );
}

function ImageUrlInput({ onAdd }) {
  const [url, setUrl] = useState('');
  return (
    <div style={{ display: 'flex', gap: '8px', flex: 1 }}>
      <input className="form-input" placeholder="Paste image URL here..." value={url} onChange={e => setUrl(e.target.value)} style={{ flex: 1 }} />
      <button type="button" className="btn btn-primary btn-sm" onClick={() => { onAdd(url); setUrl(''); }}>
        <FiUpload size={14} /> Add
      </button>
    </div>
  );
}
