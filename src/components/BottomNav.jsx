import { Icon } from '../icons.jsx';

export default function BottomNav({ page, setPage }) {
  const items = [
    { id: 'feed', label: 'Feed', icon: Icon.Home },
    { id: 'friends', label: 'Friends', icon: Icon.Users },
    { id: 'chat', label: 'Chat', icon: Icon.Chat },
    { id: 'profile', label: 'Profile', icon: Icon.User },
  ];
  return (
    <nav className="bottom-nav">
      {items.map(item => {
        const Ico = item.icon;
        return (
          <button
            key={item.id}
            className={page === item.id ? 'active' : ''}
            onClick={() => setPage(item.id)}
            aria-label={item.label}
          >
            <span className="icon-wrap"><Ico size={22} /></span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}