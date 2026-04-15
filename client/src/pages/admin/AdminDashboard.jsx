import { useOutletContext } from 'react-router-dom';
import { Link } from 'react-router-dom';

const statCards = [
  { key: 'projects', label: 'Total Projects', icon: '🗂️', color: '#F97316', link: '/admin/projects' },
  { key: 'requests', label: 'Project Requests', icon: '📋', color: '#FB923C', link: '/admin/requests' },
  { key: 'users', label: 'Registered Users', icon: '👥', color: '#FCD34D', link: '/admin/users' },
  { key: 'contacts', label: 'Contact Messages', icon: '✉️', color: '#10b981', link: '/admin/contacts' },
];

const AdminDashboard = () => {
  const { stats } = useOutletContext();

  return (
    <div style={{ padding: '40px' }}>
      <div style={{ marginBottom: '36px' }}>
        <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '28px', fontWeight: '800', color: '#e2e8f0', marginBottom: '6px' }}>
          Admin Overview
        </h1>
        <p style={{ color: '#64748b', fontSize: '14px' }}>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        {statCards.map((card) => (
          <Link
            key={card.key}
            to={card.link}
            style={{ textDecoration: 'none' }}
          >
            <div
              className="card"
              style={{ padding: '24px', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
            >
              <div style={{
                position: 'absolute', top: '-20px', right: '-20px',
                width: '80px', height: '80px', borderRadius: '50%',
                background: `radial-gradient(circle, ${card.color}22 0%, transparent 70%)`,
              }} />
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>{card.icon}</div>
              <div style={{ fontSize: '36px', fontWeight: '800', fontFamily: 'Space Grotesk, sans-serif', color: card.color, marginBottom: '4px' }}>
                {stats[card.key]}
              </div>
              <p style={{ fontSize: '13px', color: '#64748b' }}>{card.label}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick links */}
      <div className="card" style={{ padding: '28px' }}>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '18px', fontWeight: '700', color: '#e2e8f0', marginBottom: '20px' }}>
          Quick Actions
        </h2>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link to="/admin/projects" className="btn-primary" style={{ fontSize: '13px', padding: '10px 20px' }}>
            ➕ Add Project
          </Link>
          <Link to="/admin/requests" className="btn-secondary" style={{ fontSize: '13px', padding: '10px 20px' }}>
            📋 View Requests
          </Link>
          <Link to="/admin/users" className="btn-secondary" style={{ fontSize: '13px', padding: '10px 20px' }}>
            👥 Manage Users
          </Link>
          <Link to="/admin/contacts" className="btn-secondary" style={{ fontSize: '13px', padding: '10px 20px' }}>
            ✉️ Read Messages
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
