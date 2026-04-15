import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { submitRequest, getUserRequests } from '../services/requestService';

const statusStyles = {
  pending:     { bg: 'rgba(245,158,11,0.15)', color: '#fbbf24' },
  accepted:    { bg: 'rgba(249,115,22,0.15)',  color: '#FB923C' },
  'in-progress':{ bg: 'rgba(6,182,212,0.15)', color: '#FCD34D' },
  completed:   { bg: 'rgba(16,185,129,0.15)', color: '#34d399' },
  rejected:    { bg: 'rgba(239,68,68,0.15)',  color: '#f87171' },
};

const RequestPage = () => {
  const location = useLocation();
  const prefilled = location.state?.projectTitle || '';
  const [form, setForm] = useState({
    projectTitle: prefilled,
    requirements: '',
    budget: '',
    deadline: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [myRequests, setMyRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(true);

  useEffect(() => {
    getUserRequests()
      .then((res) => setMyRequests(res.data))
      .catch(() => {})
      .finally(() => setLoadingRequests(false));
  }, [success]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);
    try {
      await submitRequest(form);
      setSuccess(true);
      setForm({ projectTitle: '', requirements: '', budget: '', deadline: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', padding: '100px 24px 80px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <h1 style={{
          fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(26px, 4vw, 40px)',
          fontWeight: '800', color: '#e2e8f0', marginBottom: '8px',
        }}>
          📋 Submit a <span className="gradient-text">Project Request</span>
        </h1>
        <p style={{ color: '#64748b', marginBottom: '40px', fontSize: '15px' }}>
          Tell us about your project and we'll get back to you within 24 hours.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,0.9fr)', gap: '32px', alignItems: 'start' }}>
          {/* Form */}
          <div className="card gradient-border" style={{ padding: '36px' }}>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '18px', fontWeight: '700', color: '#e2e8f0', marginBottom: '24px' }}>
              Project Details
            </h2>

            {success && (
              <div style={{
                padding: '14px 18px', borderRadius: '10px', marginBottom: '20px',
                background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)',
                color: '#34d399', fontSize: '14px', fontWeight: '500',
              }}>
                ✅ Request submitted successfully! We'll be in touch shortly.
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
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: '#94a3b8', marginBottom: '8px' }}>
                  Project Title *
                </label>
                <input
                  id="req-title"
                  type="text"
                  required
                  value={form.projectTitle}
                  onChange={(e) => setForm({ ...form, projectTitle: e.target.value })}
                  placeholder="e.g. AI Chatbot for Customer Support"
                  className="input-field"
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: '#94a3b8', marginBottom: '8px' }}>
                  Requirements *
                </label>
                <textarea
                  id="req-requirements"
                  required
                  rows={5}
                  value={form.requirements}
                  onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                  placeholder="Describe your project in detail — features, tech stack preferences, integrations needed..."
                  className="input-field"
                  style={{ resize: 'vertical', lineHeight: '1.6' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: '#94a3b8', marginBottom: '8px' }}>
                    Budget Range *
                  </label>
                  <select
                    id="req-budget"
                    required
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="input-field"
                    style={{ cursor: 'pointer' }}
                  >
                    <option value="">Select budget</option>
                    <option>Under $1,000</option>
                    <option>$1,000 – $3,000</option>
                    <option>$3,000 – $7,000</option>
                    <option>$7,000 – $15,000</option>
                    <option>$15,000+</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: '#94a3b8', marginBottom: '8px' }}>
                    Deadline *
                  </label>
                  <input
                    id="req-deadline"
                    type="date"
                    required
                    value={form.deadline}
                    onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                    className="input-field"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>
              <button
                id="req-submit"
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={{ justifyContent: 'center', marginTop: '8px', opacity: loading ? 0.7 : 1 }}
              >
                {loading ? '⟳ Submitting...' : '📨 Submit Request'}
              </button>
            </form>
          </div>

          {/* My requests */}
          <div>
            <h2 style={{
              fontFamily: 'Space Grotesk, sans-serif', fontSize: '18px',
              fontWeight: '700', color: '#e2e8f0', marginBottom: '20px',
            }}>
              My Requests
            </h2>
            {loadingRequests ? (
              <div style={{ color: '#64748b', fontSize: '14px' }}>Loading...</div>
            ) : myRequests.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
                <div style={{ fontSize: '40px', marginBottom: '12px' }}>📭</div>
                <p style={{ color: '#64748b', fontSize: '14px' }}>No requests yet. Submit your first project above!</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {myRequests.map((req) => {
                  const st = statusStyles[req.status] || statusStyles.pending;
                  return (
                    <div key={req._id} className="card" style={{ padding: '18px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                        <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#e2e8f0', flex: 1, marginRight: '12px' }}>
                          {req.projectTitle}
                        </h4>
                        <span className="badge" style={{ background: st.bg, color: st.color, flexShrink: 0 }}>
                          {req.status}
                        </span>
                      </div>
                      <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '6px', lineHeight: '1.5' }}>
                        {req.requirements.slice(0, 100)}{req.requirements.length > 100 ? '...' : ''}
                      </p>
                      <div style={{ display: 'flex', gap: '16px', fontSize: '11px', color: '#475569' }}>
                        <span>💰 {req.budget}</span>
                        <span>📅 {req.deadline}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 768px) { div[style*="grid-template-columns: minmax"] { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
};

export default RequestPage;
