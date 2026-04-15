import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login as loginService } from '../services/authService';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await loginService(form);
      login(res.data);
      navigate(res.data.role === 'admin' ? '/admin' : '/marketplace');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '90px 24px 40px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Bg orbs */}
      <div style={{ position: 'absolute', top: '20%', left: '20%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '20%', right: '20%', width: '250px', height: '250px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(251,146,60,0.1) 0%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: '440px', position: 'relative', zIndex: 1 }}>
        {/* Card */}
        <div className="card gradient-border" style={{ padding: '40px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{
              width: '60px', height: '60px', borderRadius: '16px',
              background: 'linear-gradient(135deg, #F97316, #FB923C)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '28px', margin: '0 auto 16px',
            }}>🔐</div>
            <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '26px', fontWeight: '700', color: '#e2e8f0', marginBottom: '6px' }}>
              Welcome Back
            </h1>
            <p style={{ color: '#64748b', fontSize: '14px' }}>Sign in to your AIMarket account</p>
          </div>

          {error && (
            <div style={{
              padding: '12px 16px', borderRadius: '10px', marginBottom: '20px',
              background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
              color: '#f87171', fontSize: '13px',
            }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: '#94a3b8', marginBottom: '8px' }}>
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="input-field"
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: '#94a3b8', marginBottom: '8px' }}>
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="input-field"
              />
            </div>

            <button
              id="login-submit"
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.7 : 1 }}
            >
              {loading ? '⟳ Signing in...' : 'Sign In →'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '24px', paddingTop: '24px', borderTop: '1px solid rgba(249,115,22,0.15)' }}>
            <p style={{ fontSize: '13px', color: '#64748b' }}>
              Don't have an account?{' '}
              <Link to="/register" style={{ color: '#FB923C', textDecoration: 'none', fontWeight: '600' }}>
                Create one →
              </Link>
            </p>
          </div>

          {/* Demo credentials */}
          <div style={{
            marginTop: '20px', padding: '14px 16px', borderRadius: '10px',
            background: 'rgba(6,182,212,0.07)', border: '1px solid rgba(6,182,212,0.2)',
          }}>
            <p style={{ fontSize: '12px', color: '#FCD34D', fontWeight: '600', marginBottom: '6px' }}>🧪 Demo Credentials</p>
            <p style={{ fontSize: '12px', color: '#64748b' }}>Admin: admin@marketplace.com / Admin@123</p>
            <p style={{ fontSize: '12px', color: '#64748b' }}>User: user@marketplace.com / User@123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
