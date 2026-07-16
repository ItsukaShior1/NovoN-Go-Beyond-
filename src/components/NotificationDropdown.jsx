import { Icon } from '../icons.jsx';

const typeMeta = {
  like: { icon: Icon.Heart, cls: 'like', verb: 'liked', verbId: 'menyukai' },
  comment: { icon: Icon.Comment, cls: 'comment', verb: 'commented on', verbId: 'mengomentari' },
  follow: { icon: Icon.Plus, cls: 'follow', verb: 'started following you', verbId: 'mulai mengikuti kamu' },
  mention: { icon: Icon.Chat, cls: 'mention', verb: 'mentioned you', verbId: 'menyebut kamu' },
};

export default function NotificationDropdown({ notifications, onClear, onClose }) {
  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="notif-dropdown" onClick={e => e.stopPropagation()}>
      <div className="notif-header">
        <h3>Notifications {unreadCount > 0 && <span style={{ color: 'var(--text-muted)', fontSize: 13, fontWeight: 600, WebkitTextFillColor: 'var(--text-muted)' }}>· {unreadCount} new</span>}</h3>
        <button className="notif-clear" onClick={onClear}>Mark all read</button>
      </div>
      <div className="notif-list">
        {notifications.length === 0 ? (
          <div className="notif-empty">No notifications yet 🌙</div>
        ) : (
          notifications.map(n => {
            const meta = typeMeta[n.type] || typeMeta.like;
            const Ico = meta.icon;
            return (
              <div
                key={n.id}
                className={`notif-item ${n.unread ? 'unread' : ''}`}
                onClick={onClose}
              >
                <div style={{ position: 'relative' }}>
                  <div className={`avatar ${n.avatar ? '' : 'g1'}`} style={{
                    backgroundImage: n.avatar ? `url(${n.avatar})` : undefined,
                    backgroundSize: 'cover', backgroundPosition: 'center',
                    overflow: 'hidden'
                  }}>
                    {n.avatar ? <img src={n.avatar} alt={n.user} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : n.user[0]}
                  </div>
                  <span className={`notif-icon-wrap ${meta.cls}`} style={{
                    position: 'absolute', bottom: -4, right: -4,
                    width: 20, height: 20, border: '2px solid var(--bg-soft)'
                  }}>
                    <Ico size={12} />
                  </span>
                </div>
                <div className="body">
                  <strong>{n.user}</strong>{' '}
                  {n.type === 'follow' ? (
                    <span style={{ color: 'var(--text-dim)' }}>{meta.verb}</span>
                  ) : (
                    <span style={{ color: 'var(--text-dim)' }}>
                      {meta.verb} {n.target && <span>“{n.target}”</span>}
                    </span>
                  )}
                  {n.text && <div style={{ color: 'var(--text)', marginTop: 4 }}>"{n.text}"</div>}
                  <div className="time">{n.time} ago</div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}