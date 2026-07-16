import { Icon } from '../icons.jsx';
import { BRAND } from '../branding.js';

export default function AccountMenu({ onClose, onAction }) {
  const items = [
    { id: 'switch', label: 'Switch account', icon: Icon.Users, desc: 'Use another account' },
    { id: 'settings', label: 'Settings', icon: Icon.Settings, desc: 'Privacy & preferences' },
    { id: 'help', label: 'Help & Support', icon: Icon.Chat, desc: 'FAQ and contact us' },
    { id: 'logout', label: 'Log out', icon: Icon.Arrow, desc: 'Sign out from Nova', danger: true },
  ];

  return (
    <div className="account-menu" onClick={e => e.stopPropagation()}>
      <div className="account-menu-header">
        <div style={{ fontWeight: 700, fontSize: 13 }}>Account</div>
        <button onClick={onClose} style={{ color: 'var(--text-muted)' }}>
          <Icon.Plus size={16} style={{ transform: 'rotate(45deg)' }} />
        </button>
      </div>
      <div className="account-menu-list">
        {items.map(item => {
          const Ico = item.icon;
          return (
            <button
              key={item.id}
              className={`account-menu-item ${item.danger ? 'danger' : ''}`}
              onClick={() => onAction?.(item.id, item.label)}
            >
              <span className="account-menu-icon"><Ico size={16} /></span>
              <span style={{ flex: 1, textAlign: 'left' }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{item.label}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{item.desc}</div>
              </span>
              <Icon.Arrow size={14} />
            </button>
          );
        })}
      </div>
      <div className="account-menu-footer">
        {BRAND} · v1.0.0
      </div>
    </div>
  );
}