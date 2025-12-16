import React from 'react';
import { Home, Calculator, Gamepad2, MessageCircleHeart, BookOpen } from 'lucide-react';
import { AppRoute } from '../types';

interface NavigationProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentRoute, onNavigate }) => {
  const navItems = [
    { route: AppRoute.HOME, label: 'Home', icon: Home },
    { route: AppRoute.CALCULATORS, label: 'Tools', icon: Calculator },
    { route: AppRoute.TESTS, label: 'Activity', icon: Gamepad2 },
    { route: 'KNOWLEDGE', label: 'Knowledge', icon: BookOpen, isExternal: true, link: 'https://www.happiesthealth.com/' },
    { route: AppRoute.AI_ASSISTANT, label: 'Ask AI', icon: MessageCircleHeart },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-6 py-2 shadow-lg z-50 safe-area-bottom transition-colors duration-200">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = currentRoute === item.route;
          
          if (item.isExternal) {
             return (
               <a
                 key={item.label}
                 href={item.link}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="flex flex-col items-center justify-center w-16 h-14 space-y-1 transition-colors duration-200 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
               >
                 <item.icon size={24} strokeWidth={2} />
                 <span className="text-[10px] font-medium">{item.label}</span>
               </a>
             );
          }

          return (
            <button
              key={item.route}
              onClick={() => onNavigate(item.route as AppRoute)}
              className={`flex flex-col items-center justify-center w-16 h-14 space-y-1 transition-colors duration-200 ${
                isActive ? 'text-primary' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};