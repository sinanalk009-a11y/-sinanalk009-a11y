import { useState, useEffect, useRef } from "react";
import { X, Copy, Bookmark, Star, ChevronDown } from "lucide-react";

interface PYQMeta {
  id: string;
  question: string;
  topic: string;
  year: string;
  subject: string;
  marks?: number;
}

interface Props {
  question: PYQMeta;
  onClose: () => void;
}

const LOADING_MSGS = [
  'Analyzing the question… 🐢',
  'Checking concepts…',
  'Preparing explanation…',
  'Making it easy to understand…',
  'Almost ready… ✨',
];

const CACHE_PREFIX = 'pyq_sol_v1_';

function cacheGet(id: string): string | null {
  try { return sessionStorage.getItem(CACHE_PREFIX + id); } catch { return null; }
}
function cacheSet(id: string, val: string) {
  try { sessionStorage.setItem(CACHE_PREFIX + id, val); } catch { /* quota */ }
}

function parseSection(text: string, header: string): string {
  const variants = [header, header.toLowerCase(), header.toUpperCase()];
  for (const v of variants) {
    const idx = text.indexOf(v);
    if (idx !== -1) {
      const start = idx + v.length;
      const nextSection = text.slice(start).search(/\n(?:✅|📖|🧠|❌|💡)/);
      return nextSection === -1
        ? text.slice(start).trim()
        : text.slice(start, start + nextSection).trim();
    }
  }
  return '';
}

