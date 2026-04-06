export type FontName = 'jetbrains' | 'firacode' | 'comic-sans';
export const defaultFont: FontName = 'jetbrains';

export interface FontDefinition {
  id: FontName;
  label: string;
}

export const fonts: FontDefinition[] = [
  { id: 'jetbrains',   label: 'JetBrains Mono' },
  { id: 'firacode',    label: 'Fira Code'       },
  { id: 'comic-sans',  label: 'Comic Sans'      },
];
