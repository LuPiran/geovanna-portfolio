import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CloseIcon, MenuIcon } from './Icons'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'What I Do' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }

    document.body.style.overflow = open ? 'hidden' : ''
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || open ? 'bg-cream/95 shadow-[0_10px_30px_rgba(11,37,69,0.08)] backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="section-shell flex items-center justify-between gap-3 py-4">
          <a href="#home" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-teal text-gold-soft">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M12 20s-7-4.4-7-9.2C5 8.1 7.1 6 9.6 6c1.4 0 2.5.6 3.1 1.6C13.3 6.6 14.4 6 15.8 6 18.3 6 20.4 8.1 20.4 10.8 20.4 15.6 12 20 12 20Z" />
              </svg>
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block font-display text-lg text-teal">Geovanna</span>
              <span className="block truncate text-xs tracking-[0.18em] text-muted uppercase">Care Portfolio</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {links
              .filter((link) => link.href !== '#home')
              .map((link) => (
                <a key={link.href} href={link.href} className="text-sm font-medium text-ink/80 transition hover:text-teal">
                  {link.label}
                </a>
              ))}
            <a
              href="#contact"
              className="rounded-full bg-teal px-4 py-2 text-sm font-medium text-cream transition hover:bg-teal-deep"
            >
              Get in touch
            </a>
          </nav>

          <button
            type="button"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-teal/15 bg-white text-teal shadow-sm lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="site-sidebar"
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu overlay"
              className="fixed inset-0 z-[60] bg-teal-deep/45 backdrop-blur-[2px] lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            <motion.aside
              id="site-sidebar"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="fixed inset-y-0 right-0 z-[70] flex w-[min(86vw,340px)] flex-col bg-cream shadow-[-20px_0_50px_rgba(7,24,44,0.18)] lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            >
              <div className="flex items-center justify-between border-b border-teal/10 px-5 py-5">
                <div>
                  <p className="font-display text-xl text-teal">Geovanna</p>
                  <p className="text-xs tracking-[0.16em] text-muted uppercase">Navigation</p>
                </div>
                <button
                  type="button"
                  className="grid h-11 w-11 place-items-center rounded-full bg-teal text-cream"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <CloseIcon />
                </button>
              </div>

              <nav className="flex flex-1 flex-col gap-2 overflow-y-auto px-4 py-5">
                {links.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                    className="rounded-2xl px-4 py-3 text-lg font-medium text-ink transition hover:bg-white"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <div className="border-t border-teal/10 p-5">
                <a
                  href="#contact"
                  className="flex items-center justify-center rounded-full bg-teal px-4 py-3 text-sm font-medium text-cream"
                  onClick={() => setOpen(false)}
                >
                  Get in touch
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
