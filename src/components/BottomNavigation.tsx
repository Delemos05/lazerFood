import { Compass, Map as MapIcon, Ticket, User, MessageSquare } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: 'discover', labelKey: 'discover', icon: Compass },
  { id: 'chat', labelKey: 'aiChat', icon: MessageSquare },
  { id: 'map', labelKey: 'map', icon: MapIcon },
  { id: 'orders', labelKey: 'ordersNav', icon: Ticket },
  { id: 'profile', labelKey: 'profile', icon: User },
];

export default function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const { t } = useLanguage();
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 glass-effect border-t border-white/5 z-50">
      <div className="flex items-center justify-around py-2">
        <div className="flex items-center justify-around flex-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                  isActive 
                    ? 'text-primary-neon' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon size={20} />
                <span className="text-xs font-medium">{t(tab.labelKey)}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
