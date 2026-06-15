import { useState, useRef, useEffect, useCallback } from "react";
import { X, Send, Loader2, RefreshCw } from "lucide-react";

interface Message { role: "user" | "assistant"; content: string; time: string; error?: boolean; }

const QUICK_PROMPTS = [
  "Explain quadratic formula", "Circle theorems", "Photosynthesis equation",
  "Freedom struggle timeline", "Study plan for tomorrow", "Mensuration formulas"
];

function formatTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function TortoiseAI({ currentSubject }: { currentSubject?: string }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hey! 🐢 I'm Tortoise — your personal study companion. Slow and steady wins the race! Ask me anything about your subjects — formulas, concepts, doubts, practice questions — I'm here for it all. What shall we tackle today?", time: formatTime() }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => Math.random().toString(36).slice(2));
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [messages, open]);

  const sendMessage = useCallback(async (text?: string) => {
    const userText = (text || input).trim();
    if (!userText || loading) return;

    const userMsg: Message = { role: "user", content: userText, time: formatTime() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    // Build history for context (last 10 messages)
    const history = [...messages, userMsg].slice(-10).map(m => ({
      role: m.role,
      content: m.content
    }));

    try {
      const res = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, subject: currentSubject }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessages(prev => [...prev, {
          role: "assistant",
          content: data.error || "Tortoise stumbled! Please try again. 🐢",
          time: formatTime(),
          error: true
        }]);
        return;
      }

      setMessages(prev => [...prev, {
        role: "assistant",
        content: data.message,
        time: formatTime()
      }]);
    } catch {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "Connection issue! Check your internet and try again 🐢",
        time: formatTime(),
        error: true
      }]);
    } finally {
      setLoading(false);
    }
  }, [input, loading, messages, currentSubject]);

  function clearChat() {
    setMessages([{
      role: "assistant",
      content: "Fresh start! 🐢 What would you like to study?",
      time: formatTime()
    }]);
  }

  function renderMessage(text: string) {
    // Simple markdown-like rendering
    return text
      .split('\n')
      .map((line, i) => {
        if (line.startsWith('**') && line.endsWith('**')) {
          return <p key={i} className="font-bold mt-1">{line.slice(2, -2)}</p>;
        }
        if (line.startsWith('• ') || line.startsWith('- ')) {
          return <p key={i} className="pl-3 before:content-['•'] before:mr-2 before:text-accent">{line.slice(2)}</p>;
        }
        if (/^\d+\./.test(line)) {
          return <p key={i} className="pl-3">{line}</p>;
        }
        if (line === '') return <br key={i} />;
        return <p key={i}>{line}</p>;
      });
  }

  return (
    <>
      {/* Floating Tortoise Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-24 right-4 z-50 w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-2xl tortoise-bounce transition-transform active:scale-90"
          style={{ background: "linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)", boxShadow: "0 8px 32px rgba(99,102,241,0.5), 0 2px 8px rgba(0,0,0,0.3)" }}
          aria-label="Open Tortoise AI"
        >
          🐢
        </button>
      )}

      {/* Chat Panel */}
      {open && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} />

          {/* Panel */}
          <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center">
            <div
              className="w-full max-w-md flex flex-col rounded-t-3xl overflow-hidden"
              style={{
                height: "82vh", maxHeight: 680,
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderBottom: "none",
                boxShadow: "0 -12px 48px rgba(0,0,0,0.5)"
              }}
            >
              {/* Header */}
              <div className="flex items-center gap-3 px-4 py-3 flex-shrink-0"
                style={{ background: "linear-gradient(135deg, #4F46E5, #7C3AED)" }}>
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-xl bg-white/20">🐢</div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-white text-sm leading-tight">Tortoise AI</p>
                  <p className="text-[11px] text-white/70 leading-tight">
                    {loading ? "Thinking slowly... 🐢" : "Your personal study companion"}
                  </p>
                </div>
                <button onClick={clearChat} className="text-white/60 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors" title="Clear chat">
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 scrollbar-hide">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} fade-up`}>
                    {msg.role === "assistant" && (
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-base mr-2 mt-0.5 flex-shrink-0"
                        style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}>
                        🐢
                      </div>
                    )}
                    <div className="max-w-[85%]">
                      <div
                        className="px-3.5 py-2.5 text-[13px] leading-relaxed"
                        style={{
                          background: msg.role === "user" ? "var(--accent)" : (msg.error ? "#2D1515" : "var(--bg)"),
                          color: msg.role === "user" ? "var(--accent-fg)" : (msg.error ? "#F87171" : "var(--text)"),
                          border: `1px solid ${msg.role === "user" ? "transparent" : (msg.error ? "#7F1D1D" : "var(--border)")}`,
                          borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                        }}
                      >
                        <div className="space-y-0.5">{renderMessage(msg.content)}</div>
                      </div>
                      <p className="text-[10px] mt-1 px-1" style={{ color: "var(--text-muted)", textAlign: msg.role === "user" ? "right" : "left" }}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex items-start gap-2 fade-up">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-base flex-shrink-0"
                      style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}>🐢</div>
                    <div className="px-4 py-3 rounded-2xl rounded-tl-sm text-sm flex items-center gap-2"
                      style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-muted)" }}>
                      <Loader2 className="w-4 h-4 animate-spin" style={{ color: "var(--accent)" }} />
                      Thinking carefully...
                    </div>
                  </div>
                )}
                <div ref={bottomRef} />
              </div>

              {/* Quick prompts */}
              {messages.length <= 2 && (
                <div className="flex gap-2 px-3 pb-2 overflow-x-auto scrollbar-hide flex-shrink-0">
                  {QUICK_PROMPTS.map(q => (
                    <button key={q} onClick={() => sendMessage(q)} disabled={loading}
                      className="text-[11px] px-3 py-1.5 rounded-full whitespace-nowrap flex-shrink-0 font-medium transition-all active:scale-95"
                      style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--accent)" }}>
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {/* Input area */}
              <div className="px-3 py-3 flex-shrink-0" style={{ borderTop: "1px solid var(--border)" }}>
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-2xl"
                  style={{ background: "var(--bg)", border: "1px solid var(--border)" }}>
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && !e.shiftKey && !loading && sendMessage()}
                    placeholder="Ask me anything... 🐢"
                    className="flex-1 bg-transparent text-sm outline-none"
                    style={{ color: "var(--text)" }}
                    disabled={loading}
                  />
                  <button
                    onClick={() => sendMessage()}
                    disabled={!input.trim() || loading}
                    className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all active:scale-90 disabled:opacity-40"
                    style={{ background: input.trim() && !loading ? "var(--accent)" : "var(--border)" }}
                  >
                    {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" style={{ color: "var(--accent-fg)" }} />
                      : <Send className="w-3.5 h-3.5" style={{ color: input.trim() ? "var(--accent-fg)" : "var(--text-muted)" }} />}
                  </button>
                </div>
                <p className="text-center text-[10px] mt-1.5" style={{ color: "var(--text-muted)" }}>
                  Powered by Google Gemini · Secured server-side
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
