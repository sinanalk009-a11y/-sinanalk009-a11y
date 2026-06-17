// ─── Session-based: Mini Dora Mode resets every browser session ─────────────
const SK_ACTIVE  = 'dora_active';
const SK_WELCOME = 'dora_show_welcome';
const SK_THEME   = 'dora_theme';

export function isDoraActive(): boolean {
  return sessionStorage.getItem(SK_ACTIVE) === 'true';
}
export function shouldShowDoraWelcome(): boolean {
  return sessionStorage.getItem(SK_WELCOME) === 'true';
}
export function dismissDoraWelcome(): void {
  sessionStorage.removeItem(SK_WELCOME);
}
export function activateDora(): void {
  sessionStorage.setItem(SK_ACTIVE, 'true');
  sessionStorage.setItem(SK_WELCOME, 'true');
}
export function deactivateDora(): void {
  sessionStorage.clear();
}
export function checkDoraPasscode(input: string): boolean {
  try { return input.trim() === atob('NzQ2MjYwOTEw'); } catch { return false; }
}

// ─── 5 Dora Sub-Themes ────────────────────────────────────────────────────────
export interface DoraSubTheme {
  id: string;
  name: string;
  emoji: string;
  desc: string;
  bg: string;
  surface: string;
  border: string;
  accent: string;
  accentFg: string;
  text: string;
  textMuted: string;
  gradient: string;
}

export const DORA_THEMES: DoraSubTheme[] = [
  {
    id: 'pink_dream',
    name: 'Pink Dream',
    emoji: '🌸',
    desc: 'Soft pink — the primary Dora experience',
    bg: '#FFF1F7',
    surface: '#FBCFE8',
    border: '#F9A8D4',
    accent: '#EC4899',
    accentFg: '#FFFFFF',
    text: '#831843',
    textMuted: '#9D174D',
    gradient: 'linear-gradient(135deg, #EC4899, #F472B6)',
  },
  {
    id: 'love_letters',
    name: 'Love Letters',
    emoji: '💌',
    desc: 'Warm rose tones for cozy study sessions',
    bg: '#FFF7ED',
    surface: '#FFEDD5',
    border: '#FECACA',
    accent: '#FB7185',
    accentFg: '#FFFFFF',
    text: '#881337',
    textMuted: '#9F1239',
    gradient: 'linear-gradient(135deg, #FB7185, #FDA4AF)',
  },
  {
    id: 'mini_dora_classic',
    name: 'Mini Dora Classic',
    emoji: '🦆',
    desc: 'The original purple Dora palette',
    bg: '#0F0B1A',
    surface: '#1A1328',
    border: '#2D1F4A',
    accent: '#B388FF',
    accentFg: '#0F0B1A',
    text: '#EDE9FF',
    textMuted: '#9CA3AF',
    gradient: 'linear-gradient(135deg, #B388FF, #D6BCFA)',
  },
  {
    id: 'turtle_garden',
    name: 'Turtle Garden',
    emoji: '🐢',
    desc: 'Fresh greens for calm focus',
    bg: '#F0FDF4',
    surface: '#DCFCE7',
    border: '#86EFAC',
    accent: '#22C55E',
    accentFg: '#FFFFFF',
    text: '#14532D',
    textMuted: '#166534',
    gradient: 'linear-gradient(135deg, #22C55E, #4ADE80)',
  },
  {
    id: 'goodnight_barru',
    name: 'Goodnight Barru',
    emoji: '🌙',
    desc: 'Deep midnight for late-night sessions',
    bg: '#0F172A',
    surface: '#1E293B',
    border: '#334155',
    accent: '#A78BFA',
    accentFg: '#0F0B1A',
    text: '#F8FAFC',
    textMuted: '#94A3B8',
    gradient: 'linear-gradient(135deg, #A78BFA, #C4B5FD)',
  },
];

