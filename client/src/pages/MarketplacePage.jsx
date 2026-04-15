import { useState, useEffect, useCallback } from 'react';
import { getProjects } from '../services/projectService';
import ProjectCard from '../components/ProjectCard';
import SearchFilter from '../components/SearchFilter';

const MarketplacePage = () => {
  const [projects, setProjects] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    getProjects()
      .then((res) => {
        setProjects(res.data);
        setFiltered(res.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const applyFilters = useCallback(
    (s, cat) => {
      let result = projects;
      if (s) {
        const q = s.toLowerCase();
        result = result.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.tags?.some((t) => t.toLowerCase().includes(q))
        );
      }
      if (cat && cat !== 'All') {
        result = result.filter((p) => p.category === cat);
      }
      setFiltered(result);
    },
    [projects]
  );

  const handleSearch = (val) => {
    setSearch(val);
    applyFilters(val, category);
  };

  const handleFilter = (cat) => {
    setCategory(cat);
    applyFilters(search, cat);
  };

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh' }}>
      {/* Page header */}
      <div
        style={{
          background: 'linear-gradient(180deg, rgba(249,115,22,0.08) 0%, transparent 100%)',
          padding: '60px 24px 40px',
          borderBottom: '1px solid rgba(249,115,22,0.1)',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h1
            style={{
              fontSize: 'clamp(28px, 4vw, 48px)',
              fontWeight: '800',
              fontFamily: 'Space Grotesk, sans-serif',
              color: '#e2e8f0',
              marginBottom: '12px',
            }}
          >
            Project <span className="gradient-text">Marketplace</span>
          </h1>
          <p style={{ color: '#64748b', fontSize: '15px', marginBottom: '32px' }}>
            {projects.length} available services · Browse, filter, and connect
          </p>
          <SearchFilter onSearch={handleSearch} onFilter={handleFilter} />
        </div>
      </div>

      {/* Grid */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 24px' }}>
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                style={{
                  height: '340px', borderRadius: '16px',
                  background: 'linear-gradient(90deg, rgba(22,22,42,0.6) 25%, rgba(30,30,56,0.6) 50%, rgba(22,22,42,0.6) 75%)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 1.5s infinite',
                }}
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 24px' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>🔍</div>
            <h3 style={{ fontSize: '20px', color: '#e2e8f0', marginBottom: '8px', fontFamily: 'Space Grotesk, sans-serif' }}>
              No projects found
            </h3>
            <p style={{ color: '#64748b' }}>Try a different search term or category</p>
          </div>
        ) : (
          <>
            <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '24px' }}>
              Showing {filtered.length} project{filtered.length !== 1 ? 's' : ''}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
              {filtered.map((p) => <ProjectCard key={p._id} project={p} />)}
            </div>
          </>
        )}
      </div>

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </div>
  );
};

export default MarketplacePage;
