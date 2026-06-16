import { useState } from "react";
import { storage, Profile } from "../lib/storage";
import { ChevronRight } from "lucide-react";

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState<'welcome' | 'setup'>('welcome');
  const [name, setName] = useState("");
  const [target, setTarget] = useState(85);
  const [examMonth, setExamMonth] = useState("3");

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

  if (step === 'welcome') {
    return (
      <div style={{ minHeight: '100vh', background: '#09090B', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <style>{`
          @keyframes ob-float1 { 0%,100%{ transform:translate(0,0) scale(1); } 50%{ transform:translate(18px,-28px) scale(1.06); } }
          @keyframes ob-float2 { 0%,100%{ transform:translate(0,0) scale(1); } 50%{ transform:translate(-22px,20px) scale(0.94); } }
          @keyframes ob-float3 { 0%,100%{ transform:translate(0,0); } 33%{ transform:translate(20px,18px); } 66%{ transform:translate(-12px,-22px); } }
          @keyframes ob-glow { 0%,100%{ box-shadow:0 0 30px #6366F122,0 0 60px #8B5CF611; } 50%{ box-shadow:0 0 60px #6366F144,0 0 100px #8B5CF633; } }
          @keyframes ob-logo { 0%,100%{ filter:drop-shadow(0 0 8px #6366F166); } 50%{ filter:drop-shadow(0 0 22px #8B5CF6AA); } }
          @keyframes ob-fadein { from{opacity:0;transform:translateY(22px);} to{opacity:1;transform:translateY(0);} }
          @keyframes ob-fadein2 { from{opacity:0;transform:translateY(16px);} to{opacity:1;transform:translateY(0);} }
          @keyframes ob-fadein3 { from{opacity:0;transform:translateY(12px);} to{opacity:1;transform:translateY(0);} }
        `}</style>

        <div style={{ position: 'absolute', top: '5%', left: '8%', width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(#6366F122, transparent 70%)', animation: 'ob-float1 8s ease-in-out infinite', filter: 'blur(10px)' }} />
        <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: 250, height: 250, borderRadius: '50%', background: 'radial-gradient(#8B5CF618, transparent 70%)', animation: 'ob-float2 10s ease-in-out infinite', filter: 'blur(14px)' }} />
        <div style={{ position: 'absolute', top: '45%', right: '8%', width: 120, height: 120, borderRadius: '50%', background: 'radial-gradient(#A78BFA1A, transparent 70%)', animation: 'ob-float3 12s ease-in-out infinite', filter: 'blur(8px)' }} />
        <div style={{ position: 'absolute', bottom: '25%', left: '4%', width: 150, height: 150, borderRadius: '50%', background: 'radial-gradient(#6366F115, transparent 70%)', animation: 'ob-float1 14s ease-in-out infinite reverse', filter: 'blur(12px)' }} />

        <div style={{ textAlign: 'center', maxWidth: 320, zIndex: 1 }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(255,255,255,0.04)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 20,
            padding: '20px 32px',
            marginBottom: 28,
            animation: 'ob-glow 3.5s ease-in-out infinite, ob-fadein 0.7s ease both',
          }}>
            <span style={{
              fontSize: 64,
              fontWeight: 900,
              letterSpacing: '-0.05em',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              background: 'linear-gradient(135deg, #6366F1, #A78BFA, #8B5CF6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'ob-logo 3.5s ease-in-out infinite',
              lineHeight: 1,
            }}>
              ix:x
            </span>
          </div>

          <div style={{ animation: 'ob-fadein2 0.7s ease 0.15s both' }}>
            <h1 style={{ fontSize: 26, fontWeight: 800, color: '#FAFAFA', marginBottom: 10, letterSpacing: '-0.02em', lineHeight: 1.3 }}>
              Welcome to ix:x
            </h1>
            <p style={{ fontSize: 14, color: '#A1A1AA', lineHeight: 1.65, marginBottom: 8 }}>
              Maharashtra Board Class 10
            </p>
            <p style={{ fontSize: 13, color: '#71717A', lineHeight: 1.6, maxWidth: 260, margin: '0 auto 28px' }}>
              A little corner of the digital world that's completely yours. Built especially for you. ♥️
            </p>
          </div>

          <div style={{ animation: 'ob-fadein3 0.7s ease 0.3s both' }}>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 20, flexWrap: 'wrap' }}>
              {['📚 47+ Board Papers', '📊 Readiness Score', '🔥 Streaks'].map(tag => (
                <span key={tag} style={{ fontSize: 11, color: '#A78BFA', background: '#6366F114', border: '1px solid #6366F133', borderRadius: 20, padding: '4px 10px' }}>{tag}</span>
              ))}
            </div>
            <button
              onClick={() => setStep('setup')}
              style={{
                width: '100%',
                padding: '16px 24px',
                borderRadius: 16,
                fontSize: 16,
                fontWeight: 700,
                background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                boxShadow: '0 4px 20px #6366F144',
              }}
            >
              Get Started
              <ChevronRight style={{ width: 18, height: 18 }} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col p-6" style={{ background: 'var(--bg)' }}>
      <style>{`
        @keyframes setup-fadein { from{opacity:0;transform:translateY(20px);} to{opacity:1;transform:translateY(0);} }
      `}</style>
      <div className="flex-1 pt-8" style={{ animation: 'setup-fadein 0.5s ease both' }}>
        <div className="mb-4 font-black tracking-tighter" style={{ fontSize: 40, color: 'var(--accent)', letterSpacing: '-0.04em', fontFamily: 'system-ui, -apple-system, sans-serif' }}>ix:x</div>
        <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--text)' }}>Quick Setup</h1>
        <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>Tell us a bit about yourself to personalise your experience.</p>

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
