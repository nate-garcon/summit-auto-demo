import { useState } from 'react';
import { motion } from 'framer-motion';

const SERVICE_OPTIONS = [
  'Performance Tune',
  'Suspension Install',
  'Wheel & Tire Package',
  'Oil Change',
  'State Inspection',
  'ECU Flash',
];

function getDayOptions() {
  const days = [];
  const today = new Date();
  for (let i = 1; i <= 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d.toISOString().split('T')[0]);
  }
  return days;
}

const TIME_SLOTS = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];

export default function AppointmentBooking() {
  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!service || !date || !time || !name || !phone) return;
    setSubmitted(true);
  };

  return (
    <section style={{ padding: '80px 20px', background: '#111', color: '#fff' }}>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 8, textAlign: 'center', color: '#ff4d00' }}
        >
          Book an Appointment
        </motion.h2>
        <p style={{ textAlign: 'center', color: '#888', marginBottom: 48 }}>
          Schedule your next service visit
        </p>

        {submitted ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{
              textAlign: 'center',
              padding: '40px',
              background: '#1a1a1a',
              borderRadius: 12,
              border: '1px solid #ff4d00',
            }}
          >
            <div style={{ fontSize: '2rem', marginBottom: 12 }}>✅</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: 8 }}>Request Received!</div>
            <div style={{ color: '#888' }}>
              We'll confirm your appointment for {name} at {time} on {date}.
            </div>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
          >
            <div>
              <label style={{ display: 'block', marginBottom: 6, color: '#aaa', fontSize: '0.9rem' }}>Service Type</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: '#1a1a1a',
                  color: '#fff',
                  border: '1px solid #333',
                  borderRadius: 8,
                  fontSize: '1rem',
                }}
              >
                <option value="">Select a service...</option>
                {SERVICE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={{ display: 'block', marginBottom: 6, color: '#aaa', fontSize: '0.9rem' }}>Preferred Date</label>
                <select
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: '#1a1a1a',
                    color: '#fff',
                    border: '1px solid #333',
                    borderRadius: 8,
                    fontSize: '1rem',
                  }}
                >
                  <option value="">Pick a date...</option>
                  {getDayOptions().map((d) => (
                    <option key={d} value={d}>{new Date(d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 6, color: '#aaa', fontSize: '0.9rem' }}>Time Slot</label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: '#1a1a1a',
                    color: '#fff',
                    border: '1px solid #333',
                    borderRadius: 8,
                    fontSize: '1rem',
                  }}
                >
                  <option value="">Select time...</option>
                  {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={{ display: 'block', marginBottom: 6, color: '#aaa', fontSize: '0.9rem' }}>Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Marcus Johnson"
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: '#1a1a1a',
                    color: '#fff',
                    border: '1px solid #333',
                    borderRadius: 8,
                    fontSize: '1rem',
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 6, color: '#aaa', fontSize: '0.9rem' }}>Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(555) 867-5309"
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: '#1a1a1a',
                    color: '#fff',
                    border: '1px solid #333',
                    borderRadius: 8,
                    fontSize: '1rem',
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              style={{
                marginTop: 8,
                padding: '16px',
                background: '#ff4d00',
                color: '#fff',
                border: 'none',
                borderRadius: 8,
                fontSize: '1.1rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Request Appointment
            </button>
          </motion.form>
        )}
      </div>
    </section>
  );
}
