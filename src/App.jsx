import { useState, useEffect } from 'react';
import './App.css';
import Sidebar from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import RightPanel from './components/RightPanel.jsx';
import BottomNav from './components/BottomNav.jsx';
import Feed from './pages/Feed.jsx';
import Friends from './pages/Friends.jsx';
import Chat from './pages/Chat.jsx';
import Profile from './pages/Profile.jsx';
import {
  initialPosts,
  initialChats,
  initialNotifications,
  initialStories,
  currentUser,
} from './data.js';
import { BRAND } from './branding.js';

export default function App() {
  const [page, setPage] = useState('feed');
  const [posts, setPosts] = useState(initialPosts);
  const [chats, setChats] = useState(initialChats);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [stories, setStories] = useState(initialStories);
  const [toast, setToast] = useState('');

  // Apply saved theme on mount
  useEffect(() => {
    const saved = localStorage.getItem('novoN-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  const handleLikePost = (id) => {
    setPosts(prev => prev.map(p =>
      p.id === id
        ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
        : p
    ));
    const liked = posts.find(p => p.id === id);
    if (liked && !liked.liked) {
      setNotifications(prev => [
        {
          id: 'n' + Date.now(),
          type: 'like',
          user: 'Someone',
          avatar: 'https://i.pinimg.com/736x/8d/55/5d/8d555de4de7d70e420f8e2f32abc6b9f.jpg',
          target: liked.text ? liked.text.slice(0, 40) + '...' : 'your post',
          time: 'now',
          unread: true
        },
        ...prev
      ]);
    }
  };

  const handleCreatePost = (text, gradient) => {
    const newPost = {
      id: 'p' + Date.now(),
      user: 'Kamu',
      handle: '@kamu.novoN',
      avatar: currentUser.avatar,
      grad: 'g5',
      time: 'now',
      verified: false,
      text,
      image: gradient,
      likes: 0,
      liked: false,
      comments: 0,
      shares: 0,
      reactionSummary: ['❤️']
    };
    setPosts(prev => [newPost, ...prev]);
  };

  const handleAddComment = (postId, text) => {
    setPosts(prev => prev.map(p =>
      p.id === postId ? { ...p, comments: p.comments + 1 } : p
    ));
    showToast('Comment added 💬');
  };

  const handleSendMessage = (chatId, text) => {
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setChats(prev => prev.map(c =>
      c.id === chatId
        ? {
            ...c,
            lastMsg: text,
            time: 'now',
            messages: [...c.messages, { id: 'm' + Date.now(), from: 'me', text, time }]
          }
        : c
    ));

    setTimeout(() => {
      const replies = [
        'Oke noted! 👍', 'Haha lucu banget 😂', 'Serius? Seru banget!',
        'Setuju!', 'Mantap 👏', 'Hmm interesting 🤔',
        'Aku juga mikir begitu', 'Wkwkwk',
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      setChats(prev => prev.map(c =>
        c.id === chatId
          ? {
              ...c,
              lastMsg: reply,
              time: 'now',
              messages: [...c.messages, { id: 'm' + Date.now() + 'r', from: 'them', text: reply, time }]
            }
          : c
      ));
    }, 900);
  };

  const handleClearNotif = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    showToast('All notifications marked as read ✓');
  };

  const handleAddStory = (imageDataUrl) => {
    setStories(prev => prev.map(s =>
      s.id === 'st-your'
        ? {
            ...s,
            items: [...s.items, { id: 'si-' + Date.now(), image: imageDataUrl, time: 'now', type: 'image' }],
          }
        : s
    ));
    showToast('Story published ✨');
  };

  const handleMarkStorySeen = (storyId) => {
    setStories(prev => prev.map(s =>
      s.id === storyId ? { ...s, seen: true } : s
    ));
  };

  const pageTitles = {
    feed: 'Feed',
    friends: 'Friends',
    chat: 'Chat',
    profile: 'Profile'
  };

  const renderPage = () => {
    switch (page) {
      case 'feed':
        return (
          <Feed
            posts={posts}
            stories={stories}
            onCreatePost={handleCreatePost}
            onLikePost={handleLikePost}
            onAddComment={handleAddComment}
            onAddStory={handleAddStory}
            onMarkStorySeen={handleMarkStorySeen}
            onToast={showToast}
          />
        );
      case 'friends':
        return <Friends onMessage={(name) => { setPage('chat'); showToast(`Opened chat with ${name.split(' ')[0]}`); }} onToast={showToast} />;
      case 'chat':
        return <Chat chats={chats} onSend={handleSendMessage} onToast={showToast} />;
      case 'profile':
        return <Profile onLikePost={handleLikePost} onAddComment={handleAddComment} onToast={showToast} isOwn={true} />;
      default:
        return null;
    }
  };

  return (
    <div className="app" data-brand={BRAND}>
      <Sidebar page={page} setPage={setPage} onToast={showToast} />
      <main className="main">
        <Topbar
          title={pageTitles[page]}
          notifications={notifications}
          onClearNotif={handleClearNotif}
        />
        {renderPage()}
      </main>
      {page !== 'chat' && (
        <RightPanel
          onFollow={(id) => showToast('Followed! ✨')}
          onMessage={(name) => { setPage('chat'); showToast(`Opened chat with ${name.split(' ')[0]}`); }}
        />
      )}
      <BottomNav page={page} setPage={setPage} />
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}