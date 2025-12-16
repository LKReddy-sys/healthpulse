import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Zap, Brain, Timer, RotateCcw, Eye, Crosshair, Wind, Play, HelpCircle, AlertTriangle, Trophy, Calendar, CheckCircle2, Dumbbell, Footprints, Flame, ChevronRight, Smile, Scan, Check, Ear, MousePointerClick, Shuffle, Volume2, Calculator, LayoutGrid, BookOpen, Heart, Palette, Delete, Keyboard, Hash, Music, Clock, Waves, GitBranch, Search, Lightbulb, Target } from 'lucide-react';
import { ReactionTestState } from '../types';

type TestType = 'reaction' | 'memory' | 'color' | 'focus' | 'breath' | 'field' | 'fluoride' | 'stroop' | 'tapping' | 'hearing' | 'math' | 'chimp' | 'verbal' | 'colorblind' | 'typing' | 'aim' | 'digit' | 'audioReaction' | 'rhythm' | 'time' | 'tremor' | 'choice' | 'matrix' | 'emoji' | 'pitch' | 'flash';

// --- Fitness Challenge Types ---
interface ChallengeConfig {
    id: string;
    title: string;
    desc: string;
    totalDays: number;
    icon: React.ElementType;
    color: string;
    bg: string;
}

const CHALLENGES: ChallengeConfig[] = [
    { id: 'pushups', title: '100 Push-ups Daily', desc: 'Build upper body strength in 30 days', totalDays: 30, icon: Dumbbell, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/30' },
    { id: 'run5k', title: 'Couch to 5k', desc: '12 sessions to running mastery', totalDays: 12, icon: Footprints, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
    { id: 'plank', title: 'Plank Streak', desc: 'Hold for 1 min daily', totalDays: 30, icon: Flame, color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-100 dark:bg-orange-900/30' },
];

export const Tests: React.FC = () => {
  const [activeTest, setActiveTest] = useState<TestType | null>(null);

  const renderTest = () => {
      switch(activeTest) {
          case 'reaction': return <ReactionTest onBack={() => setActiveTest(null)} />;
          case 'memory': return <MemoryTest onBack={() => setActiveTest(null)} />;
          case 'color': return <ColorShadeTest onBack={() => setActiveTest(null)} />;
          case 'focus': return <FocusGridTest onBack={() => setActiveTest(null)} />;
          case 'breath': return <BreathHoldTest onBack={() => setActiveTest(null)} />;
          case 'field': return <VisualFieldTest onBack={() => setActiveTest(null)} />;
          case 'fluoride': return <FluorideCheck onBack={() => setActiveTest(null)} />;
          case 'stroop': return <StroopTest onBack={() => setActiveTest(null)} />;
          case 'tapping': return <TappingTest onBack={() => setActiveTest(null)} />;
          case 'hearing': return <HearingTest onBack={() => setActiveTest(null)} />;
          case 'math': return <MathTest onBack={() => setActiveTest(null)} />;
          case 'chimp': return <ChimpTest onBack={() => setActiveTest(null)} />;
          case 'verbal': return <VerbalMemoryTest onBack={() => setActiveTest(null)} />;
          case 'colorblind': return <ColorBlindnessTest onBack={() => setActiveTest(null)} />;
          // New Tests
          case 'typing': return <TypingTest onBack={() => setActiveTest(null)} />;
          case 'aim': return <AimTrainerTest onBack={() => setActiveTest(null)} />;
          case 'digit': return <DigitSpanTest onBack={() => setActiveTest(null)} />;
          case 'audioReaction': return <AudioReactionTest onBack={() => setActiveTest(null)} />;
          case 'rhythm': return <RhythmTest onBack={() => setActiveTest(null)} />;
          case 'time': return <TimePerceptionTest onBack={() => setActiveTest(null)} />;
          case 'tremor': return <TremorTest onBack={() => setActiveTest(null)} />;
          case 'choice': return <ChoiceReactionTest onBack={() => setActiveTest(null)} />;
          case 'matrix': return <MatrixMemoryTest onBack={() => setActiveTest(null)} />;
          case 'emoji': return <EmojiFindTest onBack={() => setActiveTest(null)} />;
          case 'pitch': return <PitchTest onBack={() => setActiveTest(null)} />;
          case 'flash': return <FlashCountTest onBack={() => setActiveTest(null)} />;
          default: return null;
      }
  }

  if (activeTest) {
    return renderTest();
  }

  const tests = [
      { id: 'typing', title: 'Typing Speed', desc: 'Check your WPM', icon: Keyboard, color: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400' },
      { id: 'aim', title: 'Aim Trainer', desc: 'Test precision clicking', icon: Target, color: 'bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-400' },
      { id: 'digit', title: 'Digit Span', desc: 'Short-term number memory', icon: Hash, color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400' },
      { id: 'audioReaction', title: 'Audio Reaction', desc: 'React to sound', icon: Volume2, color: 'bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400' },
      { id: 'rhythm', title: 'Rhythm Keeper', desc: 'Keep the beat', icon: Music, color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/50 dark:text-purple-400' },
      { id: 'time', title: 'Time Sense', desc: 'Estimate 10 seconds', icon: Clock, color: 'bg-teal-100 text-teal-600 dark:bg-teal-900/50 dark:text-teal-400' },
      { id: 'tremor', title: 'Tremor Test', desc: 'Hand stability check', icon: Waves, color: 'bg-rose-100 text-rose-600 dark:bg-rose-900/50 dark:text-rose-400' },
      { id: 'choice', title: 'Choice Reaction', desc: 'Quick decision making', icon: GitBranch, color: 'bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-400' },
      { id: 'matrix', title: 'Matrix Memory', desc: 'Spatial grid recall', icon: LayoutGrid, color: 'bg-cyan-100 text-cyan-600 dark:bg-cyan-900/50 dark:text-cyan-400' },
      { id: 'emoji', title: 'Emoji Search', desc: 'Find the odd one', icon: Search, color: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/50 dark:text-yellow-400' },
      { id: 'pitch', title: 'Pitch Perfect', desc: 'Higher or lower?', icon: Music, color: 'bg-violet-100 text-violet-600 dark:bg-violet-900/50 dark:text-violet-400' },
      { id: 'flash', title: 'Flash Count', desc: 'Count rapid flashes', icon: Lightbulb, color: 'bg-orange-100 text-orange-600 dark:bg-orange-900/50 dark:text-orange-400' },
      { id: 'colorblind', title: 'Color Vision', desc: 'Ishihara style check', icon: Palette, color: 'bg-rose-100 text-rose-600 dark:bg-rose-900/50 dark:text-rose-400' },
      { id: 'reaction', title: 'Visual Reaction', desc: 'Response to light', icon: Zap, color: 'bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400' },
      { id: 'verbal', title: 'Verbal Memory', desc: 'New vs Seen words', icon: BookOpen, color: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400' },
      { id: 'chimp', title: 'Chimp Test', desc: 'Working memory test', icon: LayoutGrid, color: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400' },
      { id: 'math', title: 'Mental Math', desc: 'Arithmetic race', icon: Calculator, color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400' },
      { id: 'stroop', title: 'Stroop Test', desc: 'Cognitive interference', icon: Shuffle, color: 'bg-pink-100 text-pink-600 dark:bg-pink-900/50 dark:text-pink-400' },
      { id: 'memory', title: 'Sequence Memory', desc: 'Follow the pattern', icon: Brain, color: 'bg-violet-100 text-violet-600 dark:bg-violet-900/50 dark:text-violet-400' },
      { id: 'tapping', title: 'Speed Tap', desc: 'Motor speed test', icon: MousePointerClick, color: 'bg-orange-100 text-orange-600 dark:bg-orange-900/50 dark:text-orange-400' },
      { id: 'color', title: 'Color Shade', desc: 'Spot the difference', icon: Eye, color: 'bg-cyan-100 text-cyan-600 dark:bg-cyan-900/50 dark:text-cyan-400' },
      { id: 'hearing', title: 'Hearing Range', desc: 'High frequency check', icon: Ear, color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400' },
      { id: 'focus', title: 'Focus Grid', desc: 'Peripheral attention', icon: Crosshair, color: 'bg-rose-100 text-rose-600 dark:bg-rose-900/50 dark:text-rose-400' },
      { id: 'breath', title: 'Breath Hold', desc: 'Lung capacity check', icon: Wind, color: 'bg-teal-100 text-teal-600 dark:bg-teal-900/50 dark:text-teal-400' },
      { id: 'field', title: 'Visual Field', desc: 'Peripheral vision', icon: Scan, color: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400' },
      { id: 'fluoride', title: 'Fluoride Check', desc: 'Dental health check', icon: Smile, color: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400' },
  ];

  return (
    <div className="space-y-8 pb-20">
      {/* Tests Section */}
      <div className="space-y-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 transition-colors">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Activities</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Interactive self-checks and cognitive games. Select an activity to begin.</p>
        </div>

        <div className="grid grid-cols-1 gap-3">
            {tests.map((test) => (
                <button
                key={test.id}
                onClick={() => setActiveTest(test.id as TestType)}
                className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center space-x-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all active:scale-[0.99] text-left"
                >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${test.color}`}>
                    <test.icon size={24} />
                </div>
                <div>
                    <h3 className="font-bold text-slate-800 dark:text-white">{test.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{test.desc}</p>
                </div>
                </button>
            ))}
        </div>
      </div>

      {/* Fitness Challenges Section */}
      <FitnessChallenges />
    </div>
  );
};

const FitnessChallenges: React.FC = () => {
    const [progress, setProgress] = useState<Record<string, number[]>>({});
    const [activeChallengeId, setActiveChallengeId] = useState<string | null>(null);

    useEffect(() => {
        const saved = localStorage.getItem('healthpulse_challenges');
        if (saved) {
            setProgress(JSON.parse(saved));
        }
    }, []);

    const saveProgress = (newProgress: Record<string, number[]>) => {
        setProgress(newProgress);
        localStorage.setItem('healthpulse_challenges', JSON.stringify(newProgress));
    };

    const toggleDay = (challengeId: string, day: number) => {
        const currentDays = progress[challengeId] || [];
        const newDays = currentDays.includes(day) 
            ? currentDays.filter(d => d !== day) 
            : [...currentDays, day];
        
        saveProgress({ ...progress, [challengeId]: newDays });
    };

    const activeChallenge = CHALLENGES.find(c => c.id === activeChallengeId);

    if (activeChallenge) {
        const completedCount = (progress[activeChallenge.id] || []).length;
        const percentage = Math.round((completedCount / activeChallenge.totalDays) * 100);

        return (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 animate-in slide-in-from-right duration-300">
                <button 
                    onClick={() => setActiveChallengeId(null)} 
                    className="mb-6 text-sm text-slate-500 hover:text-primary flex items-center gap-1"
                >
                    &larr; Back to Challenges
                </button>

                <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${activeChallenge.bg} ${activeChallenge.color}`}>
                        <activeChallenge.icon size={32} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{activeChallenge.title}</h2>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">{activeChallenge.desc}</p>
                    </div>
                </div>

                <div className="mb-8">
                    <div className="flex justify-between text-sm mb-2 font-medium">
                        <span className="text-slate-600 dark:text-slate-300">Progress</span>
                        <span className="text-primary">{percentage}% ({completedCount}/{activeChallenge.totalDays})</span>
                    </div>
                    <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-primary transition-all duration-500" style={{ width: `${percentage}%` }}></div>
                    </div>
                </div>

                <div className="grid grid-cols-5 sm:grid-cols-6 gap-3">
                    {Array.from({ length: activeChallenge.totalDays }).map((_, i) => {
                        const dayNum = i + 1;
                        const isCompleted = (progress[activeChallenge.id] || []).includes(dayNum);
                        return (
                            <button
                                key={dayNum}
                                onClick={() => toggleDay(activeChallenge.id, dayNum)}
                                className={`aspect-square rounded-xl flex flex-col items-center justify-center border-2 transition-all ${
                                    isCompleted 
                                    ? 'bg-primary border-primary text-white shadow-md scale-95' 
                                    : 'bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-400 hover:border-primary/50'
                                }`}
                            >
                                {isCompleted ? <CheckCircle2 size={20} /> : <span className="text-sm font-bold">{dayNum}</span>}
                            </button>
                        );
                    })}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 transition-colors">
                <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                    <Trophy className="text-yellow-500" size={24} /> 
                    Fitness Challenges
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Commit to a goal and track your daily progress.</p>
            </div>

            <div className="grid gap-3">
                {CHALLENGES.map(challenge => {
                    const completedCount = (progress[challenge.id] || []).length;
                    const percentage = Math.round((completedCount / challenge.totalDays) * 100);
                    
                    return (
                        <button
                            key={challenge.id}
                            onClick={() => setActiveChallengeId(challenge.id)}
                            className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all active:scale-[0.99] text-left group"
                        >
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${challenge.bg} ${challenge.color}`}>
                                <challenge.icon size={20} />
                            </div>
                            <div className="flex-1 min-w-0 py-1">
                                <div className="flex justify-between items-center mb-2">
                                    <h3 className="font-bold text-slate-800 dark:text-white truncate text-sm">{challenge.title}</h3>
                                    <span className="text-xs font-bold text-slate-400 group-hover:text-primary transition-colors">
                                        {percentage}%
                                    </span>
                                </div>
                                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-1">
                                    <div className="h-full bg-primary transition-all duration-500 ease-out" style={{ width: `${percentage}%` }}></div>
                                </div>
                                <p className="text-[10px] text-slate-400 flex justify-between">
                                    <span>{completedCount}/{challenge.totalDays} days</span>
                                    <span>{challenge.totalDays - completedCount} left</span>
                                </p>
                            </div>
                            <ChevronRight size={16} className="text-slate-300 group-hover:text-primary transition-colors" />
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

// --- Reusable Intro Component ---
const TestIntro: React.FC<{ title: string; instructions: React.ReactNode; onStart: () => void; onBack: () => void }> = ({ title, instructions, onStart, onBack }) => (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 rounded-2xl p-8 items-center text-center justify-center space-y-8 animate-in zoom-in-95 duration-200 transition-colors">
        <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">{title}</h2>
            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700 w-full">
                <div className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">{instructions}</div>
            </div>
        </div>
        <div className="flex flex-col w-full gap-3">
            <button onClick={onStart} className="w-full bg-primary hover:bg-teal-700 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2">
                <Play size={20} /> Start
            </button>
             <button onClick={onBack} className="w-full text-slate-400 font-medium py-2">
                Cancel
            </button>
        </div>
    </div>
);

// --- New Activities ---

const TypingTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const PHRASES = [
        "The quick brown fox jumps over the lazy dog.",
        "To be or not to be, that is the question.",
        "A journey of a thousand miles begins with a single step.",
        "Practice makes perfect in all things.",
        "Better late than never but never late is better."
    ];
    const [gameState, setGameState] = useState<'intro'|'playing'|'finished'>('intro');
    const [phrase, setPhrase] = useState('');
    const [input, setInput] = useState('');
    const [startTime, setStartTime] = useState(0);
    const [wpm, setWpm] = useState(0);

    const startGame = () => {
        setPhrase(PHRASES[Math.floor(Math.random() * PHRASES.length)]);
        setInput('');
        setStartTime(Date.now());
        setGameState('playing');
    };

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const val = e.target.value;
        setInput(val);
        if (val === phrase) {
            const time = (Date.now() - startTime) / 60000; // mins
            const words = phrase.split(' ').length;
            setWpm(Math.round(words / time));
            setGameState('finished');
        }
    };

    if (gameState === 'intro') return <TestIntro title="Typing Speed" instructions="Type the sentence exactly as shown as fast as you can." onStart={startGame} onBack={onBack} />;
    
    if (gameState === 'finished') return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-3xl font-bold mb-4">Result</h2>
            <div className="text-6xl font-black text-primary mb-2">{wpm}</div>
            <p className="text-slate-500 mb-8">Words Per Minute</p>
            <button onClick={startGame} className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold">Try Again</button>
            <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
        </div>
    );

    return (
        <div className="flex flex-col h-full pt-8 px-4">
             <div className="mb-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-xl text-lg font-medium text-slate-700 dark:text-slate-200 leading-relaxed select-none">
                 {phrase}
             </div>
             <textarea 
                className="w-full h-32 p-4 border-2 border-slate-300 dark:border-slate-700 rounded-xl focus:border-primary outline-none bg-white dark:bg-slate-900 text-lg dark:text-white resize-none"
                placeholder="Type here..."
                value={input}
                onChange={handleChange}
                autoFocus
             />
        </div>
    );
};

const AimTrainerTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [gameState, setGameState] = useState<'intro'|'playing'|'finished'>('intro');
    const [targetsLeft, setTargetsLeft] = useState(10);
    const [startTime, setStartTime] = useState(0);
    const [avgTime, setAvgTime] = useState(0);
    const [pos, setPos] = useState({top: '50%', left: '50%'});

    const moveTarget = () => {
        const t = Math.random() * 80 + 10;
        const l = Math.random() * 80 + 10;
        setPos({top: `${t}%`, left: `${l}%`});
    };

    const hit = () => {
        if (targetsLeft <= 1) {
            const time = Date.now() - startTime;
            setAvgTime(Math.round(time / 10));
            setGameState('finished');
        } else {
            setTargetsLeft(t => t - 1);
            moveTarget();
        }
    };

    if (gameState === 'intro') return <TestIntro title="Aim Trainer" instructions="Tap the targets as quickly as they appear. 10 targets total." onStart={() => { setTargetsLeft(10); setStartTime(Date.now()); moveTarget(); setGameState('playing'); }} onBack={onBack} />;
    
    if (gameState === 'finished') return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-3xl font-bold mb-4">Average Time</h2>
            <div className="text-6xl font-black text-primary mb-2">{avgTime}ms</div>
            <p className="text-slate-500 mb-8">per target</p>
            <button onClick={() => { setGameState('intro'); }} className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold">Try Again</button>
            <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
        </div>
    );

    return (
        <div className="relative w-full h-full bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden cursor-crosshair touch-none">
            <div className="absolute top-4 left-4 font-bold text-slate-400">Left: {targetsLeft}</div>
            <button 
                onPointerDown={hit}
                className="absolute w-12 h-12 bg-red-500 rounded-full shadow-lg border-2 border-white transform -translate-x-1/2 -translate-y-1/2 active:scale-90 transition-transform duration-75"
                style={{ top: pos.top, left: pos.left }}
            />
        </div>
    );
};

const DigitSpanTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [gameState, setGameState] = useState<'intro'|'display'|'input'|'finished'>('intro');
    const [sequence, setSequence] = useState('');
    const [input, setInput] = useState('');
    const [level, setLevel] = useState(3);

    useEffect(() => {
        if (gameState === 'display') {
            const timeout = setTimeout(() => setGameState('input'), 1000 + level * 500);
            return () => clearTimeout(timeout);
        }
    }, [gameState, level]);

    const nextLevel = () => {
        let seq = '';
        for(let i=0; i<level; i++) seq += Math.floor(Math.random()*10);
        setSequence(seq);
        setInput('');
        setGameState('display');
    };

    const submit = () => {
        if (input === sequence) {
            setLevel(l => l + 1);
            nextLevel();
        } else {
            setGameState('finished');
        }
    };

    if (gameState === 'intro') return <TestIntro title="Digit Span" instructions="Remember the numbers shown, then type them in." onStart={() => { setLevel(3); nextLevel(); }} onBack={onBack} />;
    
    if (gameState === 'finished') return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-3xl font-bold mb-4">Game Over</h2>
            <p className="text-slate-500 mb-2">Max Digits Remembered</p>
            <div className="text-6xl font-black text-primary mb-8">{level - 1}</div>
            <button onClick={() => { setLevel(3); nextLevel(); }} className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold">Try Again</button>
            <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
        </div>
    );

    return (
        <div className="flex flex-col items-center justify-center h-full">
            {gameState === 'display' ? (
                <div className="text-6xl font-black tracking-widest text-slate-800 dark:text-white animate-pulse">{sequence}</div>
            ) : (
                <div className="w-full max-w-xs space-y-4">
                    <input 
                        type="number" 
                        value={input} 
                        onChange={e => setInput(e.target.value)}
                        className="w-full text-center text-3xl p-4 rounded-xl border-2 border-slate-300 focus:border-primary outline-none bg-white dark:bg-slate-800 dark:text-white"
                        placeholder="#"
                        autoFocus
                    />
                    <button onClick={submit} className="w-full py-4 bg-primary text-white rounded-xl font-bold shadow-lg">Submit</button>
                </div>
            )}
        </div>
    );
};

const AudioReactionTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [state, setState] = useState<'intro'|'waiting'|'ready'|'finished'>('intro');
    const [result, setResult] = useState<number | null>(null);
    const timeoutRef = useRef<NodeJS.Timeout|null>(null);
    const startTimeRef = useRef(0);

    const playBeep = () => {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 440;
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
    };

    const start = () => {
        setState('waiting');
        const delay = 2000 + Math.random() * 3000;
        timeoutRef.current = setTimeout(() => {
            setState('ready');
            playBeep();
            startTimeRef.current = Date.now();
        }, delay);
    };

    const click = () => {
        if (state === 'ready') {
            setResult(Date.now() - startTimeRef.current);
            setState('finished');
        } else if (state === 'waiting') {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            alert("Too early!");
            setState('intro');
        }
    };

    if (state === 'intro') return <TestIntro title="Audio Reaction" instructions="Tap as fast as you can when you HEAR the beep." onStart={start} onBack={onBack} />;
    
    if (state === 'finished') return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-3xl font-bold mb-4">Reaction Time</h2>
            <div className="text-6xl font-black text-primary mb-8">{result}ms</div>
            <button onClick={start} className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold">Try Again</button>
            <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
        </div>
    );

    return (
        <button 
            onPointerDown={click}
            className={`w-full h-full rounded-2xl flex items-center justify-center text-2xl font-bold text-white transition-colors ${state === 'waiting' ? 'bg-slate-800' : 'bg-green-500'}`}
        >
            {state === 'waiting' ? "Wait for beep..." : "TAP NOW!"}
        </button>
    );
};

const RhythmTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [active, setActive] = useState(false);
    const [count, setCount] = useState(0);
    const [lastTap, setLastTap] = useState(0);
    const [diffs, setDiffs] = useState<number[]>([]);

    const tap = () => {
        const now = Date.now();
        if (lastTap > 0) {
            const diff = now - lastTap;
            // Target is 600ms (100bpm)
            setDiffs(prev => [...prev, Math.abs(diff - 600)]);
        }
        setLastTap(now);
        setCount(c => c + 1);
        
        // Play feedback sound
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 800;
        osc.start();
        gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.1);
        osc.stop(ctx.currentTime + 0.1);

        if (count >= 10) setActive(false);
    };

    if (!active && count === 0) return <TestIntro title="Rhythm Keeper" instructions="Tap the button consistently to the beat of 100 BPM (approx every 0.6s). Try to keep the rhythm steady." onStart={() => { setActive(true); setLastTap(0); setDiffs([]); setCount(0); }} onBack={onBack} />;

    if (!active && count >= 10) {
        const avgErr = Math.round(diffs.reduce((a,b)=>a+b,0)/diffs.length);
        return (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <h2 className="text-3xl font-bold mb-4">Rhythm Score</h2>
                <div className="text-6xl font-black text-primary mb-2">{avgErr}ms</div>
                <p className="text-slate-500 mb-8">Average Error</p>
                <button onClick={() => { setActive(true); setLastTap(0); setDiffs([]); setCount(0); }} className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold">Try Again</button>
                <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
            </div>
        );
    }

    return (
        <button onPointerDown={tap} className="w-full h-full rounded-2xl bg-purple-600 text-white text-4xl font-bold active:scale-95 transition-transform flex items-center justify-center">
            TAP
            <div className="absolute bottom-10 text-sm opacity-50">{count}/10</div>
        </button>
    );
};

const TimePerceptionTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [state, setState] = useState<'intro'|'running'|'finished'>('intro');
    const [start, setStart] = useState(0);
    const [diff, setDiff] = useState(0);

    const toggle = () => {
        if (state === 'intro') {
            setStart(Date.now());
            setState('running');
        } else if (state === 'running') {
            const d = (Date.now() - start) / 1000;
            setDiff(d);
            setState('finished');
        }
    };

    if (state === 'finished') return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-2xl font-bold mb-2">You stopped at</h2>
            <div className="text-6xl font-black text-primary mb-4">{diff.toFixed(2)}s</div>
            <p className="text-slate-500 mb-8">{Math.abs(10 - diff).toFixed(2)}s off from 10.00s</p>
            <button onClick={() => setState('intro')} className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold">Try Again</button>
            <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
        </div>
    );

    return (
        <div className="flex flex-col h-full items-center justify-center p-4">
            <h2 className="text-2xl font-bold text-center mb-8">Stop the timer at exactly 10.00 seconds.</h2>
            <button onClick={toggle} className={`w-48 h-48 rounded-full shadow-lg text-2xl font-bold text-white transition-all ${state === 'running' ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}>
                {state === 'running' ? "STOP" : "START"}
            </button>
            {state === 'running' && <p className="mt-8 text-slate-400">Timer is hidden...</p>}
            {state === 'intro' && <button onClick={onBack} className="mt-12 text-slate-400">Exit</button>}
        </div>
    );
};

const TremorTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [state, setState] = useState<'intro'|'playing'|'failed'|'won'>('intro');
    const [timeLeft, setTimeLeft] = useState(10);

    useEffect(() => {
        if (state === 'playing') {
            if (timeLeft <= 0) {
                setState('won');
                return;
            }
            const t = setInterval(() => setTimeLeft(l => l - 0.1), 100);
            return () => clearInterval(t);
        }
    }, [state, timeLeft]);

    const handleLeave = () => {
        if (state === 'playing') setState('failed');
    };

    if (state === 'intro') return <TestIntro title="Tremor Test" instructions="Hold your cursor or finger inside the circle for 10 seconds without touching the edges." onStart={() => { setTimeLeft(10); setState('playing'); }} onBack={onBack} />;

    if (state === 'failed' || state === 'won') return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-3xl font-bold mb-4">{state === 'won' ? 'Success!' : 'Failed'}</h2>
            <p className="text-slate-500 mb-8">{state === 'won' ? 'Steady hands!' : 'You touched the edge.'}</p>
            <button onClick={() => { setTimeLeft(10); setState('playing'); }} className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold">Try Again</button>
            <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
        </div>
    );

    return (
        <div className="flex flex-col h-full items-center justify-center touch-none">
            <div className="text-3xl font-bold mb-8">{timeLeft.toFixed(1)}s</div>
            <div className="relative w-64 h-64 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center border-4 border-red-500">
                <div 
                    onPointerLeave={handleLeave}
                    className="w-40 h-40 bg-green-100 dark:bg-green-900/20 rounded-full border-4 border-green-500 flex items-center justify-center cursor-crosshair"
                >
                    <div className="w-2 h-2 bg-black rounded-full" />
                </div>
            </div>
            <p className="mt-8 text-slate-400">Stay in the green!</p>
        </div>
    );
};

const ChoiceReactionTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [state, setState] = useState<'intro'|'playing'|'finished'>('intro');
    const [dir, setDir] = useState<'left'|'right'>('left');
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);

    useEffect(() => {
        if (state === 'playing') {
            if (timeLeft <= 0) setState('finished');
            const t = setInterval(() => setTimeLeft(l => l - 1), 1000);
            return () => clearInterval(t);
        }
    }, [state, timeLeft]);

    const next = () => setDir(Math.random() > 0.5 ? 'left' : 'right');
    const start = () => { setScore(0); setTimeLeft(30); next(); setState('playing'); };
    
    const click = (d: 'left'|'right') => {
        if (d === dir) {
            setScore(s => s + 1);
            next();
        } else {
            // penalty?
            next(); // just skip
        }
    };

    if (state === 'intro') return <TestIntro title="Choice Reaction" instructions="Tap the button corresponding to the arrow direction. Be fast!" onStart={start} onBack={onBack} />;
    
    if (state === 'finished') return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-3xl font-bold mb-2">Time's Up</h2>
            <div className="text-6xl font-black text-primary mb-4">{score}</div>
            <p className="text-slate-500 mb-8">Correct Decisions</p>
            <button onClick={start} className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold">Try Again</button>
            <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
        </div>
    );

    return (
        <div className="flex flex-col h-full items-center justify-center">
            <div className="text-2xl font-bold text-slate-400 mb-8">Time: {timeLeft}s | Score: {score}</div>
            <div className="text-9xl mb-12 text-slate-800 dark:text-white">
                {dir === 'left' ? '←' : '→'}
            </div>
            <div className="flex gap-4 w-full px-4">
                <button onPointerDown={() => click('left')} className="flex-1 py-12 bg-slate-200 dark:bg-slate-700 rounded-2xl text-4xl font-bold active:bg-primary active:text-white transition-colors">L</button>
                <button onPointerDown={() => click('right')} className="flex-1 py-12 bg-slate-200 dark:bg-slate-700 rounded-2xl text-4xl font-bold active:bg-primary active:text-white transition-colors">R</button>
            </div>
        </div>
    );
};

const MatrixMemoryTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [state, setState] = useState<'intro'|'show'|'input'|'failed'>('intro');
    const [level, setLevel] = useState(3);
    const [pattern, setPattern] = useState<number[]>([]);
    const [selected, setSelected] = useState<number[]>([]);

    const startLevel = (lvl: number) => {
        const p = new Set<number>();
        while(p.size < lvl) p.add(Math.floor(Math.random() * 16));
        setPattern(Array.from(p));
        setSelected([]);
        setState('show');
        setTimeout(() => setState('input'), 1000 + lvl * 200);
    };

    const click = (i: number) => {
        if (state !== 'input') return;
        if (pattern.includes(i)) {
            const newSel = [...selected, i];
            setSelected(newSel);
            if (newSel.length === pattern.length) {
                // Win level
                setTimeout(() => {
                    setLevel(l => l + 1);
                    startLevel(level + 1);
                }, 500);
            }
        } else {
            setState('failed');
        }
    };

    if (state === 'intro') return <TestIntro title="Matrix Memory" instructions="Remember the highlighted squares." onStart={() => { setLevel(3); startLevel(3); }} onBack={onBack} />;
    
    if (state === 'failed') return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-3xl font-bold mb-4">Game Over</h2>
            <div className="text-6xl font-black text-primary mb-4">{level - 1}</div>
            <p className="text-slate-500 mb-8">Level Reached</p>
            <button onClick={() => { setLevel(3); startLevel(3); }} className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold">Try Again</button>
            <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
        </div>
    );

    return (
        <div className="flex flex-col h-full items-center justify-center">
            <div className="text-xl font-bold mb-8">Level {level}</div>
            <div className="grid grid-cols-4 gap-2 w-64 h-64">
                {Array.from({length: 16}).map((_, i) => (
                    <button
                        key={i}
                        onPointerDown={() => click(i)}
                        className={`rounded-lg transition-colors duration-200 ${
                            state === 'show' && pattern.includes(i) ? 'bg-primary' :
                            state === 'input' && selected.includes(i) ? 'bg-primary' :
                            'bg-slate-200 dark:bg-slate-700'
                        }`}
                        disabled={state !== 'input' || selected.includes(i)}
                    />
                ))}
            </div>
            <p className="mt-8 text-slate-400">{state === 'show' ? 'Watch...' : 'Recall!'}</p>
        </div>
    );
};

const EmojiFindTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [state, setState] = useState<'intro'|'playing'|'finished'>('intro');
    const [level, setLevel] = useState(1);
    const [oddIdx, setOddIdx] = useState(0);

    const startLevel = (lvl: number) => {
        setOddIdx(Math.floor(Math.random() * (Math.min(lvl + 2, 8) ** 2)));
    };

    const click = (i: number) => {
        if (i === oddIdx) {
            if (level >= 10) setState('finished');
            else {
                setLevel(l => l + 1);
                startLevel(level + 1);
            }
        }
    };

    if (state === 'intro') return <TestIntro title="Emoji Search" instructions="Find the emoji that looks different from the others." onStart={() => { setLevel(1); startLevel(1); setState('playing'); }} onBack={onBack} />;
    
    if (state === 'finished') return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-3xl font-bold mb-4">Completed!</h2>
            <p className="text-slate-500 mb-8">You have eagle eyes.</p>
            <button onClick={() => { setLevel(1); startLevel(1); setState('playing'); }} className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold">Play Again</button>
            <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
        </div>
    );

    const size = Math.min(level + 2, 8);
    
    return (
        <div className="flex flex-col h-full items-center justify-center">
            <div className="text-xl font-bold mb-8">Level {level}/10</div>
            <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
                {Array.from({length: size * size}).map((_, i) => (
                    <button
                        key={i}
                        onPointerDown={() => click(i)}
                        className="text-2xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
                    >
                        {i === oddIdx ? '😃' : '😄'}
                    </button>
                ))}
            </div>
        </div>
    );
};

const PitchTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [state, setState] = useState<'intro'|'playing'|'finished'>('intro');
    const [score, setScore] = useState(0);
    const [round, setRound] = useState(0);
    const [freqs, setFreqs] = useState<[number, number]>([0,0]);
    const [playing, setPlaying] = useState(false);

    const playTone = (f: number, delay: number) => {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = f;
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + 0.4);
    };

    const nextRound = () => {
        if (round >= 5) {
            setState('finished');
            return;
        }
        setRound(r => r + 1);
        const base = 200 + Math.random() * 500;
        const diff = (Math.random() > 0.5 ? 20 : -20) * (Math.random() + 0.5);
        const f1 = base;
        const f2 = base + diff;
        setFreqs([f1, f2]);
        setPlaying(true);
        playTone(f1, 0);
        playTone(f2, 0.8);
        setTimeout(() => setPlaying(false), 1500);
    };

    const guess = (higher: boolean) => {
        const isHigher = freqs[1] > freqs[0];
        if (higher === isHigher) setScore(s => s + 1);
        nextRound();
    };

    if (state === 'intro') return <TestIntro title="Pitch Perfect" instructions="Listen to two tones. Is the second tone HIGHER or LOWER than the first?" onStart={() => { setScore(0); setRound(0); setState('playing'); nextRound(); }} onBack={onBack} />;

    if (state === 'finished') return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-3xl font-bold mb-4">Score</h2>
            <div className="text-6xl font-black text-primary mb-4">{score}/5</div>
            <button onClick={() => { setScore(0); setRound(0); setState('playing'); nextRound(); }} className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold">Try Again</button>
            <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
        </div>
    );

    return (
        <div className="flex flex-col h-full items-center justify-center">
            <div className="mb-12 text-2xl font-bold">{playing ? 'Listening...' : 'Guess!'}</div>
            <div className="flex gap-4 w-full px-8">
                <button disabled={playing} onClick={() => guess(false)} className="flex-1 py-8 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-xl font-bold text-xl disabled:opacity-50">LOWER</button>
                <button disabled={playing} onClick={() => guess(true)} className="flex-1 py-8 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-xl font-bold text-xl disabled:opacity-50">HIGHER</button>
            </div>
            <p className="mt-8 text-slate-400">Round {round}/5</p>
        </div>
    );
};

const FlashCountTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [state, setState] = useState<'intro'|'flashing'|'input'|'result'>('intro');
    const [count, setCount] = useState(0);
    const [input, setInput] = useState('');
    const [actual, setActual] = useState(0);

    const start = () => {
        const n = Math.floor(Math.random() * 5) + 4; // 4 to 8 flashes
        setActual(n);
        setCount(0);
        setState('flashing');
        
        let flashes = 0;
        const interval = setInterval(() => {
            setCount(1); // flash on
            setTimeout(() => setCount(0), 100); // flash off
            flashes++;
            if (flashes >= n) {
                clearInterval(interval);
                setTimeout(() => setState('input'), 500);
            }
        }, 400); // speed
    };

    if (state === 'intro') return <TestIntro title="Flash Count" instructions="Count the number of times the bulb flashes." onStart={start} onBack={onBack} />;
    
    if (state === 'input') return (
         <div className="flex flex-col items-center justify-center h-full">
            <h2 className="text-xl font-bold mb-4">How many?</h2>
            <div className="grid grid-cols-3 gap-4 w-full max-w-xs px-4">
                {[3,4,5,6,7,8,9,10,11].map(n => (
                    <button key={n} onClick={() => { setInput(n.toString()); setState('result'); }} className="py-4 bg-slate-100 dark:bg-slate-800 font-bold rounded-lg hover:bg-primary hover:text-white transition-colors">{n}</button>
                ))}
            </div>
         </div>
    );

    if (state === 'result') return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-3xl font-bold mb-4">{parseInt(input) === actual ? 'Correct!' : 'Wrong'}</h2>
            <p className="text-slate-500 mb-8">It was {actual} flashes.</p>
            <button onClick={start} className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold">Try Again</button>
            <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
        </div>
    );

    return (
        <div className="flex flex-col items-center justify-center h-full">
            <Lightbulb size={120} className={`transition-all duration-75 ${count > 0 ? 'text-yellow-400 fill-yellow-400 scale-110' : 'text-slate-300 dark:text-slate-700'}`} />
        </div>
    );
};

// --- Reusable Intro Component ---
const IshiharaPlate: React.FC<{ number: number | string }> = React.memo(({ number }) => {
    const dots = useMemo(() => {
        return Array.from({ length: 2000 }).map((_, i) => ({
            cx: Math.random() * 100,
            cy: Math.random() * 100,
            r: Math.random() * 1.5 + 0.4,
            bgShade: Math.floor(Math.random() * 40) + 140, // Greens (140-180 hue)
            fgShade: Math.floor(Math.random() * 30) + 10,  // Oranges/Reds (10-40 hue)
        }));
    }, []);

    const maskId = `mask-${number}-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <svg viewBox="0 0 100 100" className="w-full h-full rounded-full bg-white shadow-inner p-2 select-none pointer-events-none">
            <defs>
                <mask id={maskId}>
                    <rect x="0" y="0" width="100" height="100" fill="black" />
                    <text x="50" y="68" fontSize="65" fontWeight="900" textAnchor="middle" fill="white" fontFamily="sans-serif">{number}</text>
                </mask>
                <mask id={`${maskId}-inv`}>
                    <rect x="0" y="0" width="100" height="100" fill="white" />
                    <text x="50" y="68" fontSize="65" fontWeight="900" textAnchor="middle" fill="black" fontFamily="sans-serif">{number}</text>
                </mask>
            </defs>
            
            {/* Background Dots (Visible where text is NOT) */}
            <g mask={`url(#${maskId}-inv)`}>
                {dots.map((d, i) => (
                    <circle key={`bg-${i}`} cx={d.cx} cy={d.cy} r={d.r} fill={`hsl(${d.bgShade}, ${Math.random() * 30 + 40}%, ${Math.random() * 20 + 40}%)`} opacity="0.8" />
                ))}
            </g>

            {/* Number Dots (Visible where text IS) */}
            <g mask={`url(#${maskId})`}>
                {dots.map((d, i) => (
                     <circle key={`fg-${i}`} cx={d.cx} cy={d.cy} r={d.r} fill={`hsl(${d.fgShade}, ${Math.random() * 30 + 50}%, ${Math.random() * 20 + 40}%)`} opacity="0.9" />
                ))}
            </g>
        </svg>
    );
});

const ColorBlindnessTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const PLATES = [
        { number: 12, difficulty: "Demo" },
        { number: 8, difficulty: "Easy" },
        { number: 29, difficulty: "Medium" },
        { number: 5, difficulty: "Hard" },
        { number: 74, difficulty: "Expert" }
    ];

    const [status, setStatus] = useState<'intro' | 'playing' | 'complete'>('intro');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [input, setInput] = useState("");

    const handleInput = (val: string) => {
        if (input.length < 2) {
            setInput(prev => prev + val);
        }
    };

    const handleDelete = () => {
        setInput(prev => prev.slice(0, -1));
    };

    const submitAnswer = (skip = false) => {
        if (!skip && parseInt(input) === PLATES[currentIndex].number) {
            setScore(s => s + 1);
        }

        if (currentIndex < PLATES.length - 1) {
            setCurrentIndex(c => c + 1);
            setInput("");
        } else {
            setStatus('complete');
        }
    };

    if (status === 'intro') {
        return <TestIntro 
            title="Color Vision Check"
            instructions={
                <>
                    <p>This test simulates Ishihara plates to check for red-green color blindness.</p>
                    <p className="mt-4">You will see a circle composed of dots. Enter the number hidden inside.</p>
                    <div className="bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-200 p-3 rounded-lg text-xs mt-4">
                        <strong>Note:</strong> Screen brightness and color accuracy can affect results. This is not a medical diagnosis.
                    </div>
                </>
            }
            onStart={() => setStatus('playing')}
            onBack={onBack}
        />
    }

    if (status === 'complete') {
        return (
            <div className="flex flex-col h-full items-center justify-center text-center animate-in zoom-in duration-300">
                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Test Complete</h2>
                <div className="text-6xl font-black text-primary my-6">{score}/{PLATES.length}</div>
                <p className="text-slate-500 dark:text-slate-400 font-medium mb-2">Plates Identified</p>
                
                <div className="max-w-xs text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                    {score === PLATES.length ? "You likely have normal color vision." : 
                     score >= PLATES.length - 1 ? "You missed one, but likely have normal vision." :
                     "You missed several plates. This might indicate a Color Vision Deficiency (CVD). Consult an eye care professional."}
                </div>

                <button onClick={() => { setScore(0); setCurrentIndex(0); setInput(""); setStatus('playing'); }} className="mt-8 px-8 py-3 bg-slate-800 dark:bg-slate-700 text-white rounded-xl font-bold shadow-lg">Try Again</button>
                <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
            </div>
        )
    }

    const currentPlate = PLATES[currentIndex];

    return (
        <div className="flex flex-col h-full items-center pt-2">
            <div className="flex justify-between w-full mb-4 px-2 items-center">
                <button onClick={onBack} className="text-sm text-slate-400">Exit</button>
                <div className="font-bold text-slate-700 dark:text-slate-300">Plate {currentIndex + 1}/{PLATES.length}</div>
                <div className="text-xs text-slate-400">{currentPlate.difficulty}</div>
            </div>

            {/* Plate Visual */}
            <div className="w-full max-w-[280px] aspect-square mb-6">
                <IshiharaPlate key={currentIndex} number={currentPlate.number} />
            </div>

            {/* Input Display */}
            <div className="mb-6 flex gap-2 w-full max-w-xs justify-center">
                <div className="h-14 w-full bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-3xl font-bold tracking-widest border-2 border-slate-200 dark:border-slate-700">
                    {input || <span className="text-slate-300 dark:text-slate-600">?</span>}
                </div>
                <button 
                    onClick={() => submitAnswer(false)} 
                    disabled={input.length === 0}
                    className="h-14 aspect-square bg-primary text-white rounded-xl flex items-center justify-center shadow-lg active:scale-95 disabled:opacity-50 disabled:active:scale-100 transition-all"
                >
                    <Check size={28} />
                </button>
            </div>

            {/* Numpad */}
            <div className="w-full max-w-xs grid grid-cols-3 gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
                    <button 
                        key={n} 
                        onClick={() => handleInput(n.toString())}
                        className="py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xl font-bold text-slate-700 dark:text-slate-200 active:bg-slate-100 dark:active:bg-slate-700 shadow-sm"
                    >
                        {n}
                    </button>
                ))}
                <button onClick={() => submitAnswer(true)} className="py-3 text-xs font-bold text-slate-400 uppercase">Skip</button>
                <button 
                    onClick={() => handleInput("0")}
                    className="py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xl font-bold text-slate-700 dark:text-slate-200 active:bg-slate-100 dark:active:bg-slate-700 shadow-sm"
                >
                    0
                </button>
                <button onClick={handleDelete} className="py-3 flex items-center justify-center text-slate-500 hover:text-red-500"><Delete size={20} /></button>
            </div>
        </div>
    );
};

const VerbalMemoryTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const WORDS = ["Apple", "House", "Car", "River", "Cloud", "Mountain", "Phone", "Window", "Coffee", "Paper", "Music", "Light", "Chair", "Ocean", "Forest", "Dream", "Space", "Time", "Bread", "Water", "Fire", "Earth", "Wind", "Storm", "Rain", "Snow", "Tree", "Flower", "Bird", "Dog", "Cat", "Fish", "Moon", "Sun", "Star", "Road", "City", "Bridge", "Ship", "Plane", "Train", "Watch", "Clock", "Glass", "Plate", "Spoon", "Fork", "Knife", "Pen", "Desk"];
    const [gameState, setGameState] = useState<'intro'|'playing'|'gameover'>('intro');
    const [score, setScore] = useState(0);
    const [lives, setLives] = useState(3);
    const [seenWords, setSeenWords] = useState<Set<string>>(new Set());
    const [currentWord, setCurrentWord] = useState('');

    const startGame = () => {
        setScore(0);
        setLives(3);
        setSeenWords(new Set());
        nextWord(new Set());
        setGameState('playing');
    };

    const nextWord = (currentSeen: Set<string>) => {
        const showSeen = currentSeen.size > 0 && Math.random() > 0.6;
        if (showSeen) {
            const seenArray = Array.from(currentSeen);
            setCurrentWord(seenArray[Math.floor(Math.random() * seenArray.length)]);
        } else {
            // Find a new word
            let newWord = WORDS[Math.floor(Math.random() * WORDS.length)];
            while (currentSeen.has(newWord)) {
                newWord = WORDS[Math.floor(Math.random() * WORDS.length)];
            }
            setCurrentWord(newWord);
        }
    };

    const handleAnswer = (choice: 'seen' | 'new') => {
        const isSeen = seenWords.has(currentWord);
        const correct = (choice === 'seen' && isSeen) || (choice === 'new' && !isSeen);

        if (correct) {
            setScore(s => s + 1);
            const newSeen = new Set(seenWords);
            newSeen.add(currentWord);
            setSeenWords(newSeen);
            nextWord(newSeen);
        } else {
            setLives(l => {
                if (l <= 1) {
                    setGameState('gameover');
                    return 0;
                }
                const newSeen = new Set(seenWords);
                newSeen.add(currentWord); // Even if wrong, they've seen it now
                setSeenWords(newSeen);
                nextWord(newSeen);
                return l - 1;
            });
        }
    };

    if (gameState === 'intro') {
        return <TestIntro 
            title="Verbal Memory"
            instructions="You will be shown words one at a time. If you've seen the word before in this game, tap SEEN. If it's a new word, tap NEW."
            onStart={startGame}
            onBack={onBack}
        />
    }

    if (gameState === 'gameover') {
        return (
            <div className="flex flex-col h-full items-center justify-center text-center animate-in zoom-in duration-300">
                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Game Over</h2>
                <div className="text-6xl font-black text-primary my-6">{score}</div>
                <p className="text-slate-500 dark:text-slate-400 font-medium">Words Remembered</p>
                <button onClick={startGame} className="mt-8 px-8 py-3 bg-slate-800 dark:bg-slate-700 text-white rounded-xl font-bold shadow-lg">Try Again</button>
                <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
            </div>
        )
    }

    return (
        <div className="flex flex-col h-full items-center max-w-sm mx-auto pt-10">
            <div className="flex justify-between w-full mb-12 px-4">
                <div className="flex gap-1 text-slate-400">
                    {Array.from({length: 3}).map((_, i) => (
                        <Heart key={i} size={24} fill={i < lives ? "currentColor" : "none"} className={i < lives ? "text-red-500" : "text-slate-300"} />
                    ))}
                </div>
                <div className="text-xl font-bold text-slate-700 dark:text-slate-300">Score: {score}</div>
            </div>

            <div className="flex-1 flex items-center justify-center w-full mb-12">
                 <h1 className="text-4xl font-black tracking-wider text-slate-800 dark:text-white drop-shadow-sm transition-all animate-in zoom-in duration-200" key={currentWord}>
                     {currentWord}
                 </h1>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full px-4 mb-8">
                <button onClick={() => handleAnswer('seen')} className="py-5 rounded-2xl bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 font-bold text-xl shadow-sm hover:bg-amber-200 active:scale-95 transition-all">SEEN</button>
                <button onClick={() => handleAnswer('new')} className="py-5 rounded-2xl bg-primary text-white font-bold text-xl shadow-md hover:bg-teal-700 active:scale-95 transition-all">NEW</button>
            </div>
            <button onClick={onBack} className="text-sm text-slate-400">Exit Game</button>
        </div>
    );
};

const ChimpTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [gameState, setGameState] = useState<'intro'|'showing'|'playing'|'gameover'>('intro');
    const [level, setLevel] = useState(4);
    const [strikes, setStrikes] = useState(0);
    const [grid, setGrid] = useState<{id:number, val: number, visible: boolean}[]>([]);
    const [nextNum, setNextNum] = useState(1);

    const generateLevel = (count: number) => {
        // 5x8 grid = 40 cells
        const positions = new Set<number>();
        while(positions.size < count) {
            positions.add(Math.floor(Math.random() * 40));
        }
        
        const newGrid = Array.from(positions).map((pos, i) => ({
            id: pos,
            val: i + 1,
            visible: true
        }));
        setGrid(newGrid);
        setNextNum(1);
        setGameState('showing');
    };

    const handleCellClick = (item: typeof grid[0]) => {
        if (gameState !== 'playing' && gameState !== 'showing') return;
        
        if (item.val === 1) {
            setGameState('playing'); // Switch to playing mode (hide numbers)
            // Hide all numbers except the one just clicked (which disappears anyway)
        }

        if (item.val === nextNum) {
            // Correct
            if (item.val === level) {
                // Level Complete
                const nextLevel = level + 1;
                setLevel(nextLevel);
                generateLevel(nextLevel);
            } else {
                setNextNum(n => n + 1);
                // Remove this item from display (or mark it found)
                setGrid(g => g.filter(i => i.val !== item.val));
            }
        } else {
            // Wrong
            setStrikes(s => {
                const newStrikes = s + 1;
                if (newStrikes >= 3) {
                    setGameState('gameover');
                } else {
                    // Reset same level
                    generateLevel(level);
                }
                return newStrikes;
            });
        }
    };

    if (gameState === 'intro') {
        return <TestIntro 
            title="Chimp Test"
            instructions="Are you smarter than a chimpanzee? Click the numbers in order (1, 2, 3...). The trick is: after you click '1', all other numbers will be hidden!"
            onStart={() => { setLevel(4); setStrikes(0); generateLevel(4); }}
            onBack={onBack}
        />
    }

    if (gameState === 'gameover') {
         return (
            <div className="flex flex-col h-full items-center justify-center text-center animate-in zoom-in duration-300">
                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Game Over</h2>
                <p className="text-xl text-slate-500 dark:text-slate-400">You reached</p>
                <div className="text-6xl font-black text-emerald-600 dark:text-emerald-400 my-4">{level} numbers</div>
                <button onClick={() => { setLevel(4); setStrikes(0); generateLevel(4); }} className="mt-8 px-8 py-3 bg-slate-800 dark:bg-slate-700 text-white rounded-xl font-bold shadow-lg">Try Again</button>
                <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
            </div>
        )
    }

    return (
        <div className="flex flex-col h-full items-center pt-4">
             <div className="flex justify-between w-full mb-6 px-4 items-center">
                <button onClick={onBack} className="text-sm text-slate-400">&larr; Exit</button>
                <div className="font-bold text-slate-700 dark:text-slate-300">Level {level - 3} ({level} nums)</div>
                <div className="flex gap-1">
                    {Array.from({length: 3}).map((_, i) => (
                        <div key={i} className={`w-3 h-3 rounded-full ${i < (3-strikes) ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                    ))}
                </div>
             </div>

             <div className="flex-1 w-full max-w-sm aspect-[5/8] relative bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 mb-8 p-2">
                 {/* Render Grid Items manually positioned to allow random placement in 5x8 grid */}
                 <div className="grid grid-cols-5 grid-rows-8 gap-2 w-full h-full">
                    {Array.from({length: 40}).map((_, idx) => {
                        const item = grid.find(g => g.id === idx);
                        if (!item) return <div key={idx} />;
                        
                        // If gameState is 'playing', hide value unless it's the one we just clicked (which is removed from grid anyway)
                        // Actually, if playing, all remaining items should be blank white squares.
                        const showNum = gameState === 'showing';
                        
                        return (
                            <button
                                key={idx}
                                onPointerDown={() => handleCellClick(item)}
                                className={`w-full h-full rounded-lg border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 flex items-center justify-center text-xl font-bold shadow-sm active:scale-95 transition-transform ${showNum ? 'text-slate-800 dark:text-white' : 'text-transparent'}`}
                            >
                                {item.val}
                            </button>
                        );
                    })}
                 </div>
             </div>
        </div>
    );
};

const MathTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [gameState, setGameState] = useState<'intro'|'playing'|'gameover'>('intro');
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [problem, setProblem] = useState<{q: string, options: number[]}>({q: '', options: []});

    useEffect(() => {
        if (gameState === 'playing' && timeLeft > 0) {
            const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
            return () => clearInterval(timer);
        } else if (timeLeft === 0) {
            setGameState('gameover');
        }
    }, [gameState, timeLeft]);

    const generateProblem = (currentScore: number) => {
        let a, b, op, ans;
        const difficulty = Math.floor(currentScore / 5); // Increase diff every 5 points

        if (difficulty === 0) { // Add/Sub small
            a = Math.floor(Math.random() * 10) + 1;
            b = Math.floor(Math.random() * 10) + 1;
            op = Math.random() > 0.5 ? '+' : '-';
            ans = op === '+' ? a + b : a - b;
            // Prevent negative for level 0? Nah, allow it.
        } else if (difficulty === 1) { // Add/Sub large, Mult small
             if (Math.random() > 0.3) {
                a = Math.floor(Math.random() * 50) + 10;
                b = Math.floor(Math.random() * 50) + 10;
                op = Math.random() > 0.5 ? '+' : '-';
                ans = op === '+' ? a + b : a - b;
             } else {
                a = Math.floor(Math.random() * 9) + 2;
                b = Math.floor(Math.random() * 9) + 2;
                op = '×';
                ans = a * b;
             }
        } else { // Mixed
             const r = Math.random();
             if (r < 0.33) { // Mult
                a = Math.floor(Math.random() * 12) + 2;
                b = Math.floor(Math.random() * 12) + 2;
                op = '×';
                ans = a * b;
             } else if (r < 0.66) { // Add
                a = Math.floor(Math.random() * 100);
                b = Math.floor(Math.random() * 100);
                op = '+';
                ans = a + b;
             } else {
                a = Math.floor(Math.random() * 100);
                b = Math.floor(Math.random() * 100);
                op = '-';
                ans = a - b;
             }
        }

        // Generate options
        const opts = new Set<number>();
        opts.add(ans);
        while(opts.size < 4) {
            const offset = Math.floor(Math.random() * 10) - 5; // -5 to +5
            if (offset !== 0) opts.add(ans + offset);
        }
        
        setProblem({
            q: `${a} ${op} ${b}`,
            options: Array.from(opts).sort(() => Math.random() - 0.5)
        });
    };

    const handleAnswer = (val: number) => {
        // Parse current answer from q
        const parts = problem.q.split(' ');
        const a = parseInt(parts[0]);
        const op = parts[1];
        const b = parseInt(parts[2]);
        let correct = 0;
        if (op === '+') correct = a + b;
        if (op === '-') correct = a - b;
        if (op === '×') correct = a * b;

        if (val === correct) {
            setScore(s => s + 1);
            setTimeLeft(t => t + 1); // Bonus time
            generateProblem(score + 1);
        } else {
            // Penalty or game over? Let's do penalty
            setTimeLeft(t => Math.max(0, t - 5));
            // Shake effect?
        }
    };

    if (gameState === 'intro') {
        return <TestIntro 
            title="Mental Math Master"
            instructions="Solve as many arithmetic problems as you can before time runs out. Correct answers give you bonus time!"
            onStart={() => { setScore(0); setTimeLeft(30); generateProblem(0); setGameState('playing'); }}
            onBack={onBack}
        />
    }

    if (gameState === 'gameover') {
         return (
            <div className="flex flex-col h-full items-center justify-center text-center animate-in zoom-in duration-300">
                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Time's Up!</h2>
                <div className="text-6xl font-black text-blue-600 dark:text-blue-400 my-6">{score}</div>
                <p className="text-slate-500 dark:text-slate-400">Problems Solved</p>
                <button onClick={() => { setScore(0); setTimeLeft(30); generateProblem(0); setGameState('playing'); }} className="mt-8 px-8 py-3 bg-slate-800 dark:bg-slate-700 text-white rounded-xl font-bold shadow-lg">Try Again</button>
                <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
            </div>
        )
    }

    return (
        <div className="flex flex-col h-full items-center justify-center pt-8">
            <div className="w-full flex justify-between mb-12 px-6 font-bold text-slate-400">
                 <div className="flex items-center gap-2"><Timer size={20}/> {timeLeft}s</div>
                 <div>Score: {score}</div>
             </div>

             <div className="flex-1 flex items-center justify-center mb-12">
                 <div className="text-6xl font-bold text-slate-800 dark:text-white tracking-wider">{problem.q}</div>
             </div>

             <div className="grid grid-cols-2 gap-4 w-full px-6 mb-8 max-w-sm">
                 {problem.options.map((opt, i) => (
                     <button 
                        key={i}
                        onPointerDown={() => handleAnswer(opt)}
                        className="py-6 rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 shadow-sm text-2xl font-bold text-slate-700 dark:text-slate-200 active:scale-95 active:bg-blue-500 active:text-white active:border-blue-500 transition-all"
                     >
                         {opt}
                     </button>
                 ))}
             </div>
        </div>
    );
};

const HearingTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
    const [playingFreq, setPlayingFreq] = useState<number | null>(null);
    const [heard, setHeard] = useState<number[]>([]);

    useEffect(() => {
        return () => {
             if (audioContext) audioContext.close();
        }
    }, [audioContext]);

    const playTone = (freq: number) => {
        let ctx = audioContext;
        if (!ctx) {
            ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
            setAudioContext(ctx);
        }

        if (ctx.state === 'suspended') ctx.resume();

        setPlayingFreq(freq);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        
        // Soft attack and release to avoid clicking
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.1);
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);

        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start();
        osc.stop(ctx.currentTime + 1.5);

        setTimeout(() => setPlayingFreq(null), 1500);
    };

    const toggleHeard = (freq: number) => {
        if (heard.includes(freq)) {
            setHeard(heard.filter(f => f !== freq));
        } else {
            setHeard([...heard, freq]);
        }
    };

    const frequencies = [
        { freq: 8000, label: '8 kHz', age: 'Everyone' },
        { freq: 12000, label: '12 kHz', age: '< 50 yrs' },
        { freq: 15000, label: '15 kHz', age: '< 40 yrs' },
        { freq: 16000, label: '16 kHz', age: '< 30 yrs' },
        { freq: 17400, label: '17.4 kHz', age: '< 24 yrs' },
        { freq: 19000, label: '19 kHz', age: '< 20 yrs' },
    ];

    if (!audioContext) {
        return <TestIntro 
            title="Hearing Frequency Check"
            instructions={
                <>
                    <p className="mb-4">This test plays high-frequency sounds to estimate the "age" of your ears. High-frequency hearing naturally declines with age.</p>
                    <div className="flex items-center gap-2 text-amber-600 bg-amber-50 dark:bg-amber-900/20 p-3 rounded-lg text-xs text-left">
                        <Volume2 size={20} className="shrink-0" />
                        <span><strong>Important:</strong> Use headphones. Set volume to 50%. Do not turn it up if you can't hear a sound.</span>
                    </div>
                </>
            }
            onStart={() => {
                 const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
                 setAudioContext(ctx);
            }}
            onBack={onBack}
        />
    }

    return (
        <div className="flex flex-col h-full animate-in slide-in-from-right duration-300">
             <div className="flex justify-between items-center mb-6">
                <button onClick={onBack} className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">&larr; Exit</button>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sensory</div>
             </div>

             <div className="space-y-3">
                 {frequencies.map((item) => (
                     <div key={item.freq} className="flex items-center gap-3 p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm">
                         <button 
                            onClick={() => playTone(item.freq)}
                            disabled={playingFreq !== null}
                            className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-all ${playingFreq === item.freq ? 'bg-primary text-white scale-110 shadow-lg' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-primary/20 hover:text-primary'}`}
                         >
                             {playingFreq === item.freq ? <Volume2 size={20} className="animate-pulse" /> : <Play size={20} className="ml-0.5" />}
                         </button>
                         <div className="flex-1">
                             <div className="font-bold text-slate-800 dark:text-white">{item.label}</div>
                             <div className="text-xs text-slate-500 dark:text-slate-400">Typically heard by {item.age}</div>
                         </div>
                         <button 
                            onClick={() => toggleHeard(item.freq)}
                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${heard.includes(item.freq) ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-slate-50 text-slate-400 dark:bg-slate-800 dark:text-slate-500'}`}
                         >
                             {heard.includes(item.freq) ? 'I hear it' : 'Can\'t hear'}
                         </button>
                     </div>
                 ))}
             </div>
             <p className="mt-6 text-center text-xs text-slate-400 max-w-xs mx-auto">
                 Note: Phone speakers may not reproduce frequencies above 16kHz accurately. Results are for entertainment only.
             </p>
        </div>
    );
};

const TappingTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [status, setStatus] = useState<'intro' | 'active' | 'finished'>('intro');
    const [taps, setTaps] = useState(0);
    const [timeLeft, setTimeLeft] = useState(10);

    useEffect(() => {
        if (status === 'active' && timeLeft > 0) {
            const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
            return () => clearInterval(timer);
        } else if (timeLeft === 0) {
            setStatus('finished');
        }
    }, [status, timeLeft]);

    const handleTap = () => {
        setTaps(t => t + 1);
        // Vibrate on mobile for feedback
        if (navigator.vibrate) navigator.vibrate(10);
    };

    if (status === 'intro') {
        return <TestIntro 
            title="Speed Tap Challenge"
            instructions="How fast are your fingers? Tap the button as many times as possible in 10 seconds. This tests your fine motor speed and CNS fatigue."
            onStart={() => { setTaps(0); setTimeLeft(10); setStatus('active'); }}
            onBack={onBack}
        />
    }

    if (status === 'finished') {
         return (
            <div className="flex flex-col h-full items-center justify-center text-center animate-in zoom-in duration-300">
                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Time's Up!</h2>
                <div className="text-6xl font-black text-primary my-6">{taps}</div>
                <p className="text-xl text-slate-600 dark:text-slate-300 font-medium">{(taps / 10).toFixed(1)} taps / sec</p>
                
                <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-sm max-w-xs">
                     <div className="flex justify-between mb-1"><span>&lt; 40</span> <span className="text-slate-400">Slow</span></div>
                     <div className="flex justify-between mb-1"><span>40 - 60</span> <span className="text-primary font-bold">Average</span></div>
                     <div className="flex justify-between"><span>&gt; 65</span> <span className="text-amber-500 font-bold">Fast!</span></div>
                </div>

                <button onClick={() => { setTaps(0); setTimeLeft(10); setStatus('active'); }} className="mt-8 px-8 py-3 bg-slate-800 dark:bg-slate-700 text-white rounded-xl font-bold shadow-lg">Try Again</button>
                <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
            </div>
         )
    }

    return (
        <div className="flex flex-col h-full items-center justify-center select-none">
            <div className="text-6xl font-mono font-bold text-slate-800 dark:text-white mb-8">{timeLeft}</div>
            
            <button
                onPointerDown={handleTap}
                className="w-64 h-64 rounded-full bg-orange-500 hover:bg-orange-400 active:scale-95 active:bg-orange-600 transition-all shadow-[0_10px_0_rgb(194,65,12)] active:shadow-none active:translate-y-[10px] flex items-center justify-center"
            >
                <div className="text-center text-white">
                    <MousePointerClick size={48} className="mx-auto mb-2 opacity-80" />
                    <span className="text-2xl font-bold uppercase tracking-wider">Tap!</span>
                </div>
            </button>
            
            <div className="mt-12 text-2xl font-bold text-slate-400">Score: {taps}</div>
        </div>
    );
};

const StroopTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [gameState, setGameState] = useState<'intro' | 'playing' | 'finished'>('intro');
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [currentWord, setCurrentWord] = useState<{text: string, colorClass: string, colorName: string}>({text:'', colorClass:'', colorName:''});
    const [options, setOptions] = useState<string[]>([]);

    const colors = [
        { name: 'Red', class: 'text-red-500' },
        { name: 'Blue', class: 'text-blue-500' },
        { name: 'Green', class: 'text-green-500' },
        { name: 'Yellow', class: 'text-yellow-500' },
        { name: 'Purple', class: 'text-purple-500' },
    ];

    useEffect(() => {
        if (gameState === 'playing' && timeLeft > 0) {
            const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
            return () => clearInterval(timer);
        } else if (timeLeft === 0) {
            setGameState('finished');
        }
    }, [gameState, timeLeft]);

    const nextRound = () => {
        // Pick a random word text
        const textObj = colors[Math.floor(Math.random() * colors.length)];
        // Pick a random color for the text (try to make it different often)
        let colorObj = colors[Math.floor(Math.random() * colors.length)];
        
        setCurrentWord({
            text: textObj.name,
            colorClass: colorObj.class,
            colorName: colorObj.name // The correct answer
        });

        // Generate options: Correct answer + 1 random wrong answer
        const wrong = colors.filter(c => c.name !== colorObj.name);
        const wrongOption = wrong[Math.floor(Math.random() * wrong.length)].name;
        
        const opts = Math.random() > 0.5 ? [colorObj.name, wrongOption] : [wrongOption, colorObj.name];
        setOptions(opts);
    };

    const handleAnswer = (answer: string) => {
        if (answer === currentWord.colorName) {
            setScore(s => s + 1);
            nextRound();
        } else {
            // Penalty or just next? Let's just next but maybe flash red?
            // For simplicity, just next. Score reflects speed/accuracy.
            nextRound();
        }
    };

    if (gameState === 'intro') {
        return <TestIntro 
            title="Stroop Effect Challenge"
            instructions={
                <>
                    <p>This is a brain teaser. A word will appear in a specific color.</p>
                    <p className="my-4 font-bold text-lg">You must select the <span className="text-red-500">COLOR</span> of the text, NOT what the word says.</p>
                    <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg text-sm">
                        Example: If you see the word <strong className="text-blue-500">"RED"</strong> (written in blue), you should tap <strong>Blue</strong>.
                    </div>
                </>
            }
            onStart={() => { setScore(0); setTimeLeft(30); setGameState('playing'); nextRound(); }}
            onBack={onBack}
        />
    }

    if (gameState === 'finished') {
        return (
           <div className="flex flex-col h-full items-center justify-center text-center animate-in zoom-in duration-300">
               <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Brain Fried?</h2>
               <div className="text-6xl font-black text-primary my-6">{score}</div>
               <p className="text-slate-500 dark:text-slate-400 font-medium">Correct Answers in 30s</p>
               <button onClick={() => { setScore(0); setTimeLeft(30); setGameState('playing'); nextRound(); }} className="mt-8 px-8 py-3 bg-slate-800 dark:bg-slate-700 text-white rounded-xl font-bold shadow-lg">Try Again</button>
               <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
           </div>
        )
   }

    return (
        <div className="flex flex-col h-full items-center justify-center max-w-xs mx-auto">
             <div className="w-full flex justify-between mb-12 font-bold text-slate-400">
                 <span>Time: {timeLeft}s</span>
                 <span>Score: {score}</span>
             </div>

             <div className="flex-1 flex items-center justify-center w-full mb-12">
                 <h1 className={`text-6xl font-black tracking-wider ${currentWord.colorClass} drop-shadow-sm transition-all duration-300 transform scale-100`}>
                     {currentWord.text.toUpperCase()}
                 </h1>
             </div>

             <div className="grid grid-cols-2 gap-4 w-full">
                 {options.map((opt) => (
                     <button
                        key={opt}
                        onPointerDown={() => handleAnswer(opt)} // PointerDown for faster reaction feel
                        className="py-6 rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 shadow-sm text-xl font-bold text-slate-800 dark:text-white hover:border-primary active:bg-primary active:text-white active:scale-95 transition-all"
                     >
                         {opt}
                     </button>
                 ))}
             </div>
        </div>
    );
};

