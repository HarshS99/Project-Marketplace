import { useState, useEffect } from 'react';
import { getProjects, createProject, updateProject, deleteProject } from '../../services/projectService';

const EMPTY = { title: '', description: '', category: 'AI/ML', price: '', tags: '', featured: false, imageUrl: '' };

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => { fetchProjects(); }, []);

  const fetchProjects = () => {
    setLoading(true);
    getProjects().then((r) => setProjects(r.data)).finally(() => setLoading(false));
  };

  const openAdd = () => { setForm(EMPTY); setEditing(null); setShowForm(true); };
  const openEdit = (p) => {
    setForm({ ...p, tags: p.tags?.join(', ') || '', price: String(p.price) });
    setEditing(p._id);
    setShowForm(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price), tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean) };
      if (editing) {
        await updateProject(editing, payload);
        setMsg('✅ Project updated');
      } else {
        await createProject(payload);
        setMsg('✅ Project created');
      }
      setShowForm(false);
      fetchProjects();
    } catch (err) {
      setMsg('❌ ' + (err.response?.data?.message || 'Error saving'));
    } finally {
      setSaving(false);
      setTimeout(() => setMsg(''), 3000);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await deleteProject(id);
      setMsg('✅ Project deleted');
      fetchProjects();
    } catch { setMsg('❌ Delete failed'); }
    setTimeout(() => setMsg(''), 3000);
  };

  return (
    <div style={{ padding: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '26px', fontWeight: '800', color: '#e2e8f0' }}>
          🗂️ Projects
        </h1>
        <button onClick={openAdd} className="btn-primary" style={{ fontSize: '13px', padding: '10px 22px' }}>
          ➕ Add Project
        </button>
      </div>

      {msg && (
        <div style={{
          padding: '12px 18px', borderRadius: '10px', marginBottom: '20px', fontSize: '14px',
          background: msg.startsWith('✅') ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
          border: msg.startsWith('✅') ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(239,68,68,0.3)',
          color: msg.startsWith('✅') ? '#34d399' : '#f87171',
        }}>{msg}</div>
      )}

      {/* Form modal */}
      {showForm && (
        <div onClick={() => setShowForm(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', backdropFilter: 'blur(8px)' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'var(--color-dark-3)', border: '1px solid rgba(249,115,22,0.3)', borderRadius: '20px', padding: '36px', maxWidth: '560px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '20px', fontWeight: '700', color: '#e2e8f0', marginBottom: '24px' }}>
              {editing ? 'Edit Project' : 'Add New Project'}
            </h2>
            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { key: 'title', label: 'Title', type: 'text', placeholder: 'Project title' },
                { key: 'price', label: 'Price ($)', type: 'number', placeholder: '2499' },
                { key: 'imageUrl', label: 'Image URL (optional)', type: 'text', placeholder: 'https://...' },
                { key: 'tags', label: 'Tags (comma-separated)', type: 'text', placeholder: 'react, ai, python' },
              ].map((f) => (
                <div key={f.key}>
                  <label style={{ fontSize: '12px', color: '#94a3b8', fontWeight: '500', display: 'block', marginBottom: '6px' }}>{f.label}</label>
                  <input type={f.type} required={f.key !== 'imageUrl' && f.key !== 'tags'} value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder} className="input-field" style={{ fontSize: '13px' }} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: '12px', color: '#94a3b8', fontWeight: '500', display: 'block', marginBottom: '6px' }}>Category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field" style={{ fontSize: '13px', cursor: 'pointer' }}>
                  {['AI/ML', 'Web Development', 'Mobile App', 'Data Science', 'DevOps', 'Blockchain', 'Other'].map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#94a3b8', fontWeight: '500', display: 'block', marginBottom: '6px' }}>Description</label>
                <textarea required rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Project description..." className="input-field" style={{ resize: 'vertical', fontSize: '13px', lineHeight: '1.6' }} />
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '13px', color: '#94a3b8' }}>
                <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
                Mark as Featured
              </label>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="submit" disabled={saving} className="btn-primary" style={{ flex: 1, justifyContent: 'center', opacity: saving ? 0.7 : 1 }}>
                  {saving ? '⟳ Saving...' : editing ? 'Update Project' : 'Create Project'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Table */}
      {loading ? (
        <div style={{ color: '#64748b', fontSize: '14px' }}>Loading projects...</div>
      ) : (
        <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ background: 'rgba(249,115,22,0.08)', borderBottom: '1px solid rgba(249,115,22,0.15)' }}>
                {['Title', 'Category', 'Price', 'Featured', 'Actions'].map((h) => (
                  <th key={h} style={{ padding: '14px 18px', textAlign: 'left', color: '#64748b', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {projects.map((p, i) => (
                <tr key={p._id} style={{ borderBottom: i < projects.length - 1 ? '1px solid rgba(249,115,22,0.08)' : 'none', transition: 'background 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(249,115,22,0.04)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '14px 18px', color: '#e2e8f0', fontWeight: '500', maxWidth: '240px' }}>{p.title}</td>
                  <td style={{ padding: '14px 18px' }}><span className="badge badge-primary">{p.category}</span></td>
                  <td style={{ padding: '14px 18px', color: '#FB923C', fontWeight: '700' }}>${p.price?.toLocaleString()}</td>
                  <td style={{ padding: '14px 18px' }}>{p.featured ? <span className="badge badge-warning">⭐ Yes</span> : <span style={{ color: '#475569', fontSize: '12px' }}>No</span>}</td>
                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => openEdit(p)} style={{ padding: '6px 14px', borderRadius: '6px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', color: '#FB923C', fontSize: '12px', fontWeight: '600', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>Edit</button>
                      <button onClick={() => handleDelete(p._id)} style={{ padding: '6px 14px', borderRadius: '6px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', fontSize: '12px', fontWeight: '600', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {projects.length === 0 && (
            <div style={{ textAlign: 'center', padding: '48px', color: '#64748b', fontSize: '14px' }}>
              No projects yet. Click "Add Project" to get started.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminProjects;
