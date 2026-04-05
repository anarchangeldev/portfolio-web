export type ThemeName = 'matrix' | 'claude' | 'dracula' | 'nord' | 'phosphor';
export const defaultTheme = 'matrix'

export interface ThemeDefinition {
  id: ThemeName;
  label: string;
  preview: string; // accent color hex for swatch
}

export const themes: ThemeDefinition[] = [
  { id: 'matrix',   label: 'Matrix',   preview: '#22c55e' },
  { id: 'claude',   label: 'Claude',   preview: '#e8912f' },
  { id: 'dracula',  label: 'Dracula',  preview: '#ff79c6' },
  { id: 'nord',     label: 'Nord',     preview: '#88c0d0' },
  { id: 'phosphor', label: 'Phosphor', preview: '#ffb000' },
];
