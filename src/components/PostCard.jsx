import { useState } from 'react';
import { Icon, Avatar } from '../icons.jsx';

export default function PostCard({ post, onLike, onComment }) {
  const [animating, setAnimating] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [doubleTapHeart, setDoubleTapHeart] = useState(false);

  const handleLike = () => {
    setAnimating(true);
    setTimeout(() => setAnimating(false), 400);
    onLike?.(post.id);
  };

  const handleDoubleTap = () => {
    if (!post.liked) onLike?.(post.id);
    setAnimating(true);
    setDoubleTapHeart(true);
    setTimeout(() => {
      setAnimating(false);
      setDoubleTapHeart(false);
    }, 800);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onComment?.(post.id, commentText.trim());
    setCommentText('');
  };

  return (
    <article className="post ig-style">
      <div className="post-header">
        <Avatar name={post.user} avatar={post.avatar} grad={post.grad} />
        <div className="post-user">
          <div className="name">
            {post.user}
            {post.verified && <span className="verified"><Icon.Verified /></span>}
          </div>
          <div className="meta">{post.handle} · {post.time}</div>
        </div>
        <button className="icon-btn" style={{ width: 36, height: 36 }}><Icon.More size={16} /></button>
      </div>

      {post.text && <div className="post-text">{post.text}</div>}

      {post.image && (
        <div
          className="post-image"
          style={{ background: `url(${post.image}) center/cover` }}
          onDoubleClick={handleDoubleTap}
        >
          {doubleTapHeart && (
            <div style={{
              position: 'absolute', inset: 0,
              display: 'grid', placeItems: 'center',
              pointerEvents: 'none'
            }}>
              <Icon.Heart filled size={92} />
            </div>
          )}
        </div>
      )}

      <div className="post-stats">
        <div className="reactions">
          {post.reactionSummary.map((r, i) => (
            <span key={i} className="react-pill" style={{ background: 'var(--bg-soft)' }}>{r}</span>
          ))}
        </div>
        <span style={{ flex: 1 }}>{post.likes.toLocaleString()} likes</span>
        <span style={{ marginRight: 12 }}>{post.comments} comments</span>
        <span>{post.shares} shares</span>
      </div>

      <div className="post-actions">
        <button
          className={`post-action ${post.liked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          <span style={{
            display: 'inline-block',
            transform: animating && !doubleTapHeart ? 'scale(1.4)' : 'scale(1)',
            transition: 'transform 0.3s'
          }}>
            <Icon.Heart filled={post.liked} size={20} />
          </span>
          Like
        </button>
        <button className="post-action" onClick={() => setShowComments(s => !s)}>
          <Icon.Comment size={20} /> Comment
        </button>
        <button className="post-action">
          <Icon.Share size={20} /> Share
        </button>
        <button className="post-action">
          <Icon.Bookmark size={20} /> Save
        </button>
      </div>

      {showComments && (
        <div style={{ padding: '4px 18px 16px', borderTop: '1px solid var(--border)' }}>
          <form onSubmit={handleAddComment} style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 12 }}>
            <Avatar name="Kamu" avatar="https://i.pinimg.com/736x/b4/bc/a1/b4bca17c8008a60d1aa57491f740d955.jpg" grad="g5" size="sm" />
            <input
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              style={{
                flex: 1, background: 'var(--surface-2)',
                border: 'none', borderRadius: 999,
                padding: '8px 14px', outline: 'none', fontSize: 13
              }}
            />
            <button type="submit" className="btn-primary" style={{ padding: '6px 14px', fontSize: 12 }}>
              Post
            </button>
          </form>
        </div>
      )}
    </article>
  );
}