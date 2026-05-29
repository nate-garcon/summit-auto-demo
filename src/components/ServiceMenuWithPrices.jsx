import { motion } from 'framer-motion';

const services = [
  { name: 'Performance Tune', price: 299, desc: 'ECU remap for max horsepower & torque gains' },
  { name: 'Suspension Install', price: 350, desc: 'Coilovers, lowering kits, or lift kits installed' },
  { name: 'Wheel & Tire Package', price: 450, desc: 'Mount, balance, and install new rubber' },
  { name: 'Oil Change', price: 55, desc: 'Full synthetic or conventional — your call' },
  { name: 'State Inspection', price: 50, desc: 'Safety & emissions ready' },
  { name: 'ECU Flash', price: 199, desc: 'Pre-loaded tune files for specific makes' },
];

export default function ServiceMenuWithPrices() {
  return (
    <section style={{ padding: '80px 20px', background: '#0a0a0a', color: '#fff' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 8, textAlign: 'center', color: '#ff4d00' }}
        >
          Service Menu
        </motion.h2>
        <p style={{ textAlign: 'center', color: '#888', marginBottom: 48 }}>
          Transparent pricing — no surprises
        </p>
        <div style={{ display: 'grid', gap: 16 }}>
          {services.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px 28px',
                background: '#141414',
                border: '1px solid #222',
                borderRadius: 8,
              }}
            >
              <div>
                <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>{s.name}</div>
                <div style={{ color: '#888', fontSize: '0.9rem', marginTop: 4 }}>{s.desc}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <span style={{ fontSize: '1.4rem', fontWeight: 700, color: '#ff4d00' }}>${s.price}</span>
                <button
                  style={{
                    padding: '8px 20px',
                    background: '#ff4d00',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 6,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Book
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
