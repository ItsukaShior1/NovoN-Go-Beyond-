import { useState, useRef, useEffect } from 'react';
import { Icon, Avatar } from '../icons.jsx';

export default function Chat({ chats, onSend, onToast }) {
  const [activeId, setActiveId] = useState(chats[0]?.id);
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState('');
  const bodyRef = useRef(null);

  const active = chats.find(c => c.id === activeId);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [active?.messages?.length, activeId]);

  const filteredChats = chats.filter(c => {
    if (tab === 'unread' && c.unread === 0) return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleSend = (e) => {
    e.preventDefault();
    if (!draft.trim() || !active) return;
    onSend?.(active.id, draft.trim());
    setDraft('');
  };

  const totalUnread = chats.reduce((sum, c) => sum + c.unread, 0);

  return (
    <div className="content" style={{ padding: 0, overflow: 'hidden' }}>
      <div className={`chat-layout ${activeId ? 'open' : ''}`} style={{ height: '100%' }}>
        <div className="chat-list">
          <div className="chat-list-header">
            <h2>Chats</h2>
            <div className="chat-tabs">
              <button className={`chat-tab ${tab === 'all' ? 'active' : ''}`} onClick={() => setTab('all')}>All</button>
              <button className={`chat-tab ${tab === 'unread' ? 'active' : ''}`} onClick={() => setTab('unread')}>
                Unread {totalUnread > 0 && `(${totalUnread})`}
              </button>
            </div>
          </div>

          <div className="chat-search">
            <input
              placeholder="Search chats..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="chat-items">
            {filteredChats.map(c => (
              <div
                key={c.id}
                className={`chat-item ${activeId === c.id ? 'active' : ''}`}
                onClick={() => setActiveId(c.id)}
              >
                <Avatar name={c.name} avatar={c.avatar} grad={c.grad} />
                {c.online && <span className="online-dot" />}
                <div className="info">
                  <div className="row">
                    <span className="name">{c.name}</span>
                    <span className="time">{c.time}</span>
                  </div>
                  <div className="row">
                    <span className="preview">{c.lastMsg}</span>
                    {c.unread > 0 && <span className="unread">{c.unread}</span>}
                  </div>
                </div>
              </div>
            ))}
            {filteredChats.length === 0 && (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)', fontSize: 13 }}>
                No chats found
              </div>
            )}
          </div>
        </div>

        {active && (
          <div className="chat-main">
            <div className="chat-header">
              <Avatar name={active.name} avatar={active.avatar} grad={active.grad} />
              <div className="info">
                <div className="name">{active.name}</div>
                <div className="status">{active.online ? '● Online now' : 'Last seen recently'}</div>
              </div>
              <button className="icon-btn"><Icon.Mail size={18} /></button>
              <button className="icon-btn"><Icon.Bell size={18} /></button>
              <button className="icon-btn"><Icon.More size={18} /></button>
            </div>

            <div className="chat-body" ref={bodyRef}>
              <div className="msg-day">TODAY</div>
              {active.messages.map(m => (
                <div key={m.id} className={`msg ${m.from === 'me' ? 'me' : 'them'}`}>
                  <div className="msg-bubble">{m.text}</div>
                  <div className="time">{m.time}</div>
                </div>
              ))}
            </div>

            <form className="chat-input" onSubmit={handleSend}>
              <button type="button" className="icon-btn"><Icon.Smile size={20} /></button>
              <button type="button" className="icon-btn"><Icon.Image size={20} /></button>
              <input
                value={draft}
                onChange={e => setDraft(e.target.value)}
                placeholder="Type a message..."
              />
              <button type="submit" className="btn-send"><Icon.Send size={18} /></button>
            </form>
          </div>
        )}

        {!active && (
          <div className="chat-main" style={{ alignItems: 'center', justifyContent: 'center', display: 'flex' }}>
            <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
              <Icon.Chat size={64} />
              <p style={{ marginTop: 16 }}>Select a conversation to start chatting</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}