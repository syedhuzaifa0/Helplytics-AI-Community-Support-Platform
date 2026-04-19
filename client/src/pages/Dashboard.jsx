import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LayoutDashboard, Zap, MessageSquare, TrendingUp, Star, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [stats, setStats] = useState({ requests: [], leaderboard: [] });
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || '{}'));

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [reqs, leaders] = await Promise.all([
          axios.get('http://localhost:5000/api/requests'),
          axios.get('http://localhost:5000/api/stats/leaderboard')
        ]);
        setStats({ requests: reqs.data.slice(0, 3), leaderboard: leaders.data.slice(0, 5) });
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="animate-fade">
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem' }}>Welcome, {user.name || 'User'}!</h1>
        <p className="text-dim">Here's what's happening in the community today.</p>
      </div>

      {/* Quick Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginBottom: '3rem' }}>
        <div className="glass-card" style={{ background: 'linear-gradient(135deg, hsla(250, 84%, 60%, 0.1), transparent)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <Star color="var(--warning)" size={24} />
            <span style={{ fontSize: '0.8rem', color: 'var(--success)' }}>+5.2%</span>
          </div>
          <h3 style={{ fontSize: '2rem' }}>94</h3>
          <p className="text-muted">Your Trust Score</p>
        </div>
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <MessageSquare color="var(--primary)" size={24} />
          </div>
          <h3 style={{ fontSize: '2rem' }}>12</h3>
          <p className="text-muted">Help Requests Sent</p>
        </div>
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <Zap color="var(--accent)" size={24} />
          </div>
          <h3 style={{ fontSize: '2rem' }}>8</h3>
          <p className="text-muted">Community Contributions</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr', gap: '2rem' }}>
        {/* Recent Activity */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem' }}>Recent Requests</h2>
            <Link to="/explore" className="text-dim" style={{ fontSize: '0.9rem' }}>View All</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {stats.requests.map(req => (
              <div key={req._id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <div style={{ 
                  width: '50px', 
                  height: '50px', 
                  borderRadius: '12px', 
                  background: 'var(--glass-bg)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center'
                }}>
                  <Clock size={24} color="var(--primary)" />
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: '0.2rem' }}>{req.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>{req.category} • {req.urgency} Priority</p>
                </div>
                <Link to={`/request/${req._id}`} className="btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>View</Link>
              </div>
            ))}
          </div>
        </section>

        {/* AI Insight Sidebar */}
        <section>
          <div className="glass-card" style={{ border: '1px solid var(--primary)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ 
              position: 'absolute', 
              top: '-20px', 
              right: '-20px', 
              width: '100px', 
              height: '100px', 
              background: 'var(--primary)', 
              filter: 'blur(60px)', 
              opacity: 0.3 
            }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <TrendingUp color="var(--primary)" />
              <h2 style={{ fontSize: '1.3rem' }}>AI Community Trends</h2>
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <li style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.8rem' }}>
                <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>Trending Skill: React.js</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>24 new requests in the last 24h.</p>
              </li>
              <li style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.8rem' }}>
                <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>High Urgency Peak</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Mondays see the highest volume of requests.</p>
              </li>
              <li>
                <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>Helper Opportunity</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>"Academic" category is under-served.</p>
              </li>
            </ul>
            <Link to="/ai-center" className="btn-premium" style={{ width: '100%', marginTop: '1.5rem', textAlign: 'center', textDecoration: 'none', display: 'block' }}>
              Deep Insights
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
