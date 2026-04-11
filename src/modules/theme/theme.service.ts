import {
  type IThemeService,
  type Theme,
  THEMES
} from '../../types/theme.type.ts'
import { themeStore } from './theme.store.ts'

class ThemeService implements IThemeService {
  constructor() {}

  public getTheme(): Theme {
    return themeStore((state) => state.theme)
  }

  public setTheme(newTheme: Theme): void {
    const { setTheme } = themeStore.getState()

    document.documentElement.classList.remove(...THEMES)
    document.documentElement.classList.add(newTheme)

    setTheme(newTheme)
  }
}

export default ThemeService
