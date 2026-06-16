const _DORA_WELCOME_KEY = 'dora_show_welcome';
const _DORA_UNLOCKED_KEY = 'dora_unlocked';

export function isDoraActive(): boolean {
  return localStorage.getItem('selected_theme') === 'mini_dora';
}

export function shouldShowDoraWelcome(): boolean {
  return localStorage.getItem(_DORA_WELCOME_KEY) === 'true';
}

export function dismissDoraWelcome(): void {
  localStorage.removeItem(_DORA_WELCOME_KEY);
}

export function activateDora(): void {
  localStorage.setItem(_DORA_WELCOME_KEY, 'true');
  localStorage.setItem(_DORA_UNLOCKED_KEY, 'true');
}

export function checkDoraPasscode(input: string): boolean {
  try { return input.trim() === atob('NzQ2MjYwOTEw'); } catch { return false; }
}

/* ─── Greetings ──────────────────────────────────────────────────────────── */

export interface DoraGreeting {
  main: string;
  sub: string;
}

const MORNING_GREETINGS: DoraGreeting[] = [
  { main: 'Good Morning Barru ♥️', sub: "Today's mission awaits 🌸" },
  { main: 'Good Morning Mini Dora 🦆', sub: "Let's collect some study treasures today ✨" },
];
const AFTERNOON_GREETINGS: DoraGreeting[] = [
  { main: 'Good Afternoon Barru ♥️', sub: "Keep going, you're doing great 🌸" },
  { main: 'Good Afternoon Mini Dora 🦆', sub: 'A few more study treasures await ✨' },
];
const EVENING_GREETINGS: DoraGreeting[] = [
  { main: 'Good Evening Barru ♥️', sub: "Let's finish today's mission strong 🌸" },
  { main: 'Good Evening Mini Dora 🦆', sub: "You're closer to your goal than yesterday ✨" },
];
const NIGHT_GREETINGS: DoraGreeting[] = [
  { main: 'Good Night Barru ♥️', sub: 'You worked hard today 🌙' },
  { main: 'Good Night Turtle 🐢♥️', sub: 'Rest well and recharge for tomorrow ✨' },
];

export function getDoraGreeting(): DoraGreeting {
  const h = new Date().getHours();
  const rotateIdx = Math.floor(Date.now() / (1000 * 60)) % 2;
  let pool: DoraGreeting[];
  if (h >= 5 && h < 12) pool = MORNING_GREETINGS;
  else if (h >= 12 && h < 17) pool = AFTERNOON_GREETINGS;
  else if (h >= 17 && h < 21) pool = EVENING_GREETINGS;
  else pool = NIGHT_GREETINGS;
  return pool[rotateIdx];
}

/* ─── Home card messages ─────────────────────────────────────────────────── */

const HOME_CARD_MESSAGES = [
  'Barru, drink water 💧♥️',
  'Mini Dora, stop overthinking 🦆😘',
  'Turtle, one chapter at a time 🐢🌸',
] as const;

export function getDoraHomeMessage(): string {
  const idx = Math.floor(Date.now() / (1000 * 60 * 10)) % HOME_CARD_MESSAGES.length;
  return HOME_CARD_MESSAGES[idx];
}

export function getDoraRandomMessage(): string {
  return HOME_CARD_MESSAGES[Math.floor(Math.random() * HOME_CARD_MESSAGES.length)];
}

/* ─── Success messages ───────────────────────────────────────────────────── */

const SUCCESS_MESSAGES = [
  'YAYYYY BARRUUUU ♥️🎉',
  'Turtle unlocked genius mode 🐢👑',
] as const;

export function getDoraSuccessMessage(): string {
  return SUCCESS_MESSAGES[Math.floor(Math.random() * SUCCESS_MESSAGES.length)];
}

/* ─── Missed study day messages ──────────────────────────────────────────── */

const MISSED_MESSAGES = [
  'Mini Dora 🦆 got distracted today. Let\'s continue tomorrow 😘',
  'Even turtles reach the finish line 🐢❤️ Keep going.',
] as const;

export function getDoraMissedMessage(): string {
  const idx = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % MISSED_MESSAGES.length;
  return MISSED_MESSAGES[idx];
}

/* ─── Achievement names in Dora mode ────────────────────────────────────── */

const DORA_ACHIEVEMENT_MAP: Record<string, { icon: string; title: string; description: string }> = {
  full_syllabus: { icon: '🦆', title: 'Dora The Explorer', description: 'Complete all subjects' },
  perfectionist: { icon: '♥️', title: 'Barru The Brilliant', description: 'Score 90%+' },
  streak_30:     { icon: '🐢', title: 'Turtle Power', description: '30-day streak' },
  half_syllabus: { icon: '🌸', title: 'Princess Of Persistence', description: '100 study sessions' },
};

export function getDoraAchievement(id: string): { icon: string; title: string; description: string } | null {
  return DORA_ACHIEVEMENT_MAP[id] ?? null;
}
