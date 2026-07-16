import { useState } from 'react';
import { Icon, Avatar } from '../icons.jsx';
import { currentUser, initialStories } from '../data.js';
import PostCard from '../components/PostCard.jsx';
import Stories from '../components/Stories.jsx';

export default function Feed({ posts, onCreatePost, onLikePost, onAddComment, onToast, stories, onAddStory, onMarkStorySeen }) {
  const [composerOpen, setComposerOpen] = useState(false);
  const [composerText, setComposerText] = useState('');
  const [composerGradient, setComposerGradient] = useState(0);

  const gradients = [
    'linear-gradient(135deg, #8b5cf6 0%, #ec4899 50%, #f97316 100%)',
    'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)',
    'linear-gradient(135deg, #f97316 0%, #facc15 100%)',
    'linear-gradient(135deg, #34d399 0%, #06b6d4 100%)',
    'linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%)',
  ];

  const handlePost = () => {
    if (!composerText.trim()) return;
    onCreatePost?.(composerText.trim(), gradients[composerGradient]);
    setComposerText('');
    setComposerOpen(false);
    onToast?.('Post published ✨');
  };

  return (
    <div className="content">
      <div className="feed-wrap">
        <Stories
          stories={stories}
          currentUser={currentUser}
          onAddStory={onAddStory}
          onMarkSeen={onMarkStorySeen}
        />

        <div className="composer">
          <div className="composer-top">
            <Avatar name={currentUser.name} avatar={currentUser.avatar} grad={currentUser.grad} />
            <button className="composer-input" onClick={() => setComposerOpen(true)}>
              What's on your mind, {currentUser.name}?
            </button>
          </div>
          <div className="composer-actions">
            <button className="composer-action" onClick={() => setComposerOpen(true)}>
              <Icon.Image size={20} style={{ color: 'var(--brand-1)' }} /> Photo
            </button>
            <button className="composer-action" onClick={() => setComposerOpen(true)}>
              <Icon.Map size={20} style={{ color: 'var(--success)' }} /> Location
            </button>
            <button className="composer-action" onClick={() => setComposerOpen(true)}>
              <Icon.Smile size={20} style={{ color: 'var(--brand-3)' }} /> Feeling
            </button>
          </div>
        </div>

        {posts.map(post => (
          <PostCard
            key={post.id}
            post={post}
            onLike={onLikePost}
            onComment={onAddComment}
          />
        ))}
      </div>

      {composerOpen && (
        <div className="modal-bg" onClick={() => setComposerOpen(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Create post</h2>
            <textarea
              autoFocus
              placeholder={`Share something, ${currentUser.name}...`}
              value={composerText}
              onChange={e => setComposerText(e.target.value)}
            />
            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Cover gradient</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {gradients.map((g, i) => (
                  <button
                    key={i}
                    onClick={() => setComposerGradient(i)}
                    style={{
                      width: 44, height: 44, borderRadius: 10,
                      background: g, cursor: 'pointer',
                      border: composerGradient === i ? '3px solid white' : '3px solid transparent',
                      transition: 'transform 0.2s'
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn-ghost" onClick={() => setComposerOpen(false)}>Cancel</button>
              <button className="btn-primary" onClick={handlePost}>Publish</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}