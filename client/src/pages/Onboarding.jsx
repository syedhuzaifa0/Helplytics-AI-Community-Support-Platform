import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Target, MapPin, Sparkles, CheckCircle } from 'lucide-react';

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    skills: '',
    interests: '',
    location: ''
  });
  const navigate = useNavigate();

  const handleNext = () => setStep(step + 1);
  const handleComplete = () => navigate('/dashboard');

  return (
    <div className="animate-fade" style={{ maxWidth: '600px', margin: '4rem auto' }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
        {[1, 2, 3].map(s => (
          <div key={s} style={{ 
            width: '40px', 
            height: '4px', 
            borderRadius: '2px', 
            background: step >= s ? 'var(--primary)' : 'var(--glass-border)' 
          }} />
        ))}
      </div>

      <div className="glass-card" style={{ padding: '4rem', textAlign: 'center' }}>
        {step === 1 && (
          <div className="animate-fade">
            <User size={48} color="var(--primary)" style={{ marginBottom: '2rem' }} />
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Tell us about yourself</h2>
            <p className="text-dim" style={{ marginBottom: '2.5rem' }}>Basic info to help your community know you.</p>
            <div style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)', marginBottom: '0.5rem', display: 'block' }}>Display Name</label>
              <input 
                placeholder="Enter your name" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div style={{ textAlign: 'left', marginBottom: '2rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)', marginBottom: '0.5rem', display: 'block' }}>Location</label>
              <div style={{ position: 'relative' }}>
                <MapPin style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                <input 
                  placeholder="City, Country" 
                  style={{ paddingLeft: '3rem' }}
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                />
              </div>
            </div>
            <button className="btn-premium" style={{ width: '100%' }} onClick={handleNext}>Next Step</button>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade">
            <Target size={48} color="var(--primary)" style={{ marginBottom: '2rem' }} />
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Skills & Interests</h2>
            <p className="text-dim" style={{ marginBottom: '2.5rem' }}>What are you good at? What do you want to learn?</p>
            <div style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)', marginBottom: '0.5rem', display: 'block' }}>Your Skills (comma separated)</label>
              <input 
                placeholder="React, Node, Writing, Math..." 
                value={formData.skills}
                onChange={(e) => setFormData({...formData, skills: e.target.value})}
              />
            </div>
            <div className="glass" style={{ padding: '1rem', borderRadius: '8px', marginBottom: '2rem', display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
              <Sparkles size={18} color="var(--primary)" />
              <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>AI suggest: Based on your name, are you interested in **Tech**?</p>
            </div>
            <button className="btn-premium" style={{ width: '100%' }} onClick={handleNext}>Last Step</button>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade">
            <CheckCircle size={64} color="var(--success)" style={{ marginBottom: '2rem' }} />
            <h2 style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>All Set!</h2>
            <p className="text-dim" style={{ marginBottom: '2.5rem' }}>You're ready to join the Helplytics AI community.</p>
            <div className="glass-card" style={{ textAlign: 'left', marginBottom: '2.5rem', borderLeft: '4px solid var(--success)' }}>
              <p style={{ fontSize: '0.9rem' }}>We've assigned you an initial <strong>Trust Score of 50</strong>. Complete your first help request to increase it!</p>
            </div>
            <button className="btn-premium" style={{ width: '100%' }} onClick={handleComplete}>Go to Dashboard</button>
          </div>
        )}
      </div>
    </div>
  );
}
