import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';

interface VibesProps {
  vibes: string[];
}

export default function Vibes({ vibes }: { vibes: string[] }) {
  const { t } = useLanguage();
  const { theme } = useTheme();

  return (
    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
      {vibes.map((vibe, index) => (
        <button
          key={index}
          className="px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 whitespace-nowrap"
          style={{
            backgroundColor: theme === 'light' ? '#f8fafc' : '#1a1a1a',
            color: theme === 'light' ? '#0f172a' : '#f8fafc',
            border: theme === 'light' ? '1px solid #e2e8f0' : '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: theme === 'light' ? '0 2px 4px rgba(0, 0, 0, 0.06)' : '0 2px 4px rgba(0, 0, 0, 0.4)'
          }}
        >
          {t(vibe)}
        </button>
      ))}
    </div>
  );
}
