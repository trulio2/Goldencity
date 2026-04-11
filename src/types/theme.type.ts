export type Theme = 'light' | 'dark'

export const THEMES: Theme[] = ['dark', 'light']

export interface IThemeService {
  getTheme(): Theme
  setTheme(): void
}

export interface themeState {
  theme: Theme
  setTheme: (theme: Theme) => void
}
