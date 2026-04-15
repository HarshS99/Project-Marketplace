import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProjects } from '../services/projectService';
import ProjectCard from '../components/ProjectCard';
import AIGeneratorModal from '../components/AIGeneratorModal';

const stats = [
  { label: 'Projects Delivered', value: '500+', icon: '🚀' },
  { label: 'Happy Clients', value: '200+', icon: '😊' },
  { label: 'Categories', value: '7', icon: '📂' },
  { label: 'Avg. Rating', value: '4.9★', icon: '⭐' },
];

const services = [
  { icon: '🤖', title: 'AI & Machine Learning', desc: 'Custom ML models, NLP, computer vision, and intelligent automation solutions.' },
  { icon: '🌐', title: 'Web Development', desc: 'Full-stack web apps with React, Vue, Node.js, and cloud-native architectures.' },
  { icon: '📱', title: 'Mobile Apps', desc: 'Cross-platform iOS & Android apps with React Native and Flutter.' },
  { icon: '📊', title: 'Data Science', desc: 'Predictive analytics, BI dashboards, and data pipeline engineering.' },
  { icon: '⚙️', title: 'DevOps & Cloud', desc: 'CI/CD pipelines, Docker, Kubernetes, AWS/GCP infrastructure setup.' },
  { icon: '⛓️', title: 'Blockchain', desc: 'Smart contracts, DeFi protocols, NFT platforms, and Web3 integrations.' },
];

const HomePage = () => {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [showAI, setShowAI] = useState(false);

  useEffect(() => {
    getProjects().then((res) => {
      setFeaturedProjects(res.data.filter((p) => p.featured).slice(0, 3));
    }).catch(() => {});
  }, []);

  return (
    <div style={{ paddingTop: '70px' }}>
      {/* ───── HERO ───── */}
      <section
        style={{
          minHeight: '92vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
          padding: '80px 24px',
        }}
      >
        {/* Gradient orbs */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <div style={{
            position: 'absolute', top: '10%', left: '15%',
            width: '400px', height: '400px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(249,115,22,0.18) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }} />
          <div style={{
            position: 'absolute', bottom: '15%', right: '10%',
            width: '350px', height: '350px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(251,146,60,0.15) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }} />
          <div style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
            width: '600px', height: '600px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }} />
        </div>

        <div style={{ maxWidth: '900px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '8px 20px', borderRadius: '100px',
              background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.3)',
              marginBottom: '32px', fontSize: '13px', color: '#FB923C', fontWeight: '600',
            }}
          >
            <span style={{ animation: 'pulse 2s ease-in-out infinite' }}>✨</span>
            AI-Powered Development Marketplace
          </div>

          <h1
            className="gradient-text"
            style={{
              fontSize: 'clamp(42px, 6vw, 80px)',
              fontWeight: '800',
              lineHeight: '1.1',
              fontFamily: 'Space Grotesk, sans-serif',
              marginBottom: '24px',
            }}
          >
            Build the Future
            <br />with AI & Code
          </h1>

          <p style={{
            fontSize: 'clamp(16px, 2vw, 20px)',
            color: '#64748b',
            maxWidth: '620px',
            margin: '0 auto 40px',
            lineHeight: '1.7',
          }}>
            Browse curated AI and software projects, submit custom development requests, or let our AI generate your next big idea — all in one platform.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/marketplace" className="btn-primary" style={{ fontSize: '16px', padding: '14px 32px' }}>
              Explore Projects →
            </Link>
            <button
              id="open-ai-generator"
              onClick={() => setShowAI(true)}
              className="btn-secondary"
              style={{ fontSize: '16px', padding: '14px 32px' }}
            >
              🤖 Generate Idea
            </button>
          </div>
        </div>
      </section>

      {/* ───── STATS ───── */}
      <section style={{ padding: '60px 24px', background: 'rgba(13,13,22,0.5)' }}>
        <div
          style={{
            maxWidth: '1280px', margin: '0 auto',
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '24px',
          }}
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="card"
              style={{ textAlign: 'center', padding: '28px 20px' }}
            >
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>{s.icon}</div>
              <div
                className="gradient-text"
                style={{ fontSize: '32px', fontWeight: '800', fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {s.value}
              </div>
              <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ───── SERVICES ───── */}
      <section className="section" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2
              style={{
                fontSize: 'clamp(28px, 4vw, 44px)',
                fontWeight: '800',
                fontFamily: 'Space Grotesk, sans-serif',
                color: '#e2e8f0',
                marginBottom: '12px',
              }}
            >
              What We <span className="gradient-text">Build</span>
            </h2>
            <p style={{ color: '#64748b', fontSize: '16px', maxWidth: '500px', margin: '0 auto' }}>
              Expert development across the full spectrum of modern technology
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            {services.map((s) => (
              <div key={s.title} className="card gradient-border" style={{ padding: '28px' }}>
                <div style={{ fontSize: '36px', marginBottom: '16px' }}>{s.icon}</div>
                <h3
                  style={{
                    fontSize: '17px', fontWeight: '700',
                    color: '#e2e8f0', marginBottom: '10px',
                    fontFamily: 'Space Grotesk, sans-serif',
                  }}
                >
                  {s.title}
                </h3>
                <p style={{ fontSize: '13px', color: '#64748b', lineHeight: '1.7' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── FEATURED ───── */}
      {featuredProjects.length > 0 && (
        <section style={{ padding: '0 24px 80px' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', flexWrap: 'wrap', gap: '16px' }}>
              <h2
                style={{
                  fontSize: 'clamp(24px, 3vw, 36px)',
                  fontWeight: '800',
                  fontFamily: 'Space Grotesk, sans-serif',
                  color: '#e2e8f0',
                }}
              >
                ⭐ Featured <span className="gradient-text">Projects</span>
              </h2>
              <Link to="/marketplace" className="btn-secondary" style={{ fontSize: '14px' }}>
                View All →
              </Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
              {featuredProjects.map((p) => <ProjectCard key={p._id} project={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* ───── CTA BANNER ───── */}
      <section style={{ padding: '0 24px 80px' }}>
        <div
          style={{
            maxWidth: '1280px', margin: '0 auto',
            background: 'linear-gradient(135deg, rgba(249,115,22,0.15), rgba(251,146,60,0.1))',
            border: '1px solid rgba(249,115,22,0.25)',
            borderRadius: '24px',
            padding: 'clamp(40px, 5vw, 72px)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute', top: '-80px', right: '-80px',
            width: '300px', height: '300px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(249,115,22,0.2) 0%, transparent 70%)',
            filter: 'blur(30px)',
          }} />
          <h2
            style={{
              fontSize: 'clamp(26px, 4vw, 44px)',
              fontWeight: '800',
              fontFamily: 'Space Grotesk, sans-serif',
              color: '#e2e8f0',
              marginBottom: '16px',
            }}
          >
            Have a Project in Mind?
          </h2>
          <p style={{ color: '#64748b', fontSize: '16px', maxWidth: '500px', margin: '0 auto 32px', lineHeight: '1.7' }}>
            Submit your requirements and our team will reach out within 24 hours with a custom proposal.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/request" className="btn-primary" style={{ fontSize: '15px', padding: '13px 30px' }}>
              Submit Request →
            </Link>
            <Link to="/contact" className="btn-secondary" style={{ fontSize: '15px', padding: '13px 30px' }}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {showAI && <AIGeneratorModal onClose={() => setShowAI(false)} />}

      <style>{`
        @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.2)} }
      `}</style>
    </div>
  );
};

export default HomePage;