export function getDoraSubThemeId(): string {
  return sessionStorage.getItem(SK_THEME) || 'pink_dream';
}
export function setDoraSubTheme(id: string): void {
  sessionStorage.setItem(SK_THEME, id);
}
export function getDoraSubTheme(): DoraSubTheme {
  const id = getDoraSubThemeId();
  return DORA_THEMES.find(t => t.id === id) ?? DORA_THEMES[0];
}
export function applyDoraTheme(): void {
  const t = getDoraSubTheme();
  const root = document.documentElement;
  root.style.setProperty('--bg', t.bg);
  root.style.setProperty('--surface', t.surface);
  root.style.setProperty('--border', t.border);
  root.style.setProperty('--accent', t.accent);
  root.style.setProperty('--accent-fg', t.accentFg);
  root.style.setProperty('--text', t.text);
  root.style.setProperty('--text-muted', t.textMuted);
  root.style.setProperty('--gradient', t.gradient);
}

// ─── Greetings (exact text — DO NOT modify) ──────────────────────────────────
export interface DoraGreeting { main: string; sub: string; }

const MORNING: DoraGreeting[] = [
  { main: 'Good Morning Barru ♥️',    sub: "Today's mission awaits 🌸" },
  { main: 'Good Morning Mini Dora 🦆', sub: "Let's collect some study treasures today ✨" },
];
const AFTERNOON: DoraGreeting[] = [
  { main: 'Good Afternoon Barru ♥️',    sub: "Keep going, you're doing great 🌸" },
  { main: 'Good Afternoon Mini Dora 🦆', sub: 'A few more study treasures await ✨' },
];
const EVENING: DoraGreeting[] = [
  { main: 'Good Evening Barru ♥️',    sub: "Let's finish today's mission strong 🌸" },
  { main: 'Good Evening Mini Dora 🦆', sub: "You're closer to your goal than yesterday ✨" },
];
const NIGHT: DoraGreeting[] = [
  { main: 'Good Night Barru ♥️',      sub: 'You worked hard today 🌙' },
  { main: 'Good Night Turtle 🐢♥️',   sub: 'Rest well and recharge for tomorrow ✨' },
];

export function getDoraGreeting(): DoraGreeting {
  const h = new Date().getHours();
  const idx = Math.floor(Date.now() / (1000 * 60)) % 2;
  if (h >= 5  && h < 12) return MORNING[idx];
  if (h >= 12 && h < 17) return AFTERNOON[idx];
  if (h >= 17 && h < 21) return EVENING[idx];
  return NIGHT[idx];
}

// ─── Home card messages (exact — DO NOT add or change) ───────────────────────
const CARD_MSGS = [
  'Barru, drink water 💧♥️',
  'Mini Dora, stop overthinking 🦆😘',
  'Turtle, one chapter at a time 🐢🌸',
] as const;

export function getDoraHomeMessage(): string {
  return CARD_MSGS[Math.floor(Date.now() / (1000 * 60 * 10)) % CARD_MSGS.length];
}
export function getDoraRandomMessage(): string {
  return CARD_MSGS[Math.floor(Math.random() * CARD_MSGS.length)];
}

// ─── Success messages ─────────────────────────────────────────────────────────
const SUCCESS = ['YAYYYY BARRUUUU ♥️🎉', 'Turtle unlocked genius mode 🐢👑'] as const;
export function getDoraSuccessMessage(): string {
  return SUCCESS[Math.floor(Math.random() * SUCCESS.length)];
}

// ─── Missed messages ──────────────────────────────────────────────────────────
const MISSED = [
  "Mini Dora 🦆 got distracted today. Let's continue tomorrow 😘",
  'Even turtles reach the finish line 🐢❤️ Keep going.',
] as const;
export function getDoraMissedMessage(): string {
  return MISSED[Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % MISSED.length];
}

// ─── Achievement overrides ────────────────────────────────────────────────────
const DORA_ACHIEVEMENTS: Record<string, { icon: string; title: string; description: string }> = {
  full_syllabus: { icon: '🦆', title: 'Dora The Explorer',      description: 'Complete all subjects' },
  perfectionist: { icon: '♥️', title: 'Barru The Brilliant',    description: 'Score 90%+' },
  streak_30:     { icon: '🐢', title: 'Turtle Power',           description: '30-day streak' },
  half_syllabus: { icon: '🌸', title: 'Princess Of Persistence', description: '100 study sessions' },
};
export function getDoraAchievement(id: string) {
  return DORA_ACHIEVEMENTS[id] ?? null;
}
