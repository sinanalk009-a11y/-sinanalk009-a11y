import { useState } from "react";
import { storage, MistakeEntry } from "../lib/storage";
import { SUBJECTS } from "../data/syllabusData";
import { QUIZ_BANK } from "../data/quizBank";
import { CheckCircle2, XCircle, Trash2, BookOpen, ChevronRight, BarChart2, Target } from "lucide-react";

type TestMode = 'menu' | 'mistake-notebook' | 'best-of-5';

function getQuestionsForSubject(subject: string) {
  return QUIZ_BANK.filter(q => q.subject === subject).map(q => ({
    q: q.question,
    options: q.options,
    answer: q.answer,
    explanation: q.explanation,
  }));
}

const SUBJECT_KEYS = ['algebra', 'geometry', 'science1', 'science2', 'history', 'geography'];
const SUBJECT_LABELS: Record<string, string> = {
  algebra: 'Algebra',
  geometry: 'Geometry',
  science1: 'Science I',
  science2: 'Science II',
  history: 'History & Pol. Sci.',
  geography: 'Geography',
};
const SUBJECT_ICONS: Record<string, string> = {
  algebra: '📐',
  geometry: '📏',
  science1: '⚡',
  science2: '🌿',
  history: '🏛️',
  geography: '🌍',
};

