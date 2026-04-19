import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, Clock, MapPin, Tag, User, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Explore() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/requests');
        setRequests(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  const filteredRequests = requests.filter(req => {
    if (filter === 'all') return true;
    return req.urgency === filter;
  });

  return (
    <div className="animate-fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem' }}>Explore Help Requests</h1>
          <p className="text-dim">Connect with people who need your skills today.</p>
        </div>
        <Link to="/create" className="btn-premium">Post a Request</Link>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
          <input 
            placeholder="Search by skill, title, or category..." 
            style={{ paddingLeft: '3rem' }}
          />
        </div>
        <select 
          onChange={(e) => setFilter(e.target.value)}
          style={{ width: '200px' }}
        >
          <option value="all">All Urgency</option>
          <option value="high">🔥 High Urgency</option>
          <option value="medium">⚡ Medium Urgency</option>
          <option value="low">❄️ Low Urgency</option>
        </select>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem' }}>Loading community requests...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
          {filteredRequests.map(req => (
            <Link key={req._id} to={`/request/${req._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="glass-card" style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '2rem'
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '1rem' }}>
                    <span style={{ 
                      padding: '0.2rem 0.8rem', 
                      borderRadius: '20px', 
                      fontSize: '0.75rem', 
                      fontWeight: 600,
                      background: req.urgency === 'high' ? 'var(--danger)' : 'var(--glass-bg)',
                      color: req.urgency === 'high' ? 'white' : 'var(--accent)'
                    }}>
                      {req.category || 'General'}
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Clock size={14} /> {new Date(req.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h2 style={{ marginBottom: '0.5rem' }}>{req.title}</h2>
                  <p className="text-dim" style={{ marginBottom: '1.5rem', maxWidth: '800px' }}>
                    {req.description.substring(0, 180)}...
                  </p>
                  
                  <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      <User size={16} /> <span>{req.creator?.name || 'Helper'}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      <MapPin size={16} /> <span>{req.location || 'Remote'}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {req.tags?.map(tag => (
                        <span key={tag} style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>#{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <ChevronRight color="var(--text-muted)" />
              </div>
            </Link>
          ))}
          {filteredRequests.length === 0 && (
            <div className="glass-card" style={{ textAlign: 'center', padding: '4rem' }}>
              <h3>No requests found for this filter.</h3>
              <p className="text-dim">Try changing the urgency or search terms.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
