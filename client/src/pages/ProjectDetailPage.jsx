import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProjectById } from '../services/projectService';
import { useAuth } from '../context/AuthContext';

const categoryEmojis = {
  'AI/ML': '🤖', 'Web Development': '🌐', 'Mobile App': '📱',
  'Data Science': '📊', 'DevOps': '⚙️', 'Blockchain': '⛓️', 'Other': '💡',
};

const ProjectDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProjectById(id)
      .then((res) => setProject(res.data))
      .catch(() => navigate('/marketplace'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) {
    return (
      <div style={{ paddingTop: '70px', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <div style={{ fontSize: '40px', animation: 'spin 1s linear infinite' }}>⟳</div>
      </div>
    );
  }

  if (!project) return null;

  const emoji = categoryEmojis[project.category] || '💡';

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', padding: '100px 24px 80px' }}>
      <div style={{ maxWidth: '860px', margin: '0 auto' }}>
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          style={{
            background: 'transparent', border: 'none', color: '#64748b',
            cursor: 'pointer', fontSize: '14px', marginBottom: '32px',
            display: 'flex', alignItems: 'center', gap: '6px',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          ← Back to Marketplace
        </button>

        {/* Hero card */}
        <div className="card gradient-border" style={{ padding: '40px', marginBottom: '24px' }}>
          <div style={{
            height: '160px', borderRadius: '12px',
            background: 'linear-gradient(135deg, rgba(249,115,22,0.15), rgba(251,146,60,0.1))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '72px', marginBottom: '28px',
          }}>
            {emoji}
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
            <span className="badge badge-primary">{project.category}</span>
            {project.featured && <span className="badge badge-warning">⭐ Featured</span>}
          </div>

          <h1 style={{
            fontSize: 'clamp(24px, 4vw, 36px)',
            fontWeight: '800',
            fontFamily: 'Space Grotesk, sans-serif',
            color: '#e2e8f0',
            marginBottom: '20px',
            lineHeight: '1.25',
          }}>
            {project.title}
          </h1>

          <p style={{ fontSize: '15px', color: '#94a3b8', lineHeight: '1.8', marginBottom: '28px' }}>
            {project.description}
          </p>

          {project.tags?.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: '5px 14px', borderRadius: '100px', fontSize: '12px',
                    background: 'rgba(255,255,255,0.04)', color: '#64748b',
                    border: '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            paddingTop: '28px', borderTop: '1px solid rgba(249,115,22,0.15)',
            flexWrap: 'wrap', gap: '16px',
          }}>
            <div>
              <p style={{ fontSize: '12px', color: '#475569', marginBottom: '4px' }}>Starting Price</p>
              <div style={{
                fontSize: '38px', fontWeight: '800',
                fontFamily: 'Space Grotesk, sans-serif',
                background: 'linear-gradient(135deg, #F97316, #FB923C)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>
                ${project.price?.toLocaleString()}
              </div>
            </div>
            {isAuthenticated ? (
              <Link to="/request" state={{ projectTitle: project.title }} className="btn-primary" style={{ fontSize: '15px', padding: '14px 32px' }}>
                Request This Project →
              </Link>
            ) : (
              <Link to="/login" className="btn-primary" style={{ fontSize: '15px', padding: '14px 32px' }}>
                Login to Request →
              </Link>
            )}
          </div>
        </div>

        {/* Info cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          {[
            { icon: '📅', label: 'Added', value: new Date(project.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) },
            { icon: '🏷️', label: 'Category', value: project.category },
            { icon: '💰', label: 'Starting At', value: `$${project.price?.toLocaleString()}` },
          ].map((info) => (
            <div
              key={info.label}
              className="card"
              style={{ padding: '20px', textAlign: 'center' }}
            >
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>{info.icon}</div>
              <p style={{ fontSize: '11px', color: '#475569', marginBottom: '4px' }}>{info.label}</p>
              <p style={{ fontSize: '14px', fontWeight: '600', color: '#e2e8f0' }}>{info.value}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default ProjectDetailPage;
