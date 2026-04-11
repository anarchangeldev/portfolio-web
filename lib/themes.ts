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

/* Contrast targets: muted/bg ≥ 4.5:1 (WCAG AA normal text) where possible.
   Measured 2026-04-08. Re-run the contrast audit in preview_eval if colours change. */
export const themes: ThemeDefinition[] = [
  {
    id: 'matrix', label: 'Matrix', preview: '#22c55e', crtEnabled: true,
    colors: { bg: '#0d1117', surface: '#161b22', primary: '#22c55e', secondary: '#86efac', accent: '#22d3ee', border: '#21262d', muted: '#5f9170', textBody: '#c9d1d9' },
  },
  {
    id: 'claude', label: 'Claude', preview: '#e8912f', crtEnabled: true,
    colors: { bg: '#1a1a1a', surface: '#252525', primary: '#e8912f', secondary: '#f5b45a', accent: '#7dd3fc', border: '#333333', muted: '#888888', textBody: '#e0e0e0' },
  },
  {
    id: 'dracula', label: 'Dracula', preview: '#ff79c6', crtEnabled: true,
    colors: { bg: '#282a36', surface: '#343746', primary: '#ff79c6', secondary: '#bd93f9', accent: '#8be9fd', border: '#44475a', muted: '#8090c0', textBody: '#f8f8f2' },
  },
  {
    id: 'nord', label: 'Nord', preview: '#88c0d0', crtEnabled: true,
    colors: { bg: '#2e3440', surface: '#3b4252', primary: '#88c0d0', secondary: '#81a1c1', accent: '#82a3c6', border: '#434c5e', muted: '#969fb3', textBody: '#d8dee9' },
  },
  {
    id: 'phosphor', label: 'Phosphor', preview: '#ffb000', crtEnabled: true,
    colors: { bg: '#0c0900', surface: '#1a1200', primary: '#ffb000', secondary: '#ff8c00', accent: '#ffd700', border: '#2a1f00', muted: '#8a7030', textBody: '#e8c060' },
  },
  {
    id: 'paper', label: 'Paper', preview: '#2d6a4f', crtEnabled: false,
    colors: { bg: '#f5f0e8', surface: '#ede8df', primary: '#2d6a4f', secondary: '#28734e', accent: '#1b6ca8', border: '#c8bfb0', muted: '#706558', textBody: '#1a1a1a' },
  },
  {
    id: 'solarized', label: 'Solarized', preview: '#268bd2', crtEnabled: false,
    colors: { bg: '#fdf6e3', surface: '#eee8d5', primary: '#1a6fa0', secondary: '#1f7a73', accent: '#cb4b16', border: '#d3cbb8', muted: '#586e75', textBody: '#586e75' },
  },
];
