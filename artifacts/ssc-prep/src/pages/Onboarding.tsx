import { useState } from "react";
import { storage, Profile } from "../lib/storage";
import { ChevronRight } from "lucide-react";

const slides = [
  {
    icon: null,
    logoText: "ix:x",
    title: "Welcome to ix:x",
    subtitle: "Maharashtra Board Class 10",
    description: "A little corner of the digital world that's completely yours. Built especially for you. ♥️",
    color: "#6366F1",
  },
  {
    icon: "📚",
    logoText: null,
    title: "All Subjects. All Papers.",
    subtitle: "47 Board Papers + 10 Predicted",
    description: "Every Maharashtra SSC board paper from 2019–2025, plus freshly updated 2026 predicted papers for every subject.",
    color: "#10B981",
  },
  {
    icon: "📊",
    logoText: null,
    title: "Track Your Readiness",
    subtitle: "5-Factor Readiness Engine",
    description: "Know exactly where you stand. Get a predicted score range based on your actual practice data.",
    color: "#F59E0B",
  },
  {
    icon: "🔥",
    logoText: null,
    title: "Stay Consistent. Win.",
    subtitle: "Streaks, Achievements & Focus Mode",
    description: "Daily streaks, 10 achievements to unlock, and a Pomodoro Focus Mode so you study without distraction.",
    color: "#F43F5E",
  },
];

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [target, setTarget] = useState(85);
  const [examMonth, setExamMonth] = useState("3");

  const isLastSlide = step === slides.length;

  function handleFinish() {
    const examDate = new Date(2027, parseInt(examMonth) - 1, 1).toISOString().split('T')[0];
    const profile: Profile = {
      name: name || "Student",
      target,
      examDate,
      mediumOfStudy: "english",
      weakSubjects: [],
      createdAt: new Date().toISOString(),
    };
    storage.setProfile(profile);
    storage.setOnboarded();
    onComplete();
  }

  if (step < slides.length) {
    const slide = slides[step];
    return (
      <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          {slide.logoText ? (
            <div className="mb-6 flex flex-col items-center">
              <div
                className="font-black tracking-tighter mb-2"
                style={{
                  fontSize: 64,
                  lineHeight: 1,
                  color: slide.color,
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  letterSpacing: '-0.04em',
                }}
              >
                {slide.logoText}
              </div>
            </div>
          ) : (
            <div className="text-7xl mb-6">{slide.icon}</div>
          )}
          <div className="w-12 h-1 rounded-full mb-6" style={{ background: slide.color }} />
          <h1 className="text-2xl font-bold mb-2" style={{ color: 'var(--text)' }}>{slide.title}</h1>
          <p className="text-sm font-medium mb-4" style={{ color: slide.color }}>{slide.subtitle}</p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)', maxWidth: 280 }}>{slide.description}</p>
        </div>

        <div className="p-6 pb-10">
          <div className="flex justify-center gap-2 mb-6">
            {slides.map((_, i) => (
              <div key={i} className="rounded-full transition-all" style={{
                width: i === step ? 24 : 8,
                height: 8,
                background: i === step ? slide.color : 'var(--border)',
              }} />
            ))}
          </div>
          <button
            className="w-full py-4 rounded-2xl font-semibold text-base flex items-center justify-center gap-2"
            style={{ background: slide.color, color: '#fff' }}
            onClick={() => setStep(step + 1)}
          >
            {step === slides.length - 1 ? "Set Up My Profile" : "Next"}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col p-6" style={{ background: 'var(--bg)' }}>
      <div className="flex-1 pt-8">
        <div className="mb-4 font-black tracking-tighter" style={{ fontSize: 40, color: 'var(--accent)', letterSpacing: '-0.04em', fontFamily: 'system-ui, -apple-system, sans-serif' }}>ix:x</div>
        <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--text)' }}>Quick Setup</h1>
        <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>Tell us a bit about yourself to personalize your experience.</p>

        <div className="space-y-6">
          <div>
            <label className="text-sm font-medium mb-2 block" style={{ color: 'var(--text-muted)' }}>Your Name</label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Student"
              className="w-full px-4 py-3 rounded-xl text-sm outline-none"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)' }}
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block" style={{ color: 'var(--text-muted)' }}>Target Percentage</label>
            <div className="flex items-center gap-4">
              <input
                type="range" min={60} max={100} value={target}
                onChange={e => setTarget(parseInt(e.target.value))}
                className="flex-1 accent-[var(--accent)]"
              />
              <div className="text-lg font-bold w-16 text-center px-3 py-2 rounded-xl" style={{ background: 'var(--surface)', color: 'var(--accent)' }}>{target}%</div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block" style={{ color: 'var(--text-muted)' }}>Exam Month (2027)</label>
            <select
              value={examMonth}
              onChange={e => setExamMonth(e.target.value)}
              className="w-full px-4 py-3 rounded-xl text-sm outline-none"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)' }}
            >
              <option value="2">February 2027</option>
              <option value="3">March 2027</option>
              <option value="4">April 2027</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <button
          className="w-full py-4 rounded-2xl font-semibold text-base"
          style={{ background: 'var(--accent)', color: 'var(--accent-fg)' }}
          onClick={handleFinish}
        >
          Start Studying 🚀
        </button>
        <p className="text-center text-xs" style={{ color: 'var(--text-muted)' }}>
          Built with code, powered by love ♥️ — <span style={{ color: 'var(--accent)', fontWeight: 700 }}>ix:x</span>
        </p>
      </div>
    </div>
  );
}
