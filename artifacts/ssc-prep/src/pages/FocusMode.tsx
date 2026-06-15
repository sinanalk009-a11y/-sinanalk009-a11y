import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { Play, Pause, RotateCcw, X, Coffee, BookOpen, Target } from "lucide-react";
import { storage } from "../lib/storage";

type Phase = 'focus' | 'shortBreak' | 'longBreak';

const PHASES: Record<Phase, { label: string; duration: number; color: string; emoji: string }> = {
  focus: { label: 'Focus Time', duration: 25 * 60, color: 'var(--accent)', emoji: '🎯' },
  shortBreak: { label: 'Short Break', duration: 5 * 60, color: '#10B981', emoji: '☕' },
  longBreak: { label: 'Long Break', duration: 15 * 60, color: '#8B5CF6', emoji: '🌙' },
};

export default function FocusMode() {
  const [phase, setPhase] = useState<Phase>('focus');
  const [timeLeft, setTimeLeft] = useState(PHASES.focus.duration);
  const [running, setRunning] = useState(false);
  const [completedPomodoros, setCompletedPomodoros] = useState(0);
  const [sessionSubject, setSessionSubject] = useState("");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(intervalRef.current!);
            setRunning(false);
            if (phase === 'focus') {
              const newCount = completedPomodoros + 1;
              setCompletedPomodoros(newCount);
              // Auto advance
              if (newCount % 4 === 0) {
                setPhase('longBreak');
                setTimeLeft(PHASES.longBreak.duration);
              } else {
                setPhase('shortBreak');
                setTimeLeft(PHASES.shortBreak.duration);
              }
              // Notify
              if ('Notification' in window && Notification.permission === 'granted') {
                new Notification('Pomodoro Complete! 🎉', { body: 'Great work! Take a break.' });
              }
            } else {
              setPhase('focus');
              setTimeLeft(PHASES.focus.duration);
            }
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, phase, completedPomodoros]);

  function switchPhase(p: Phase) {
    setRunning(false);
    setPhase(p);
    setTimeLeft(PHASES[p].duration);
  }

  function reset() {
    setRunning(false);
    setTimeLeft(PHASES[phase].duration);
  }

  function requestNotificationPermission() {
    if ('Notification' in window) Notification.requestPermission();
  }

  const currentPhase = PHASES[phase];
  const totalTime = currentPhase.duration;
  const pct = ((totalTime - timeLeft) / totalTime) * 100;
  const mm = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const ss = (timeLeft % 60).toString().padStart(2, '0');
  const circumference = 2 * Math.PI * 120;

  const tips = [
    "Close all social media tabs before starting a session.",
    "Put your phone on Do Not Disturb mode.",
    "Keep water nearby — hydration improves focus.",
    "Write down your goal for this session before starting.",
    "Review the hardest chapter in your next focus session.",
    "Circle chapters covers in PYQ 3+ times — prioritize those.",
    "For Geometry, practice 1 theorem proof every day.",
    "For History, make a timeline card every session.",
  ];
  const tip = tips[completedPomodoros % tips.length];

  return (
    <div className="min-h-screen flex flex-col items-center" style={{ background: 'var(--bg)' }}>
      {/* Header */}
      <div className="w-full px-5 pt-10 pb-4 flex items-center justify-between">
        <Link href="/">
          <div className="w-9 h-9 flex items-center justify-center rounded-full" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
            <X className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
          </div>
        </Link>
        <h1 className="text-base font-semibold" style={{ color: 'var(--text)' }}>Focus Mode</h1>
        <div className="w-9 h-9 flex items-center justify-center rounded-full" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <span className="text-sm font-bold" style={{ color: 'var(--accent)' }}>{completedPomodoros}</span>
        </div>
      </div>

      {/* Phase selector */}
      <div className="flex gap-2 mb-8 px-4">
        {(Object.keys(PHASES) as Phase[]).map(p => (
          <button key={p} onClick={() => switchPhase(p)}
            className="flex-1 py-2 rounded-xl text-xs font-medium"
            style={{ background: phase === p ? 'var(--accent)' : 'var(--surface)', color: phase === p ? 'var(--accent-fg)' : 'var(--text-muted)', border: '1px solid var(--border)' }}>
            {p === 'focus' ? '🎯 Focus' : p === 'shortBreak' ? '☕ Break' : '🌙 Long'}
          </button>
        ))}
      </div>

      {/* Timer Circle */}
      <div className="relative flex items-center justify-center mb-8">
        <svg width="280" height="280" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="140" cy="140" r="120" fill="none" stroke="var(--border)" strokeWidth="10" />
          <circle cx="140" cy="140" r="120" fill="none" stroke={currentPhase.color} strokeWidth="10"
            strokeDasharray={circumference} strokeDashoffset={circumference - (pct / 100) * circumference}
            strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s linear' }} />
        </svg>
        <div className="absolute flex flex-col items-center">
          <div className="text-5xl mb-1">{currentPhase.emoji}</div>
          <div className="text-4xl font-black font-mono" style={{ color: 'var(--text)' }}>{mm}:{ss}</div>
          <div className="text-sm font-medium mt-1" style={{ color: 'var(--text-muted)' }}>{currentPhase.label}</div>
          {completedPomodoros > 0 && (
            <div className="flex gap-1 mt-2">
              {Array.from({ length: Math.min(completedPomodoros, 8) }).map((_, i) => (
                <div key={i} className="w-2 h-2 rounded-full" style={{ background: 'var(--accent)' }} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 mb-8">
        <button onClick={reset} className="w-12 h-12 flex items-center justify-center rounded-2xl" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <RotateCcw className="w-5 h-5" style={{ color: 'var(--text-muted)' }} />
        </button>
        <button onClick={() => { setRunning(!running); requestNotificationPermission(); }}
          className="w-20 h-20 flex items-center justify-center rounded-3xl shadow-lg"
          style={{ background: currentPhase.color }}>
          {running
            ? <Pause className="w-8 h-8" style={{ color: '#fff' }} />
            : <Play className="w-8 h-8" style={{ color: '#fff', marginLeft: 4 }} />
          }
        </button>
        <div className="w-12 h-12 flex items-center justify-center rounded-2xl" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <BookOpen className="w-5 h-5" style={{ color: 'var(--text-muted)' }} />
        </div>
      </div>

      {/* Subject for this session */}
      <div className="w-full px-6 mb-6">
        <div className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <p className="text-xs font-medium mb-2" style={{ color: 'var(--text-muted)' }}>What are you studying?</p>
          <input value={sessionSubject} onChange={e => setSessionSubject(e.target.value)}
            placeholder="e.g. Chapter 3 — Arithmetic Progression"
            className="w-full text-sm outline-none bg-transparent"
            style={{ color: 'var(--text)' }} />
        </div>
      </div>

      {/* Tip */}
      <div className="w-full px-6">
        <div className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <p className="text-xs font-semibold mb-1" style={{ color: 'var(--accent)' }}>💡 Focus Tip</p>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{tip}</p>
        </div>
      </div>

      {/* Pomodoro info */}
      <div className="w-full px-6 mt-4">
        <div className="rounded-xl p-3" style={{ background: 'var(--bg)' }}>
          <p className="text-[10px] text-center" style={{ color: 'var(--text-muted)' }}>
            🍅 25 min focus → 5 min break → 4 sessions → 15 min long break
          </p>
        </div>
      </div>
    </div>
  );
}
