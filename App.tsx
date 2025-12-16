import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { FloatingActionMenu } from './components/FloatingActionMenu';
import { Home } from './pages/Home';
import { Calculators } from './pages/Calculators';
import { Tests } from './pages/Tests';
import { Chat } from './pages/Chat';
import { AppRoute } from './types';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.HOME);
  
  // Theme State
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const renderContent = () => {
    switch (currentRoute) {
      case AppRoute.HOME:
        return <Home />;
      case AppRoute.CALCULATORS:
        return <Calculators />;
      case AppRoute.TESTS:
        return <Tests />;
      case AppRoute.AI_ASSISTANT:
        return <Chat />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      <Header isDark={isDarkMode} toggleTheme={toggleTheme} />
      <main className="max-w-md mx-auto p-4 pb-24">
        {renderContent()}
      </main>
      <FloatingActionMenu />
      <Navigation currentRoute={currentRoute} onNavigate={setCurrentRoute} />
    </div>
  );
};

export default App;