import { Search } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  onProfileClick: () => void;
  onSearchChange: (searchTerm: string) => void;
  searchTerm: string;
}

export default function Header({ onProfileClick, onSearchChange, searchTerm }: HeaderProps) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const { theme } = useTheme();
  
  console.log('Header render, theme:', theme);
  
  return (
    <header 
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: theme === 'light' ? '#ffffff' : 'rgba(10, 10, 10, 0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: theme === 'light' ? '1px solid #e2e8f0' : '1px solid rgba(255, 255, 255, 0.06)',
        boxShadow: theme === 'light' ? '0 1px 3px rgba(0, 0, 0, 0.1)' : '0 1px 3px rgba(0, 0, 0, 0.5)'
      }}
    >
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <h1 className="font-headline font-black tracking-tighter text-primary-neon uppercase text-xl">
            LAZERFOOD
          </h1>
        </div>
        
        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <Search 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 transition-colors duration-300" 
              size={18} 
              style={{ color: theme === 'light' ? '#64748b' : '#94a3b8' }}
            />
            <input
              type="text"
              placeholder={t('searchVenues')}
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full rounded-full py-2.5 pl-10 pr-4 text-sm transition-all duration-300 focus:outline-none focus:ring-0"
              style={{
                backgroundColor: theme === 'light' ? '#f1f5f9' : '#1a1a1a',
                color: theme === 'light' ? '#0f172a' : '#f8fafc',
                border: theme === 'light' ? '1px solid #e2e8f0' : '1px solid rgba(255, 255, 255, 0.1)',
                placeholderColor: theme === 'light' ? '#64748b' : '#94a3b8'
              }}
            />
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <LanguageToggle />
          <div className="w-10 h-10 rounded-full border-2 border-primary-neon overflow-hidden cursor-pointer hover:scale-105 transition-transform">
            <img 
              src={user?.avatar || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100'} 
              alt="User Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              onClick={onProfileClick}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
