import { useState, useEffect, useRef } from 'react';
import { Icon } from '../icons.jsx';
import NotificationDropdown from './NotificationDropdown.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export default function Topbar({ title, notifications, onClearNotif }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!notifOpen) return;
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [notifOpen]);

  const unread = notifications.filter(n => n.unread).length;

  return (
    <div className="topbar">
      <div className="search">
        <Icon.Search size={18} />
        <input placeholder={`Search ${title.toLowerCase()}...`} />
      </div>
      <ThemeToggle />
      <div className="icon-btn-wrap" ref={wrapRef}>
        <button
          className="icon-btn"
          title="Notifications"
          onClick={() => setNotifOpen(o => !o)}
        >
          <Icon.Bell size={20} />
          {unread > 0 && <span className="dot" />}
        </button>
        {notifOpen && (
          <NotificationDropdown
            notifications={notifications}
            onClear={onClearNotif}
            onClose={() => setNotifOpen(false)}
          />
        )}
      </div>
      <button className="icon-btn" title="Messages">
        <Icon.Mail size={20} />
      </button>
    </div>
  );
}