import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon, Download } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { useTheme } from '../../hooks/useTheme'
import './Navbar.css'

const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#about' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Projets', href: '#projets' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleNav = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a
            href="#accueil"
            className="navbar-logo"
            onClick={(e) => {
              e.preventDefault()
              handleNav('#accueil')
            }}
          >
            <span className="navbar-logo-mark">{siteConfig.initials}</span>
            <span className="navbar-logo-text">{siteConfig.name}</span>
          </a>

          <nav className="navbar-links" aria-label="Navigation principale">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNav(l.href)
                }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="navbar-actions">
            {siteConfig.resumeUrl && (
              <a
                href={siteConfig.resumeUrl}
                download
                className="btn btn-ghost navbar-cv hide-mobile"
              >
                <Download size={16} /> CV
              </a>
            )}
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Passer en mode ${theme === 'dark' ? 'clair' : 'sombre'}`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="navbar-burger show-mobile"
              onClick={() => setOpen(true)}
              aria-label="Ouvrir le menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mobile-menu-top">
              <span className="navbar-logo-mark">{siteConfig.initials}</span>
              <button
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label="Changer de thème"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                className="navbar-burger"
                onClick={() => setOpen(false)}
                aria-label="Fermer le menu"
              >
                <X size={24} />
              </button>
            </div>
            <nav className="mobile-menu-links">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.06 }}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNav(l.href)
                  }}
                >
                  <span className="mobile-menu-num">0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <div className="mobile-menu-footer">
              {siteConfig.resumeUrl && (
                <a href={siteConfig.resumeUrl} download className="btn btn-ghost">
                  <Download size={16} /> Télécharger le CV
                </a>
              )}
              <span className="mobile-menu-loc">{siteConfig.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