export default function TortoiseSolution({ question, onClose }: Props) {
  const [loading, setLoading]           = useState(true);
  const [loadingMsg, setLoadingMsg]     = useState(LOADING_MSGS[0]);
  const [rawSolution, setRawSolution]   = useState('');
  const [error, setError]               = useState('');
  const [simpler, setSimpler]           = useState(false);
  const [simplerLoading, setSimplerLoading] = useState(false);
  const [simplerText, setSimplerText]   = useState('');
  const [copied, setCopied]             = useState(false);
  const [saved, setSaved]               = useState(false);
  const [marked, setMarked]             = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>('all');
  const msgInterval = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    let i = 0;
    msgInterval.current = setInterval(() => {
      i = (i + 1) % LOADING_MSGS.length;
      setLoadingMsg(LOADING_MSGS[i]);
    }, 1800);

    const cached = cacheGet(question.id);
    if (cached) {
      setRawSolution(cached);
      setLoading(false);
      clearInterval(msgInterval.current);
      return;
    }

    const prompt = `You are a Maharashtra SSC Board Class 10 expert tutor.

Explain this Previous Year Question (PYQ) using EXACTLY this format with these section headers:

✅ Correct Answer
[State the correct answer clearly]

📖 Explanation
[Student-friendly explanation in simple language]

🧠 Why This Answer Is Correct
[Step-by-step reasoning]

❌ Why Other Options Are Wrong
[Explain why alternatives are incorrect, if applicable]

💡 Exam Tip
[One short SSC-focused exam tip for this topic]

Question Details:
Subject: ${question.subject}
Topic: ${question.topic}
Year: ${question.year}
${question.marks ? `Marks: ${question.marks}` : ''}

Question: ${question.question}

Keep each section concise. Use simple language. This is for a Class 10 student.`;

    fetch('/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [{ role: 'user', content: prompt }],
        subject: question.subject,
      }),
    })
      .then(r => r.json())
      .then(data => {
        if (data.error) throw new Error(data.error);
        const sol = data.message as string;
        cacheSet(question.id, sol);
        setRawSolution(sol);
      })
      .catch(e => setError(e.message || 'Unable to generate explanation. Please try again.'))
      .finally(() => {
        setLoading(false);
        clearInterval(msgInterval.current);
      });

    return () => clearInterval(msgInterval.current);
  }, [question]);

  async function handleExplainSimpler() {
    setSimplerLoading(true);
    setSimpler(true);
    const prompt = `Explain this answer again but in the SIMPLEST possible language for a struggling Class 10 student.
Use very short sentences. Use easy everyday examples. Be warm and encouraging. Max 150 words.

Original solution:
${rawSolution}`;
    try {
      const r = await fetch('/api/gemini', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ messages:[{role:'user',content:prompt}] }) });
      const d = await r.json();
      setSimplerText(d.message || '');
    } catch { setSimplerText('Could not simplify right now. Please try again.'); }
    finally { setSimplerLoading(false); }
  }

  function handleCopy() {
    const text = `Question: ${question.question}\n\n${rawSolution}`;
    navigator.clipboard.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  function handleSave() {
    try {
      const existing = JSON.parse(localStorage.getItem('ix_pyq_revision') || '[]');
      const entry = { id: question.id, question: question.question, topic: question.topic, subject: question.subject, year: question.year, solution: rawSolution, savedAt: new Date().toISOString() };
      const filtered = existing.filter((e: {id:string}) => e.id !== question.id);
      localStorage.setItem('ix_pyq_revision', JSON.stringify([entry, ...filtered]));
      setSaved(true);
    } catch { /* ignore */ }
  }

  function handleMark() {
    try {
      const existing = JSON.parse(localStorage.getItem('ix_pyq_important') || '[]');
      const entry = { id: question.id, question: question.question, topic: question.topic, subject: question.subject, year: question.year, markedAt: new Date().toISOString() };
      const filtered = existing.filter((e: {id:string}) => e.id !== question.id);
      localStorage.setItem('ix_pyq_important', JSON.stringify([entry, ...filtered]));
      setMarked(true);
    } catch { /* ignore */ }
  }

  const sections: { icon: string; title: string; key: string; content: string }[] = rawSolution ? [
    { icon:'✅', title:'Correct Answer',              key:'answer',     content: parseSection(rawSolution,'✅ Correct Answer') },
    { icon:'📖', title:'Explanation',                  key:'explain',    content: parseSection(rawSolution,'📖 Explanation') },
    { icon:'🧠', title:'Why This Answer Is Correct',   key:'why',        content: parseSection(rawSolution,'🧠 Why This Answer Is Correct') },
    { icon:'❌', title:'Why Other Options Are Wrong',  key:'wrong',      content: parseSection(rawSolution,'❌ Why Other Options Are Wrong') },
    { icon:'💡', title:'Exam Tip',                     key:'tip',        content: parseSection(rawSolution,'💡 Exam Tip') },
  ] : [];

  return (
    <div style={{ position:'fixed', inset:0, zIndex:9500, background:'rgba(0,0,0,0.85)', backdropFilter:'blur(12px)', display:'flex', alignItems:'flex-end', justifyContent:'center', padding:'0' }}>
      <style>{`
        @keyframes sol-up { from{transform:translateY(100%);opacity:0;} to{transform:translateY(0);opacity:1;} }
        @keyframes sol-pulse { 0%,100%{opacity:1;} 50%{opacity:0.5;} }
        @keyframes sol-spin { to{transform:rotate(360deg);} }
      `}</style>

      <div style={{
        width:'100%', maxWidth:600, maxHeight:'90vh',
        background:'var(--surface)', border:'1px solid var(--border)',
        borderRadius:'24px 24px 0 0',
        display:'flex', flexDirection:'column',
        animation:'sol-up 0.35s cubic-bezier(0.34,1.56,0.64,1) both',
        overflow:'hidden',
      }}>

        {/* Header */}
        <div style={{ padding:'16px 20px 12px', borderBottom:'1px solid var(--border)', flexShrink:0 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:6 }}>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <span style={{ fontSize:20 }}>🐢</span>
              <div>
                <div style={{ fontSize:14, fontWeight:700, color:'var(--text)' }}>Tortoise AI Solution</div>
                <div style={{ fontSize:11, color:'var(--text-muted)' }}>{question.subject} · {question.topic} · {question.year}</div>
              </div>
            </div>
            <button onClick={onClose} style={{ background:'none', border:'none', cursor:'pointer', padding:6, borderRadius:10, background:'var(--bg)' }}>
              <X style={{ width:18, height:18, color:'var(--text-muted)' }} />
            </button>
          </div>
          <div style={{ fontSize:12, color:'var(--text-muted)', lineHeight:1.5, padding:'8px 10px', background:'var(--bg)', borderRadius:10, border:'1px solid var(--border)' }}>
            {question.question.length > 120 ? question.question.slice(0, 120) + '…' : question.question}
          </div>
        </div>

        {/* Body */}
        <div style={{ flex:1, overflowY:'auto', padding:'16px 20px' }}>

          {/* Loading */}
          {loading && (
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'40px 0', gap:16 }}>
              <div style={{ fontSize:40, animation:'sol-spin 2s linear infinite' }}>🐢</div>
              <div style={{ fontSize:14, fontWeight:600, color:'var(--text)', textAlign:'center' }}>Tortoise AI is thinking…</div>
              <div style={{ fontSize:12, color:'var(--text-muted)', animation:'sol-pulse 1.8s ease-in-out infinite', textAlign:'center' }}>{loadingMsg}</div>
            </div>
          )}

          {/* Error */}
          {error && !loading && (
            <div style={{ textAlign:'center', padding:'32px 0' }}>
              <div style={{ fontSize:36, marginBottom:12 }}>😔</div>
              <div style={{ fontSize:14, color:'var(--text)', marginBottom:8 }}>Unable to generate explanation right now.</div>
              <div style={{ fontSize:12, color:'var(--text-muted)' }}>Please try again.</div>
            </div>
          )}

          {/* Solution sections */}
          {!loading && !error && rawSolution && (
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {sections.filter(s => s.content).map(s => (
                <div key={s.key} style={{ background:'var(--bg)', borderRadius:14, border:'1px solid var(--border)', overflow:'hidden' }}>
                  <button
                    onClick={() => setExpandedSection(expandedSection === s.key ? null : s.key)}
                    style={{ width:'100%', display:'flex', alignItems:'center', gap:8, padding:'12px 14px', background:'none', border:'none', cursor:'pointer', textAlign:'left' }}
                  >
                    <span style={{ fontSize:16 }}>{s.icon}</span>
                    <span style={{ fontSize:13, fontWeight:700, color:'var(--text)', flex:1 }}>{s.title}</span>
                    <ChevronDown style={{ width:14, height:14, color:'var(--text-muted)', transform: expandedSection === s.key ? 'rotate(180deg)' : 'none', transition:'transform 0.2s' }} />
                  </button>
                  {expandedSection === s.key && (
                    <div style={{ padding:'0 14px 14px', fontSize:13, color:'var(--text-muted)', lineHeight:1.7, whiteSpace:'pre-wrap' }}>
                      {s.content}
                    </div>
                  )}
                </div>
              ))}

              {/* Explain Simpler */}
              <div style={{ background:'var(--bg)', borderRadius:14, border:`1px solid ${simpler ? 'var(--accent)' : 'var(--border)'}`, overflow:'hidden' }}>
                <button
                  onClick={() => { if (!simpler && !simplerLoading) handleExplainSimpler(); else setSimpler(s => !s); }}
                  style={{ width:'100%', display:'flex', alignItems:'center', gap:8, padding:'12px 14px', background:'none', border:'none', cursor:'pointer', textAlign:'left' }}
                >
                  <span style={{ fontSize:16, animation: simplerLoading ? 'sol-spin 2s linear infinite' : 'none' }}>🐢</span>
                  <span style={{ fontSize:13, fontWeight:700, color:'var(--accent)', flex:1 }}>Explain Simpler</span>
                  {simplerLoading && <span style={{ fontSize:11, color:'var(--text-muted)', animation:'sol-pulse 1s ease infinite' }}>Thinking…</span>}
                  {simplerText && <ChevronDown style={{ width:14, height:14, color:'var(--text-muted)', transform: simpler ? 'rotate(180deg)' : 'none', transition:'transform 0.2s' }} />}
                </button>
                {simpler && simplerText && !simplerLoading && (
                  <div style={{ padding:'0 14px 14px', fontSize:13, color:'var(--text-muted)', lineHeight:1.75, whiteSpace:'pre-wrap' }}>
                    {simplerText}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        {!loading && !error && rawSolution && (
          <div style={{ padding:'12px 20px 20px', borderTop:'1px solid var(--border)', flexShrink:0, display:'flex', gap:8, flexWrap:'wrap' }}>
            <button onClick={handleCopy}
              style={{ flex:1, minWidth:80, padding:'10px 12px', borderRadius:12, border:'1px solid var(--border)', background:'var(--bg)', color: copied ? '#10B981' : 'var(--text-muted)', fontSize:12, fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:5 }}>
              <Copy style={{ width:13, height:13 }} />
              {copied ? 'Copied!' : '📋 Copy'}
            </button>
            <button onClick={handleSave}
              style={{ flex:1, minWidth:80, padding:'10px 12px', borderRadius:12, border:'1px solid var(--border)', background: saved ? 'rgba(99,102,241,0.15)' : 'var(--bg)', color: saved ? 'var(--accent)' : 'var(--text-muted)', fontSize:12, fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:5 }}>
              <Bookmark style={{ width:13, height:13 }} />
              {saved ? '🔖 Saved!' : '🔖 Revision'}
            </button>
            <button onClick={handleMark}
              style={{ flex:1, minWidth:80, padding:'10px 12px', borderRadius:12, border:'1px solid var(--border)', background: marked ? 'rgba(234,179,8,0.15)' : 'var(--bg)', color: marked ? '#EAB308' : 'var(--text-muted)', fontSize:12, fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:5 }}>
              <Star style={{ width:13, height:13 }} />
              {marked ? '⭐ Marked!' : '⭐ Important'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
