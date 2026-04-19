import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Send, Sparkles, AlertCircle } from 'lucide-react';

export default function CreateRequest() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/requests', formData, {
        headers: { 'x-auth-token': token }
      });
      navigate('/explore');
    } catch (err) {
      alert(err.response?.data?.msg || 'Error creating request. Are you logged in?');
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem' }}>Ask for Help</h1>
        <p className="text-dim">Describe your problem and let our AI categorize it for you.</p>
      </div>

      <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '3rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 600 }}>Request Title</label>
          <input 
            required
            placeholder="e.g., Need help debugging a React useEffect loop" 
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
          />
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 600 }}>Description</label>
          <textarea 
            required
            rows="6"
            placeholder="Provide context, what you've tried, and how urgent this is..." 
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            style={{ 
              background: 'var(--glass-bg)', 
              border: '1px solid var(--glass-border)', 
              borderRadius: 'var(--radius-sm)',
              padding: '1rem',
              color: 'white',
              width: '100%',
              resize: 'vertical'
            }}
          />
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 600 }}>Location (Optional)</label>
          <input 
            placeholder="e.g., New York, NY or Remote" 
            value={formData.location}
            onChange={(e) => setFormData({...formData, location: e.target.value})}
          />
        </div>

        <div className="glass" style={{ 
          padding: '1.5rem', 
          borderRadius: 'var(--radius-md)', 
          marginBottom: '2rem',
          display: 'flex',
          gap: '1rem',
          alignItems: 'flex-start'
        }}>
          <Sparkles color="var(--primary)" size={24} />
          <div>
            <h4 style={{ color: 'var(--primary)', marginBottom: '0.3rem' }}>AI Insight</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>
              Our AI will automatically detect the **Category**, **Urgency**, and **Tags** based on your description. 
              No need to manually sort your request!
            </p>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="btn-premium" 
          style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}
        >
          {loading ? 'Analyzing & Posting...' : <><Send size={20} /> Post Request</>}
        </button>
      </form>

      <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--warning)' }}>
        <AlertCircle size={18} />
        <p style={{ fontSize: '0.85rem' }}>Your request will be visible to the community instantly.</p>
      </div>
    </div>
  );
}