export default function TestsTab() {
  const [mode, setMode] = useState<TestMode>('menu');
  const [quizSubject, setQuizSubject] = useState<string | null>(null);
  const [quizActive, setQuizActive] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [refreshMistakes, setRefreshMistakes] = useState(0);
  const [addingMistake, setAddingMistake] = useState(false);
  const [newMistake, setNewMistake] = useState({ subject: '', topic: '', question: '', myAnswer: '', correctAnswer: '' });
  const [best5Marks, setBest5Marks] = useState<Record<string, string>>({});

  const mistakes = storage.getMistakes();

  function startQuiz(subjectKey: string) {
    setQuizSubject(subjectKey);
    setQuizActive(true);
    setCurrentQ(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setCorrectCount(0);
    setQuizDone(false);
  }

  function handleAnswer(idx: number) {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    setShowExplanation(true);
    const qs = getQuestionsForSubject(quizSubject!);
    if (qs[currentQ].answer === idx) setCorrectCount(c => c + 1);
  }

  function nextQuestion() {
    const qs = getQuestionsForSubject(quizSubject!);
    if (currentQ + 1 >= qs.length) {
      setQuizDone(true);
      const finalCorrect = correctCount + (selectedAnswer === qs[currentQ]?.answer ? 1 : 0);
      const pct = Math.round((finalCorrect / qs.length) * 100);
      storage.addScore({ paperId: `quiz_${quizSubject}`, subject: quizSubject!, year: 'practice', score: pct, maxMarks: 100, takenAt: new Date().toISOString() });
    } else {
      setCurrentQ(c => c + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  }

  function addMistake() {
    const m: MistakeEntry = {
      id: Math.random().toString(36).slice(2),
      subject: newMistake.subject,
      topic: newMistake.topic,
      question: newMistake.question,
      myAnswer: newMistake.myAnswer,
      correctAnswer: newMistake.correctAnswer,
      addedAt: new Date().toISOString(),
      resolved: false,
    };
    storage.addMistake(m);
    setNewMistake({ subject: '', topic: '', question: '', myAnswer: '', correctAnswer: '' });
    setAddingMistake(false);
    setRefreshMistakes(r => r + 1);
  }

  function calculateBestOf5() {
    const values = SUBJECTS.map(s => parseFloat(best5Marks[s.key] || '0')).filter(v => !isNaN(v) && v >= 0 && v <= 100);
    if (values.length < 1) return null;
    const sorted = [...values].sort((a, b) => b - a);
    const best5 = sorted.slice(0, 5);
    const total = best5.reduce((a, b) => a + b, 0);
    const pct = (total / (best5.length * 100) * 100).toFixed(2);
    return { best5, total, pct, count: best5.length };
  }

  const b5result = calculateBestOf5();

  if (quizActive && quizSubject) {
    const qs = getQuestionsForSubject(quizSubject);
    if (quizDone) {
      const finalScore = Math.round((correctCount / qs.length) * 100);
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center" style={{ background: 'var(--bg)' }}>
          <div className="text-5xl mb-4">{finalScore >= 80 ? '🎉' : finalScore >= 60 ? '💪' : '📖'}</div>
          <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--text)' }}>{finalScore}%</h2>
          <p className="text-sm mb-1" style={{ color: 'var(--text-muted)' }}>{correctCount}/{qs.length} correct</p>
          <p className="text-sm mb-8" style={{ color: finalScore >= 80 ? '#10B981' : finalScore >= 60 ? '#F59E0B' : '#F43F5E' }}>
            {finalScore >= 80 ? 'Excellent!' : finalScore >= 60 ? 'Good work!' : 'Keep practicing!'}
          </p>
          <button onClick={() => { setQuizActive(false); setMode('menu'); }}
            className="px-8 py-3 rounded-2xl font-semibold" style={{ background: 'var(--accent)', color: 'var(--accent-fg)' }}>
            Back to Tests
          </button>
        </div>
      );
    }
    const q = qs[currentQ];
    return (
      <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
        <div className="px-5 pt-10 pb-4 flex items-center justify-between">
          <button onClick={() => setQuizActive(false)} className="text-sm" style={{ color: 'var(--text-muted)' }}>✕ Quit</button>
          <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Q {currentQ + 1}/{qs.length}</div>
          <div className="text-xs font-bold" style={{ color: '#10B981' }}>{correctCount} ✓</div>
        </div>
        <div className="px-5 mb-4">
          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
            <div className="h-full rounded-full" style={{ width: `${(currentQ / qs.length) * 100}%`, background: 'var(--accent)', transition: 'width 0.3s' }} />
          </div>
        </div>
        <div className="px-4">
          <div className="rounded-2xl p-5 mb-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
            <p className="text-sm font-medium leading-relaxed" style={{ color: 'var(--text)' }}>{q.q}</p>
          </div>
          <div className="space-y-2 mb-4">
            {q.options.map((opt, i) => {
              let bg = 'var(--surface)';
              let border = 'var(--border)';
              let color = 'var(--text)';
              if (selectedAnswer !== null) {
                if (i === q.answer) { bg = '#10B98122'; border = '#10B981'; color = '#10B981'; }
                else if (i === selectedAnswer && i !== q.answer) { bg = '#F43F5E22'; border = '#F43F5E'; color = '#F43F5E'; }
              }
              return (
                <button key={i} onClick={() => handleAnswer(i)} disabled={selectedAnswer !== null}
                  className="w-full p-4 rounded-2xl text-left flex items-center gap-3 transition-all"
                  style={{ background: bg, border: `1px solid ${border}`, color }}>
                  <span className="text-sm font-bold w-6 h-6 flex items-center justify-center rounded-lg flex-shrink-0" style={{ background: 'var(--border)' }}>
                    {['A','B','C','D'][i]}
                  </span>
                  <span className="text-sm">{opt}</span>
                  {selectedAnswer !== null && i === q.answer && <CheckCircle2 className="w-4 h-4 ml-auto" style={{ color: '#10B981' }} />}
                  {selectedAnswer !== null && i === selectedAnswer && i !== q.answer && <XCircle className="w-4 h-4 ml-auto" style={{ color: '#F43F5E' }} />}
                </button>
              );
            })}
          </div>
          {showExplanation && (
            <div className="rounded-2xl p-4 mb-4" style={{ background: '#6366F111', border: '1px solid #6366F133' }}>
              <p className="text-xs font-semibold mb-1" style={{ color: '#6366F1' }}>💡 Explanation</p>
              <p className="text-sm" style={{ color: 'var(--text)' }}>{q.explanation}</p>
            </div>
          )}
          {selectedAnswer !== null && (
            <button onClick={nextQuestion} className="w-full py-4 rounded-2xl font-semibold" style={{ background: 'var(--accent)', color: 'var(--accent-fg)' }}>
              {currentQ + 1 >= qs.length ? 'See Results' : 'Next Question →'}
            </button>
          )}
        </div>
      </div>
    );
  }

  if (mode === 'mistake-notebook') {
    const current = storage.getMistakes();
    return (
      <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
        <div className="px-5 pt-10 pb-4 flex items-center justify-between">
          <div>
            <button onClick={() => setMode('menu')} className="text-xs mb-1 block" style={{ color: 'var(--text-muted)' }}>← Tests</button>
            <h1 className="text-xl font-bold" style={{ color: 'var(--text)' }}>Mistake Notebook 📓</h1>
          </div>
          <button onClick={() => setAddingMistake(true)} className="px-3 py-2 rounded-xl text-xs font-medium" style={{ background: 'var(--accent)', color: 'var(--accent-fg)' }}>+ Add</button>
        </div>

        {addingMistake && (
          <div className="mx-4 mb-4 p-4 rounded-2xl" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
            <p className="text-sm font-semibold mb-3" style={{ color: 'var(--text)' }}>Add a Mistake</p>
            {[
              { key: 'subject', label: 'Subject' },
              { key: 'topic', label: 'Topic/Chapter' },
              { key: 'question', label: 'Question' },
              { key: 'myAnswer', label: 'My Wrong Answer' },
              { key: 'correctAnswer', label: 'Correct Answer' },
            ].map(({ key, label }) => (
              <div key={key} className="mb-2">
                <label className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</label>
                <input value={newMistake[key as keyof typeof newMistake]} onChange={e => setNewMistake(m => ({ ...m, [key]: e.target.value }))}
                  className="w-full mt-0.5 px-3 py-2 rounded-lg text-sm outline-none"
                  style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)' }} />
              </div>
            ))}
            <div className="flex gap-2 mt-3">
              <button onClick={addMistake} className="flex-1 py-2 rounded-lg text-xs font-medium" style={{ background: 'var(--accent)', color: 'var(--accent-fg)' }}>Save</button>
              <button onClick={() => setAddingMistake(false)} className="flex-1 py-2 rounded-lg text-xs font-medium" style={{ background: 'var(--border)', color: 'var(--text-muted)' }}>Cancel</button>
            </div>
          </div>
        )}

        <div className="px-4 space-y-3 pb-6">
          {current.length === 0 && (
            <div className="text-center py-12" style={{ color: 'var(--text-muted)' }}>
              <p className="text-3xl mb-2">📭</p>
              <p className="text-sm">No mistakes recorded yet.</p>
              <p className="text-xs mt-1">Add mistakes as you practice to review them later.</p>
            </div>
          )}
          {current.map(m => (
            <div key={m.id} className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: `1px solid ${m.resolved ? '#10B98133' : 'var(--border)'}` }}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>{m.subject}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-md" style={{ background: 'var(--border)', color: 'var(--text-muted)' }}>{m.topic}</span>
                    {m.resolved && <span className="text-[10px] px-1.5 py-0.5 rounded-md" style={{ background: '#10B98122', color: '#10B981' }}>✓ Resolved</span>}
                  </div>
                  <p className="text-sm mb-2" style={{ color: 'var(--text)' }}>{m.question}</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded-lg" style={{ background: '#F43F5E11', border: '1px solid #F43F5E33' }}>
                      <p style={{ color: '#F43F5E' }}>My Answer</p>
                      <p style={{ color: 'var(--text)' }}>{m.myAnswer}</p>
                    </div>
                    <div className="p-2 rounded-lg" style={{ background: '#10B98111', border: '1px solid #10B98133' }}>
                      <p style={{ color: '#10B981' }}>Correct</p>
                      <p style={{ color: 'var(--text)' }}>{m.correctAnswer}</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2 flex-shrink-0">
                  <button onClick={() => { storage.toggleMistakeResolved(m.id); setRefreshMistakes(r => r + 1); }}
                    className="p-2 rounded-lg" style={{ background: m.resolved ? '#10B98122' : 'var(--border)' }}>
                    <CheckCircle2 className="w-4 h-4" style={{ color: m.resolved ? '#10B981' : 'var(--text-muted)' }} />
                  </button>
                  <button onClick={() => { storage.deleteMistake(m.id); setRefreshMistakes(r => r + 1); }}
                    className="p-2 rounded-lg" style={{ background: 'var(--border)' }}>
                    <Trash2 className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'best-of-5') {
    return (
      <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
        <div className="px-5 pt-10 pb-4">
          <button onClick={() => setMode('menu')} className="text-xs mb-1 block" style={{ color: 'var(--text-muted)' }}>← Tests</button>
          <h1 className="text-xl font-bold" style={{ color: 'var(--text)' }}>Best of 5 Calculator 🎯</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Enter your percentages — top 5 will be counted.</p>
        </div>
        <div className="px-4 space-y-3 pb-6">
          {SUBJECTS.map(s => (
            <div key={s.key} className="flex items-center gap-3 p-3 rounded-2xl" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <span className="text-lg">{s.icon}</span>
              <span className="flex-1 text-sm" style={{ color: 'var(--text)' }}>{s.name}</span>
              <input type="number" min={0} max={100} placeholder="%" value={best5Marks[s.key] || ''}
                onChange={e => setBest5Marks(m => ({ ...m, [s.key]: e.target.value }))}
                className="w-16 text-center px-2 py-1.5 rounded-lg text-sm outline-none"
                style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)' }} />
            </div>
          ))}
          {b5result && (
            <div className="rounded-2xl p-4 mt-4" style={{ background: 'var(--accent)', color: 'var(--accent-fg)' }}>
              <p className="text-sm font-semibold mb-1">Best of {b5result.count} Result</p>
              <p className="text-3xl font-black">{b5result.pct}%</p>
              <p className="text-xs mt-1 opacity-80">Total: {b5result.total.toFixed(1)} marks from top {b5result.count} subjects</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <div className="px-5 pt-10 pb-3">
        <h1 className="text-xl font-bold" style={{ color: 'var(--text)' }}>Tests 🧪</h1>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Quick Chapter Quiz • Mistake Notebook • Best of 5</p>
      </div>

      <div className="px-4 space-y-3 pb-6">
        <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
          <div className="px-4 py-3 flex items-center gap-2" style={{ background: 'var(--surface)' }}>
            <BookOpen className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <span className="text-sm font-semibold" style={{ color: 'var(--text)' }}>Quick Chapter Quiz</span>
            <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: 'var(--accent)', color: 'var(--accent-fg)' }}>25–30 Q each</span>
          </div>
          <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
            {SUBJECT_KEYS.map(key => {
              const qCount = getQuestionsForSubject(key).length;
              return (
                <button key={key} onClick={() => startQuiz(key)}
                  className="w-full px-4 py-3 flex items-center gap-3 text-left hover:opacity-80 transition-opacity"
                  style={{ background: 'var(--surface)' }}>
                  <span className="text-lg">{SUBJECT_ICONS[key]}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>{SUBJECT_LABELS[key]}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{qCount} questions</p>
                  </div>
                  <ChevronRight className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                </button>
              );
            })}
          </div>
        </div>

        <button onClick={() => setMode('mistake-notebook')}
          className="w-full p-4 rounded-2xl flex items-center gap-3"
          style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <span className="text-2xl">📓</span>
          <div className="flex-1 text-left">
            <p className="text-sm font-semibold" style={{ color: 'var(--text)' }}>Mistake Notebook</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{mistakes.length} mistake{mistakes.length !== 1 ? 's' : ''} recorded</p>
          </div>
          <ChevronRight className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
        </button>

        <button onClick={() => setMode('best-of-5')}
          className="w-full p-4 rounded-2xl flex items-center gap-3"
          style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <span className="text-2xl">🎯</span>
          <div className="flex-1 text-left">
            <p className="text-sm font-semibold" style={{ color: 'var(--text)' }}>Best of 5 Calculator</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Calculate your best percentage across 5 subjects</p>
          </div>
          <ChevronRight className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
        </button>

        <div className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <div className="flex items-center gap-2 mb-3">
            <BarChart2 className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <span className="text-sm font-semibold" style={{ color: 'var(--text)' }}>Recent Scores</span>
          </div>
          {(() => {
            const scores = storage.getScores().slice(-5).reverse();
            if (scores.length === 0) return <p className="text-xs text-center py-4" style={{ color: 'var(--text-muted)' }}>No scores yet. Take a quiz!</p>;
            return scores.map((s, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b last:border-0" style={{ borderColor: 'var(--border)' }}>
                <Target className="w-3 h-3 flex-shrink-0" style={{ color: 'var(--text-muted)' }} />
                <span className="text-xs flex-1" style={{ color: 'var(--text)' }}>{s.subject} {s.year !== 'practice' ? s.year : '(quiz)'}</span>
                <span className="text-xs font-bold" style={{ color: s.score >= 80 ? '#10B981' : s.score >= 60 ? '#F59E0B' : '#F43F5E' }}>{s.score}%</span>
              </div>
            ));
          })()}
        </div>
      </div>
    </div>
  );
}
