import { Icon, Avatar } from '../icons.jsx';
import { suggestions, friends, currentUser } from '../data.js';

export default function RightPanel({ onFollow, onMessage }) {
  return (
    <aside className="right-panel">
      <div className="panel-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Avatar name={currentUser.name} avatar={currentUser.avatar} grad={currentUser.grad} size="lg" />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700 }}>{currentUser.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{currentUser.handle}</div>
          </div>
        </div>
        <div className="stat-row" style={{ padding: '14px 0 0', justifyContent: 'space-between', gap: 0 }}>
          <div className="stat">
            <div className="num">{currentUser.stats.posts}</div>
            <div className="label">Posts</div>
          </div>
          <div className="stat">
            <div className="num">{currentUser.stats.followers.toLocaleString()}</div>
            <div className="label">Followers</div>
          </div>
          <div className="stat">
            <div className="num">{currentUser.stats.following}</div>
            <div className="label">Following</div>
          </div>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-title">
          <h3>Suggestions for you</h3>
          <a className="link">See all</a>
        </div>
        {suggestions.map(s => (
          <div key={s.id} className="suggestion">
            <Avatar name={s.name} avatar={s.avatar} grad={s.grad} />
            <div className="info">
              <div className="name">{s.name}</div>
              <div className="meta">{s.mutual} mutual friends</div>
            </div>
            <button className="btn-follow" onClick={() => onFollow?.(s.id)}>Follow</button>
          </div>
        ))}
      </div>

      <div className="panel-card">
        <div className="panel-title">
          <h3>Online friends</h3>
          <span style={{ color: 'var(--success)', fontSize: 12, fontWeight: 600 }}>● Live</span>
        </div>
        {friends.filter(f => f.online).map(f => (
          <div key={f.id} className="suggestion">
            <div style={{ position: 'relative' }}>
              <Avatar name={f.name} avatar={f.avatar} grad={f.grad} />
              <span style={{
                position: 'absolute', bottom: 0, right: 0,
                width: 12, height: 12, borderRadius: '50%',
                background: 'var(--success)', border: '2px solid var(--bg)'
              }} />
            </div>
            <div className="info">
              <div className="name">{f.name}</div>
              <div className="meta">Active now</div>
            </div>
            <button className="btn-follow" style={{
              background: 'var(--surface-2)',
              width: 36, height: 36, padding: 0,
              display: 'grid', placeItems: 'center', borderRadius: '50%'
            }} onClick={() => onMessage?.(f.name)}>
              <Icon.Chat size={16} />
            </button>
          </div>
        ))}
      </div>
    </aside>
  );
}