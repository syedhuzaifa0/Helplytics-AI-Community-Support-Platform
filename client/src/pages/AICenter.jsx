import React from 'react';
import { Cpu, Zap, TrendingUp, BarChart, Sparkles, BrainCircuit } from 'lucide-react';

export default function AICenter() {
  const insights = [
    { title: 'Global Demand Spike', detail: 'Coding requests increased by 40% in the last 7 days.', icon: <TrendingUp color="var(--primary)" /> },
    { title: 'Helper Efficiency', detail: 'On average, help is provided within 4.2 hours of posting.', icon: <Zap color="var(--warning)" /> },
    { title: 'Skills in Shortage', detail: 'Database architecture and ML specialists are in high demand.', icon: <BarChart color="var(--accent)" /> }
  ];

  return (
    <div className="animate-fade">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '3rem' }}>
        <div style={{ padding: '1rem', background: 'var(--primary-glow)', borderRadius: '16px' }}>
          <Cpu size={48} color="var(--primary)" />
        </div>
        <div>
          <h1 style={{ fontSize: '3rem' }}>AI Intelligence Center</h1>
          <p className="text-dim">Predictive analytics and community insights powered by Helplytics AI.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginBottom: '4rem' }}>
        {insights.map((ins, i) => (
          <div key={i} className="glass-card" style={{ padding: '2rem' }}>
            <div style={{ marginBottom: '1.5rem' }}>{ins.icon}</div>
            <h3 style={{ marginBottom: '0.5rem' }}>{ins.title}</h3>
            <p className="text-dim" style={{ fontSize: '0.9rem' }}>{ins.detail}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '3rem' }}>
        <section>
          <h2 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Sparkles color="var(--primary)" /> Personal AI Suggestions
          </h2>
          <div className="glass-card" style={{ marginBottom: '1.5rem', borderLeft: '4px solid var(--primary)' }}>
            <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>Skill Match Detected</h4>
            <p style={{ fontSize: '0.95rem' }}>Based on your profile, you are excellent at **React.js**. There are **5 new requests** that match your expertise.</p>
            <button className="btn-outline" style={{ marginTop: '1.5rem', fontSize: '0.8rem' }}>View Suggested Tasks</button>
          </div>
          <div className="glass-card" style={{ borderLeft: '4px solid var(--accent)' }}>
            <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>Learning Opportunity</h4>
            <p style={{ fontSize: '0.95rem' }}>We noticed you frequently ask about **Node.js**. There are top-rated helpers currently available in this category.</p>
            <button className="btn-outline" style={{ marginTop: '1.5rem', fontSize: '0.8rem' }}>Connect with Mentors</button>
          </div>
        </section>

        <section>
          <div className="glass-card" style={{ padding: '3rem', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
            <BrainCircuit size={64} color="var(--secondary)" style={{ margin: '0 auto 2rem' }} />
            <h2 style={{ marginBottom: '1rem' }}>AI Engine Status</h2>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <span style={{ color: 'var(--success)', fontWeight: 600 }}>● Operational</span>
              <span className="text-muted">|</span>
              <span className="text-muted">99.8% Accuracy</span>
            </div>
            <p className="text-dim" style={{ fontSize: '0.9rem' }}>
              Our heuristics model is currently processing 1,402 help requests across 12 countries.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
