import { useState, useEffect, useRef } from 'react';
import { Icon, Avatar } from '../icons.jsx';
import { currentUser } from '../data.js';
import AccountMenu from './AccountMenu.jsx';

export default function Sidebar({ page, setPage, onToast }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const footerRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e) => {
      if (footerRef.current && !footerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  const handleMenuAction = (id, label) => {
    setMenuOpen(false);
    if (id === 'logout') {
      onToast?.('Logged out — see you soon! 👋');
    } else if (id === 'switch') {
      onToast?.('Switch account sheet coming soon');
    } else if (id === 'help') {
      onToast?.('Help center opened');
    } else if (id === 'settings') {
      onToast?.('Settings opened');
    } else {
      onToast?.(label);
    }
  };

  const items = [
    { id: 'feed', label: 'Feed', icon: Icon.Home },
    { id: 'friends', label: 'Friends', icon: Icon.Users },
    { id: 'chat', label: 'Chat', icon: Icon.Chat, badge: 3 },
    { id: 'profile', label: 'Profile', icon: Icon.User },
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <img src="/logo.png" alt="NovoИ" className="brand-logo" />
        <div className="brand-name">
          Novo<span className="brand-mirror">И</span>
        </div>
      </div>

      <div className="nav-section">Menu</div>
      {items.map(item => {
        const Ico = item.icon;
        return (
          <button
            key={item.id}
            className={`nav-item ${page === item.id ? 'active' : ''}`}
            onClick={() => setPage(item.id)}
          >
            <span className="icon"><Ico size={22} /></span>
            <span>{item.label}</span>
            {item.badge && <span className="badge">{item.badge}</span>}
          </button>
        );
      })}

      <div className="nav-section">More</div>
      <button className="nav-item">
        <span className="icon"><Icon.Bookmark size={20} /></span>
        <span>Saved</span>
      </button>
      <button className="nav-item">
        <span className="icon"><Icon.Settings size={20} /></span>
        <span>Settings</span>
      </button>

      <div className="sidebar-footer" ref={footerRef}>
        {menuOpen && (
          <AccountMenu
            onClose={() => setMenuOpen(false)}
            onAction={handleMenuAction}
          />
        )}
        <Avatar name={currentUser.name} avatar={currentUser.avatar} grad={currentUser.grad} size="sm" />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 13 }}>{currentUser.name}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{currentUser.handle}</div>
        </div>
        <button
          style={{ color: menuOpen ? 'var(--text)' : 'var(--text-muted)' }}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Account menu"
        >
          <Icon.More size={16} />
        </button>
      </div>
    </aside>
  );
}