export type ThemeName = 'matrix' | 'claude' | 'dracula' | 'nord' | 'phosphor' | 'paper' | 'solarized';
export const defaultTheme: ThemeName = 'matrix';

export interface ThemeColors {
  bg:       string;
  surface:  string;
  primary:  string;
  secondary: string;
  accent:   string;
  border:   string;
  muted:    string;
  textBody: string;
}

export interface ThemeDefinition {
  id:         ThemeName;
  label:      string;
  preview:    string; // accent color hex for swatch
  crtEnabled: boolean;
  colors:     ThemeColors;
}

export const themes: ThemeDefinition[] = [
  {
    id: 'matrix', label: 'Matrix', preview: '#22c55e', crtEnabled: true,
    colors: { bg: '#0d1117', surface: '#161b22', primary: '#22c55e', secondary: '#86efac', accent: '#22d3ee', border: '#21262d', muted: '#4d7a5c', textBody: '#c9d1d9' },
  },
  {
    id: 'claude', label: 'Claude', preview: '#e8912f', crtEnabled: true,
    colors: { bg: '#1a1a1a', surface: '#252525', primary: '#e8912f', secondary: '#f5b45a', accent: '#7dd3fc', border: '#333333', muted: '#666666', textBody: '#e0e0e0' },
  },
  {
    id: 'dracula', label: 'Dracula', preview: '#ff79c6', crtEnabled: true,
    colors: { bg: '#282a36', surface: '#343746', primary: '#ff79c6', secondary: '#bd93f9', accent: '#8be9fd', border: '#44475a', muted: '#6272a4', textBody: '#f8f8f2' },
  },
  {
    id: 'nord', label: 'Nord', preview: '#88c0d0', crtEnabled: true,
    colors: { bg: '#2e3440', surface: '#3b4252', primary: '#88c0d0', secondary: '#81a1c1', accent: '#5e81ac', border: '#434c5e', muted: '#4c566a', textBody: '#d8dee9' },
  },
  {
    id: 'phosphor', label: 'Phosphor', preview: '#ffb000', crtEnabled: true,
    colors: { bg: '#0c0900', surface: '#1a1200', primary: '#ffb000', secondary: '#ff8c00', accent: '#ffd700', border: '#2a1f00', muted: '#5a4200', textBody: '#e8c060' },
  },
  {
    id: 'paper', label: 'Paper', preview: '#2d6a4f', crtEnabled: false,
    colors: { bg: '#f5f0e8', surface: '#ede8df', primary: '#2d6a4f', secondary: '#52b788', accent: '#1b6ca8', border: '#c8bfb0', muted: '#8a7f72', textBody: '#1a1a1a' },
  },
  {
    id: 'solarized', label: 'Solarized', preview: '#268bd2', crtEnabled: false,
    colors: { bg: '#fdf6e3', surface: '#eee8d5', primary: '#268bd2', secondary: '#2aa198', accent: '#cb4b16', border: '#d3cbb8', muted: '#93a1a1', textBody: '#586e75' },
  },
];
