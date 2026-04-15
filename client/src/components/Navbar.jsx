import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { to: '/',            label: 'Home' },
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/request',     label: 'Request Project', protected: true },
  { to: '/contact',     label: 'Contact' },
];

const Navbar = () => {
  const { user, logout, isAdmin, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); setMobileOpen(false); };
  const isActive = (to) => location.pathname === to;

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: 'rgba(13,13,26,0.95)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(249,115,22,0.2)',
    }}>
      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        padding: '0 24px',
        display: 'flex', alignItems: 'center',
        height: '68px', gap: '32px',
      }}>

        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #F97316, #FB923C)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', boxShadow: '0 4px 14px rgba(249,115,22,0.4)',
          }}>⚡</div>
          <span style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: '800', fontSize: '20px',
            background: 'linear-gradient(135deg, #F97316, #FB923C, #FCD34D)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>AIMarket</span>
        </Link>

        {/* Desktop nav links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '4px', flex: 1 }}>
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                textDecoration: 'none',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: isActive(link.to) ? '700' : '500',
                color: isActive(link.to) ? '#F97316' : '#94a3b8',
                background: isActive(link.to) ? 'rgba(249,115,22,0.12)' : 'transparent',
                transition: 'all 0.2s ease',
                fontFamily: 'Inter, sans-serif',
              }}
              onMouseEnter={e => {
                if (!isActive(link.to)) {
                  e.currentTarget.style.color = '#F97316';
                  e.currentTarget.style.background = 'rgba(249,115,22,0.08)';
                }
              }}
              onMouseLeave={e => {
                if (!isActive(link.to)) {
                  e.currentTarget.style.color = '#94a3b8';
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              {link.label}
            </Link>
          ))}

          {isAdmin && (
            <Link
              to="/admin"
              style={{
                textDecoration: 'none',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: isActive('/admin') ? '700' : '500',
                color: isActive('/admin') ? '#FCD34D' : '#94a3b8',
                background: isActive('/admin') ? 'rgba(252,211,77,0.12)' : 'transparent',
                transition: 'all 0.2s ease',
                fontFamily: 'Inter, sans-serif',
              }}
              onMouseEnter={e => {
                if (!isActive('/admin')) {
                  e.currentTarget.style.color = '#FCD34D';
                  e.currentTarget.style.background = 'rgba(252,211,77,0.08)';
                }
              }}
              onMouseLeave={e => {
                if (!isActive('/admin')) {
                  e.currentTarget.style.color = '#94a3b8';
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              👑 Admin
            </Link>
          )}
        </nav>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          {isAuthenticated ? (
            <>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '6px 12px',
                background: 'rgba(249,115,22,0.08)',
                border: '1px solid rgba(249,115,22,0.2)',
                borderRadius: '8px',
              }}>
                <div style={{
                  width: '28px', height: '28px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #F97316, #FB923C)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '13px', fontWeight: '700', color: '#fff',
                }}>
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <span style={{ fontSize: '13px', color: '#e2e8f0', fontWeight: '500', fontFamily: 'Inter, sans-serif' }}>
                  {user?.name?.split(' ')[0]}
                </span>
              </div>
              <button
                onClick={handleLogout}
                style={{
                  padding: '8px 18px', borderRadius: '8px',
                  background: 'transparent', border: '1px solid rgba(249,115,22,0.3)',
                  color: '#F97316', fontSize: '13px', fontWeight: '600',
                  cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(249,115,22,0.1)'; e.currentTarget.style.borderColor = '#F97316'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(249,115,22,0.3)'; }}
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                style={{
                  padding: '8px 18px', borderRadius: '8px',
                  background: 'transparent', border: '1px solid rgba(249,115,22,0.3)',
                  color: '#F97316', fontSize: '13px', fontWeight: '600',
                  textDecoration: 'none', fontFamily: 'Inter, sans-serif',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(249,115,22,0.1)'; e.currentTarget.style.borderColor = '#F97316'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(249,115,22,0.3)'; }}
              >
                Sign In
              </Link>
              <Link
                to="/register"
                style={{
                  padding: '8px 20px', borderRadius: '8px',
                  background: 'linear-gradient(135deg, #F97316, #FB923C)',
                  color: '#fff', fontSize: '13px', fontWeight: '700',
                  textDecoration: 'none', fontFamily: 'Inter, sans-serif',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 14px rgba(249,115,22,0.35)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(249,115,22,0.5)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 14px rgba(249,115,22,0.35)';
                }}
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
