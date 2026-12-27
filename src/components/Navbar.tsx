import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navItems, site } from '../data/portfolio'

type NavbarProps = {
  activeId: string
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

function isNavActive(itemId: string, activeId: string) {
  if (itemId === 'about') return activeId === 'about' || activeId === 'hero'
  if (itemId === 'experience') return activeId === 'experience' || activeId === 'education'
  if (itemId === 'projects') return activeId === 'projects' || activeId === 'skills'
  return activeId === itemId
}

export function Navbar({ activeId, theme, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <header className="sticky top-[30px] z-40 border-b-2 border-[#1b2430] bg-[#f4f5f2] md:top-[38px] dark:border-[#d7dee6] dark:bg-[#121820]">
      <div className="flex items-center justify-between px-5 py-4 md:px-10">
        <a href="#hero" className="text-lg font-semibold tracking-tight" onClick={closeMenu}>
          {site.name}
        </a>

        <div className="hidden items-center gap-6 md:flex">
          <nav className="flex items-center gap-7" aria-label="Primary">
            {navItems.map((item) => {
              const active = isNavActive(item.id, activeId)
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="relative pb-1 text-[15px] font-medium"
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                  {active ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute right-0 -bottom-0.5 left-0 h-[2px] bg-accent"
                    />
                  ) : null}
                </a>
              )
            })}
          </nav>
          <a href={site.resumePath} download={site.resumeFileName} className="text-link">
            Resume
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            className="grid h-9 w-9 place-items-center border border-[#1b2430] transition-colors hover:border-accent hover:text-accent dark:border-[#d7dee6]"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            className="grid h-9 w-9 place-items-center border border-[#1b2430] dark:border-[#d7dee6]"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center border border-[#1b2430] md:hidden dark:border-[#d7dee6]"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="border-t border-[#1b2430]/15 px-5 py-5 md:hidden dark:border-white/15"
            aria-label="Mobile"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={closeMenu}
                  className={`font-display text-3xl font-extrabold ${
                    isNavActive(item.id, activeId) ? 'text-accent' : ''
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={site.resumePath}
                download={site.resumeFileName}
                onClick={closeMenu}
                className="btn-secondary mt-1 w-fit"
              >
                Download resume
              </a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
