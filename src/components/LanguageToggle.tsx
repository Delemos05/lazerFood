import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  const { theme } = useTheme();

  return (
    <button
      onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}
      className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105 font-bold text-sm"
      style={{
        backgroundColor: theme === 'light' ? '#f1f5f9' : '#1a1a1a',
        color: theme === 'light' ? '#0f172a' : '#f8fafc',
        border: `2px solid ${theme === 'light' ? '#e2e8f0' : 'rgba(255, 255, 255, 0.1)'}`,
        boxShadow: theme === 'light' ? '0 2px 4px rgba(0, 0, 0, 0.06)' : '0 2px 4px rgba(0, 0, 0, 0.4)'
      }}
      title={language === 'pt' ? 'Switch to English' : 'Mudar para Português'}
    >
      {language === 'pt' ? 'PT' : 'EN'}
    </button>
  );
}
