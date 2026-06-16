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

export function getDoraGreeting(name?: string): string {
  const h = new Date().getHours();
  const n = name?.split(' ')[0] || 'friend';
  if (h >= 5 && h < 12) return `Rise & shine, ${n}! 🌅`;
  if (h >= 12 && h < 17) return `Keep pushing, ${n}! 💜`;
  if (h >= 17 && h < 21) return `Evening hustle, ${n}! 🌙`;
  return `Late night grind, ${n}! 🦉`;
}

const MOTIVATIONS = [
  "Every concept you revise today is a mark secured tomorrow. 🦆",
  "You're not just studying. You're building your future. 💜",
  "Small steps every day = big results on exam day. ✨",
  "The student who works today wins tomorrow. 🏆",
  "Your board results are already written in your effort. 📖",
  "Proud of you for showing up today. Keep going! 🦆",
  "This app was made specifically for you. Now go crush it. 💜",
];

export function getDoraMotivation(): string {
  const idx = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % MOTIVATIONS.length;
  return MOTIVATIONS[idx];
}
