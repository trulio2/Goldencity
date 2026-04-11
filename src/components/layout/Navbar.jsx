import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'
import IoC from '../../ioc/index.ts'
import { themeStore } from '../../modules/theme/theme.store.ts'
import { SERVICES } from '../../types/services.types.ts'

const themeService = IoC.getOrCreateInstance(SERVICES.THEME)

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const theme = themeStore((state) => state.theme)
  const isDarkMode = theme !== 'light'

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Properties', href: '/properties' },
    { name: 'About', href: '/about' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Blog', href: '/blog' }
  ]

  return (
    <nav className="bg-white shadow-sm">
      <div className="container">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex items-center">
              <svg
                width="30"
                height="35"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="15" cy="20" r="10" stroke="#0682ff" />
                <circle
                  cx="15"
                  cy="20"
                  r="6"
                  stroke="#0682ff"
                  strokeWidth="3"
                />
              </svg>
              <span className="text-2xl font-bold text-primary-600 mt-1.5">
                GoldenCity
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-secondary-600 hover:text-primary-600 px-3 py-2 text-sm font-medium"
              >
                {item.name}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => themeService.setTheme()}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium transition-colors ${
                isDarkMode
                  ? 'border-secondary-700 bg-secondary-900 text-secondary-100 hover:border-primary-500 hover:text-primary-300'
                  : 'border-secondary-200 bg-white text-secondary-700 hover:border-primary-200 hover:text-primary-600'
              }`}
            >
              {isDarkMode ? <FiSun size={16} /> : <FiMoon size={16} />}
              {isDarkMode ? 'Light mode' : 'Dark mode'}
            </button>
            <button className="btn dark:border-primary-500 dark:hover:bg-primary-700">
              Connect
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => themeService.setTheme()}
              className={`inline-flex items-center justify-center rounded-full border p-2 transition-colors ${
                isDarkMode
                  ? 'border-secondary-700 bg-secondary-900 text-secondary-100'
                  : 'border-secondary-200 bg-white text-secondary-700'
              }`}
            >
              {isDarkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
            <button
              type="button"
              className="text-secondary-600 hover:text-primary-600"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="block px-3 py-2 text-base font-medium text-secondary-600 hover:text-primary-600 hover:bg-primary-50"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <button
                className="block px-3 py-2 text-base font-medium text-white bg-primary-600 hover:bg-primary-700"
                onClick={() => setIsOpen(false)}
              >
                Connect
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
