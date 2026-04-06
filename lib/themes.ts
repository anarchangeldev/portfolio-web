export type ThemeName = 'matrix' | 'claude' | 'dracula' | 'nord' | 'phosphor' | 'paper' | 'solarized';
export const defaultTheme = 'matrix'

export interface ThemeDefinition {
  id: ThemeName;
  label: string;
  preview: string; // accent color hex for swatch
}

export const themes: ThemeDefinition[] = [
  { id: 'matrix',    label: 'Matrix',    preview: '#22c55e' },
  { id: 'claude',    label: 'Claude',    preview: '#e8912f' },
  { id: 'dracula',   label: 'Dracula',   preview: '#ff79c6' },
  { id: 'nord',      label: 'Nord',      preview: '#88c0d0' },
  { id: 'phosphor',  label: 'Phosphor',  preview: '#ffb000' },
  { id: 'paper',     label: 'Paper',     preview: '#2d6a4f' },
  { id: 'solarized', label: 'Solarized', preview: '#268bd2' },
];
