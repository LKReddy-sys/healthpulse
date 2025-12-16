import React, { useState } from 'react';
import { Plus, Stethoscope, TestTube2 } from 'lucide-react';

export const FloatingActionMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-white/80 dark:bg-black/80 backdrop-blur-sm z-50 transition-opacity duration-200"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div className="fixed bottom-24 right-6 z-50 flex flex-col items-end gap-4 pointer-events-none">
        
        {/* Menu Items */}
        <div className={`flex flex-col items-end gap-4 transition-all duration-300 ${isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
          
          {/* Book Doctor Appointment */}
          <a 
            href="https://clinics.happiesthealth.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 group"
            onClick={() => setIsOpen(false)}
          >
            <span className="bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-bold px-3 py-1.5 rounded-lg shadow-md border border-slate-100 dark:border-slate-700">
              Book Doctor Appointment
            </span>
            <div className="w-12 h-12 bg-blue-500 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
              <Stethoscope size={22} />
            </div>
          </a>

          {/* Book a Test */}
          <a 
            href="https://diagnostics.happiesthealth.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 group"
            onClick={() => setIsOpen(false)}
          >
            <span className="bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-bold px-3 py-1.5 rounded-lg shadow-md border border-slate-100 dark:border-slate-700">
              Book a Test
            </span>
            <div className="w-12 h-12 bg-emerald-500 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-emerald-600 transition-colors">
              <TestTube2 size={22} />
            </div>
          </a>
        </div>

        {/* Main FAB */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 pointer-events-auto ${
            isOpen ? 'bg-slate-800 dark:bg-slate-700 rotate-45 text-white' : 'bg-primary text-white hover:scale-105 active:scale-95'
          }`}
        >
          <Plus size={32} />
        </button>
      </div>
    </>
  );
};