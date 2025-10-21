import { Home, MessageSquare, Video, TrendingUp } from 'lucide-react';

interface NavigationProps {
  currentPage: 'home' | 'chat' | 'roleplay' | 'progress';
  onNavigate: (page: 'home' | 'chat' | 'roleplay' | 'progress') => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border md:relative md:border-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-center gap-2 md:justify-start">
          <button
            onClick={() => onNavigate('home')}
            className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-xl transition-all ${
              currentPage === 'home'
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'bg-secondary text-secondary-foreground hover:bg-accent'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="hidden md:inline">Home</span>
          </button>
          <button
            onClick={() => onNavigate('chat')}
            className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-xl transition-all ${
              currentPage === 'chat'
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'bg-secondary text-secondary-foreground hover:bg-accent'
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            <span className="hidden md:inline">Chat</span>
          </button>
          <button
            onClick={() => onNavigate('roleplay')}
            className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-xl transition-all ${
              currentPage === 'roleplay'
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'bg-secondary text-secondary-foreground hover:bg-accent'
            }`}
          >
            <Video className="w-5 h-5" />
            <span className="hidden md:inline">Roleplay</span>
          </button>
          <button
            onClick={() => onNavigate('progress')}
            className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-xl transition-all ${
              currentPage === 'progress'
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'bg-secondary text-secondary-foreground hover:bg-accent'
            }`}
          >
            <TrendingUp className="w-5 h-5" />
            <span className="hidden md:inline">Progress</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
