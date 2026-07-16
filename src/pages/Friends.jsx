import { useState } from 'react';
import { Icon, Avatar } from '../icons.jsx';
import { friends, suggestions } from '../data.js';

export default function Friends({ onMessage, onToast }) {
  const [tab, setTab] = useState('all');

  const filtered = tab === 'online' ? friends.filter(f => f.online) : friends;
  const totalUnread = 3;

  return (
    <div className="content">
      <div style={{ marginBottom: 20 }}>
        <h1 style={{
          fontSize: 28, fontWeight: 800, marginBottom: 6,
          background: 'var(--gradient-hero)',
          WebkitBackgroundClip: 'text', backgroundClip: 'text',
          color: 'transparent'
        }}>
          Friends
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          {friends.length} friends · {friends.filter(f => f.online).length} online now
        </p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        <button
          className={`chat-tab ${tab === 'all' ? 'active' : ''}`}
          onClick={() => setTab('all')}
        >
          All friends
        </button>
        <button
          className={`chat-tab ${tab === 'online' ? 'active' : ''}`}
          onClick={() => setTab('online')}
        >
          <span style={{
            display: 'inline-block', width: 8, height: 8, borderRadius: '50%',
            background: 'var(--success)', marginRight: 6
          }} />
          Online
        </button>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: 16
      }}>
        {filtered.map(f => (
          <div key={f.id} className="post" style={{ marginBottom: 0, padding: 0, overflow: 'hidden' }}>
            <div style={{
              height: 80,
              background: `var(--gradient-${f.grad === 'g1' ? 'hero' : f.grad === 'g2' ? 'cool' : f.grad === 'g3' ? 'warm' : f.grad === 'g4' ? 'sunset' : f.grad === 'g5' ? 'ocean' : 'aurora'})`
            }} />
            <div style={{ padding: '0 18px 18px', marginTop: -36 }}>
              <Avatar name={f.name} avatar={f.avatar} grad={f.grad} size="lg" />
              <div style={{ marginTop: 10 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{f.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{f.handle}</div>
              </div>
              <div style={{
                fontSize: 12, color: f.online ? 'var(--success)' : 'var(--text-muted)',
                marginTop: 6, fontWeight: 600
              }}>
                {f.online ? '● Online now' : 'Offline'}
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <button
                  className="btn-primary"
                  style={{ flex: 1, padding: '8px 12px', fontSize: 13 }}
                  onClick={() => { onMessage?.(f.name); onToast?.(`Opening chat with ${f.name.split(' ')[0]}`); }}
                >
                  <Icon.Chat size={14} /> Message
                </button>
                <button className="btn-ghost" style={{ padding: '8px 12px' }}>...</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
          No friends online right now. Check back later! 🌙
        </div>
      )}

      <div style={{ marginTop: 40 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>People you may know</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 16
        }}>
          {suggestions.map(s => (
            <div key={s.id} className="post" style={{ marginBottom: 0, padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Avatar name={s.name} avatar={s.avatar} grad={s.grad} size="lg" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700 }}>{s.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.handle}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                    {s.mutual} mutual friends
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <button className="btn-primary" style={{ flex: 1, padding: '8px 12px', fontSize: 13 }}>
                  Follow
                </button>
                <button className="btn-ghost" style={{ flex: 1, padding: '8px 12px', fontSize: 13 }}>
                  Dismiss
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}