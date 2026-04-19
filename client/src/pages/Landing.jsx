import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Shield, Users, ArrowRight, BarChart3, Bot } from 'lucide-react';

export default function Landing() {
  return (
    <div className="animate-fade" style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Hero Section */}
      <section style={{ 
        display: 'grid', 
        gridTemplateColumns: '1.2fr 1fr', 
        gap: '4rem', 
        padding: '4rem 0',
        alignItems: 'center'
      }}>
        <div style={{ zIndex: 1 }}>
          <h1 style={{ 
            fontSize: '4.5rem', 
            lineHeight: 1.1, 
            marginBottom: '1.5rem',
            letterSpacing: '-2px'
          }}>
            Accelerate Learning with <span className="gradient-text">Helplytics AI</span>
          </h1>
          <p className="text-dim" style={{ fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '500px' }}>
            The AI-powered community platform matching students with experts. Solve problems, track contributions, and grow together.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/auth" className="btn-premium" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Get Started <ArrowRight size={18} />
            </Link>
            <Link to="/explore" className="btn-outline" style={{ textDecoration: 'none' }}>
              Explore Requests
            </Link>
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <img 
            src="/hero.png" 
            alt="Hero Visual" 
            style={{ width: '100%', borderRadius: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)' }} 
          />
          <div className="glass-card" style={{ 
            position: 'absolute', 
            bottom: '-20px', 
            left: '-20px', 
            padding: '1.5rem',
            maxWidth: '240px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
              <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '8px' }}><Zap size={18} /></div>
              <span style={{ fontWeight: 600 }}>AI Urgency Detected</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>
              "I need help with React Hooks ASAP!" flagged as <strong>High Urgency</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Community Stats */}
      <section style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(4, 1fr)', 
        gap: '2rem', 
        padding: '4rem 0',
        borderTop: '1px solid var(--glass-border)',
        marginTop: '4rem'
      }}>
        {[
          { label: 'Active Helpers', val: '1.2k+', icon: <Users color="var(--accent)" /> },
          { label: 'Tasks Solved', val: '8.4k+', icon: <Zap color="var(--warning)" /> },
          { label: 'Trust Score Avg', val: '98%', icon: <Shield color="var(--success)" /> },
          { label: 'AI Analytics', val: '24/7', icon: <BarChart3 color="var(--primary)" /> }
        ].map((stat, i) => (
          <div key={i} className="glass-card" style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>{stat.icon}</div>
            <h3 style={{ fontSize: '2rem', marginBottom: '0.2rem' }}>{stat.val}</h3>
            <p className="text-muted" style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Features Showcase */}
      <section style={{ padding: '6rem 0', textAlign: 'center' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Smarter Peer Support</h2>
        <p className="text-dim" style={{ maxWidth: '600px', margin: '0 auto 4rem' }}>
          Helplytics uses intelligence to connect the right people at the right time.
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
          <div className="glass-card">
            <Bot size={32} color="var(--primary)" style={{ marginBottom: '1.5rem' }} />
            <h3>AI Categorization</h3>
            <p className="text-muted" style={{ marginTop: '1rem' }}>
              Our engine automatically tags your requests based on keywords and urgency level.
            </p>
          </div>
          <div className="glass-card">
            <Trophy size={32} color="var(--warning)" style={{ marginBottom: '1.5rem' }} />
            <h3>Trust Ledger</h3>
            <p className="text-muted" style={{ marginTop: '1rem' }}>
              Built-in reputation system verified by community interactions and feedback.
            </p>
          </div>
          <div className="glass-card">
            <MessageSquare size={32} color="var(--accent)" style={{ marginBottom: '1.5rem' }} />
            <h3>Direct Connect</h3>
            <p className="text-muted" style={{ marginTop: '1rem' }}>
              Real-time basic communication helps you bridge the gap between problem and solution.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

// Add these Lucide imports if used
import { Trophy, MessageSquare } from 'lucide-react';
