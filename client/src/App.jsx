import { useState, useEffect } from 'react';

const API = 'http://localhost:3001/api';

const TAGS = {
    lost: { label: 'Lost', color: 'var(--lost-color)' },
    found: { label: 'Found', color: 'var(--found-color)' },
};

function timeAgo(dateStr) {
    const diff = Date.now() - new Date(dateStr);
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
}

// Icons
const MapPinIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
const ContactIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>;
const CheckIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;
const TrashIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>;
const PlusIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const PackageIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"></line><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>;

function Tag({ type }) {
    return (
        <span style={{
            background: TAGS[type].color,
            color: '#fff',
            fontSize: '0.7rem',
            fontWeight: 700,
            letterSpacing: '1px',
            padding: '4px 10px',
            borderRadius: '12px',
            textTransform: 'uppercase',
            boxShadow: `0 2px 10px ${TAGS[type].color}40`,
        }}>{TAGS[type].label}</span>
    );
}

function ItemCard({ item, onResolve, onDelete, index }) {
    return (
        <div className={`glass-card animate-fade-in stagger-${(index % 3) + 1}`} style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            opacity: item.resolved ? 0.6 : 1,
            filter: item.resolved ? 'grayscale(0.5)' : 'none',
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Tag type={item.type} />
                <span style={{ fontWeight: 600, fontSize: '1.1rem', flex: 1, letterSpacing: '0.5px' }}>{item.title}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{timeAgo(item.date)}</span>
            </div>
            {item.description && (
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.5 }}>
                    {item.description}
                </p>
            )}
            <div style={{ display: 'flex', gap: '20px', fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><MapPinIcon /> {item.location}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><ContactIcon /> {item.contact}</span>
            </div>
            {!item.resolved && (
                <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
                    <button onClick={() => onResolve(item.id)} className="btn btn-action btn-resolve">
                        <CheckIcon /> Mark Resolved
                    </button>
                    <button onClick={() => onDelete(item.id)} className="btn btn-action btn-delete">
                        <TrashIcon /> Delete
                    </button>
                </div>
            )}
            {item.resolved && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--found-color)', fontWeight: 600, marginTop: '12px' }}>
                    <CheckIcon /> Resolved
                </div>
            )}
        </div>
    );
}

const EMPTY_FORM = { type: 'lost', title: '', description: '', location: '', contact: '' };

