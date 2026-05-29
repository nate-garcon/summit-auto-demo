import { useState } from 'react';
import { motion } from 'framer-motion';

const faqs = [
  {
    q: 'Do you warranty your work?',
    a: 'Yes — all labor is backed by our 12-month/12,000-mile warranty. Parts follow manufacturer terms.',
  },
  {
    q: 'How long does a tune take?',
    a: 'Most ECU tunes are completed same-day if the vehicle is here by 9 AM. Flash tunes take under an hour.',
  },
  {
    q: 'Can you install aftermarket parts I provide?',
    a: 'Absolutely. Bring your parts and we\'ll handle the install. Labor rates apply based on complexity.',
  },
  {
    q: 'Do you work on diesels?',
    a: 'Yes — our shop handles both gas and diesel vehicles. Diesel tuning and deletes are a specialty.',
  },
  {
    q: "What's your turnaround time?",
    a: 'Most services: 1–2 days. Performance builds: 3–5 days. We\'ll give you a firm ETA at drop-off.',
  },
];

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      style={{
        borderBottom: '1px solid #222',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          padding: '20px 0',
          background: 'none',
          border: 'none',
          color: '#fff',
          fontSize: '1.05rem',
          fontWeight: 600,
          textAlign: 'left',
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {item.q}
        <span style={{ color: '#ff4d00', fontSize: '1.2rem', transition: 'transform 0.2s', transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}>+</span>
      </button>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          style={{ overflow: 'hidden', color: '#aaa', paddingBottom: 20, lineHeight: 1.6 }}
        >
          {item.a}
        </motion.div>
      )}
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section style={{ padding: '80px 20px', background: '#111' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 8, textAlign: 'center', color: '#ff4d00' }}
        >
          FAQ
        </motion.h2>
        <p style={{ textAlign: 'center', color: '#888', marginBottom: 48 }}>
          Common questions — straight answers
        </p>
        <div>
          {faqs.map((item, i) => (
            <FAQItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
