import { useEffect, useState, useRef } from 'react';
import { Icon, Avatar } from '../icons.jsx';

const STORY_DURATION = 5000;

export default function StoryViewer({ story, onClose, onMarkSeen }) {
  const [idx, setIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);
  const startRef = useRef(Date.now());
  const pausedAtRef = useRef(0);

  const items = story.items;
  const current = items[idx];

  useEffect(() => {
    if (!current || paused) return;
    startRef.current = Date.now() - pausedAtRef.current;
    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startRef.current;
      const p = Math.min(elapsed / STORY_DURATION, 1);
      setProgress(p);
      if (p >= 1) {
        clearInterval(timerRef.current);
        handleNext();
      }
    }, 50);
    return () => clearInterval(timerRef.current);
  }, [idx, paused]);

  useEffect(() => {
    onMarkSeen?.(story.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [story.id]);

  const handleNext = () => {
    if (idx < items.length - 1) {
      setIdx(i => i + 1);
      setProgress(0);
      pausedAtRef.current = 0;
    } else {
      onClose?.();
    }
  };
  const handlePrev = () => {
    if (idx > 0) {
      setIdx(i => i - 1);
      setProgress(0);
      pausedAtRef.current = 0;
    }
  };

  const handlePressStart = () => {
    setPaused(true);
    pausedAtRef.current = Date.now() - startRef.current;
  };
  const handlePressEnd = () => {
    setPaused(false);
  };

  const handleReply = (e) => {
    e.preventDefault();
  };

  if (!current) {
    return (
      <div className="story-viewer" onClick={onClose}>
        <div className="story-empty">No stories yet</div>
      </div>
    );
  }

  return (
    <div className="story-viewer" onClick={onClose}>
      <div
        className="story-stage"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          if (x < rect.width / 3) handlePrev();
          else if (x > (rect.width * 2) / 3) handleNext();
        }}
        onMouseDown={handlePressStart}
        onMouseUp={handlePressEnd}
        onMouseLeave={handlePressEnd}
        onTouchStart={handlePressStart}
        onTouchEnd={handlePressEnd}
      >
        <div
          className="story-image"
          style={{ backgroundImage: `url(${current.image})` }}
        />

        {/* Top gradient for readability */}
        <div className="story-top-gradient" />

        {/* Progress bars */}
        <div className="story-progress-row">
          {items.map((_, i) => (
            <div key={i} className="story-progress-track">
              <div
                className="story-progress-fill"
                style={{
                  width: i < idx ? '100%' : i === idx ? `${progress * 100}%` : '0%'
                }}
              />
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="story-header">
          <Avatar name={story.user} avatar={story.avatar} grad="g5" size="sm" />
          <div className="story-header-info">
            <div className="name">{story.user}</div>
            <div className="time">{current.time} ago</div>
          </div>
          <button className="story-close" onClick={(e) => { e.stopPropagation(); onClose?.(); }} aria-label="Close">
            <Icon.Plus size={20} style={{ transform: 'rotate(45deg)' }} />
          </button>
        </div>

        {/* Pause indicator */}
        {paused && (
          <div className="story-pause-badge">Paused</div>
        )}
      </div>

      {/* Reply box */}
      <form className="story-reply" onClick={e => e.stopPropagation()} onSubmit={handleReply}>
        <input placeholder={`Reply to ${story.user}...`} />
        <button type="button" className="story-react-btn" aria-label="Like">❤️</button>
        <button type="button" className="story-react-btn" aria-label="Send">📤</button>
      </form>
    </div>
  );
}