export default function App() {
    const [items, setItems] = useState([]);
    const [filter, setFilter] = useState('all');
    const [showResolved, setShowResolved] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState(EMPTY_FORM);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    async function fetchItems() {
        setLoading(true);
        const params = new URLSearchParams();
        if (filter !== 'all') params.set('type', filter);
        if (!showResolved) params.set('resolved', 'false');
        try {
            const res = await fetch(`${API}/items?${params}`);
            setItems(await res.json());
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    }

    useEffect(() => { fetchItems(); }, [filter, showResolved]);

    async function handleSubmit() {
        setError('');
        if (!form.title || !form.location || !form.contact) {
            setError('Title, location, and contact are required.');
            return;
        }
        try {
            const res = await fetch(`${API}/items`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            if (res.ok) {
                setForm(EMPTY_FORM);
                setShowForm(false);
                fetchItems();
            }
        } catch (err) {
            console.error(err);
            setError('Failed to connect to server.');
        }
    }

    async function handleResolve(id) {
        await fetch(`${API}/items/${id}/resolve`, { method: 'PATCH' });
        fetchItems();
    }

    async function handleDelete(id) {
        await fetch(`${API}/items/${id}`, { method: 'DELETE' });
        fetchItems();
    }

    const input = (key, placeholder, type = 'text') => (
        <div className="input-group">
            <input
                type={type}
                placeholder={placeholder}
                value={form[key]}
                onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                className="glass-input"
            />
        </div>
    );

    return (
        <>
            <div className="bg-blobs">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
            </div>

            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 24px', position: 'relative', zIndex: 1 }}>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px' }} className="animate-fade-in">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ background: 'linear-gradient(135deg, var(--accent-purple), var(--accent-cyan))', padding: '10px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(0,255,255,0.3)', color: 'white' }}>
                            <PackageIcon />
                        </div>
                        <div>
                            <h1 className="text-gradient" style={{ fontSize: '1.8rem', fontWeight: 800, letterSpacing: '-0.5px' }}>Lost & Found</h1>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>Community recovery space</p>
                        </div>
                    </div>

                    <button onClick={() => setShowForm(v => !v)} className="btn btn-primary">
                        <PlusIcon /> Report Item
                    </button>
                </div>

                {/* Report Form */}
                {showForm && (
                    <div className="glass-panel animate-fade-in" style={{ padding: '30px', marginBottom: '30px' }}>
                        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '24px', color: 'white' }}>Report an item</h2>

                        <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                            {['lost', 'found'].map(t => (
                                <button
                                    key={t}
                                    onClick={() => setForm(f => ({ ...f, type: t }))}
                                    className="btn"
                                    style={{
                                        background: form.type === t ? TAGS[t].color : 'rgba(255,255,255,0.05)',
                                        color: form.type === t ? '#fff' : 'var(--text-muted)',
                                        border: `1px solid ${form.type === t ? 'transparent' : 'rgba(255,255,255,0.1)'}`,
                                        padding: '10px 24px',
                                        borderRadius: '8px',
                                        textTransform: 'capitalize',
                                        boxShadow: form.type === t ? `0 4px 15px ${TAGS[t].color}40` : 'none',
                                    }}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>

                        <div style={{ display: 'grid', gap: '16px', gridTemplateColumns: '1fr' }}>
                            {input('title', 'What is the item? *')}
                            {input('description', 'Provide some descriptive details (optional)')}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                {input('location', 'Where was it located? *')}
                                {input('contact', 'Email or Phone *')}
                            </div>
                        </div>

                        {error && <p style={{ color: 'var(--lost-color)', fontSize: '0.9rem', margin: '12px 0 0', display: 'flex', alignItems: 'center', gap: '6px' }}>⚠️ {error}</p>}

                        <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                            <button onClick={handleSubmit} className="btn btn-primary" style={{ flex: 1 }}>Submit Report</button>
                            <button onClick={() => { setShowForm(false); setError(''); setForm(EMPTY_FORM); }} className="btn btn-glass">Cancel</button>
                        </div>
                    </div>
                )}

                {/* Filters */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }} className="animate-fade-in stagger-1">
                    <div className="tabs-container" style={{ width: '300px' }}>
                        {['all', 'lost', 'found'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`tab ${filter === f ? 'active' : ''}`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>

                    <label className="glass-checkbox-wrapper">
                        <input
                            type="checkbox"
                            checked={showResolved}
                            onChange={e => setShowResolved(e.target.checked)}
                            className="glass-checkbox"
                        />
                        Show resolved items
                    </label>
                </div>

                {/* List */}
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '60px 0' }} className="animate-fade-in">
                        <div style={{
                            width: '40px',
                            height: '40px',
                            border: '3px solid rgba(255,255,255,0.1)',
                            borderTopColor: 'var(--accent-cyan)',
                            borderRadius: '50%',
                            margin: '0 auto',
                            animation: 'spin 1s linear infinite'
                        }} />
                        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                    </div>
                ) : items.length === 0 ? (
                    <div className="glass-panel animate-fade-in stagger-2" style={{ textAlign: 'center', padding: '60px 24px' }}>
                        <div style={{ opacity: 0.5, marginBottom: '16px' }}>
                            <PackageIcon />
                        </div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'white' }}>No items found</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Everything seems to be in its right place.</p>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {items.map((item, i) => (
                            <ItemCard key={item.id} item={item} index={i} onResolve={handleResolve} onDelete={handleDelete} />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}