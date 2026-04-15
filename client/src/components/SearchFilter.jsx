import { useState } from 'react';

const CATEGORIES = ['All', 'AI/ML', 'Web Development', 'Mobile App', 'Data Science', 'DevOps', 'Blockchain', 'Other'];

const SearchFilter = ({ onSearch, onFilter }) => {
  const [search, setSearch] = useState('');
  const [active, setActive] = useState('All');

  const handleSearch = (val) => {
    setSearch(val);
    onSearch(val);
  };

  const handleFilter = (cat) => {
    setActive(cat);
    onFilter(cat);
  };

  return (
    <div style={{ marginBottom: '40px' }}>
      {/* Search input */}
      <div style={{ position: 'relative', marginBottom: '24px' }}>
        <span
          style={{
            position: 'absolute',
            left: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '18px',
            pointerEvents: 'none',
          }}
        >
          🔍
        </span>
        <input
          id="project-search"
          type="text"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search projects, technologies, categories..."
          className="input-field"
          style={{ paddingLeft: '48px', fontSize: '15px', height: '52px' }}
        />
        {search && (
          <button
            onClick={() => handleSearch('')}
            style={{
              position: 'absolute',
              right: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'transparent',
              border: 'none',
              color: '#64748b',
              cursor: 'pointer',
              fontSize: '18px',
              lineHeight: 1,
            }}
          >
            ✕
          </button>
        )}
      </div>

      {/* Category filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => handleFilter(cat)}
            style={{
              padding: '8px 18px',
              borderRadius: '100px',
              border: active === cat
                ? '1px solid #F97316'
                : '1px solid rgba(249,115,22,0.2)',
              background: active === cat
                ? 'linear-gradient(135deg, #F97316, #FB923C)'
                : 'rgba(22,22,42,0.6)',
              color: active === cat ? '#fff' : '#94a3b8',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              fontFamily: 'Inter, sans-serif',
              boxShadow: active === cat ? '0 4px 14px rgba(249,115,22,0.35)' : 'none',
            }}
            onMouseEnter={(e) => {
              if (active !== cat) {
                e.currentTarget.style.borderColor = '#F97316';
                e.currentTarget.style.color = '#F97316';
              }
            }}
            onMouseLeave={(e) => {
              if (active !== cat) {
                e.currentTarget.style.borderColor = 'rgba(249,115,22,0.2)';
                e.currentTarget.style.color = '#94a3b8';
              }
            }}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchFilter;
