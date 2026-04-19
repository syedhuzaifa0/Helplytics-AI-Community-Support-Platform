import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Globe, MessageSquare, Trophy, Cpu, Settings, ShieldCheck } from 'lucide-react';

export default function Sidebar() {
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) setUser(JSON.parse(userData));
  }, []);

  const links = [
    { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { to: '/explore', label: 'Explore', icon: <Globe size={20} /> },
    { to: '/messages', label: 'Messages', icon: <MessageSquare size={20} /> },
    { to: '/leaderboard', label: 'Leaderboard', icon: <Trophy size={20} /> },
    { to: '/ai-center', label: 'AI Center', icon: <Cpu size={20} /> },
    { to: '/profile', label: 'My Profile', icon: <Settings size={20} /> },
    { to: '/admin', label: 'Admin Panel', icon: <ShieldCheck size={20} />, role: 'admin' },
  ];

  const filteredLinks = links.filter(link => !link.role || (user && user.role === link.role));

  return (
    <aside className="glass" style={{
      width: '260px',
      padding: '2rem 1rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
      borderRight: '1px solid var(--glass-border)'
    }}>
      {filteredLinks.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '0.8rem 1.2rem',
            borderRadius: 'var(--radius-md)',
            textDecoration: 'none',
            color: isActive ? 'white' : 'var(--text-dim)',
            background: isActive ? 'var(--glass-bg)' : 'transparent',
            border: isActive ? '1px solid var(--glass-border)' : '1px solid transparent',
            transition: 'all 0.2s ease'
          })}
        >
          {link.icon}
          <span style={{ fontWeight: 500 }}>{link.label}</span>
        </NavLink>
      ))}

      <div style={{ marginTop: 'auto', padding: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
        © 2026 Helplytics AI
      </div>
    </aside>
  );
}
