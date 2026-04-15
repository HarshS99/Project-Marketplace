import { Link } from 'react-router-dom';

const Footer = () => (
  <footer style={{ fontFamily: 'Inter, sans-serif' }}>

    {/* Main footer */}
    <div style={{
      background: 'rgba(13,13,26,0.98)',
      borderTop: '1px solid rgba(249,115,22,0.15)',
      padding: '64px 24px 40px',
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>

        {/* Top row: Logo + Tagline */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '40px', marginBottom: '56px' }}>
          <div style={{ maxWidth: '320px' }}>
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: '38px', height: '38px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #F97316, #FB923C)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '20px', boxShadow: '0 4px 14px rgba(249,115,22,0.35)',
              }}>⚡</div>
              <span style={{
                fontFamily: 'Space Grotesk, sans-serif', fontWeight: '800', fontSize: '22px',
                background: 'linear-gradient(135deg, #F97316, #FB923C, #FCD34D)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>AIMarket</span>
            </Link>
            <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.7' }}>
              India's leading AI & software project marketplace. Build smart, ship faster, grow bigger.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              {['𝕏', 'in', '⬡', '📘'].map((icon, i) => (
                <div key={i} style={{
                  width: '36px', height: '36px', borderRadius: '8px',
                  background: 'rgba(249,115,22,0.08)',
                  border: '1px solid rgba(249,115,22,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#F97316', fontSize: '14px', fontWeight: '700', cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(249,115,22,0.18)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(249,115,22,0.08)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >{icon}</div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '40px', flex: 1, maxWidth: '700px' }}>
            {[
              {
                title: 'Platform',
                links: [
                  { label: 'Marketplace', to: '/marketplace' },
                  { label: 'Submit Request', to: '/request' },
                  { label: 'AI Idea Generator', to: '/' },
                  { label: 'Project Details', to: '/marketplace' },
                ],
              },
              {
                title: 'Categories',
                links: [
                  { label: '🤖 AI / ML', to: '/marketplace' },
                  { label: '🌐 Web Dev', to: '/marketplace' },
                  { label: '📱 Mobile Apps', to: '/marketplace' },
                  { label: '📊 Data Science', to: '/marketplace' },
                ],
              },
              {
                title: 'Company',
                links: [
                  { label: 'About Us', to: '/' },
                  { label: 'Contact', to: '/contact' },
                  { label: 'Privacy Policy', to: '/' },
                  { label: 'Terms of Use', to: '/' },
                ],
              },
            ].map(col => (
              <div key={col.title}>
                <h4 style={{
                  color: '#e2e8f0', fontWeight: '700', fontSize: '14px',
                  marginBottom: '16px', fontFamily: 'Space Grotesk, sans-serif',
                  letterSpacing: '0.03em',
                }}>
                  {col.title}
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {col.links.map(link => (
                    <li key={link.label}>
                      <Link to={link.to} style={{
                        color: '#64748b', fontSize: '13px', textDecoration: 'none',
                        transition: 'color 0.2s ease', fontFamily: 'Inter, sans-serif',
                      }}
                        onMouseEnter={e => e.currentTarget.style.color = '#F97316'}
                        onMouseLeave={e => e.currentTarget.style.color = '#64748b'}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom divider */}
        <div style={{
          borderTop: '1px solid rgba(249,115,22,0.1)',
          paddingTop: '28px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <p style={{ color: '#475569', fontSize: '13px' }}>
            © {new Date().getFullYear()} AIMarket. All rights reserved. Built with ❤️ for innovators.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            {['Privacy', 'Terms', 'Cookies'].map(l => (
              <a key={l} href="#" style={{
                color: '#475569', fontSize: '13px', textDecoration: 'none',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = '#F97316'}
                onMouseLeave={e => e.currentTarget.style.color = '#475569'}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