const FluorideCheck: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [step, setStep] = useState<'intro' | 'assess' | 'result'>('intro');
    const [selection, setSelection] = useState<number | null>(null);

    const observations = [
        { id: 1, text: "Teeth are smooth, glossy, and a uniform creamy-white color." },
        { id: 2, text: "A few white specks, spots, or faint frosty white lines." },
        { id: 3, text: "Cloudy, opaque, paper-white areas covering less than 50% of the tooth surface." },
        { id: 4, text: "White chalky areas covering ALL surfaces, or brown staining/pitting." }
    ];

    const results = {
        1: { title: "Normal / Healthy", desc: "Your teeth show no visible signs of dental fluorosis. This suggests you had appropriate fluoride exposure during tooth development.", color: "text-green-600 dark:text-green-400" },
        2: { title: "Questionable to Very Mild", desc: "You may have very mild fluorosis. This is common and usually only a cosmetic concern. It indicates slight over-exposure during childhood.", color: "text-blue-600 dark:text-blue-400" },
        3: { title: "Mild to Moderate Fluorosis", desc: "This indicates over-exposure to fluoride during childhood development. While teeth are resistant to decay, the appearance is affected. Avoid whitening treatments without consulting a dentist.", color: "text-amber-600 dark:text-amber-400" },
        4: { title: "Severe Fluorosis", desc: "Significant over-exposure occurred during development. Enamel may be brittle and prone to fracture. Please consult a dentist for management options.", color: "text-red-600 dark:text-red-400" }
    };

    if (step === 'intro') {
        return <TestIntro 
            title="Fluoride Exposure Check"
            instructions={
                <div className="text-left space-y-4">
                    <p>This self-check looks for signs of <strong>Dental Fluorosis</strong>, a condition caused by over-exposure to fluoride during the years teeth are developing (ages 0-8).</p>
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-xs text-blue-800 dark:text-blue-300">
                        <strong>Preparation:</strong>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                            <li>Find a well-lit room and a mirror.</li>
                            <li>Clean your teeth to remove plaque.</li>
                            <li>Dry your upper front teeth with a tissue for best visibility.</li>
                        </ul>
                    </div>
                </div>
            }
            onStart={() => setStep('assess')}
            onBack={onBack}
        />
    }

    if (step === 'result' && selection) {
        const result = results[selection as keyof typeof results];
        return (
            <div className="flex flex-col h-full items-center justify-center animate-in zoom-in-95 duration-300 p-4">
                 <div className="text-center mb-8">
                     <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Assessment Result</h2>
                     <div className={`text-xl font-bold mb-4 ${result.color}`}>{result.title}</div>
                     <p className="text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm">{result.desc}</p>
                 </div>

                 <div className="w-full max-w-sm bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 mb-6">
                    <h4 className="font-bold text-slate-700 dark:text-slate-200 text-sm mb-2 flex items-center gap-2"><AlertTriangle size={14}/> About Under-Exposure</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        Unlike over-exposure, <strong>under-exposure</strong> to fluoride isn't visible as spots. Instead, it leads to a higher risk of cavities. 
                        If your drinking water is not fluoridated and you don't use fluoride toothpaste, you may be at risk for tooth decay.
                    </p>
                 </div>

                 <div className="flex flex-col gap-3 w-full max-w-xs">
                    <button onClick={() => { setSelection(null); setStep('assess'); }} className="px-6 py-3 bg-slate-800 dark:bg-slate-700 text-white rounded-xl font-medium shadow-sm">Check Again</button>
                    <button onClick={onBack} className="text-slate-400 py-2">Exit</button>
                 </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col h-full animate-in slide-in-from-right duration-300">
             <button onClick={onBack} className="self-start text-sm text-slate-500 dark:text-slate-400 mb-6 flex items-center gap-1">&larr; Cancel</button>
             
             <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2 text-center">What do you see?</h2>
             <p className="text-slate-500 dark:text-slate-400 text-center text-sm mb-8">Inspect your upper front teeth and select the closest match.</p>

             <div className="space-y-3">
                 {observations.map((obs) => (
                     <button
                        key={obs.id}
                        onClick={() => { setSelection(obs.id); setStep('result'); }}
                        className="w-full text-left p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-primary hover:bg-slate-50 dark:hover:bg-slate-800 transition-all active:scale-[0.98] shadow-sm flex items-start gap-3"
                     >
                        <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-500 mt-0.5 border border-slate-200 dark:border-slate-700">
                            {obs.id}
                        </div>
                        <span className="text-sm text-slate-700 dark:text-slate-300 leading-snug">{obs.text}</span>
                     </button>
                 ))}
             </div>
        </div>
    );
};

const VisualFieldTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [gameState, setGameState] = useState<'intro' | 'playing' | 'finished'>('intro');
    const [score, setScore] = useState(0);
    const [dotPosition, setDotPosition] = useState<{top: string, left: string} | null>(null);
    const [dotVisible, setDotVisible] = useState(false);
    const [round, setRound] = useState(0);
    const MAX_ROUNDS = 12;

    const startGame = () => {
        setScore(0);
        setRound(0);
        setGameState('playing');
        scheduleNextDot();
    };

    const scheduleNextDot = () => {
        setDotVisible(false);
        setTimeout(() => {
            // Random position away from center (center is 50%, 50%)
            // Avoid 30-70% range in both axis to ensure peripheral
            let top = Math.random() * 100;
            let left = Math.random() * 100;
            
            // Simple logic to push to periphery if in center
            if (top > 30 && top < 70) top = top < 50 ? 20 : 80;
            if (left > 30 && left < 70) left = left < 50 ? 20 : 80;

            setDotPosition({ top: `${top}%`, left: `${left}%` });
            setDotVisible(true);
            
            // Auto-hide after 1s if not clicked (missed)
            setTimeout(() => {
                setDotVisible(false);
                setRound(r => {
                    const next = r + 1;
                    if (next >= MAX_ROUNDS) {
                        setGameState('finished');
                        return next;
                    }
                    scheduleNextDot();
                    return next;
                });
            }, 1000 + Math.random() * 500); 

        }, 1000 + Math.random() * 1000);
    };

    const handleUserClick = () => {
        if (dotVisible) {
            setScore(s => s + 1);
            setDotVisible(false); // Immediate feedback
        }
    };

    if (gameState === 'intro') {
        return <TestIntro 
            title="Visual Field Screening" 
            instructions="Focus on the central RED CROSS. Do not move your eyes. When you see a white dot flash in your peripheral vision, tap the button at the bottom immediately."
            onStart={startGame}
            onBack={onBack}
        />;
    }

    if (gameState === 'finished') {
        return (
            <div className="flex flex-col h-full items-center justify-center text-center animate-in zoom-in duration-300">
                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Test Complete</h2>
                <div className="text-5xl font-mono font-bold text-primary my-6">{score}/{MAX_ROUNDS}</div>
                <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-xs">
                    You spotted {score} out of {MAX_ROUNDS} dots. A low score might indicate peripheral vision loss.
                </p>
                <button onClick={startGame} className="px-8 py-3 bg-slate-800 dark:bg-slate-700 text-white rounded-xl font-bold shadow-lg">Try Again</button>
                <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
            </div>
        )
    }

    return (
        <div className="flex flex-col h-full bg-black rounded-2xl overflow-hidden relative touch-none select-none">
             {/* Central Fixation Point */}
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-8 h-1 bg-red-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                <div className="w-1 h-8 bg-red-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
             </div>

             {/* The Dot */}
             {dotVisible && dotPosition && (
                 <div 
                    className="absolute w-3 h-3 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                    style={{ top: dotPosition.top, left: dotPosition.left, transition: 'opacity 0.2s' }}
                 />
             )}

             {/* Reaction Button Area (Bottom) */}
             <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                 <button 
                    onPointerDown={handleUserClick}
                    className="w-full bg-slate-800/50 border border-slate-600 text-white font-bold py-6 rounded-2xl active:bg-green-500/50 active:border-green-400 transition-colors uppercase tracking-widest"
                 >
                     Tap when you see a dot
                 </button>
             </div>
             
             <div className="absolute top-4 left-4 text-white/30 text-xs">
                 Round: {round + 1}/{MAX_ROUNDS}
             </div>
             <button onClick={onBack} className="absolute top-4 right-4 text-white/50 text-xs border border-white/20 px-2 py-1 rounded">Exit</button>
        </div>
    );
};

const ReactionTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [gameState, setGameState] = useState<'intro' | 'waiting' | 'ready' | 'go' | 'finished' | 'early'>('intro');
  const [message, setMessage] = useState("Tap to start");
  const [result, setResult] = useState<number | null>(null);
  
  const startTimeRef = useRef<number>(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = () => {
    if (gameState === 'intro') return; // Handled by intro screen

    if (gameState === 'waiting' || gameState === 'finished' || gameState === 'early') {
      setGameState('ready');
      setMessage("Wait for green...");
      setResult(null);
      
      const randomDelay = Math.floor(Math.random() * 2000) + 1500;
      timeoutRef.current = setTimeout(() => {
        setGameState('go');
        setMessage("CLICK!");
        startTimeRef.current = Date.now();
      }, randomDelay);
    } else if (gameState === 'ready') {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setGameState('early');
      setMessage("Too soon!");
    } else if (gameState === 'go') {
      const endTime = Date.now();
      const reactionTime = endTime - startTimeRef.current;
      setResult(reactionTime);
      setGameState('finished');
      setMessage(`${reactionTime} ms`);
    }
  };

  useEffect(() => {
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, []);

  if (gameState === 'intro') {
      return <TestIntro 
        title="Reaction Time" 
        instructions="Wait for the screen to turn GREEN, then tap as fast as possible. If you tap before it turns green, you fail."
        onStart={() => { setGameState('waiting'); handleClick(); }}
        onBack={onBack}
      />
  }

  let bgColor = "bg-slate-800 dark:bg-slate-900";
  if (gameState === 'ready') bgColor = "bg-red-500";
  if (gameState === 'go') bgColor = "bg-green-500";
  if (gameState === 'early') bgColor = "bg-amber-500";

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
        <button onClick={onBack} className="self-start text-sm text-slate-500 dark:text-slate-400 mb-4 flex items-center">
             &larr; Exit
        </button>
        <div 
            onClick={handleClick}
            className={`flex-1 w-full rounded-2xl flex flex-col items-center justify-center p-8 cursor-pointer shadow-inner transition-colors duration-100 ${bgColor}`}
        >
            {gameState === 'waiting' && <Zap className="text-white/50 mb-4 w-16 h-16" />}
            {gameState === 'ready' && <div className="text-white font-bold text-6xl">...</div>}
            {gameState === 'go' && <Timer className="text-white mb-4 w-16 h-16 animate-bounce" />}
            
            <h2 className="text-white text-3xl font-bold text-center select-none">{message}</h2>
            {gameState === 'finished' && <p className="text-white/80 mt-2">Tap to try again</p>}
            {gameState === 'early' && <p className="text-white/80 mt-2">Tap to try again</p>}
        </div>
    </div>
  );
};

const MemoryTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [sequence, setSequence] = useState<number[]>([]);
    const [userSequence, setUserSequence] = useState<number[]>([]);
    const [level, setLevel] = useState(0);
    const [status, setStatus] = useState<'intro' | 'showing' | 'input' | 'gameover'>('intro');
    const [activePad, setActivePad] = useState<number | null>(null);

    const pads = [0, 1, 2, 3];
    const colors = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500'];
    const activeColors = ['bg-red-300', 'bg-blue-300', 'bg-green-300', 'bg-yellow-300'];

    useEffect(() => {
        if (status === 'showing') {
            let i = 0;
            const interval = setInterval(() => {
                if (i >= sequence.length) {
                    clearInterval(interval);
                    setActivePad(null);
                    setStatus('input');
                    return;
                }
                
                setActivePad(sequence[i]);
                setTimeout(() => setActivePad(null), 500); 
                i++;
            }, 800);
            return () => clearInterval(interval);
        }
    }, [status, sequence]);

    const startGame = () => {
        setSequence([Math.floor(Math.random() * 4)]);
        setUserSequence([]);
        setLevel(1);
        setStatus('showing');
    };

    const handlePadClick = (index: number) => {
        if (status !== 'input') return;

        setActivePad(index);
        setTimeout(() => setActivePad(null), 200);

        const nextUserSequence = [...userSequence, index];
        setUserSequence(nextUserSequence);

        if (nextUserSequence[nextUserSequence.length - 1] !== sequence[nextUserSequence.length - 1]) {
            setStatus('gameover');
            return;
        }

        if (nextUserSequence.length === sequence.length) {
            setTimeout(() => {
                setSequence([...sequence, Math.floor(Math.random() * 4)]);
                setUserSequence([]);
                setLevel(l => l + 1);
                setStatus('showing');
            }, 1000);
        }
    };

    if (status === 'intro') {
        return <TestIntro 
            title="Sequence Memory"
            instructions="Watch the pattern of lights and repeat it exactly. The sequence gets one step longer each round."
            onStart={startGame}
            onBack={onBack}
        />
    }

    return (
        <div className="flex flex-col h-full items-center">
             <button onClick={onBack} className="self-start text-sm text-slate-500 dark:text-slate-400 mb-4">&larr; Exit</button>
            
            <div className="flex-1 flex flex-col items-center justify-center w-full max-w-xs">
                <div className="mb-8 text-center">
                    {status === 'gameover' ? (
                        <div className="text-red-500 animate-in zoom-in duration-300">
                            <h2 className="text-3xl font-bold mb-2">Game Over</h2>
                            <p className="text-lg text-slate-600 dark:text-slate-300">Level reached: {level}</p>
                            <button onClick={startGame} className="mt-6 px-6 py-2 bg-slate-800 dark:bg-slate-700 text-white rounded-full flex items-center gap-2 mx-auto shadow-lg"><RotateCcw size={16} /> Try Again</button>
                        </div>
                    ) : (
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Level {level}</h2>
                    )}
                    {status === 'showing' && <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 animate-pulse">Watch sequence...</p>}
                    {status === 'input' && <p className="text-primary text-sm mt-2">Your turn!</p>}
                </div>

                <div className="grid grid-cols-2 gap-4 w-full aspect-square">
                    {pads.map((pad) => (
                        <button
                            key={pad}
                            className={`rounded-2xl transition-all duration-150 transform active:scale-95 shadow-md ${
                                activePad === pad ? activeColors[pad] : colors[pad]
                            } ${status !== 'input' ? 'cursor-default' : 'cursor-pointer'}`}
                            onClick={() => handlePadClick(pad)}
                            disabled={status !== 'input'}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

const ColorShadeTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [gameState, setGameState] = useState<'intro' | 'playing' | 'gameover'>('intro');
    const [score, setScore] = useState(0);
    const [gridSize, setGridSize] = useState(2);
    const [differentIndex, setDifferentIndex] = useState(0);
    const [baseColor, setBaseColor] = useState({h:0, s:80, l:50});

    const startGame = () => {
        setScore(0);
        setGridSize(2);
        generateLevel(2);
        setGameState('playing');
    };

    const generateLevel = (size: number) => {
        const h = Math.floor(Math.random() * 360);
        setBaseColor({h, s: 80, l: 50});
        setDifferentIndex(Math.floor(Math.random() * (size * size)));
    };

    const handleTileClick = (index: number) => {
        if (index === differentIndex) {
            const newScore = score + 1;
            setScore(newScore);
            const newSize = newScore > 2 ? (newScore > 5 ? (newScore > 10 ? 5 : 4) : 3) : 2;
            setGridSize(newSize);
            generateLevel(newSize);
        } else {
            setGameState('gameover');
        }
    };

    if (gameState === 'intro') {
        return <TestIntro 
            title="Color Challenge" 
            instructions="Tap the tile that is a slightly different shade of color than the rest. It gets harder as you go!"
            onStart={startGame}
            onBack={onBack}
        />;
    }

    if (gameState === 'gameover') {
         return (
            <div className="flex flex-col h-full items-center justify-center text-center">
                 <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Game Over</h2>
                 <p className="text-xl text-slate-600 dark:text-slate-300">Score: {score}</p>
                 <button onClick={startGame} className="mt-8 px-8 py-3 bg-primary text-white rounded-xl font-bold shadow-lg">Try Again</button>
                 <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
            </div>
         )
    }

    // Calculate lightness diff based on score (gets smaller)
    const diff = Math.max(5, 30 - score * 2); 
    const correctColor = `hsl(${baseColor.h}, ${baseColor.s}%, ${baseColor.l + diff}%)`;
    const normalColor = `hsl(${baseColor.h}, ${baseColor.s}%, ${baseColor.l}%)`;

    return (
        <div className="flex flex-col h-full items-center">
             <div className="w-full flex justify-between items-center mb-6">
                <button onClick={onBack} className="text-sm text-slate-500 dark:text-slate-400">&larr; Exit</button>
                <div className="text-xl font-bold text-slate-800 dark:text-white">Score: {score}</div>
             </div>
             
             <div className="flex-1 flex items-center justify-center w-full">
                <div className="grid gap-2 w-full max-w-sm aspect-square" style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}>
                    {Array.from({ length: gridSize * gridSize }).map((_, i) => (
                        <button
                            key={i}
                            onClick={() => handleTileClick(i)}
                            className="rounded-lg shadow-sm transition-transform active:scale-95"
                            style={{ backgroundColor: i === differentIndex ? correctColor : normalColor }}
                        />
                    ))}
                </div>
             </div>
        </div>
    );
};

const FocusGridTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [gameState, setGameState] = useState<'intro' | 'playing' | 'finished'>('intro');
    const [grid, setGrid] = useState<number[]>([]);
    const [nextNum, setNextNum] = useState(1);
    const [startTime, setStartTime] = useState(0);
    const [finalTime, setFinalTime] = useState(0);

    // Timer effect
    const [currentTime, setCurrentTime] = useState(0);
    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;
        if (gameState === 'playing') {
            interval = setInterval(() => {
                setCurrentTime((Date.now() - startTime) / 1000);
            }, 100);
        }
        return () => clearInterval(interval);
    }, [gameState, startTime]);

    const startGame = () => {
        const numbers = Array.from({length: 25}, (_, i) => i + 1);
        // Shuffle
        for (let i = numbers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
        }
        setGrid(numbers);
        setNextNum(1);
        setStartTime(Date.now());
        setGameState('playing');
    };

    const handleCellClick = (num: number) => {
        if (num === nextNum) {
            if (num === 25) {
                setFinalTime((Date.now() - startTime) / 1000);
                setGameState('finished');
            } else {
                setNextNum(n => n + 1);
            }
        }
    };

    if (gameState === 'intro') {
        return <TestIntro 
            title="Focus Grid" 
            instructions="Find and tap the numbers from 1 to 25 in ascending order as fast as possible. This tests your peripheral vision and attention span."
            onStart={startGame}
            onBack={onBack}
        />;
    }

    if (gameState === 'finished') {
        return (
           <div className="flex flex-col h-full items-center justify-center text-center animate-in zoom-in duration-300">
                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Well Done!</h2>
                <div className="text-5xl font-mono font-bold text-primary my-6">{finalTime.toFixed(1)}s</div>
                <p className="text-slate-500 dark:text-slate-400 mb-8">Average is 25-30 seconds</p>
                <button onClick={startGame} className="px-8 py-3 bg-slate-800 dark:bg-slate-700 text-white rounded-xl font-bold shadow-lg">Try Again</button>
                <button onClick={onBack} className="mt-4 text-slate-400">Exit</button>
           </div>
        )
    }

    return (
        <div className="flex flex-col h-full items-center">
             <div className="w-full flex justify-between items-center mb-6">
                <button onClick={onBack} className="text-sm text-slate-500 dark:text-slate-400">&larr; Exit</button>
                <div className="flex flex-col items-end">
                    <span className="text-xs text-slate-400">Next</span>
                    <span className="text-xl font-bold text-primary">{nextNum}</span>
                </div>
             </div>
             
             <div className="text-3xl font-mono font-bold text-slate-700 dark:text-slate-200 mb-6">{currentTime.toFixed(1)}s</div>

             <div className="grid grid-cols-5 gap-2 w-full max-w-sm aspect-square">
                {grid.map((num) => (
                    <button
                        key={num}
                        onClick={() => handleCellClick(num)}
                        className={`rounded-lg flex items-center justify-center text-lg font-bold shadow-sm transition-all active:scale-95 ${
                            num < nextNum ? 'bg-slate-100 dark:bg-slate-800 text-slate-300 dark:text-slate-600' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white hover:border-primary'
                        }`}
                        disabled={num < nextNum}
                    >
                        {num}
                    </button>
                ))}
             </div>
        </div>
    );
};

const BreathHoldTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [gameState, setGameState] = useState<'intro' | 'holding' | 'result'>('intro');
    const [time, setTime] = useState(0);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const startHold = () => {
        setGameState('holding');
        setTime(0);
        timerRef.current = setInterval(() => {
            setTime(t => t + 10); // +10ms
        }, 10);
    };

    const stopHold = () => {
        if (timerRef.current) clearInterval(timerRef.current);
        setGameState('result');
    };

    useEffect(() => {
        return () => { if(timerRef.current) clearInterval(timerRef.current); };
    }, []);

    const formatTime = (ms: number) => (ms / 1000).toFixed(2);

    if (gameState === 'intro') {
        return <TestIntro 
            title="Breath Hold Challenge" 
            instructions={
                <div className="space-y-4 text-left">
                    <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 rounded-lg">
                        <strong className="text-red-600 dark:text-red-400 block mb-1 flex items-center gap-2"><AlertTriangle size={14}/> Safety First</strong>
                        <ul className="list-disc list-inside space-y-1 text-xs text-red-700 dark:text-red-300">
                            <li>Perform only while sitting or lying down comfortably.</li>
                            <li>Never perform underwater or while driving.</li>
                            <li>Stop <strong>immediately</strong> if you feel dizzy or uncomfortable.</li>
                        </ul>
                    </div>

                    <div>
                        <strong className="block text-slate-700 dark:text-slate-200 mb-1">How to perform:</strong>
                        <ol className="list-decimal list-inside space-y-1 text-slate-600 dark:text-slate-400">
                            <li>Relax and take a few normal breaths.</li>
                            <li>Take one deep breath in.</li>
                            <li>Tap <strong>START</strong> and hold your breath.</li>
                            <li>Tap <strong>STOP</strong> as soon as you need to breathe.</li>
                        </ol>
                    </div>

                    <div>
                        <strong className="block text-slate-700 dark:text-slate-200 mb-1">What results mean:</strong>
                        <ul className="space-y-1 text-xs text-slate-500 dark:text-slate-400">
                            <li className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1"><span>&lt; 30s</span> <span className="text-slate-400">Below Average</span></li>
                            <li className="flex justify-between border-b border-slate-100 dark:border-slate-800 py-1"><span>30s - 60s</span> <span className="text-green-600 dark:text-green-400 font-medium">Healthy Adult</span></li>
                            <li className="flex justify-between pt-1"><span>&gt; 60s</span> <span className="text-blue-600 dark:text-blue-400 font-medium">Excellent / Athlete</span></li>
                        </ul>
                    </div>
                </div>
            }
            onStart={startHold}
            onBack={onBack}
        />;
    }

    return (
         <div className="flex flex-col h-full items-center justify-center">
             {gameState === 'holding' ? (
                 <div className="flex flex-col items-center w-full animate-in fade-in duration-300">
                     <div className="text-6xl font-mono font-bold text-slate-800 dark:text-white mb-12">{formatTime(time)}s</div>
                     <button 
                        onClick={stopHold}
                        className="w-48 h-48 rounded-full bg-red-500 text-white text-xl font-bold shadow-xl hover:bg-red-600 hover:scale-105 transition-all animate-pulse"
                     >
                        STOP
                     </button>
                     <p className="mt-8 text-slate-500 dark:text-slate-400 animate-pulse">Holding...</p>
                 </div>
             ) : (
                <div className="flex flex-col items-center w-full animate-in zoom-in duration-300">
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Time Recorded</h2>
                    <div className="text-6xl font-mono font-bold text-primary mb-8">{formatTime(time)}s</div>
                    <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl text-sm text-slate-500 dark:text-slate-400 mb-8 max-w-xs w-full text-center">
                        <div className="grid grid-cols-2 gap-y-2 text-left">
                           <span className="text-slate-400">Result:</span>
                           <span className={`font-bold text-right ${time < 30000 ? 'text-orange-500' : time < 60000 ? 'text-green-500' : 'text-blue-500'}`}>
                               {time < 30000 ? 'Below Average' : time < 60000 ? 'Healthy' : 'Excellent'}
                           </span>
                        </div>
                        <p className="mt-4 text-xs opacity-75 border-t border-slate-200 dark:border-slate-700 pt-2">
                            Consistent practice can improve lung capacity over time.
                        </p>
                    </div>
                    <button onClick={startHold} className="px-8 py-3 bg-slate-800 dark:bg-slate-700 text-white rounded-xl font-bold shadow-lg mb-4">Try Again</button>
                    <button onClick={onBack} className="text-slate-400">Exit</button>
                </div>
             )}
         </div>
    );
};