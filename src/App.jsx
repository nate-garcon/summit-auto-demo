import { motion } from 'framer-motion';
import ServiceMenuWithPrices from './components/ServiceMenuWithPrices';
import AppointmentBooking from './components/AppointmentBooking';
import PerformanceGallery from './components/PerformanceGallery';
import FAQ from './components/FAQ';

function Nav() {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0,
      padding: '16px 32px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(10px)',
      borderBottom: '1px solid #222', zIndex: 100,
    }}>
      <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ff4d00', letterSpacing: '-0.5px' }}>
        SUMMIT<span style={{ color: '#fff' }}>AUTO</span>
      </div>
      <div style={{ display: 'flex', gap: 28 }}>
        {['Services', 'Gallery', 'Booking', 'FAQ'].map((item) => (
          <a key={item} href="#"
            onClick={(e) => e.preventDefault()}
            style={{ color: '#aaa', fontSize: '0.9rem', fontWeight: 500, textDecoration: 'none', letterSpacing: '0.5px' }}>
            {item.toUpperCase()}
          </a>
        ))}
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', padding: '0 20px',
    }}>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div style={{ color: '#ff4d00', fontWeight: 700, letterSpacing: '3px', fontSize: '0.85rem', marginBottom: 16 }}>
          PERFORMANCE AUTOMOTIVE
        </div>
        <h1 style={{ fontSize: 'clamp(2.8rem, 8vw, 5rem)', fontWeight: 900, color: '#fff', lineHeight: 1.05, marginBottom: 20 }}>
          UNLEASH YOUR<br />
          <span style={{ color: '#ff4d00' }}>MACHINE</span>
        </h1>
        <p style={{ color: '#888', fontSize: '1.15rem', maxWidth: 560, lineHeight: 1.6, marginBottom: 36 }}>
          ECU tuning. Suspension. Preventive maintenance.<br />We live for the love of the drive.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
          <button style={{ padding: '14px 32px', background: '#ff4d00', color: '#fff', border: 'none', borderRadius: 8, fontSize: '1rem', fontWeight: 700, cursor: 'pointer' }}>
            BOOK SERVICE
          </button>
          <button style={{ padding: '14px 32px', background: 'transparent', color: '#fff', border: '1px solid #444', borderRadius: 8, fontSize: '1rem', fontWeight: 600, cursor: 'pointer' }}>
            VIEW GALLERY
          </button>
        </div>
      </motion.div>
    </section>
  );
}

function Services() {
  const items = [
    { icon: '⚡', title: 'ECU Tuning', desc: 'Dyno-proven power gains for your make & model' },
    { icon: '🔧', title: 'Suspension', desc: 'Coilovers, lowering kits, and lift kits installed' },
    { icon: '🛞', title: 'Wheels & Tires', desc: 'Mount, balance, and fitment done right' },
  ];
  return (
    <section style={{ padding: '80px 20px', background: '#0e0e0e' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: 40, textAlign: 'center', color: '#ff4d00' }}>
          What We Do
        </motion.h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
          {items.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{ background: '#141414', border: '1px solid #222', borderRadius: 12, padding: '32px 24px', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>{s.icon}</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginBottom: 8 }}>{s.title}</div>
              <div style={{ color: '#888', lineHeight: 1.5 }}>{s.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section style={{ padding: '100px 20px', background: 'linear-gradient(135deg, #1a0000 0%, #ff4d00 100%)', textAlign: 'center' }}>
      <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
        <h2 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', fontWeight: 800, color: '#fff', marginBottom: 16 }}>
          Ready to wake your car up?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.1rem', marginBottom: 32 }}>
          Drop in or book online — your machine deserves more.
        </p>
        <button style={{ padding: '16px 40px', background: '#fff', color: '#d10a00', border: 'none', borderRadius: 8, fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>
          GET STARTED
        </button>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ padding: '40px 20px', background: '#090909', borderTop: '1px solid #1e1e1e' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ff4d00' }}>SUMMIT<span style={{ color: '#fff' }}>AUTO</span></div>
        <div style={{ color: '#555', fontSize: '0.85rem' }}>© 2026 Summit Automotive. Built for the drive.</div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      <Nav />
      <Hero />
      <Services />
      <ServiceMenuWithPrices />
      <PerformanceGallery />
      <AppointmentBooking />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}
