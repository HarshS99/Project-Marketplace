import { useState, useEffect } from 'react';
import { getAllRequests, updateRequestStatus } from '../../services/requestService';

const STATUSES = ['pending', 'accepted', 'in-progress', 'completed', 'rejected'];

const statusColors = {
  pending:      { bg: 'rgba(245,158,11,0.15)', color: '#fbbf24' },
  accepted:     { bg: 'rgba(249,115,22,0.15)',  color: '#FB923C' },
  'in-progress':{ bg: 'rgba(6,182,212,0.15)',   color: '#FCD34D' },
  completed:    { bg: 'rgba(16,185,129,0.15)',   color: '#34d399' },
  rejected:     { bg: 'rgba(239,68,68,0.15)',    color: '#f87171' },
};

const AdminRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [msg, setMsg] = useState('');

  useEffect(() => { fetchRequests(); }, []);

  const fetchRequests = () => {
    setLoading(true);
    getAllRequests().then((r) => setRequests(r.data)).finally(() => setLoading(false));
  };

  const handleStatusChange = async (id, status) => {
    setUpdating(id);
    try {
      const res = await updateRequestStatus(id, status);
      setRequests((prev) => prev.map((r) => r._id === id ? res.data : r));
      setMsg('✅ Status updated');
    } catch { setMsg('❌ Update failed'); }
    finally {
      setUpdating(null);
      setTimeout(() => setMsg(''), 3000);
    }
  };

  return (
    <div style={{ padding: '40px' }}>
      <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '26px', fontWeight: '800', color: '#e2e8f0', marginBottom: '32px' }}>
        📋 Project Requests
      </h1>

      {msg && (
        <div style={{ padding: '12px 18px', borderRadius: '10px', marginBottom: '20px', fontSize: '14px',
          background: msg.startsWith('✅') ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
          border: msg.startsWith('✅') ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(239,68,68,0.3)',
          color: msg.startsWith('✅') ? '#34d399' : '#f87171',
        }}>{msg}</div>
      )}

      {loading ? (
        <div style={{ color: '#64748b' }}>Loading requests...</div>
      ) : requests.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>📭</div>
          <p style={{ color: '#64748b' }}>No requests submitted yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {requests.map((req) => {
            const st = statusColors[req.status] || statusColors.pending;
            return (
              <div key={req._id} className="card" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px', flexWrap: 'wrap', gap: '12px' }}>
                  <div>
                    <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#e2e8f0', fontFamily: 'Space Grotesk, sans-serif', marginBottom: '4px' }}>
                      {req.projectTitle}
                    </h3>
                    <p style={{ fontSize: '12px', color: '#475569' }}>
                      By <strong style={{ color: '#94a3b8' }}>{req.userId?.name || 'Unknown'}</strong>
                      {' · '}{req.userId?.email}
                      {' · '}{new Date(req.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="badge" style={{ background: st.bg, color: st.color }}>{req.status}</span>
                </div>

                <p style={{ fontSize: '13px', color: '#64748b', lineHeight: '1.7', marginBottom: '16px' }}>
                  {req.requirements.slice(0, 200)}{req.requirements.length > 200 ? '...' : ''}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                  <div style={{ display: 'flex', gap: '20px', fontSize: '12px', color: '#475569' }}>
                    <span>💰 {req.budget}</span>
                    <span>📅 Deadline: {req.deadline}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {STATUSES.map((s) => (
                      <button
                        key={s}
                        onClick={() => handleStatusChange(req._id, s)}
                        disabled={req.status === s || updating === req._id}
                        style={{
                          padding: '5px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: '600',
                          background: req.status === s ? statusColors[s].bg : 'rgba(255,255,255,0.04)',
                          border: req.status === s ? `1px solid ${statusColors[s].color}40` : '1px solid rgba(255,255,255,0.08)',
                          color: req.status === s ? statusColors[s].color : '#64748b',
                          cursor: req.status === s ? 'default' : 'pointer',
                          opacity: updating === req._id ? 0.6 : 1,
                          fontFamily: 'Inter, sans-serif',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminRequests;
