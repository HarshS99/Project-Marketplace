import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getProjects } from '../../services/projectService';
import { getAllRequests } from '../../services/requestService';
import { getAllContacts } from '../../services/contactService';
import { getAllUsers } from '../../services/authService';

const navItems = [
  { to: '/admin', label: 'Overview', icon: '📊', end: true },
  { to: '/admin/projects', label: 'Projects', icon: '🗂️' },
  { to: '/admin/requests', label: 'Requests', icon: '📋' },
  { to: '/admin/users', label: 'Users', icon: '👥' },
  { to: '/admin/contacts', label: 'Messages', icon: '✉️' },
];

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [stats, setStats] = useState({ projects: 0, requests: 0, users: 0, contacts: 0 });

  useEffect(() => {
    Promise.all([getProjects(), getAllRequests(), getAllUsers(), getAllContacts()])
      .then(([p, r, u, c]) => setStats({ projects: p.data.length, requests: r.data.length, users: u.data.length, contacts: c.data.length }))
      .catch(() => {});
  }, []);

  const handleLogout = () => { logout(); navigate('/'); };

  const isActive = (to, end) => end ? location.pathname === to : location.pathname.startsWith(to);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', paddingTop: '0' }}>
      {/* Sidebar */}
      <aside style={{
        width: '260px', background: 'rgba(13,13,22,0.98)', borderRight: '1px solid rgba(249,115,22,0.15)',
        display: 'flex', flexDirection: 'column', padding: '24px 16px', flexShrink: 0,
        position: 'fixed', top: 0, left: 0, height: '100vh', overflowY: 'auto', zIndex: 100,
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', marginBottom: '32px', padding: '8px' }}>
          <div style={{ width: '34px', height: '34px', borderRadius: '9px', background: 'linear-gradient(135deg, #F97316, #FB923C)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>⚡</div>
          <span className="gradient-text" style={{ fontSize: '18px', fontWeight: '700', fontFamily: 'Space Grotesk, sans-serif' }}>AIMarket</span>
        </Link>

        <div style={{ padding: '12px', background: 'rgba(249,115,22,0.08)', borderRadius: '12px', marginBottom: '24px', border: '1px solid rgba(249,115,22,0.15)' }}>
          <p style={{ fontSize: '11px', color: '#475569', marginBottom: '2px' }}>Signed in as</p>
          <p style={{ fontSize: '13px', fontWeight: '600', color: '#e2e8f0' }}>{user?.name}</p>
          <span className="badge badge-primary" style={{ fontSize: '10px', marginTop: '4px' }}>Admin</span>
        </div>

        <nav style={{ flex: 1 }}>
          <p style={{ fontSize: '11px', color: '#475569', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0 8px', marginBottom: '8px' }}>Navigation</p>
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              style={{
                display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px',
                borderRadius: '10px', textDecoration: 'none', marginBottom: '4px',
                fontSize: '14px', fontWeight: '500',
                background: isActive(item.to, item.end) ? 'rgba(249,115,22,0.15)' : 'transparent',
                color: isActive(item.to, item.end) ? '#FB923C' : '#64748b',
                border: isActive(item.to, item.end) ? '1px solid rgba(249,115,22,0.2)' : '1px solid transparent',
                transition: 'all 0.2s ease',
              }}
            >
              <span style={{ fontSize: '16px' }}>{item.icon}</span>
              {item.label}
              {item.label === 'Requests' && stats.requests > 0 && (
                <span className="badge badge-warning" style={{ fontSize: '10px', marginLeft: 'auto' }}>{stats.requests}</span>
              )}
            </Link>
          ))}
        </nav>

        <div style={{ paddingTop: '16px', borderTop: '1px solid rgba(249,115,22,0.1)' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '10px', textDecoration: 'none', fontSize: '13px', color: '#64748b', marginBottom: '8px' }}>
            🏠 Back to Site
          </Link>
          <button onClick={handleLogout} style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', fontSize: '13px', fontWeight: '600', cursor: 'pointer', textAlign: 'left', fontFamily: 'Inter, sans-serif', display: 'flex', alignItems: 'center', gap: '10px' }}>
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ marginLeft: '260px', flex: 1, minHeight: '100vh', background: 'var(--color-dark)' }}>
        <Outlet context={{ stats }} />
      </main>
    </div>
  );
};

export default AdminLayout;
