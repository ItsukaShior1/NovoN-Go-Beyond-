import { useState } from 'react';
import { Icon, Avatar } from '../icons.jsx';
import { currentUser, profilePhotos, myProfilePosts } from '../data.js';
import PostCard from '../components/PostCard.jsx';

export default function Profile({ onLikePost, onAddComment, onToast, isOwn = false }) {
  const [tab, setTab] = useState('posts');
  const [following, setFollowing] = useState(false);

  const myPosts = myProfilePosts;

  return (
    <div className="content">
      <div className="profile-hero">
        <div
          className="cover"
          style={{
            background: `url(${currentUser.banner}) center/cover`,
            animation: 'none'
          }}
        />
        {/* Top row: avatar + name only (no handle/bio/actions here on web) */}
        <div className="profile-info">
          <Avatar name={currentUser.name} avatar={currentUser.avatar} grad={currentUser.grad} size="xl" />
          <div className="profile-name">
            <h1>
              {currentUser.name}
              {isOwn && (
                <span className="verified" style={{ width: 22, height: 22 }}>
                  <Icon.Verified size={18} />
                </span>
              )}
            </h1>
          </div>
          {/* On web, action buttons (follow/message) moved below; on mobile still show here */}
          {!isOwn && (
            <div className="profile-actions">
              <button
                className={following ? 'btn-ghost' : 'btn-primary'}
                onClick={() => { setFollowing(f => !f); onToast?.(following ? 'Unfollowed' : 'Now following'); }}
              >
                {following ? '✓ Following' : '+ Follow'}
              </button>
              <button className="btn-ghost"><Icon.Mail size={14} /> Message</button>
              <button className="btn-ghost" aria-label="More"><Icon.More size={14} /></button>
            </div>
          )}
          {isOwn && (
            <div className="profile-actions">
              <button className="btn-ghost" aria-label="Edit profile">
                <Icon.Settings size={14} /> Edit profile
              </button>
              <button className="btn-ghost" aria-label="Share profile">Share</button>
            </div>
          )}
        </div>

        {/* Below-cover row: handle + bio + (for other users) follow/message */}
        <div className="profile-meta">
          <p className="meta-handle">{currentUser.handle}</p>
          <p className="meta-bio">{currentUser.bio}</p>
        </div>

        <div className="stat-row" style={{ justifyContent: 'flex-start', gap: 40 }}>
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
          <div className="stat">
            <div className="num">8.4k</div>
            <div className="label">Likes</div>
          </div>
        </div>

        <div className="tabs">
          <button className={`tab ${tab === 'posts' ? 'active' : ''}`} onClick={() => setTab('posts')}>
            <Icon.Image size={14} /> Posts
          </button>
          <button className={`tab ${tab === 'photos' ? 'active' : ''}`} onClick={() => setTab('photos')}>
            <Icon.Map size={14} /> Photos
          </button>
          <button className={`tab ${tab === 'saved' ? 'active' : ''}`} onClick={() => setTab('saved')}>
            <Icon.Bookmark size={14} /> Saved
          </button>
          <button className={`tab ${tab === 'tagged' ? 'active' : ''}`} onClick={() => setTab('tagged')}>
            <Icon.Users size={14} /> Tagged
          </button>
        </div>

        {tab === 'posts' && (
          <div style={{ padding: '0 24px 24px' }}>
            {myPosts.length > 0 ? myPosts.map(p => (
              <PostCard key={p.id} post={p} onLike={onLikePost} onComment={onAddComment} />
            )) : (
              <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
                No posts yet. Share your first moment!
              </div>
            )}
          </div>
        )}

        {tab === 'photos' && (
          <div className="profile-grid" style={{ paddingBottom: 24 }}>
            {profilePhotos.map((src, i) => (
              <div key={i} className="grid-photo">
                <img src={src} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        )}

        {tab === 'saved' && (
          <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
            <Icon.Bookmark size={48} />
            <p style={{ marginTop: 16 }}>Your saved posts will appear here</p>
          </div>
        )}

        {tab === 'tagged' && (
          <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
            <Icon.Users size={48} />
            <p style={{ marginTop: 16 }}>Posts you're tagged in will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
}