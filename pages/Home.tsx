import React, { useState, useEffect, useRef } from 'react';
import { generateHealthTip } from '../services/geminiService';
import { Wind, Sparkles, Droplets, Moon, Smile, Meh, Frown, Save, Footprints, Share2, Check, Play, Pause, RotateCcw, Headphones, BarChart2, Eye, Type, Grid3x3, Monitor, AlertTriangle, Palette, Sun, Smartphone, User, SunDim, Columns, CircleDashed, ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Info, Dumbbell, Flame, Utensils, Coffee, Plus, Apple, X, RefreshCw } from 'lucide-react';

interface SleepLog {
  bedtime: string;
  wakeup: string;
  quality: 'good' | 'average' | 'bad';
}

interface WorkoutLog {
    type: 'cardio' | 'strength' | 'flexibility';
    duration: number;
    timestamp: string;
}

const QuickWorkoutLog: React.FC = () => {
    const [selectedType, setSelectedType] = useState<'cardio' | 'strength' | 'flexibility' | null>(null);
    const [duration, setDuration] = useState(30);
    const [todayLogs, setTodayLogs] = useState<WorkoutLog[]>([]);

    const todayKey = new Date().toLocaleDateString('en-CA');
    const storageKey = `healthpulse_workouts_${todayKey}`;

    useEffect(() => {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
            setTodayLogs(JSON.parse(saved));
        }
    }, [storageKey]);

    const handleSave = () => {
        if (!selectedType) return;
        
        const newLog: WorkoutLog = {
            type: selectedType,
            duration,
            timestamp: new Date().toISOString()
        };
        
        const updatedLogs = [...todayLogs, newLog];
        setTodayLogs(updatedLogs);
        localStorage.setItem(storageKey, JSON.stringify(updatedLogs));
        setSelectedType(null);
    };

    const totalMinutes = todayLogs.reduce((acc, log) => acc + log.duration, 0);

    return (
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 transition-colors">
            <h3 className="text-slate-500 dark:text-slate-400 font-medium mb-5 uppercase tracking-wider text-xs flex items-center gap-2">
                <Flame size={14} /> Quick Workout Log
            </h3>

            <div className="grid grid-cols-3 gap-3 mb-6">
                <button 
                    onClick={() => setSelectedType('cardio')}
                    className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all active:scale-95 ${
                        selectedType === 'cardio' 
                        ? 'bg-orange-50 border-orange-500 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 shadow-sm' 
                        : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                >
                    <Footprints size={24} />
                    <span className="text-[10px] font-bold">Cardio</span>
                </button>
                <button 
                    onClick={() => setSelectedType('strength')}
                    className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all active:scale-95 ${
                        selectedType === 'strength' 
                        ? 'bg-blue-50 border-blue-500 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 shadow-sm' 
                        : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                >
                    <Dumbbell size={24} />
                    <span className="text-[10px] font-bold">Strength</span>
                </button>
                <button 
                    onClick={() => setSelectedType('flexibility')}
                    className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all active:scale-95 ${
                        selectedType === 'flexibility' 
                        ? 'bg-purple-50 border-purple-500 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 shadow-sm' 
                        : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                >
                    <User size={24} />
                    <span className="text-[10px] font-bold">Flexibility</span>
                </button>
            </div>

            <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-500 dark:text-slate-400">Duration</span>
                    <span className="font-bold text-slate-800 dark:text-white">{duration} min</span>
                </div>
                <input 
                    type="range" 
                    min="5" 
                    max="120" 
                    step="5" 
                    value={duration} 
                    onChange={(e) => setDuration(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-medium">
                    <span>5m</span>
                    <span>1h</span>
                    <span>2h</span>
                </div>
            </div>

            <button 
                onClick={handleSave}
                disabled={!selectedType}
                className="w-full bg-slate-800 dark:bg-slate-700 text-white py-3 rounded-xl font-bold shadow-sm hover:shadow-md active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all mb-4"
            >
                Log Activity
            </button>

            {todayLogs.length > 0 && (
                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between animate-in fade-in slide-in-from-bottom-2">
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Today's Total</div>
                    <div className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-1">
                        {totalMinutes} <span className="text-xs font-normal text-slate-400">min</span>
                    </div>
                </div>
            )}
        </section>
    );
};

const StepTracker: React.FC = () => {
    const todayKey = new Date().toLocaleDateString('en-CA');
    const storageKey = `healthpulse_steps_${todayKey}`;
    const goalKey = `healthpulse_steps_goal`;

    const [steps, setSteps] = useState(0);
    const [goal, setGoal] = useState(10000);
    const [isAdding, setIsAdding] = useState(false);
    const [addAmount, setAddAmount] = useState('');
    const [isSyncing, setIsSyncing] = useState(false);

    useEffect(() => {
        const savedSteps = localStorage.getItem(storageKey);
        if (savedSteps) setSteps(parseInt(savedSteps));
        
        const savedGoal = localStorage.getItem(goalKey);
        if (savedGoal) setGoal(parseInt(savedGoal));
    }, [storageKey]);

    const updateSteps = (newTotal: number) => {
        setSteps(newTotal);
        localStorage.setItem(storageKey, newTotal.toString());
    };

    const handleAdd = (amount: number) => {
        updateSteps(steps + amount);
        setIsAdding(false);
        setAddAmount('');
    };

    const handleGoalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = parseInt(e.target.value) || 0;
        setGoal(val);
        localStorage.setItem(goalKey, val.toString());
    };

    const handleSync = () => {
        setIsSyncing(true);
        // Simulate sync delay
        setTimeout(() => {
            setIsSyncing(false);
            alert("This is a web demo. In a native environment, this would fetch data from HealthKit or Google Fit.");
        }, 1500);
    };

    const percentage = Math.min(100, Math.round((steps / goal) * 100));

    return (
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 transition-colors">
            {/* Header with Goal */}
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider text-xs flex items-center gap-2">
                    <Footprints size={14} /> Step Counter
                </h3>
                <div className="flex items-center gap-1 text-xs text-slate-400">
                    <span>Goal:</span>
                    <input 
                        type="number" 
                        value={goal} 
                        onChange={handleGoalChange} 
                        className="w-14 bg-transparent border-b border-slate-300 dark:border-slate-700 text-center focus:outline-none focus:border-emerald-500 text-slate-600 dark:text-slate-300"
                    />
                </div>
            </div>

            {/* Main Display */}
            <div className="flex flex-col items-center mb-6 relative">
                <div className="text-4xl font-black text-slate-800 dark:text-white mb-1">{steps.toLocaleString()}</div>
                <div className="text-xs text-slate-400 font-medium mb-4">steps walked today</div>
                
                {/* Progress Bar */}
                <div className="w-full h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative">
                    <div 
                        className="h-full bg-emerald-500 transition-all duration-1000 ease-out relative"
                        style={{ width: `${percentage}%` }}
                    >
                        {/* Shimmer effect */}
                        <div className="absolute top-0 left-0 bottom-0 right-0 bg-white/20 animate-pulse"></div>
                    </div>
                </div>
                <div className="w-full flex justify-between mt-1 text-[10px] text-slate-400">
                    <span>0</span>
                    <span>{percentage}%</span>
                    <span>{goal.toLocaleString()}</span>
                </div>
            </div>

            {/* Controls */}
            {isAdding ? (
                <div className="flex gap-2 animate-in slide-in-from-top-2">
                    <input 
                        type="number" 
                        placeholder="Amount" 
                        value={addAmount}
                        onChange={(e) => setAddAmount(e.target.value)}
                        autoFocus
                        className="flex-1 px-4 py-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-emerald-500 dark:text-white"
                    />
                    <button 
                        onClick={() => { if(addAmount) handleAdd(parseInt(addAmount)) }}
                        className="px-4 bg-emerald-500 text-white rounded-xl font-bold shadow-md active:scale-95 transition-all"
                    >
                        Add
                    </button>
                    <button 
                        onClick={() => setIsAdding(false)}
                        className="px-4 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl font-bold active:scale-95 transition-all"
                    >
                        Cancel
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-4 gap-2">
                    <button onClick={() => handleAdd(100)} className="py-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold border border-emerald-100 dark:border-emerald-900/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 active:scale-95 transition-all">+100</button>
                    <button onClick={() => handleAdd(500)} className="py-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold border border-emerald-100 dark:border-emerald-900/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 active:scale-95 transition-all">+500</button>
                    <button onClick={() => handleAdd(1000)} className="py-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold border border-emerald-100 dark:border-emerald-900/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 active:scale-95 transition-all">+1k</button>
                    <button onClick={() => setIsAdding(true)} className="py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all">Custom</button>
                </div>
            )}

            <button 
                onClick={handleSync}
                disabled={isSyncing}
                className="w-full mt-3 flex items-center justify-center gap-2 text-xs text-slate-400 hover:text-emerald-500 py-2 transition-colors disabled:opacity-50"
            >
                <RefreshCw size={12} className={isSyncing ? "animate-spin" : ""} />
                {isSyncing ? "Syncing..." : "Sync Device"}
            </button>
            <p className="text-[10px] text-center text-slate-300 dark:text-slate-600 mt-1 italic">
                * Demo: Real device sync unavailable in web preview
            </p>
        </section>
    );
};

const NutritionTracker: React.FC = () => {
    const todayKey = new Date().toLocaleDateString('en-CA');
    const storageKey = `healthpulse_nutrition_${todayKey}`;
    const goalKey = `healthpulse_nutrition_goal`;

    const [goal, setGoal] = useState(() => {
        const savedGoal = localStorage.getItem(goalKey);
        return savedGoal ? parseInt(savedGoal) : 2000;
    });
    const [logs, setLogs] = useState<{id: number, name: string, cals: number}[]>([]);
    const [isAdding, setIsAdding] = useState(false);
    const [customName, setCustomName] = useState('');
    const [customCals, setCustomCals] = useState('');

    useEffect(() => {
        const savedLogs = localStorage.getItem(storageKey);
        if (savedLogs) setLogs(JSON.parse(savedLogs));
    }, [storageKey]);

    const saveLogs = (newLogs: typeof logs) => {
        setLogs(newLogs);
        localStorage.setItem(storageKey, JSON.stringify(newLogs));
    };

    const addLog = (name: string, cals: number) => {
        const newLog = { id: Date.now(), name, cals };
        const updated = [...logs, newLog];
        saveLogs(updated);
        setIsAdding(false);
        setCustomName('');
        setCustomCals('');
    };

    const removeLog = (id: number) => {
        const updated = logs.filter(l => l.id !== id);
        saveLogs(updated);
    };

    const updateGoal = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = parseInt(e.target.value) || 0;
        setGoal(val);
        localStorage.setItem(goalKey, val.toString());
    };

    const totalCals = logs.reduce((acc, curr) => acc + curr.cals, 0);
    const percentage = Math.min(100, Math.round((totalCals / goal) * 100));

    // Determine color based on progress
    let colorClass = 'text-primary';
    let bgClass = 'bg-primary';
    if (percentage > 100) {
        colorClass = 'text-red-500';
        bgClass = 'bg-red-500';
    }

    return (
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 transition-colors">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider text-xs flex items-center gap-2">
                    <Utensils size={14} /> Nutrition Tracker
                </h3>
                <div className="flex items-center gap-1 text-xs text-slate-400">
                    <span>Goal:</span>
                    <input 
                        type="number" 
                        value={goal} 
                        onChange={updateGoal} 
                        className="w-12 bg-transparent border-b border-slate-300 dark:border-slate-700 text-center focus:outline-none focus:border-primary text-slate-600 dark:text-slate-300"
                    />
                </div>
            </div>

            <div className="flex items-center gap-6 mb-6">
                {/* Circular Progress */}
                <div className="relative w-24 h-24 flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90">
                        <circle cx="50%" cy="50%" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100 dark:text-slate-800" />
                        <circle 
                            cx="50%" cy="50%" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" 
                            strokeDasharray={251.2} 
                            strokeDashoffset={251.2 - (251.2 * percentage) / 100} 
                            strokeLinecap="round"
                            className={`${colorClass} transition-all duration-1000 ease-out`}
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className={`text-xl font-bold ${colorClass}`}>{totalCals}</span>
                        <span className="text-[10px] text-slate-400">kcal</span>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="flex-1 grid grid-cols-2 gap-2">
                    <button onClick={() => addLog('Snack', 150)} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex flex-col items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 active:scale-95 transition-all">
                        <Apple size={20} className="text-green-500 mb-1" />
                        <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300">+150</span>
                    </button>
                    <button onClick={() => addLog('Drink', 100)} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex flex-col items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 active:scale-95 transition-all">
                        <Coffee size={20} className="text-amber-700 mb-1" />
                        <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300">+100</span>
                    </button>
                    <button onClick={() => addLog('Meal', 500)} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex flex-col items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 active:scale-95 transition-all">
                        <Utensils size={20} className="text-orange-500 mb-1" />
                        <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300">+500</span>
                    </button>
                    <button onClick={() => setIsAdding(!isAdding)} className={`p-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 flex flex-col items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-95 transition-all ${isAdding ? 'bg-slate-100 dark:bg-slate-800' : ''}`}>
                        <Plus size={20} className="text-slate-400 mb-1" />
                        <span className="text-[10px] font-medium text-slate-500">Custom</span>
                    </button>
                </div>
            </div>

            {/* Custom Input */}
            {isAdding && (
                <div className="mb-4 flex gap-2 animate-in slide-in-from-top-2">
                    <input 
                        type="text" 
                        placeholder="Food name" 
                        value={customName}
                        onChange={e => setCustomName(e.target.value)}
                        className="flex-1 px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:border-primary dark:text-white"
                    />
                    <input 
                        type="number" 
                        placeholder="Cals" 
                        value={customCals}
                        onChange={e => setCustomCals(e.target.value)}
                        className="w-16 px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:border-primary dark:text-white"
                    />
                    <button 
                        onClick={() => { if(customName && customCals) addLog(customName, parseInt(customCals)) }}
                        className="p-2 bg-primary text-white rounded-lg active:scale-95"
                    >
                        <Check size={16} />
                    </button>
                </div>
            )}

            {/* Recent Logs */}
            {logs.length > 0 && (
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1 no-scrollbar border-t border-slate-100 dark:border-slate-800 pt-4">
                    {logs.slice().reverse().map(log => (
                        <div key={log.id} className="flex justify-between items-center text-sm group">
                            <span className="text-slate-600 dark:text-slate-300 truncate max-w-[150px]">{log.name}</span>
                            <div className="flex items-center gap-3">
                                <span className="font-bold text-slate-700 dark:text-slate-200">{log.cals}</span>
                                <button onClick={() => removeLog(log.id)} className="text-slate-300 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                                    <X size={14} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
};

const SleepTracker: React.FC<{ onUpdate?: () => void }> = ({ onUpdate }) => {
  const [bedtime, setBedtime] = useState('23:00');
  const [wakeup, setWakeup] = useState('07:00');
  const [quality, setQuality] = useState<'good' | 'average' | 'bad' | null>(null);
  const [savedData, setSavedData] = useState<SleepLog | null>(null);
  
  // Use today's date as key for simplicity
  const todayKey = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
  const storageKey = `healthpulse_sleep_${todayKey}`;

  useEffect(() => {
    const data = localStorage.getItem(storageKey);
    if (data) {
      setSavedData(JSON.parse(data));
    }
  }, [storageKey]);

  const handleSave = () => {
    if (!quality) return;
    const data: SleepLog = { bedtime, wakeup, quality };
    localStorage.setItem(storageKey, JSON.stringify(data));
    setSavedData(data);
    if (onUpdate) onUpdate();
  };

  const clearData = () => {
      localStorage.removeItem(storageKey);
      setSavedData(null);
      setQuality(null);
      if (onUpdate) onUpdate();
  }

  const calculateDuration = () => {
      if (!savedData) return "";
      const [startH, startM] = savedData.bedtime.split(':').map(Number);
      const [endH, endM] = savedData.wakeup.split(':').map(Number);
      let startMin = startH * 60 + startM;
      let endMin = endH * 60 + endM;
      if (endMin < startMin) endMin += 24 * 60; 
      const diff = endMin - startMin;
      const h = Math.floor(diff / 60);
      const m = diff % 60;
      return `${h}h ${m}m`;
  }

  if (savedData) {
     const duration = calculateDuration();
     const qualityConfig = {
         good: { color: 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400', icon: <Smile size={24} /> },
         average: { color: 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400', icon: <Meh size={24} /> },
         bad: { color: 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400', icon: <Frown size={24} /> }
     };
     const config = qualityConfig[savedData.quality];

     return (
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden transition-colors">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider text-xs flex items-center gap-2">
                    <Moon size={14} /> Sleep Record
                </h3>
                <button onClick={clearData} className="text-xs text-slate-400 hover:text-primary transition-colors">Edit</button>
            </div>
            
            <div className="flex items-center justify-between">
                <div>
                    <div className="text-3xl font-bold text-slate-800 dark:text-white">{duration}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
                        {savedData.bedtime} - {savedData.wakeup}
                    </div>
                </div>
                <div className={`p-4 rounded-2xl ${config.color}`}>
                    {config.icon}
                </div>
            </div>
        </section>
     )
  }

  return (
    <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 transition-colors">
        <h3 className="text-slate-500 dark:text-slate-400 font-medium mb-5 uppercase tracking-wider text-xs flex items-center gap-2">
            <Moon size={14} /> Sleep Tracker
        </h3>
        
        <div className="grid grid-cols-2 gap-4 mb-5">
            <div>
                <label className="text-xs text-slate-400 mb-1.5 block font-medium">Bedtime</label>
                <input 
                    type="time" 
                    value={bedtime}
                    onChange={(e) => setBedtime(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all dark:[color-scheme:dark]"
                />
            </div>
            <div>
                <label className="text-xs text-slate-400 mb-1.5 block font-medium">Wake Up</label>
                <input 
                    type="time" 
                    value={wakeup}
                    onChange={(e) => setWakeup(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all dark:[color-scheme:dark]"
                />
            </div>
        </div>

        <div className="mb-6">
            <label className="text-xs text-slate-400 mb-2 block font-medium">Quality</label>
            <div className="flex gap-3">
                <button 
                    onClick={() => setQuality('good')}
                    className={`flex-1 py-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all duration-200 ${quality === 'good' ? 'bg-green-50 border-green-500 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:border-slate-300'}`}
                >
                    <Smile size={22} strokeWidth={quality === 'good' ? 2.5 : 2} />
                    <span className="text-[10px] font-medium">Great</span>
                </button>
                <button 
                    onClick={() => setQuality('average')}
                    className={`flex-1 py-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all duration-200 ${quality === 'average' ? 'bg-yellow-50 border-yellow-500 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:border-slate-300'}`}
                >
                    <Meh size={22} strokeWidth={quality === 'average' ? 2.5 : 2} />
                    <span className="text-[10px] font-medium">Okay</span>
                </button>
                <button 
                    onClick={() => setQuality('bad')}
                    className={`flex-1 py-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all duration-200 ${quality === 'bad' ? 'bg-red-50 border-red-500 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:border-slate-300'}`}
                >
                    <Frown size={22} strokeWidth={quality === 'bad' ? 2.5 : 2} />
                    <span className="text-[10px] font-medium">Bad</span>
                </button>
            </div>
        </div>

        <button 
            onClick={handleSave}
            disabled={!quality}
            className="w-full bg-primary hover:bg-teal-700 text-white py-3.5 rounded-xl font-semibold shadow-sm hover:shadow-md active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
            <Save size={18} /> Save Log
        </button>
    </section>
  );
}

const MeditationTimer: React.FC = () => {
    const DEFAULT_TIME = 5 * 60; // 5 minutes
    const [timeLeft, setTimeLeft] = useState(DEFAULT_TIME);
    const [isActive, setIsActive] = useState(false);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        if (isActive && timeLeft > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            if (timerRef.current) clearInterval(timerRef.current);
        }

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isActive, timeLeft]);

    const toggleTimer = () => {
        setIsActive(!isActive);
    };

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(DEFAULT_TIME);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const progress = ((DEFAULT_TIME - timeLeft) / DEFAULT_TIME) * 100;

    return (
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 transition-colors relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 dark:opacity-10 pointer-events-none">
                <Headphones size={80} />
            </div>

            <h3 className="text-slate-500 dark:text-slate-400 font-medium mb-4 uppercase tracking-wider text-xs flex items-center gap-2 relative z-10">
                <Headphones size={14} /> Guided Meditation
            </h3>

            <div className="flex flex-col items-center justify-center relative z-10">
                <div className="text-4xl font-mono font-bold text-slate-800 dark:text-white mb-6 tracking-wider">
                    {formatTime(timeLeft)}
                </div>

                <div className="flex items-center gap-4">
                    <button 
                        onClick={toggleTimer}
                        className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg transition-all active:scale-95 ${
                            isActive 
                            ? 'bg-amber-500 hover:bg-amber-600' 
                            : 'bg-primary hover:bg-teal-700'
                        }`}
                    >
                        {isActive ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
                    </button>
                    
                    <button 
                        onClick={resetTimer}
                        className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                        title="Reset"
                    >
                        <RotateCcw size={18} />
                    </button>
                </div>
                
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full mt-6 overflow-hidden">
                    <div 
                        className="h-full bg-primary transition-all duration-1000 ease-linear"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <p className="text-xs text-slate-400 mt-3 text-center">
                    {isActive ? "Focus on your breath..." : "Take 5 minutes to reset."}
                </p>
            </div>
        </section>
    );
};

const BreathingExercises: React.FC = () => {
    const [activeType, setActiveType] = useState<'box' | 'relax' | 'balance'>('box');
    const [status, setStatus] = useState<'idle' | 'running'>('idle');
    const [instruction, setInstruction] = useState('Tap to Start');
    const [duration, setDuration] = useState(0);
    const [scale, setScale] = useState(1);
    const [circleColor, setCircleColor] = useState('bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700');

    // Define techniques
    // scale 1 = exhale fully, scale 1.5 = inhale fully
    const techniques = {
        box: { 
            label: 'Box', 
            desc: 'Focus & Stress Relief', 
            cycle: [
                { type: 'inhale', time: 4000, text: 'Inhale', scale: 1.5 },
                { type: 'hold', time: 4000, text: 'Hold', scale: 1.5 },
                { type: 'exhale', time: 4000, text: 'Exhale', scale: 1 },
                { type: 'hold', time: 4000, text: 'Hold', scale: 1 }
            ]
        },
        relax: { 
            label: '4-7-8', 
            desc: 'Deep Sleep & Anxiety', 
            cycle: [
                { type: 'inhale', time: 4000, text: 'Inhale', scale: 1.5 },
                { type: 'hold', time: 7000, text: 'Hold', scale: 1.5 },
                { type: 'exhale', time: 8000, text: 'Exhale', scale: 1 }
            ]
        },
        balance: { 
            label: 'Balance', 
            desc: 'Coherent Breathing', 
            cycle: [
                { type: 'inhale', time: 5500, text: 'Inhale', scale: 1.5 },
                { type: 'exhale', time: 5500, text: 'Exhale', scale: 1 }
            ]
        }
    };

    useEffect(() => {
        if (status === 'idle') {
            setInstruction('Tap to Start');
            setScale(1);
            setCircleColor('bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700');
            return;
        }

        let timeoutId: NodeJS.Timeout;
        let stepIndex = 0;
        let mounted = true;
        
        const cycle = techniques[activeType].cycle;

        const nextStep = () => {
            if (!mounted) return;
            const step = cycle[stepIndex];
            
            setInstruction(step.text);
            setDuration(step.time);
            setScale(step.scale);

            // Set colors based on phase
            if (step.type === 'inhale') {
                setCircleColor('bg-primary/20 border-primary shadow-[0_0_30px_rgba(13,148,136,0.3)]');
            } else if (step.type === 'hold') {
                 setCircleColor('bg-primary/30 border-primary shadow-[0_0_40px_rgba(13,148,136,0.4)]');
            } else {
                 setCircleColor('bg-primary/10 border-primary/50');
            }

            timeoutId = setTimeout(() => {
                stepIndex = (stepIndex + 1) % cycle.length;
                nextStep();
            }, step.time);
        };

        nextStep();

        return () => {
            mounted = false;
            clearTimeout(timeoutId);
        };
    }, [status, activeType]);

    const handleToggle = () => {
        setStatus(prev => prev === 'idle' ? 'running' : 'idle');
    };

    return (
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center text-center transition-colors">
            <div className="w-full flex justify-between items-center mb-6">
                <h3 className="text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider text-xs flex items-center gap-2">
                    <Wind size={14} /> Breathing Exercises
                </h3>
                {status === 'idle' && (
                    <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                        {(Object.keys(techniques) as Array<keyof typeof techniques>).map(k => (
                            <button
                                key={k}
                                onClick={() => setActiveType(k)}
                                className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${activeType === k ? 'bg-white dark:bg-slate-600 shadow-sm text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}
                            >
                                {techniques[k].label}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div className="mb-8 relative h-48 w-full flex items-center justify-center">
                {/* Background ripples */}
                {status === 'running' && (
                    <>
                        <div className={`absolute w-40 h-40 rounded-full border border-primary/20 animate-ping`} style={{ animationDuration: '3s' }} />
                        <div className={`absolute w-32 h-32 rounded-full border border-primary/10 animate-ping`} style={{ animationDuration: '4s', animationDelay: '1s' }} />
                    </>
                )}
                
                <div 
                    onClick={handleToggle}
                    className={`w-40 h-40 rounded-full border-4 flex items-center justify-center cursor-pointer transition-all ease-in-out relative z-10 ${circleColor}`}
                    style={{ 
                        transform: `scale(${scale})`, 
                        transitionDuration: `${duration}ms` 
                    }}
                >
                    <span 
                        className={`font-semibold text-lg transition-transform duration-200 ${status === 'running' ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
                        style={{ transform: `scale(${1/scale})` }} // Counter-scale text to keep it readable
                    >
                        {instruction}
                    </span>
                </div>
            </div>
            
            <div className="text-center">
                 <h4 className="font-bold text-slate-800 dark:text-white mb-1">{techniques[activeType].label}</h4>
                 <p className="text-sm text-slate-400 dark:text-slate-500">{techniques[activeType].desc}</p>
                 {status === 'running' && <button onClick={() => setStatus('idle')} className="mt-4 text-xs text-red-400 hover:text-red-500">Stop</button>}
            </div>
        </section>
    );
};

const EyeExercises: React.FC = () => {
    const [mode, setMode] = useState<'idle' | 'directions' | 'figure8'>('idle');
    const [directionPos, setDirectionPos] = useState({ x: 0, y: 0 }); 
    const [figure8Time, setFigure8Time] = useState(0);
    const animRef = useRef<number>(0);

    // Directions Logic
    useEffect(() => {
        if (mode !== 'directions') return;
        
        const sequence = [
            { x: 0, y: -1 }, { x: 0, y: 0 }, // Up
            { x: 0, y: 1 }, { x: 0, y: 0 },  // Down
            { x: -1, y: 0 }, { x: 0, y: 0 }, // Left
            { x: 1, y: 0 }, { x: 0, y: 0 },  // Right
            { x: -0.7, y: -0.7 }, { x: 0, y: 0 }, // TL
            { x: 0.7, y: 0.7 }, { x: 0, y: 0 },   // BR
            { x: 0.7, y: -0.7 }, { x: 0, y: 0 },  // TR
            { x: -0.7, y: 0.7 }, { x: 0, y: 0 },  // BL
        ];
        
        let step = 0;
        // Initial set
        setDirectionPos(sequence[0]);
        
        const interval = setInterval(() => {
            step = (step + 1) % sequence.length;
            setDirectionPos(sequence[step]);
        }, 1200);

        return () => clearInterval(interval);
    }, [mode]);

    // Figure 8 Logic
    useEffect(() => {
        if (mode !== 'figure8') return;
        
        const startTime = Date.now();
        const animate = () => {
            setFigure8Time((Date.now() - startTime) / 1000);
            animRef.current = requestAnimationFrame(animate);
        };
        animRef.current = requestAnimationFrame(animate);
        return () => {
             if (animRef.current) cancelAnimationFrame(animRef.current);
        };
    }, [mode]);

    const getDirectionStyle = () => ({
        transform: `translate(${directionPos.x * 80}px, ${directionPos.y * 80}px)`,
    });

    const getFigure8Style = () => {
        // Horizontal Figure 8: x = A sin(t), y = B sin(2t)
        const t = figure8Time * 1.5;
        const x = Math.sin(t) * 90;
        const y = Math.sin(2 * t) * 35;
        return { transform: `translate(${x}px, ${y}px)` };
    };

    return (
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 transition-colors text-center">
            <h3 className="text-slate-500 dark:text-slate-400 font-medium mb-5 uppercase tracking-wider text-xs flex items-center gap-2 justify-center sm:justify-start">
                <Eye size={14} /> Eye Care Exercises
            </h3>
            
            {mode === 'idle' ? (
                <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => setMode('directions')} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-primary transition-all group flex flex-col items-center">
                         <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <Grid3x3 size={24} />
                         </div>
                         <div className="font-bold text-slate-800 dark:text-white mb-1">Eye Yoga</div>
                         <div className="text-[10px] text-slate-500 dark:text-slate-400">Directional stretching</div>
                    </button>
                    <button onClick={() => setMode('figure8')} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-primary transition-all group flex flex-col items-center">
                         <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <span className="text-2xl font-bold font-sans">∞</span>
                         </div>
                         <div className="font-bold text-slate-800 dark:text-white mb-1">Tracking</div>
                         <div className="text-[10px] text-slate-500 dark:text-slate-400">Figure 8 pattern</div>
                    </button>
                </div>
            ) : (
                <div className="flex flex-col items-center animate-in fade-in duration-300">
                    <div className="w-full h-64 bg-slate-50 dark:bg-slate-800 rounded-xl relative overflow-hidden mb-5 flex items-center justify-center border border-slate-100 dark:border-slate-700">
                        {/* Guide Lines */}
                        <div className="absolute inset-0 opacity-10 pointer-events-none">
                             <div className="absolute top-1/2 left-0 right-0 h-px bg-slate-400"></div>
                             <div className="absolute top-0 bottom-0 left-1/2 w-px bg-slate-400"></div>
                        </div>

                        {/* Moving Dot */}
                        <div 
                            className={`w-6 h-6 bg-primary rounded-full shadow-[0_0_15px_rgba(13,148,136,0.5)] relative z-10 will-change-transform ${mode === 'directions' ? 'transition-transform duration-700 ease-in-out' : ''}`}
                            style={mode === 'directions' ? getDirectionStyle() : getFigure8Style()} 
                        >
                            <div className="absolute inset-0 bg-white rounded-full opacity-30 animate-ping"></div>
                        </div>
                    </div>
                    
                    <p className="text-sm text-slate-600 dark:text-slate-300 font-medium mb-6 text-center max-w-xs mx-auto">
                        {mode === 'directions' ? "Keep your head still. Follow the dot with your eyes only." : "Trace the movement smoothly without jerking your eyes."}
                    </p>
                    
                    <button 
                        onClick={() => setMode('idle')}
                        className="px-6 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
                    >
                        End Exercise
                    </button>
                </div>
            )}
        </section>
    );
};

const WeeklySleepChart: React.FC<{ refreshKey: number }> = ({ refreshKey }) => {
    const [data, setData] = useState<any[]>([]);

    useEffect(() => {
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const newData = [];
        const today = new Date();
        
        // Get last 7 days including today
        for (let i = 6; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(today.getDate() - i);
            const keyDate = d.toLocaleDateString('en-CA');
            const storageKey = `healthpulse_sleep_${keyDate}`;
            const saved = localStorage.getItem(storageKey);
            
            let hours = 0;
            let quality = 'missing';
            
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    const [startH, startM] = parsed.bedtime.split(':').map(Number);
                    const [endH, endM] = parsed.wakeup.split(':').map(Number);
                    let startMin = startH * 60 + startM;
                    let endMin = endH * 60 + endM;
                    if (endMin < startMin) endMin += 24 * 60;
                    hours = (endMin - startMin) / 60;
                    quality = parsed.quality;
                } catch (e) {
                    console.error("Error parsing sleep data", e);
                }
            }
            
            newData.push({
                day: days[d.getDay()],
                hours: parseFloat(hours.toFixed(1)),
                quality
            });
        }
        setData(newData);
    }, [refreshKey]);

    const getColorClass = (quality: string) => {
        switch(quality) {
            case 'good': return 'bg-emerald-500'; 
            case 'average': return 'bg-amber-400'; 
            case 'bad': return 'bg-red-400'; 
            default: return 'bg-slate-200 dark:bg-slate-700'; 
        }
    };

    return (
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 transition-colors flex flex-col">
            <h3 className="text-slate-500 dark:text-slate-400 font-medium mb-6 uppercase tracking-wider text-xs flex items-center gap-2">
                <BarChart2 size={14} /> Sleep Trends (Last 7 Days)
            </h3>
            
            <div className="flex items-end justify-between h-32 gap-2 mt-2">
                {data.map((d, i) => {
                    const height = Math.min((d.hours / 12) * 100, 100); // Cap at 12 hours for 100% height
                    return (
                        <div key={i} className="flex flex-col items-center justify-end h-full flex-1 group relative">
                             {/* Tooltip */}
                             <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 bg-slate-800 text-white text-xs p-2 rounded pointer-events-none transition-opacity z-10 w-max shadow-lg">
                                <div className="font-bold">{d.day}</div>
                                <div>{d.hours}h {d.quality !== 'missing' ? `(${d.quality})` : ''}</div>
                             </div>
                             
                             {/* Bar */}
                             <div 
                                style={{ height: `${height}%` }} 
                                className={`w-full rounded-t-md transition-all duration-500 min-h-[4px] ${getColorClass(d.quality)}`}
                             />
                             
                             {/* Axis Label */}
                             <span className="text-[10px] text-slate-400 mt-2">{d.day.charAt(0)}</span>
                        </div>
                    )
                })}
            </div>
            <div className="flex justify-between mt-4 px-2">
                 <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    <span className="text-[10px] text-slate-400">Good</span>
                 </div>
                 <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                    <span className="text-[10px] text-slate-400">Okay</span>
                 </div>
                 <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-red-400"></div>
                    <span className="text-[10px] text-slate-400">Bad</span>
                 </div>
            </div>
        </section>
    );
};

const EyeHealthSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'menu' | 'acuity' | 'amsler' | 'color' | 'astigmatism' | 'contrast' | 'duochrome' | 'landolt'>('menu');
  const [ishiharaRevealed, setIshiharaRevealed] = useState(false);
  const [landoltDirection, setLandoltDirection] = useState<'up'|'down'|'left'|'right'>('right');
  const [landoltScore, setLandoltScore] = useState(0);

  // Amsler Grid SVG
  const AmslerGrid = () => (
    <div className="aspect-square w-full max-w-[250px] mx-auto bg-white border-2 border-slate-900 relative grid grid-cols-10 grid-rows-10">
      {Array.from({ length: 100 }).map((_, i) => (
        <div key={i} className="border-[0.5px] border-slate-900/20 w-full h-full" />
      ))}
      <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-black rounded-full transform -translate-x-1/2 -translate-y-1/2" />
    </div>
  );

  // Simplified Ishihara-style SVG (Number 74)
  const IshiharaPlate = () => {
      const dots = [];
      const num74 = [
          24, 25, 26, 36, 46, 55, 64, // 7
          28, 38, 48, 58, 47, 49, 39, 59, 69 // 4 ish
      ];
      
      for(let i=0; i<100; i++) {
         const isNumber = [13,14,15,16, 22,27, 32,37, 42,43,44,45,46,47, 56, 66, 76, 75,74, 18,28,38,48,58,68, 49,50].includes(i); 
         const hue = isNumber ? Math.floor(Math.random() * 20) : Math.floor(Math.random() * 40) + 90; 
         const size = Math.floor(Math.random() * 6) + 6;
         dots.push(
             <div 
                key={i}
                className="rounded-full absolute"
                style={{
                    backgroundColor: `hsl(${hue}, 70%, 50%)`,
                    width: `${size}%`,
                    height: `${size}%`,
                    left: `${(i % 10) * 10 + Math.random() * 2}%`,
                    top: `${Math.floor(i / 10) * 10 + Math.random() * 2}%`,
                    opacity: 0.8
                }}
             />
         );
      }
      return (
          <div className="aspect-square w-full max-w-[220px] mx-auto rounded-full bg-slate-100 dark:bg-slate-800 relative overflow-hidden p-2">
             <div className="w-full h-full relative">
                {dots}
             </div>
          </div>
      )
  };

  const AstigmatismFan = () => (
      <div className="aspect-square w-full max-w-[250px] mx-auto bg-white rounded-full relative flex items-center justify-center p-4 border border-slate-200">
         <svg viewBox="0 0 100 100" className="w-full h-full">
            {Array.from({length: 12}).map((_, i) => (
                <line 
                    key={i}
                    x1="50" y1="50" 
                    x2={50 + 45 * Math.cos(i * Math.PI / 6)} 
                    y2={50 + 45 * Math.sin(i * Math.PI / 6)} 
                    stroke="black" 
                    strokeWidth={i % 3 === 0 ? "2" : "1"} 
                />
            ))}
            <circle cx="50" cy="50" r="40" fill="none" stroke="transparent" />
         </svg>
      </div>
  );

  const ContrastTest = () => (
      <div className="w-full max-w-[280px] mx-auto bg-white p-6 rounded-xl border border-slate-200">
          {[1, 0.5, 0.25, 0.1, 0.05].map((opacity, i) => (
              <div key={i} className="flex justify-between items-center mb-4 last:mb-0">
                  <span className="text-xl font-bold text-black" style={{ opacity }}>K H D R</span>
                  <span className="text-xs text-slate-400">{(opacity * 100)}%</span>
              </div>
          ))}
      </div>
  );

  const DuochromeTest = () => (
      <div className="w-full max-w-[300px] mx-auto flex h-64 rounded-xl overflow-hidden shadow-sm">
          <div className="flex-1 bg-red-600 flex items-center justify-center">
             <div className="text-black text-center space-y-2 font-bold">
                 <div className="text-4xl">H</div>
                 <div className="text-2xl">R A</div>
                 <div className="text-xl">K S O</div>
             </div>
          </div>
          <div className="flex-1 bg-green-600 flex items-center justify-center">
             <div className="text-black text-center space-y-2 font-bold">
                 <div className="text-4xl">H</div>
                 <div className="text-2xl">R A</div>
                 <div className="text-xl">K S O</div>
             </div>
          </div>
      </div>
  );

  const LandoltCTest = () => {
    const rotateMap = { up: '-90deg', down: '90deg', left: '180deg', right: '0deg' };
    
    const handleLandoltClick = (dir: 'up'|'down'|'left'|'right') => {
        if (dir === landoltDirection) {
            setLandoltScore(s => s + 1);
            const dirs: ('up'|'down'|'left'|'right')[] = ['up','down','left','right'];
            setLandoltDirection(dirs[Math.floor(Math.random() * 4)]);
        }
    };

    return (
        <div className="flex flex-col items-center">
            <div className="text-xl font-bold mb-4 text-slate-800 dark:text-white">Score: {landoltScore}</div>
            <div className="relative w-32 h-32 bg-white rounded-full flex items-center justify-center mb-8 border border-slate-200">
                 {/* The C */}
                 <div 
                    className="w-20 h-20 rounded-full border-[12px] border-black border-r-transparent transition-transform duration-300" 
                    style={{ transform: `rotate(${rotateMap[landoltDirection]})` }}
                 />
            </div>
            <p className="text-sm text-slate-500 mb-4">Tap the direction of the gap:</p>
            <div className="grid grid-cols-3 gap-2">
                <div />
                <button onClick={() => handleLandoltClick('up')} className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-primary hover:text-white transition-colors"><ChevronUp /></button>
                <div />
                <button onClick={() => handleLandoltClick('left')} className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-primary hover:text-white transition-colors"><ChevronLeft /></button>
                <div />
                <button onClick={() => handleLandoltClick('right')} className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-primary hover:text-white transition-colors"><ChevronRight /></button>
                <div />
                <button onClick={() => handleLandoltClick('down')} className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-primary hover:text-white transition-colors"><ChevronDown /></button>
                <div />
            </div>
        </div>
    )
  }

  return (
    <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 transition-colors">
       <div className="flex justify-between items-center mb-4">
          <h3 className="text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider text-xs flex items-center gap-2">
            <Eye size={14} /> Eye Health Check
          </h3>
          {activeTab !== 'menu' && (
            <button onClick={() => { setActiveTab('menu'); setLandoltScore(0); }} className="text-xs text-primary font-medium hover:underline">Main Menu</button>
          )}
       </div>

       {activeTab === 'menu' && (
         <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <button onClick={() => setActiveTab('acuity')} className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/50 flex flex-col items-center gap-2 text-center hover:bg-indigo-100 dark:hover:bg-indigo-900/30 transition-colors">
               <Type size={24} className="text-indigo-600 dark:text-indigo-400" />
               <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Near Vision</span>
            </button>
            <button onClick={() => setActiveTab('amsler')} className="p-4 rounded-xl bg-pink-50 dark:bg-pink-900/20 border border-pink-100 dark:border-pink-800/50 flex flex-col items-center gap-2 text-center hover:bg-pink-100 dark:hover:bg-pink-900/30 transition-colors">
               <Grid3x3 size={24} className="text-pink-600 dark:text-pink-400" />
               <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Amsler Grid</span>
            </button>
            <button onClick={() => setActiveTab('color')} className="p-4 rounded-xl bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800/50 flex flex-col items-center gap-2 text-center hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors">
               <Palette size={24} className="text-orange-600 dark:text-orange-400" />
               <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Color Blindness</span>
            </button>
            <button onClick={() => setActiveTab('astigmatism')} className="p-4 rounded-xl bg-cyan-50 dark:bg-cyan-900/20 border border-cyan-100 dark:border-cyan-800/50 flex flex-col items-center gap-2 text-center hover:bg-cyan-100 dark:hover:bg-cyan-900/30 transition-colors">
               <Sun size={24} className="text-cyan-600 dark:text-cyan-400" />
               <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Astigmatism</span>
            </button>
            <button onClick={() => setActiveTab('contrast')} className="p-4 rounded-xl bg-stone-50 dark:bg-stone-900/20 border border-stone-100 dark:border-stone-800/50 flex flex-col items-center gap-2 text-center hover:bg-stone-100 dark:hover:bg-stone-900/30 transition-colors">
               <SunDim size={24} className="text-stone-600 dark:text-stone-400" />
               <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Contrast</span>
            </button>
            <button onClick={() => setActiveTab('duochrome')} className="p-4 rounded-xl bg-lime-50 dark:bg-lime-900/20 border border-lime-100 dark:border-lime-800/50 flex flex-col items-center gap-2 text-center hover:bg-lime-100 dark:hover:bg-lime-900/30 transition-colors">
               <Columns size={24} className="text-lime-600 dark:text-lime-400" />
               <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Duochrome</span>
            </button>
            <button onClick={() => setActiveTab('landolt')} className="col-span-2 md:col-span-1 p-4 rounded-xl bg-violet-50 dark:bg-violet-900/20 border border-violet-100 dark:border-violet-800/50 flex flex-col items-center gap-2 text-center hover:bg-violet-100 dark:hover:bg-violet-900/30 transition-colors">
               <CircleDashed size={24} className="text-violet-600 dark:text-violet-400" />
               <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Tumbling E / C</span>
            </button>

            {/* Digital Eye Strain tip card */}
            <div className="col-span-2 md:col-span-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-start gap-3 mt-1">
                <Monitor size={20} className="text-slate-400 mt-0.5 flex-shrink-0" />
                <div>
                    <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-200">20-20-20 Rule</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Every 20 mins, look at something 20 feet away for 20 seconds to reduce strain.</p>
                </div>
            </div>
         </div>
       )}

       {activeTab === 'acuity' && (
         <div className="animate-in fade-in zoom-in-95 duration-200 text-center">
            {/* Distance Indicator Visualization */}
            <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-5"><Eye size={64}/></div>
                <div className="flex items-end gap-2 h-20 relative mb-2">
                    <User size={56} className="text-slate-400 z-10" strokeWidth={1.5} />
                    <div className="h-10 flex-1 min-w-[120px] flex flex-col items-center justify-end pb-3 relative">
                        <div className="w-full border-b-2 border-dashed border-primary/40 relative">
                            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-[10px] font-bold text-primary bg-white dark:bg-slate-900 px-2 py-0.5 rounded-full border border-primary/20 whitespace-nowrap z-20">
                                40 cm / 16 in
                            </div>
                            <div className="absolute -bottom-1 left-0 w-1.5 h-1.5 bg-primary/40 rounded-full" />
                            <div className="absolute -bottom-1 right-0 w-1.5 h-1.5 bg-primary/40 rounded-full" />
                        </div>
                    </div>
                    <Smartphone size={32} className="text-slate-700 dark:text-slate-200 z-10" strokeWidth={1.5} />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">
                    Hold device at a comfortable reading distance (approx. arm's length).
                </p>
            </div>

            <div className="bg-white text-black p-6 rounded-xl border border-slate-200 mb-4 select-none shadow-inner">
                <p className="text-2xl font-bold mb-4 font-serif">No. 1</p>
                <p className="text-lg font-medium mb-4 font-serif">Can you read this clearly?</p>
                <p className="text-base mb-3 text-slate-800 font-serif">This line represents normal near vision text size.</p>
                <p className="text-sm mb-2 text-slate-600 font-serif">If this looks blurry, you might need reading glasses.</p>
                <p className="text-xs text-slate-400 font-serif">Consult an optometrist if you struggle with this line.</p>
            </div>
            <div className="flex items-start gap-2 text-left bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg text-xs text-blue-800 dark:text-blue-300">
                <Info size={16} className="flex-shrink-0 mt-0.5" />
                <p>If the text above is blurry at 40cm, you may have presbyopia (age-related) or hyperopia (farsightedness).</p>
            </div>
         </div>
       )}

       {activeTab === 'amsler' && (
          <div className="animate-in fade-in zoom-in-95 duration-200 text-center">
             <div className="mb-4 text-left bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                <p className="text-xs font-semibold mb-1">Instructions:</p>
                <ol className="list-decimal list-inside text-xs text-slate-500 dark:text-slate-400 space-y-1">
                    <li>Wear your reading glasses if you use them.</li>
                    <li>Cover one eye. Focus on the center black dot.</li>
                    <li>Repeat with the other eye.</li>
                </ol>
             </div>
             
             <AmslerGrid />

             <div className="mt-4 text-left p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-xs text-red-800 dark:text-red-300 flex gap-2 items-start">
                 <AlertTriangle size={16} className="flex-shrink-0" />
                 <p>If lines appear wavy, distorted, or missing, see an eye doctor immediately. This could indicate Macular Degeneration.</p>
             </div>
          </div>
       )}

       {activeTab === 'color' && (
           <div className="animate-in fade-in zoom-in-95 duration-200 text-center">
               <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                   Can you see a number hidden in the dots below?
               </p>
               
               <IshiharaPlate />
               
               <div className="mt-8 space-y-3">
                   {!ishiharaRevealed ? (
                       <button 
                         onClick={() => setIshiharaRevealed(true)}
                         className="px-6 py-2 bg-primary text-white text-sm font-semibold rounded-lg shadow-sm active:scale-95 transition-transform"
                       >
                           Reveal Number
                       </button>
                   ) : (
                       <div className="animate-in fade-in slide-in-from-bottom-2">
                           <p className="text-3xl font-bold text-slate-800 dark:text-white mb-1">74</p>
                           <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto mb-4">
                               People with normal color vision see 74. Those with Red-Green deficiency may see 21, or nothing.
                           </p>
                           <button 
                             onClick={() => setIshiharaRevealed(false)}
                             className="text-xs text-primary hover:underline"
                           >
                               Hide Answer
                           </button>
                       </div>
                   )}
               </div>
           </div>
       )}

       {activeTab === 'astigmatism' && (
           <div className="animate-in fade-in zoom-in-95 duration-200 text-center">
               <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                   Cover one eye. Look at the center. Do some lines appear <strong>darker or bolder</strong> than others?
               </p>
               
               <AstigmatismFan />
               
               <div className="mt-6 bg-slate-50 dark:bg-slate-800 p-3 rounded-lg text-left text-xs text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-700">
                   <p className="mb-2"><strong className="text-emerald-600 dark:text-emerald-400">Normal Vision:</strong> All lines look equally sharp and dark.</p>
                   <p><strong className="text-amber-600 dark:text-amber-400">Astigmatism:</strong> Some lines (e.g., vertical vs horizontal) look blurry or lighter.</p>
               </div>
           </div>
       )}

       {activeTab === 'contrast' && (
           <div className="animate-in fade-in zoom-in-95 duration-200 text-center">
               <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                   Can you read the letters in the bottom row?
               </p>
               <ContrastTest />
               <div className="mt-4 bg-slate-50 dark:bg-slate-800 p-3 rounded-lg text-left text-xs text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-700">
                   <p><strong>Contrast Sensitivity</strong> is the ability to distinguish an object from its background. Difficulty seeing the lower rows might indicate issues like cataracts or diabetic retinopathy.</p>
               </div>
           </div>
       )}

       {activeTab === 'duochrome' && (
           <div className="animate-in fade-in zoom-in-95 duration-200 text-center">
               <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                   Are the letters sharper on the RED side or the GREEN side?
               </p>
               <DuochromeTest />
               <div className="mt-6 grid grid-cols-2 gap-2 text-left text-xs">
                   <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                       <strong className="text-red-700 dark:text-red-300 block mb-1">Red is sharper</strong>
                       <span className="text-slate-600 dark:text-slate-400">You might be nearsighted (Myopic).</span>
                   </div>
                   <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                       <strong className="text-green-700 dark:text-green-300 block mb-1">Green is sharper</strong>
                       <span className="text-slate-600 dark:text-slate-400">You might be farsighted (Hyperopic).</span>
                   </div>
               </div>
               <p className="text-xs text-center mt-3 text-slate-400">Both equal? Your vision is likely well-balanced.</p>
           </div>
       )}

       {activeTab === 'landolt' && (
           <div className="animate-in fade-in zoom-in-95 duration-200 text-center">
               <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                   Test your directional acuity. Tap the arrow that matches the gap in the circle.
               </p>
               <LandoltCTest />
           </div>
       )}
    </section>
  );
};

export const Home: React.FC = () => {
  const [tip, setTip] = useState<string>("Loading your daily health wisdom...");
  const [isCopied, setIsCopied] = useState(false);
  const [dataVersion, setDataVersion] = useState(0);

  useEffect(() => {
    let mounted = true;
    generateHealthTip().then(t => {
      if (mounted) setTip(t);
    });
    return () => { mounted = false; };
  }, []);

  const handleShare = async () => {
    const text = `Daily Health Tip: "${tip}" - HealthPulse`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'HealthPulse Tip',
          text: text,
        });
      } catch (err) {
        console.debug('Share cancelled or failed', err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(text);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      } catch (err) {
        console.error('Copy failed', err);
      }
    }
  };

  const handleDataUpdate = () => {
      setDataVersion(v => v + 1);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Welcome & Tip Section */}
      <section className="bg-gradient-to-br from-primary to-secondary p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sparkles size={120} />
        </div>
        <div className="relative z-10 flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-medium opacity-90">Daily Insight</h2>
             <button 
              onClick={handleShare} 
              className="p-2 bg-white/20 hover:bg-white/30 rounded-full backdrop-blur-md transition-all active:scale-95"
              title="Share tip"
            >
              {isCopied ? <Check size={18} /> : <Share2 size={18} />}
            </button>
          </div>
          <p className="text-xl font-bold leading-relaxed">
            "{tip}"
          </p>
        </div>
      </section>

      {/* Reordered: Breathing First */}
      <BreathingExercises />

      {/* Rest of Components */}
      <StepTracker />
      <QuickWorkoutLog />
      <NutritionTracker />
      
      {/* Sleep Group */}
      <SleepTracker onUpdate={handleDataUpdate} />
      <WeeklySleepChart refreshKey={dataVersion} />
      
      {/* Eye Group */}
      <EyeExercises />
      <EyeHealthSection />
      
      {/* Other Mindfulness */}
      <MeditationTimer />

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-xl flex flex-col items-center justify-center text-center space-y-2 border border-blue-100 dark:border-blue-900/50">
          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400">
            <Droplets size={20} />
          </div>
          <span className="font-semibold text-slate-700 dark:text-slate-200">Hydration</span>
          <span className="text-xs text-slate-500 dark:text-slate-400">Track intake</span>
        </div>
        <div className="bg-emerald-50 dark:bg-emerald-950/30 p-4 rounded-xl flex flex-col items-center justify-center text-center space-y-2 border border-emerald-100 dark:border-emerald-900/50">
          <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/50 rounded-full flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <Footprints size={20} />
          </div>
          <span className="font-semibold text-slate-700 dark:text-slate-200">Steps</span>
          <span className="text-xs text-slate-500 dark:text-slate-400">Connect device</span>
        </div>
      </div>
    </div>
  );
};