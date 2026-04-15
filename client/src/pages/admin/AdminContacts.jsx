import { useState, useEffect } from 'react';
import { getAllContacts } from '../../services/contactService';

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    getAllContacts().then((r) => setContacts(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: '40px' }}>
      <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '26px', fontWeight: '800', color: '#e2e8f0', marginBottom: '32px' }}>
        ✉️ Contact Messages ({contacts.length})
      </h1>

      {loading ? (
        <div style={{ color: '#64748b' }}>Loading messages...</div>
      ) : contacts.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>📭</div>
          <p style={{ color: '#64748b' }}>No contact messages yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {contacts.map((c) => (
            <div
              key={c._id}
              className="card"
              style={{ padding: '20px', cursor: 'pointer' }}
              onClick={() => setExpanded(expanded === c._id ? null : c._id)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg, #F97316, #FB923C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: '700', color: '#fff', flexShrink: 0 }}>
                    {c.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: '600', color: '#e2e8f0' }}>{c.name}</p>
                    <p style={{ fontSize: '12px', color: '#64748b' }}>{c.email}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', align: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '12px', color: '#475569' }}>
                    {new Date(c.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </span>
                  <span style={{ fontSize: '12px', color: '#FB923C' }}>{expanded === c._id ? '▲' : '▼'}</span>
                </div>
              </div>

              {expanded === c._id && (
                <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid rgba(249,115,22,0.1)' }}>
                  <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: '1.7' }}>{c.message}</p>
                  <a
                    href={`mailto:${c.email}`}
                    onClick={(e) => e.stopPropagation()}
                    className="btn-secondary"
                    style={{ display: 'inline-flex', marginTop: '14px', fontSize: '12px', padding: '8px 16px' }}
                  >
                    📧 Reply via Email
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminContacts;
