import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Clock, MapPin, User, ChevronLeft, ShieldCheck, Sparkles, Send } from 'lucide-react';

export default function RequestDetail() {
  const { id } = useParams();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/requests/${id}`);
        setRequest(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchRequest();
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', padding: '4rem' }}>Loading request details...</div>;
  if (!request) return <div style={{ textAlign: 'center', padding: '4rem' }}>Request not found.</div>;

  return (
    <div className="animate-fade" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <button onClick={() => navigate(-1)} className="text-dim" style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', cursor: 'pointer' }}>
        <ChevronLeft size={20} /> Back to Feed
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        {/* Main Content */}
        <section>
          <div className="glass-card" style={{ padding: '3rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
              <span style={{ 
                padding: '0.2rem 1rem', 
                borderRadius: '20px', 
                background: 'var(--primary-glow)', 
                color: 'var(--primary)', 
                fontWeight: 600, 
                fontSize: '0.8rem' 
              }}>
                {request.category}
              </span>
              <span style={{ 
                padding: '0.2rem 1rem', 
                borderRadius: '20px', 
                background: request.urgency === 'high' ? 'var(--danger)' : 'var(--glass-bg)',
                color: request.urgency === 'high' ? 'white' : 'var(--text-dim)',
                fontWeight: 600, 
                fontSize: '0.8rem' 
              }}>
                {request.urgency.toUpperCase()} URGENCY
              </span>
            </div>

            <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem', lineHeight: 1.2 }}>{request.title}</h1>
            
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '2.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={16} /> Posted {new Date(request.createdAt).toLocaleDateString()}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MapPin size={16} /> {request.location || 'Remote'}</span>
            </div>

            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '2.5rem' }}>
              <h3 style={{ marginBottom: '1rem' }}>Description</h3>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-dim)', whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>
                {request.description}
              </p>
            </div>

            <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {request.tags?.map(tag => (
                <span key={tag} className="glass" style={{ padding: '0.4rem 1rem', borderRadius: '8px', fontSize: '0.9rem' }}>#{tag}</span>
              ))}
            </div>
          </div>

          <div className="glass-card" style={{ padding: '2rem', background: 'var(--primary-glow)', border: '1px solid var(--primary)' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
              <Sparkles color="var(--primary)" />
              <h3 style={{ color: 'var(--primary)' }}>AI Request Summary</h3>
            </div>
            <p style={{ fontSize: '0.95rem' }}>
              This request involves <strong>{request.category}</strong>. The user is looking for assistance with <strong>{request.tags[0]}</strong> and <strong>{request.tags[1]}</strong>. 
              The task is prioritized as <strong>{request.urgency}</strong> importance.
            </p>
          </div>
        </section>

        {/* Sidebar Info */}
        <aside>
          <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Requested By</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontWeight: 'bold' }}>
                {request.creator?.name[0].toUpperCase()}
              </div>
              <div>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  {request.creator?.name} <ShieldCheck size={16} color="var(--accent)" />
                </h4>
                <p className="text-muted" style={{ fontSize: '0.8rem' }}>Trust Score: {request.creator?.trustScore}</p>
              </div>
            </div>
            <button className="btn-premium" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <Send size={18} /> I Can Help!
            </button>
          </div>

          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Helper List</h3>
            <p className="text-muted" style={{ fontSize: '0.85rem' }}>No helpers have volunteered yet. Be the first!</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
