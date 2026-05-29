import { motion } from 'framer-motion';

const builds = [
  {
    title: 'Stage 2 Tune — MK7 GTI',
    mods: 'IE Stage 2 ECU, DSG tune, intake, downpipe, exhaust',
    gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
  },
  {
    title: 'Lift Kit — Silverado',
    mods: 'Rough Country 6" lift, 35" Falken tires, color-matched bumper',
    gradient: 'linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 50%, #1a1a1a 100%)',
  },
  {
    title: 'Widebody Kit — Mustang',
    mods: 'Racing Dynamics widebody, carbon fiber hood, 20" wheels',
    gradient: 'linear-gradient(135deg, #3a0000 0%, #5a0000 50%, #7a0000 100%)',
  },
  {
    title: 'Bagged — Caddy ATS',
    mods: 'Air Lift Performance kit,accuAir comp, 20" Forgestar wheels',
    gradient: 'linear-gradient(135deg, #1a1a1a 0%, #2c2c2c 50%, #1a1a1a 100%)',
  },
  {
    title: 'Boost Build — STI',
    mods: 'Built EJ25, turbo kit, intercooler, flex fuel, 500+ whp',
    gradient: 'linear-gradient(135deg, #0d1b2a 0%, #1b263b 50%, #415a77 100%)',
  },
  {
    title: 'Track Prep — Cayman',
    mods: 'Cage, coilovers, lightweight interior strip, carbon brakes',
    gradient: 'linear-gradient(135deg, #2d2000 0%, #4a3500 50%, #5c4400 100%)',
  },
];

export default function PerformanceGallery() {
  return (
    <section style={{ padding: '80px 20px', background: '#0a0a0a', color: '#fff' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 8, textAlign: 'center', color: '#ff4d00' }}
        >
          builds we've turned loose
        </motion.h2>
        <p style={{ textAlign: 'center', color: '#888', marginBottom: 48 }}>
          Real work. Real results. Real cars.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
          {builds.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              style={{
                borderRadius: 12,
                overflow: 'hidden',
                background: '#141414',
                border: '1px solid #222',
                cursor: 'pointer',
              }}
            >
              <div style={{ height: 180, background: b.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontSize: '3rem', opacity: 0.3 }}>🏎️</div>
              </div>
              <div style={{ padding: '20px' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 6 }}>{b.title}</div>
                <div style={{ color: '#888', fontSize: '0.875rem', marginBottom: 14 }}>{b.mods}</div>
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  style={{ color: '#ff4d00', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none' }}
                >
                  View Build →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
