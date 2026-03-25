import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import {
  FileText,
  History,
  User,
  Upload,
  Sparkles,
  Sun,
  Moon,
} from 'lucide-react'
import { cn } from '../lib/cn'

const navItems = [
  { to: '/', label: 'Generator', icon: Sparkles, exact: true },
  { to: '/history', label: 'History', icon: History, exact: false },
  { to: '/profile', label: 'Profile', icon: User, exact: false },
  { to: '/import', label: 'Import', icon: Upload, exact: false },
]

export default function NavBar() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false
    const stored = localStorage.getItem('theme')
    if (stored) return stored === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100/80 bg-[#FFFAFA]/95 backdrop-blur-sm dark:border-gray-800/80 dark:bg-gray-950/95">
      <div className="flex w-full items-center justify-between px-4 sm:px-6 lg:px-10 h-16">
        {/* Brand */}
        <NavLink to="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient shadow-sm">
            <FileText size={16} className="text-white" />
          </div>
          <span className="text-base font-bold text-gray-900 tracking-tight dark:text-gray-100">
            Resume<span className="text-brand-600 dark:text-brand-400">AI</span>
          </span>
        </NavLink>

        {/* Desktop nav */}
        <nav className="hidden sm:flex items-center gap-0.5">
          {navItems.map(({ to, label, icon: Icon, exact }) => (
            <NavLink
              key={to}
              to={to}
              end={exact}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-150',
                  isActive
                    ? 'bg-brand-50 text-brand-600 dark:bg-brand-600/10 dark:text-brand-400'
                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100',
                )
              }
            >
              <Icon size={15} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right side: dark toggle + API docs */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            aria-label="Toggle dark mode"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-[#FFFAFA] text-gray-500 shadow-sm transition-all hover:bg-[#F5F5F5] hover:text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-100"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href="http://localhost:8000/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-[#FFFAFA] px-3.5 py-2 text-sm font-medium text-gray-600 shadow-sm transition-all hover:bg-[#F5F5F5] hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:border-gray-600"
          >
            API Docs
          </a>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <div className="flex sm:hidden border-t border-gray-100 bg-[#FFFAFA] dark:border-gray-800 dark:bg-gray-950">
        {navItems.map(({ to, label, icon: Icon, exact }) => (
          <NavLink
            key={to}
            to={to}
            end={exact}
            className={({ isActive }) =>
              cn(
                'flex flex-1 flex-col items-center gap-1 py-2.5 text-xs font-medium transition-colors',
                isActive
                  ? 'text-brand-600 dark:text-brand-400'
                  : 'text-gray-400 dark:text-gray-500',
              )
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </div>
    </header>
  )
}
