import { useState, useRef } from 'react';
import { Icon, Avatar } from '../icons.jsx';
import StoryViewer from './StoryViewer.jsx';

export default function Stories({ stories, currentUser, onAddStory, onMarkSeen }) {
  const [activeStoryId, setActiveStoryId] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [pendingImage, setPendingImage] = useState(null);
  const fileRef = useRef(null);

  const activeStory = activeStoryId
    ? stories.find(s => s.id === activeStoryId)
    : null;

  const handlePickFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPendingImage(reader.result);
      setShowCreate(true);
    };
    reader.readAsDataURL(file);
  };

  const handlePublishStory = () => {
    if (!pendingImage) return;
    onAddStory?.(pendingImage);
    setShowCreate(false);
    setPendingImage(null);
  };

  return (
    <>
      <div className="stories">
        <div className="story create" onClick={() => fileRef.current?.click()}>
          <div className="story-ring">
            <div className="story-avatar" style={{ backgroundImage: `url(${currentUser.avatar})`, backgroundSize: 'cover', backgroundPosition: 'center', display: 'grid', placeItems: 'center' }}>
              <span style={{
                position: 'absolute',
                bottom: -2, right: -2,
                width: 22, height: 22,
                borderRadius: '50%',
                background: 'var(--gradient-hero)',
                display: 'grid', placeItems: 'center',
                border: '2px solid var(--bg)',
                color: 'white',
                fontSize: 14, fontWeight: 800,
                boxShadow: '0 4px 10px rgba(139, 92, 246, 0.4)'
              }}>+</span>
            </div>
          </div>
          <div className="story-name">Your story</div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handlePickFile}
          />
        </div>

        {stories.filter(s => s.items.length > 0).map(s => {
          const firstImage = s.items[0].image;
          return (
            <div
              key={s.id}
              className={`story ${s.seen ? 'seen' : ''}`}
              onClick={() => setActiveStoryId(s.id)}
            >
              <div className="story-ring">
                <div
                  className="story-avatar"
                  style={{ backgroundImage: `url(${firstImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                />
              </div>
              <div className="story-name">{s.user}</div>
            </div>
          );
        })}
      </div>

      {activeStory && (
        <StoryViewer
          story={activeStory}
          onClose={() => setActiveStoryId(null)}
          onMarkSeen={onMarkSeen}
        />
      )}

      {showCreate && pendingImage && (
        <div className="story-create-modal" onClick={() => { setShowCreate(false); setPendingImage(null); }}>
          <div className="story-create-card" onClick={e => e.stopPropagation()}>
            <div className="story-create-header">
              <span>Preview Story</span>
              <button onClick={() => { setShowCreate(false); setPendingImage(null); }}>
                <Icon.Plus size={18} style={{ transform: 'rotate(45deg)' }} />
              </button>
            </div>
            <div className="story-create-preview" style={{ backgroundImage: `url(${pendingImage})` }} />
            <div className="story-create-actions">
              <button className="btn-ghost" onClick={() => { setShowCreate(false); setPendingImage(null); }}>Cancel</button>
              <button className="btn-primary" onClick={handlePublishStory}>
                <Icon.Plus size={14} /> Share Story
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}