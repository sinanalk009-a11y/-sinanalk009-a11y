import { useState } from "react";
import { RotateCcw, Bookmark, BookmarkCheck, ChevronRight, ChevronLeft } from "lucide-react";
import { CONCEPT_CARDS, type ConceptCard } from "../data/conceptsWithAnswers";

const TYPE_COLORS: Record<string, string> = {
  formula: "#6366F1", definition: "#10B981", application: "#F59E0B",
  theory: "#8B5CF6", diagram: "#06B6D4"
};

const TYPE_ICONS: Record<string, string> = {
  formula: "∑", definition: "📖", application: "⚡", theory: "💡", diagram: "✏️"
};

const DIFFICULTY_COLORS: Record<string, string> = {
  Easy: "#10B981", Medium: "#F59E0B", Hard: "#F43F5E"
};

interface Props {
  subjectFilter?: string;
  chapterFilter?: string;
  maxCards?: number;
}

export default function ConceptSwipeCards({ subjectFilter, chapterFilter, maxCards = 10 }: Props) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set());
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [direction, setDirection] = useState<"left" | "right" | null>(null);

  const cards = CONCEPT_CARDS
    .filter(c => (!subjectFilter || c.subject === subjectFilter))
    .filter(c => (!chapterFilter || c.chapter === chapterFilter))
    .slice(0, maxCards);

  if (cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-3"
        style={{ color: "var(--text-muted)" }}>
        <span className="text-4xl">🐢</span>
        <p className="text-sm">No concept cards for this filter yet.</p>
      </div>
    );
  }

  const card = cards[currentIdx];
  const progress = Math.round(((currentIdx + 1) / cards.length) * 100);
  const typeColor = TYPE_COLORS[card.type] || "#6366F1";

  function next() {
    if (currentIdx < cards.length - 1) {
      setDirection("right");
      setFlipped(false);
      setSeen(s => new Set([...s, card.id]));
      setTimeout(() => { setCurrentIdx(i => i + 1); setDirection(null); }, 200);
    }
  }

  function prev() {
    if (currentIdx > 0) {
      setDirection("left");
      setFlipped(false);
      setTimeout(() => { setCurrentIdx(i => i - 1); setDirection(null); }, 200);
    }
  }

  function toggleBookmark() {
    setBookmarked(b => {
      const n = new Set(b);
      n.has(card.id) ? n.delete(card.id) : n.add(card.id);
      return n;
    });
  }

  const isBookmarked = bookmarked.has(card.id);
  const isSeen = seen.has(card.id);

  return (
    <div className="flex flex-col items-center gap-4 px-2 py-2">
      {/* Progress */}
      <div className="w-full flex items-center gap-3">
        <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${progress}%`, background: typeColor }} />
        </div>
        <span className="text-xs flex-shrink-0" style={{ color: "var(--text-muted)" }}>
          {currentIdx + 1}/{cards.length}
        </span>
      </div>

      {/* Card */}
      <div
        className={`flip-card w-full cursor-pointer transition-all duration-200 ${direction === "right" ? "translate-x-4 opacity-0" : direction === "left" ? "-translate-x-4 opacity-0" : ""}`}
        style={{ height: 320 }}
        onClick={() => setFlipped(f => !f)}
      >
        <div className={`flip-card-inner w-full h-full ${flipped ? "flipped" : ""}`}>

          {/* FRONT — Question */}
          <div className="flip-card-front absolute inset-0 rounded-3xl overflow-hidden flex flex-col"
            style={{ backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", boxShadow: `0 20px 60px ${typeColor}22, 0 4px 20px rgba(0,0,0,0.3)` }}>

            {/* Top accent bar */}
            <div className="h-1 w-full flex-shrink-0" style={{ background: `linear-gradient(90deg, ${typeColor}, ${typeColor}88)` }} />

            <div className="flex-1 flex flex-col p-5 gap-3">
              {/* Meta */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold"
                    style={{ background: `${typeColor}22`, color: typeColor }}>
                    {TYPE_ICONS[card.type]}
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: typeColor }}>
                      {card.type} · {card.chapter}
                    </p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
                        style={{ background: `${DIFFICULTY_COLORS[card.difficulty]}22`, color: DIFFICULTY_COLORS[card.difficulty] }}>
                        {card.difficulty}
                      </span>
                      {card.pyqYear && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full"
                          style={{ background: "rgba(99,102,241,0.15)", color: "#6366F1" }}>
                          {card.pyqYear.length}× in boards
                        </span>
                      )}
                      {isSeen && (
                        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>✓ Seen</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded-lg"
                    style={{ background: `${typeColor}22`, color: typeColor }}>
                    {card.marks}m
                  </span>
                  <button onClick={e => { e.stopPropagation(); toggleBookmark(); }}>
                    {isBookmarked
                      ? <BookmarkCheck className="w-4 h-4" style={{ color: "#F59E0B" }} />
                      : <Bookmark className="w-4 h-4" style={{ color: "var(--text-muted)" }} />}
                  </button>
                </div>
              </div>

              {/* Question */}
              <div className="flex-1 flex flex-col justify-center">
                <p className="text-base font-semibold leading-snug" style={{ color: "var(--text)" }}>
                  {card.question}
                </p>
                {card.shortAnswer && (
                  <p className="text-sm mt-3 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    💡 {card.shortAnswer}
                  </p>
                )}
              </div>

              {/* Hint */}
              <div className="flex items-center justify-center gap-1.5" style={{ color: "var(--text-muted)" }}>
                <RotateCcw className="w-3 h-3" />
                <p className="text-[11px]">Tap to see full answer</p>
              </div>
            </div>
          </div>

          {/* BACK — Full Answer */}
          <div className="flip-card-back absolute inset-0 rounded-3xl overflow-hidden flex flex-col"
            style={{ backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", background: `linear-gradient(135deg, ${typeColor}15, ${typeColor}08)`, border: `1px solid ${typeColor}30`, boxShadow: `0 20px 60px ${typeColor}33, 0 4px 20px rgba(0,0,0,0.3)` }}>

            <div className="h-1 w-full flex-shrink-0" style={{ background: `linear-gradient(90deg, ${typeColor}, ${typeColor}88)` }} />

            <div className="flex-1 overflow-y-auto p-5 scrollbar-hide">
              <p className="text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: typeColor }}>
                ✅ Full Answer
              </p>
              <p className="text-[13px] leading-relaxed whitespace-pre-wrap" style={{ color: "var(--text)" }}>
                {card.detailedAnswer}
              </p>
              {card.keywords.length > 0 && (
                <div className="mt-3 pt-3" style={{ borderTop: `1px solid ${typeColor}30` }}>
                  <p className="text-[10px] uppercase tracking-wider mb-2" style={{ color: typeColor }}>Board Keywords</p>
                  <div className="flex flex-wrap gap-1.5">
                    {card.keywords.map(k => (
                      <span key={k} className="text-[11px] px-2 py-0.5 rounded-full font-medium"
                        style={{ background: `${typeColor}20`, color: typeColor }}>
                        {k}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="px-5 pb-4 text-center text-[11px]" style={{ color: "var(--text-muted)" }}>
              Tap card to flip back
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-4 w-full justify-between px-2">
        <button onClick={prev} disabled={currentIdx === 0}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all active:scale-95 disabled:opacity-30"
          style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}>
          <ChevronLeft className="w-4 h-4" /> Prev
        </button>

        {/* Dots */}
        <div className="flex gap-1">
          {cards.slice(Math.max(0, currentIdx - 3), currentIdx + 4).map((_, i) => {
            const idx = Math.max(0, currentIdx - 3) + i;
            return (
              <div key={idx} className="rounded-full transition-all duration-300"
                style={{ width: idx === currentIdx ? 16 : 6, height: 6, background: idx === currentIdx ? typeColor : seen.has(cards[idx]?.id) ? `${typeColor}66` : "var(--border)" }} />
            );
          })}
        </div>

        <button onClick={next} disabled={currentIdx === cards.length - 1}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all active:scale-95 disabled:opacity-30"
          style={{ background: typeColor, color: "white" }}>
          Next <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {currentIdx === cards.length - 1 && (
        <div className="text-center py-2">
          <p className="text-sm font-semibold" style={{ color: typeColor }}>🎉 All cards done!</p>
          <button onClick={() => { setCurrentIdx(0); setFlipped(false); setSeen(new Set()); }}
            className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
            Restart deck
          </button>
        </div>
      )}
    </div>
  );
}
