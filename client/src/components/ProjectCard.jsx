import { Link } from 'react-router-dom';

const categoryEmojis = {
  'AI/ML': '🤖', 'Web Development': '🌐', 'Mobile App': '📱',
  'Data Science': '📊', 'DevOps': '⚙️', 'Blockchain': '⛓️', 'Other': '💡',
};

const ProjectCard = ({ project }) => {
  const emoji = categoryEmojis[project.category] || '💡';

  return (
    <div className="card gradient-border" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>

      {/* Image area */}
      <div style={{
        height: '160px',
        background: 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(251,146,60,0.08))',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '68px', position: 'relative',
        borderBottom: '1px solid rgba(249,115,22,0.1)',
      }}>
        {emoji}

        {project.featured && (
          <div style={{
            position: 'absolute', top: '12px', left: '12px',
            background: 'linear-gradient(135deg, #F97316, #FB923C)',
            color: '#fff', fontSize: '11px', fontWeight: '700',
            padding: '3px 10px', borderRadius: '100px',
            boxShadow: '0 2px 8px rgba(249,115,22,0.4)',
            fontFamily: 'Inter, sans-serif',
          }}>
            ⭐ Featured
          </div>
        )}

        <div style={{
          position: 'absolute', bottom: '10px', right: '12px',
          background: 'rgba(249,115,22,0.15)',
          border: '1px solid rgba(249,115,22,0.3)',
          color: '#FB923C', fontSize: '11px', fontWeight: '600',
          padding: '2px 10px', borderRadius: '6px',
          fontFamily: 'Inter, sans-serif',
        }}>
          {project.category}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>

        <Link to={`/marketplace/${project._id}`} style={{ textDecoration: 'none' }}>
          <h3 style={{
            fontSize: '16px', fontWeight: '700', color: '#e2e8f0',
            fontFamily: 'Space Grotesk, sans-serif', lineHeight: '1.35',
            transition: 'color 0.2s',
            display: '-webkit-box', WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}
            onMouseEnter={e => e.currentTarget.style.color = '#F97316'}
            onMouseLeave={e => e.currentTarget.style.color = '#e2e8f0'}
          >
            {project.title}
          </h3>
        </Link>

        <p style={{
          fontSize: '13px', color: '#64748b', lineHeight: '1.6',
          display: '-webkit-box', WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical', overflow: 'hidden',
          fontFamily: 'Inter, sans-serif',
        }}>
          {project.description}
        </p>

        {project.tags?.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {project.tags.slice(0, 3).map(tag => (
              <span key={tag} style={{
                fontSize: '11px', padding: '3px 10px',
                background: 'rgba(249,115,22,0.08)',
                color: '#FB923C',
                border: '1px solid rgba(249,115,22,0.2)',
                borderRadius: '100px',
                fontFamily: 'Inter, sans-serif', fontWeight: '500',
              }}>
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div style={{
          marginTop: 'auto', paddingTop: '14px',
          borderTop: '1px solid rgba(249,115,22,0.1)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div>
            <p style={{ fontSize: '11px', color: '#475569', marginBottom: '3px' }}>Starting at</p>
            <div style={{
              fontSize: '24px', fontWeight: '800',
              fontFamily: 'Space Grotesk, sans-serif',
              background: 'linear-gradient(135deg, #F97316, #FB923C)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              ${project.price?.toLocaleString()}
            </div>
          </div>

          <Link
            to={`/marketplace/${project._id}`}
            className="btn-primary"
            style={{ fontSize: '13px', padding: '9px 18px' }}
          >
            View →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
