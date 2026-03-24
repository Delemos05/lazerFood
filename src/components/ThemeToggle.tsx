import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const { theme, toggleTheme, isDark } = useTheme();

  const handleClick = () => {
    toggleTheme();
  };

  return (
    <button
      onClick={handleClick}
      className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105"
      style={{
        backgroundColor: theme === 'light' ? '#f1f5f9' : '#1a1a1a',
        border: `2px solid ${theme === 'light' ? '#e2e8f0' : 'rgba(255, 255, 255, 0.1)'}`,
        boxShadow: theme === 'light' ? '0 2px 4px rgba(0, 0, 0, 0.06)' : '0 2px 4px rgba(0, 0, 0, 0.4)'
      }}
      title={isDark ? 'Mudar para Modo Claro' : 'Mudar para Modo Escuro'}
    >
      <div className="relative w-6 h-6">
        <Sun 
          size={24} 
          className={`absolute inset-0 transition-all duration-300 ${
            isDark ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'
          }`} 
          style={{ color: theme === 'light' ? '#f59e0b' : '#f59e0b' }}
        />
        <Moon 
          size={24} 
          className={`absolute inset-0 transition-all duration-300 ${
            isDark ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'
          }`} 
          style={{ color: theme === 'light' ? '#3b82f6' : '#3b82f6' }}
        />
      </div>
    </button>
  );
}
