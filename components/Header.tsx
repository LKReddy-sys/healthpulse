import React from 'react';
import { HeartPulse, Moon, Sun } from 'lucide-react';

interface HeaderProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isDark, toggleTheme }) => {
  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 sticky top-0 z-40 px-4 py-3 shadow-sm transition-colors duration-200">
      <div className="max-w-md mx-auto flex items-center justify-between relative">
        {/* Spacer to balance the layout */}
        <div className="w-8"></div>
        
        <div className="flex items-center space-x-2 text-primary">
          <HeartPulse size={24} className="animate-pulse-slow" />
          <h1 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">HealthPulse</h1>
        </div>

        <button 
          onClick={toggleTheme}
          className="w-8 h-8 flex items-center justify-center rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Toggle Dark Mode"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
};