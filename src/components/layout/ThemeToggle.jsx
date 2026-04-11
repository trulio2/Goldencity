import { FiMoon, FiSun } from 'react-icons/fi'
import IoC from '../../ioc/index.ts'
import { SERVICES } from '../../types/services.types.ts'

const themeService = IoC.getOrCreateInstance(SERVICES.THEME)

function ThemeToggle({ className = '', size = 18 }) {
  const theme = themeService.getTheme()
  const isDarkMode = theme !== 'light'

  return (
    <button
      type="button"
      onClick={() => themeService.setTheme()}
      className={`inline-flex items-center justify-center rounded-full border border-secondary-200 dark:border-secondary-600 bg-white dark:bg-secondary-700 text-secondary-700 dark:text-secondary-200 hover:border-primary-200 dark:hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 p-2 transition-colors ${className}`}
    >
      {isDarkMode ? <FiSun size={size} /> : <FiMoon size={size} />}
    </button>
  )
}

export default ThemeToggle
