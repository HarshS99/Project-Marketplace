import { useState, useEffect } from 'react';
import { getAllUsers } from '../../services/authService';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllUsers().then((r) => setUsers(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: '40px' }}>
      <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '26px', fontWeight: '800', color: '#e2e8f0', marginBottom: '32px' }}>
        👥 Users ({users.length})
      </h1>

      {loading ? (
        <div style={{ color: '#64748b' }}>Loading users...</div>
      ) : (
        <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ background: 'rgba(249,115,22,0.08)', borderBottom: '1px solid rgba(249,115,22,0.15)' }}>
                {['#', 'Name', 'Email', 'Role', 'Joined'].map((h) => (
                  <th key={h} style={{ padding: '14px 18px', textAlign: 'left', color: '#64748b', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={u._id} style={{ borderBottom: i < users.length - 1 ? '1px solid rgba(249,115,22,0.08)' : 'none' }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(249,115,22,0.04)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '14px 18px', color: '#475569' }}>{i + 1}</td>
                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #F97316, #FB923C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '700', color: '#fff', flexShrink: 0 }}>
                        {u.name?.charAt(0).toUpperCase()}
                      </div>
                      <span style={{ color: '#e2e8f0', fontWeight: '500' }}>{u.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '14px 18px', color: '#64748b' }}>{u.email}</td>
                  <td style={{ padding: '14px 18px' }}>
                    <span className={`badge ${u.role === 'admin' ? 'badge-info' : 'badge-primary'}`}>
                      {u.role === 'admin' ? '👑 Admin' : '👤 User'}
                    </span>
                  </td>
                  <td style={{ padding: '14px 18px', color: '#475569' }}>
                    {new Date(u.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && (
            <div style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>No users found.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
