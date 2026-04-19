import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trophy, Medal, Star, ShieldCheck, ArrowUp } from 'lucide-react';

export default function Leaderboard() {
  const [helpers, setHelpers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHelpers = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/stats/leaderboard');
        setHelpers(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchHelpers();
  }, []);

  return (
    <div className="animate-fade" style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Community <span className="gradient-text">Champions</span></h1>
        <p className="text-dim" style={{ fontSize: '1.2rem' }}>Recognizing our most helpful members and their contributions.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
        <div className="glass" style={{ 
          display: 'grid', 
          gridTemplateColumns: '80px 1fr 150px 150px 100px', 
          padding: '1.5rem 2rem', 
          borderRadius: 'var(--radius-md)',
          fontWeight: 600,
          color: 'var(--text-muted)',
          fontSize: '0.9rem',
          textTransform: 'uppercase',
          letterSpacing: '1px'
        }}>
          <span>Rank</span>
          <span>Helper</span>
          <span>Trust Score</span>
          <span>Contributions</span>
          <span>Badges</span>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem' }}>Fetching champions...</div>
        ) : (
          helpers.map((helper, index) => (
            <div key={helper._id} className="glass-card" style={{ 
              display: 'grid', 
              gridTemplateColumns: '80px 1fr 150px 150px 100px', 
              alignItems: 'center',
              padding: '1.5rem 2rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {index === 0 && <Trophy color="var(--warning)" size={24} />}
                {index === 1 && <Medal color="silver" size={24} />}
                {index === 2 && <Medal color="#CD7F32" size={24} />}
                {index > 2 && <span style={{ paddingLeft: '0.5rem' }}>{index + 1}</span>}
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  background: 'var(--primary)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  fontWeight: 'bold'
                }}>
                  {helper.name[0].toUpperCase()}
                </div>
                <div>
                  <h4 style={{ fontSize: '1.1rem' }}>{helper.name}</h4>
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.2rem' }}>
                    {helper.badges.slice(0, 2).map(b => (
                      <span key={b} style={{ fontSize: '0.7rem', background: 'var(--glass-bg)', padding: '0.1rem 0.5rem', borderRadius: '10px' }}>{b}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: 'var(--success)' }}>
                <Star size={18} fill="var(--success)" />
                {helper.trustScore}
              </div>

              <div style={{ fontWeight: 500 }}>
                {helper.contributions} Solved
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {helper.trustScore > 90 && <ShieldCheck color="var(--accent)" size={20} title="Verified Helper" />}
                {helper.contributions > 5 && <ArrowUp color="var(--primary)" size={20} title="Rising Star" />}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="glass-card" style={{ marginTop: '4rem', textAlign: 'center', padding: '3rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>Average Trust Score</h3>
        <p className="text-dim" style={{ marginBottom: '2rem' }}>Your contributions help keep the community high-quality and safe.</p>
        <div style={{ 
          width: '200px', 
          height: '200px', 
          borderRadius: '50%', 
          border: '10px solid var(--glass-border)', 
          borderTop: '10px solid var(--primary)',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <span style={{ fontSize: '3rem', fontWeight: 'bold' }}>98%</span>
          <span className="text-muted">Stability</span>
        </div>
      </div>
    </div>
  );
}
