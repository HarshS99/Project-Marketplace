import { useState } from 'react';
import { submitContact } from '../services/contactService';

const contactInfo = [
  { icon: '📧', label: 'Email', value: 'hello@aimarket.dev' },
  { icon: '💬', label: 'Response Time', value: 'Within 24 hours' },
  { icon: '🌍', label: 'Availability', value: 'Mon – Fri, 9am – 6pm IST' },
  { icon: '🚀', label: 'Project Start', value: 'As fast as 48 hours' },
];

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);
    try {
      await submitContact(form);
      setSuccess(true);
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', padding: '100px 24px 80px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{
            fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: '800', color: '#e2e8f0', marginBottom: '12px',
          }}>
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p style={{ color: '#64748b', fontSize: '16px', maxWidth: '460px', margin: '0 auto' }}>
            Have a question or project idea? We'd love to hear from you.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.4fr)', gap: '40px', alignItems: 'start' }}>
          {/* Info panel */}
          <div>
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="card"
                style={{ padding: '20px 24px', marginBottom: '16px', display: 'flex', gap: '16px', alignItems: 'center' }}
              >
                <div style={{ fontSize: '28px' }}>{info.icon}</div>
                <div>
                  <p style={{ fontSize: '12px', color: '#475569', marginBottom: '3px' }}>{info.label}</p>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#e2e8f0' }}>{info.value}</p>
                </div>
              </div>
            ))}

            <div
              style={{
                marginTop: '24px', padding: '24px',
                background: 'linear-gradient(135deg, rgba(249,115,22,0.1), rgba(251,146,60,0.08))',
                border: '1px solid rgba(249,115,22,0.2)', borderRadius: '16px',
              }}
            >
              <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: '1.7' }}>
                💡 <strong style={{ color: '#FB923C' }}>Pro tip:</strong> For faster responses on project requests, use the{' '}
                <strong style={{ color: '#e2e8f0' }}>Submit Request</strong> form — it captures all the details we need to send you a quote.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div className="card gradient-border" style={{ padding: '36px' }}>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '20px', fontWeight: '700', color: '#e2e8f0', marginBottom: '24px' }}>
              Send a Message
            </h2>

            {success && (
              <div style={{
                padding: '14px 18px', borderRadius: '10px', marginBottom: '20px',
                background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)',
                color: '#34d399', fontSize: '14px', fontWeight: '500',
              }}>
                ✅ Message sent! We'll get back to you within 24 hours.
              </div>
            )}
            {error && (
              <div style={{
                padding: '14px 18px', borderRadius: '10px', marginBottom: '20px',
                background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                color: '#f87171', fontSize: '14px',
              }}>
                ⚠️ {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: '#94a3b8', marginBottom: '8px' }}>Name *</label>
                  <input id="contact-name" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="input-field" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: '#94a3b8', marginBottom: '8px' }}>Email *</label>
                  <input id="contact-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className="input-field" />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: '#94a3b8', marginBottom: '8px' }}>Message *</label>
                <textarea id="contact-message" required rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about yourself and what you're looking to build..." className="input-field" style={{ resize: 'vertical', lineHeight: '1.6' }} />
              </div>
              <button id="contact-submit" type="submit" disabled={loading} className="btn-primary" style={{ justifyContent: 'center', opacity: loading ? 0.7 : 1 }}>
                {loading ? '⟳ Sending...' : '✉️ Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 768px) { div[style*="grid-template-columns: minmax(0,1fr) minmax(0,1.4fr)"] { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
};

export default ContactPage;
