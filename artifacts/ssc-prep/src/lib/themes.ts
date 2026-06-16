export interface Theme {
  id: string;
  name: string;
  accent: string;
  accentForeground: string;
  background: string;
  surface: string;
  border: string;
  muted: string;
  text: string;
  textMuted: string;
  gradient: string;
  emoji: string;
  passcodeProtected?: boolean;
}

export const THEMES: Theme[] = [
  {
    id: 'midnight',
    name: 'Midnight Indigo',
    accent: '#6366F1',
    accentForeground: '#ffffff',
    background: '#09090B',
    surface: '#18181B',
    border: '#27272A',
    muted: '#3F3F46',
    text: '#FAFAFA',
    textMuted: '#A1A1AA',
    gradient: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
    emoji: '🌙',
  },
  {
    id: 'glass',
    name: 'Frosted Glass',
    accent: '#a78bfa',
    accentForeground: '#0f172a',
    background: '#070d1a',
    surface: 'rgba(255,255,255,0.06)',
    border: 'rgba(255,255,255,0.13)',
    muted: 'rgba(255,255,255,0.20)',
    text: '#f1f5f9',
    textMuted: 'rgba(241,245,249,0.55)',
    gradient: 'linear-gradient(135deg, rgba(167,139,250,0.9), rgba(99,102,241,0.9))',
    emoji: '🪟',
  },
  {
    id: 'aurora',
    name: 'Aurora Green',
    accent: '#10B981',
    accentForeground: '#ffffff',
    background: '#071c14',
    surface: '#0d2b1e',
    border: '#1a3d2e',
    muted: '#2d5c46',
    text: '#F0FDF4',
    textMuted: '#86EFAC',
    gradient: 'linear-gradient(135deg, #10B981, #059669)',
    emoji: '🌿',
  },
  {
    id: 'solar',
    name: 'Solar Amber',
    accent: '#F59E0B',
    accentForeground: '#09090B',
    background: '#1a1100',
    surface: '#251900',
    border: '#3d2e00',
    muted: '#5c4700',
    text: '#FFFBEB',
    textMuted: '#FCD34D',
    gradient: 'linear-gradient(135deg, #F59E0B, #D97706)',
    emoji: '☀️',
  },
  {
    id: 'rose',
    name: 'Rose Pink',
    accent: '#F43F5E',
    accentForeground: '#ffffff',
    background: '#1a0a0d',
    surface: '#260f14',
    border: '#3d1c22',
    muted: '#5c2b34',
    text: '#FFF1F2',
    textMuted: '#FDA4AF',
    gradient: 'linear-gradient(135deg, #F43F5E, #E11D48)',
    emoji: '🌸',
  },
  {
    id: 'ocean',
    name: 'Ocean Blue',
    accent: '#0EA5E9',
    accentForeground: '#ffffff',
    background: '#04111a',
    surface: '#071929',
    border: '#0c2a40',
    muted: '#1a4a6b',
    text: '#F0F9FF',
    textMuted: '#7DD3FC',
    gradient: 'linear-gradient(135deg, #0EA5E9, #0284C7)',
    emoji: '🌊',
  },
  {
    id: 'violet',
    name: 'Violet Storm',
    accent: '#8B5CF6',
    accentForeground: '#ffffff',
    background: '#0d0714',
    surface: '#150b1e',
    border: '#221233',
    muted: '#3d2060',
    text: '#F5F3FF',
    textMuted: '#C4B5FD',
    gradient: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
    emoji: '⚡',
  },
  {
    id: 'slate',
    name: 'Slate Dark',
    accent: '#64748B',
    accentForeground: '#ffffff',
    background: '#0F172A',
    surface: '#1E293B',
    border: '#334155',
    muted: '#475569',
    text: '#F8FAFC',
    textMuted: '#94A3B8',
    gradient: 'linear-gradient(135deg, #64748B, #475569)',
    emoji: '🪨',
  },
  {
    id: 'crimson',
    name: 'Crimson Red',
    accent: '#EF4444',
    accentForeground: '#ffffff',
    background: '#1a0808',
    surface: '#260d0d',
    border: '#3d1515',
    muted: '#5c2020',
    text: '#FEF2F2',
    textMuted: '#FCA5A5',
    gradient: 'linear-gradient(135deg, #EF4444, #DC2626)',
    emoji: '🔴',
  },
  {
    id: 'forest',
    name: 'Forest Deep',
    accent: '#22C55E',
    accentForeground: '#09090B',
    background: '#05120a',
    surface: '#0b1e13',
    border: '#133321',
    muted: '#1e5233',
    text: '#F0FDF4',
    textMuted: '#86EFAC',
    gradient: 'linear-gradient(135deg, #22C55E, #16A34A)',
    emoji: '🌲',
  },
  {
    id: 'gold',
    name: 'Royal Gold',
    accent: '#EAB308',
    accentForeground: '#09090B',
    background: '#14110a',
    surface: '#1e1a0e',
    border: '#332d18',
    muted: '#524a26',
    text: '#FEFCE8',
    textMuted: '#FDE047',
    gradient: 'linear-gradient(135deg, #EAB308, #CA8A04)',
    emoji: '👑',
  },
  {
    id: 'mini_dora',
    name: 'Mini Dora Mode 🦆',
    accent: '#B388FF',
    accentForeground: '#0F0B1A',
    background: '#0F0B1A',
    surface: '#1A1328',
    border: '#2D1F4A',
    muted: '#3D2F6A',
    text: '#EDE9FF',
    textMuted: '#9B8EC4',
    gradient: 'linear-gradient(135deg, #B388FF, #D6BCFA)',
    emoji: '🦆',
    passcodeProtected: true,
  },
];

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.style.setProperty('--accent', theme.accent);
  root.style.setProperty('--accent-fg', theme.accentForeground);
  root.style.setProperty('--bg', theme.background);
  root.style.setProperty('--surface', theme.surface);
  root.style.setProperty('--border', theme.border);
  root.style.setProperty('--muted', theme.muted);
  root.style.setProperty('--text', theme.text);
  root.style.setProperty('--text-muted', theme.textMuted);
  root.style.setProperty('--gradient', theme.gradient);
}

export function getThemeById(id: string): Theme {
  return THEMES.find(t => t.id === id) ?? THEMES[0];
}
