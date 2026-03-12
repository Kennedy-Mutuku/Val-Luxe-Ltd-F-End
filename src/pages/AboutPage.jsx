import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const values = [
  { icon: '🤝', title: 'Trust & Transparency', desc: 'We verify listings and encourage honest, accurate property descriptions so you can make confident decisions.' },
  { icon: '⚡', title: 'Speed & Simplicity', desc: 'Post a listing in minutes. Browse and filter thousands of properties with ease — no clutter, no confusion.' },
  { icon: '🇰🇪', title: 'Proudly Kenyan', desc: 'Built for Kenya, by Kenyans. We understand the local market and tailor our platform to your needs.' },
  { icon: '📲', title: 'WhatsApp First', desc: 'Every listing has a direct WhatsApp contact because that\'s how Kenyans communicate fastest.' },
];

const team = [
  { name: 'James Kariuki', role: 'Founder & CEO', emoji: '👔' },
  { name: 'Wanjiru Mwangi', role: 'Head of Sales', emoji: '💼' },
  { name: 'David Otieno', role: 'Tech Lead', emoji: '💻' },
  { name: 'Amina Hassan', role: 'Customer Experience', emoji: '🌟' },
];

export default function AboutPage() {
  return (
    <main style={{ marginTop: '68px' }}>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, var(--primary-dark), var(--primary), var(--accent))', padding: '72px 0', textAlign: 'center' }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="label" style={{ color: 'var(--accent-light)', marginBottom: '12px', display: 'block' }}>About Val Luxe Ltd</span>
            <h1 className="display" style={{ color: '#fff', marginBottom: '20px' }}>
              Reimagining Real Estate<br />
              <span style={{ color: 'var(--accent-light)' }}>for Every Kenyan</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.85)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem', lineHeight: 1.7 }}>
              Val Luxe Ltd is Kenya's growing property marketplace — making it easy to find, list, and connect over real estate across all 47 counties.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container grid-2" style={{ gap: '60px', alignItems: 'center' }}>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <span className="label">Our Mission</span>
            <h2 className="heading-2" style={{ marginTop: '8px', marginBottom: '16px' }}>
              Making Property Search Simple for All Kenyans
            </h2>
            <p style={{ color: 'var(--text-body)', lineHeight: 1.8, marginBottom: '16px' }}>
              We believe every Kenyan deserves a simple, honest, and fast way to find or list a property — whether it's a bedsitter in Eastleigh, a plot in Kisumu, or a luxury villa in Karen.
            </p>
            <p style={{ color: 'var(--text-body)', lineHeight: 1.8, marginBottom: '24px' }}>
              Val Luxe Ltd was built mobile-first, WhatsApp-first, and completely free for all individual sellers and landlords — because we know that's how Kenya works.
            </p>
            <Link to="/listings" className="btn btn-accent">Browse Properties →</Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div style={{ background: 'var(--bg)', borderRadius: 'var(--radius-xl)', padding: '40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              {[
                { num: '1,000+', label: 'Listings Posted' },
                { num: '47', label: 'Counties Covered' },
                { num: '100%', label: 'Free to List' },
                { num: '2026', label: 'Year Founded' },
              ].map(s => (
                <div key={s.label} style={{ textAlign: 'center', padding: '16px' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent)' }}>{s.num}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500, marginTop: '4px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div className="section-header">
            <span className="label">What We Stand For</span>
            <h2 className="heading-2">Our Core Values</h2>
          </div>
          <div className="grid-4">
            {values.map((v, i) => (
              <motion.div key={v.title} className="card" style={{ padding: '28px 20px', textAlign: 'center' }}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>{v.icon}</div>
                <h3 style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px', fontSize: '1rem' }}>{v.title}</h3>
                <p style={{ fontSize: '0.8375rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-header">
            <span className="label">The People Behind Val Luxe</span>
            <h2 className="heading-2">Meet the Team</h2>
          </div>
          <div className="grid-4">
            {team.map((t, i) => (
              <motion.div key={t.name} className="card" style={{ padding: '32px 20px', textAlign: 'center' }}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <div style={{ width: '64px', height: '64px', background: 'var(--accent-dim)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', margin: '0 auto 14px' }}>
                  {t.emoji}
                </div>
                <h3 style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '1rem', marginBottom: '4px' }}>{t.name}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container" style={{ maxWidth: '700px', textAlign: 'center' }}>
          <span className="label">Get in Touch</span>
          <h2 className="heading-2" style={{ marginTop: '8px', marginBottom: '16px' }}>Contact Us</h2>
          <p className="subtitle" style={{ marginBottom: '36px' }}>Have a question, suggestion, or want to partner with us? We'd love to hear from you.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '20px', marginBottom: '32px' }}>
            {[
              { icon: <FiPhone size={20} />, label: 'Call Us', val: '+254 20 000 0000', href: 'tel:+254200000000' },
              { icon: <FaWhatsapp size={20} style={{ color: 'var(--whatsapp)' }} />, label: 'WhatsApp', val: '+254 712 000 000', href: 'https://wa.me/254712000000' },
              { icon: <FiMail size={20} />, label: 'Email', val: 'info@valluxe.co.ke', href: 'mailto:info@valluxe.co.ke' },
            ].map(c => (
              <a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                className="card" style={{ padding: '24px 16px', textDecoration: 'none', textAlign: 'center' }}>
                <div style={{ color: 'var(--accent)', marginBottom: '8px', display: 'flex', justifyContent: 'center' }}>{c.icon}</div>
                <div style={{ fontWeight: 600, fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: '4px' }}>{c.label}</div>
                <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.875rem' }}>{c.val}</div>
              </a>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            <FiMapPin size={14} style={{ color: 'var(--accent)' }} />
            6th Floor, Westlands Suites, Waiyaki Way, Westlands, Nairobi, Kenya
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))', padding: '64px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: '#fff', fontSize: '2rem', fontWeight: 800, marginBottom: '16px' }}>Ready to Find Your Property?</h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '32px', fontSize: '1.05rem' }}>
            Join thousands of Kenyans using Val Luxe to buy, rent, and sell properties every day.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/listings" className="btn btn-lg" style={{ background: '#fff', color: 'var(--primary)', fontWeight: 700 }}>Browse Properties</Link>
            <Link to="/create" className="btn btn-outline btn-lg" style={{ color: '#fff', borderColor: '#fff' }}>Post for Free</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
