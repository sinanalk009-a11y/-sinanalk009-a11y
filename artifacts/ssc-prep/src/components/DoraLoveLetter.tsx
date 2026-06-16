import { useState, useEffect } from "react";
import { getDoraRandomMessage } from "../lib/doraMode";

export default function DoraLoveLetter() {
  const [message, setMessage] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [timeoutId, setTimeoutId] = useState<ReturnType<typeof setTimeout> | null>(null);

  function handleTap() {
    if (timeoutId) clearTimeout(timeoutId);
    const msg = getDoraRandomMessage();
    setMessage(msg);
    setVisible(true);
    const id = setTimeout(() => setVisible(false), 3000);
    setTimeoutId(id);
  }

  useEffect(() => {
    return () => { if (timeoutId) clearTimeout(timeoutId); };
  }, [timeoutId]);

  return (
    <>
      <style>{`
        @keyframes dora-letter-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes dora-msg-in {
          from { opacity: 0; transform: translateY(8px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes dora-msg-out {
          from { opacity: 1; transform: translateY(0) scale(1); }
          to { opacity: 0; transform: translateY(-8px) scale(0.95); }
        }
      `}</style>

      {/* Popup message */}
      {message && (
        <div
          key={message + String(visible)}
          style={{
            position: 'fixed',
            bottom: 148,
            right: 16,
            maxWidth: 220,
            background: 'rgba(26,19,40,0.95)',
            backdropFilter: 'blur(16px)',
            border: '1px solid #B388FF44',
            borderRadius: 16,
            padding: '12px 16px',
            zIndex: 49,
            boxShadow: '0 4px 24px rgba(179,136,255,0.25)',
            animation: visible ? 'dora-msg-in 0.3s ease both' : 'dora-msg-out 0.3s ease both',
            pointerEvents: 'none',
          }}
        >
          <p style={{ fontSize: 13, color: '#EDE9FF', lineHeight: 1.5, margin: 0 }}>{message}</p>
          {/* Small arrow */}
          <div style={{
            position: 'absolute',
            bottom: -7,
            right: 24,
            width: 14,
            height: 14,
            background: 'rgba(26,19,40,0.95)',
            border: '1px solid #B388FF44',
            borderTop: 'none',
            borderLeft: 'none',
            transform: 'rotate(45deg)',
            borderRadius: '0 0 3px 0',
          }} />
        </div>
      )}

      {/* Floating 💌 button */}
      <button
        onClick={handleTap}
        className="fixed z-50"
        style={{
          bottom: 88,
          right: 16,
          width: 52,
          height: 52,
          borderRadius: '50%',
          border: '1px solid #B388FF44',
          background: 'rgba(179,136,255,0.15)',
          backdropFilter: 'blur(16px)',
          boxShadow: '0 0 20px rgba(179,136,255,0.35), 0 4px 16px rgba(0,0,0,0.4)',
          fontSize: 22,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          animation: 'dora-letter-float 3s ease-in-out infinite',
          transition: 'transform 0.1s',
        }}
        onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.9)')}
        onMouseUp={e => (e.currentTarget.style.transform = '')}
        onTouchStart={e => (e.currentTarget.style.transform = 'scale(0.9)')}
        onTouchEnd={e => (e.currentTarget.style.transform = '')}
        aria-label="Mini Dora Message"
      >
        💌
      </button>
    </>
  );
}
