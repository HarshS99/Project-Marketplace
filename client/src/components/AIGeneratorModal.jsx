import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateIdea } from '../services/aiService';
import { useAuth } from '../context/AuthContext';

const AIGeneratorModal = ({ onClose }) => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [idea, setIdea] = useState(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setLoading(true);
    setError('');
    setIdea(null);
    try {
      const res = await generateIdea(prompt);
      setIdea(res.data.idea);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate idea. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.7)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--color-dark-3)',
          border: '1px solid rgba(249,115,22,0.3)',
          borderRadius: '20px',
          padding: '36px',
          maxWidth: '600px',
          width: '100%',
          boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
          animation: 'fadeInUp 0.3s ease',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
          <div>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🤖</div>
            <h2
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '22px',
                fontWeight: '700',
                color: '#e2e8f0',
              }}
            >
              AI Project Idea Generator
            </h2>
            <p style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>
              Describe your business domain and let AI generate a project idea
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: 'none',
              borderRadius: '8px',
              color: '#64748b',
              fontSize: '20px',
              cursor: 'pointer',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ✕
          </button>
        </div>

        {/* Input */}
        <div style={{ marginBottom: '16px' }}>
          <textarea
            id="ai-prompt-input"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="E.g. healthcare, e-commerce, fintech, logistics, education..."
            className="input-field"
            rows={3}
            style={{ resize: 'none', lineHeight: '1.6' }}
          />
        </div>

        <button
          id="generate-idea-btn"
          onClick={handleGenerate}
          disabled={loading}
          className="btn-primary"
          style={{ width: '100%', justifyContent: 'center', marginBottom: '20px', opacity: loading ? 0.7 : 1 }}
        >
          {loading ? (
            <>
              <span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>⟳</span>
              Generating...
            </>
          ) : (
            '✨ Generate Project Idea'
          )}
        </button>

        {error && (
          <div
            style={{
              padding: '12px 16px',
              background: 'rgba(239,68,68,0.1)',
              border: '1px solid rgba(239,68,68,0.3)',
              borderRadius: '10px',
              color: '#f87171',
              fontSize: '13px',
              marginBottom: '16px',
            }}
          >
            {error}
          </div>
        )}

        {idea && (
          <div
            style={{
              background: 'rgba(249,115,22,0.05)',
              border: '1px solid rgba(249,115,22,0.2)',
              borderRadius: '14px',
              padding: '20px',
              animation: 'fadeInUp 0.4s ease',
            }}
          >
            <h3
              style={{
                fontSize: '17px',
                fontWeight: '700',
                color: '#FB923C',
                marginBottom: '10px',
                fontFamily: 'Space Grotesk, sans-serif',
              }}
            >
              💡 {idea.title}
            </h3>
            <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: '1.7', marginBottom: '16px' }}>
              {idea.description}
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {idea.category && (
                <span className="badge badge-primary">📂 {idea.category}</span>
              )}
              {idea.estimatedCost && (
                <span className="badge badge-success">💰 {idea.estimatedCost}</span>
              )}
              {idea.timeline && (
                <span className="badge badge-info">⏱ {idea.timeline}</span>
              )}
            </div>
          </div>
        )}

        <style>{`
          @keyframes spin { to { transform: rotate(360deg); } }
        `}</style>
      </div>
    </div>
  );
};

export default AIGeneratorModal;
