import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bot, HelpCircle, Bell, User, LogOut } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('token');
      setIsLoggedIn(!!token);
    };

    checkAuth();
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    navigate('/');
    window.location.reload(); 
  };

  return (
    <nav className="glass fixed-nav" style={{
      height: '70px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 2rem',
      borderBottom: '1px solid var(--glass-border)'
    }}>
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Bot size={32} color="var(--primary)" />
        <span className="brand gradient-text" style={{ fontSize: '1.5rem', letterSpacing: '-0.5px' }}>
          Helplytics AI
        </span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <Link to="/explore" className="text-dim" style={{ textDecoration: 'none', fontWeight: 500 }}>Find Help</Link>
        <Link to="/create" className="btn-premium" style={{ textDecoration: 'none' }}>Ask for Help</Link>
        <div style={{ display: 'flex', gap: '1rem', borderLeft: '1px solid var(--glass-border)', paddingLeft: '1.5rem', alignItems: 'center' }}>
          <Link to="/notifications" className="text-dim"><Bell size={20} /></Link>
          <Link to="/profile" className="text-dim"><User size={20} /></Link>
          {isLoggedIn && (
            <button 
              onClick={handleLogout}
              className="text-dim" 
              style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              title="Logout"
            >
              <LogOut size={20} color="var(--danger)" />
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
