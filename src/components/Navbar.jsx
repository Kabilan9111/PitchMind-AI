import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Menu, X, ChevronRight } from 'lucide-react'

const navLinks = [
  { label: 'Product',     href: '#features'   },
  { label: 'Live',        href: '#live-match'  },
  { label: 'Analytics',   href: '#analytics'  },
  { label: 'Players',     href: '#players'    },
  { label: 'Predictions', href: '#predictions'},
  { label: 'Pricing',     href: '#pricing'    },
  { label: 'About',       href: '#about'      },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? 'rgba(2, 4, 9, 0.85)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(148,163,184,0.08)' : 'none',
        }}
      >
        <div className="container-max">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="#"
              className="flex items-center gap-3 no-underline"
              whileHover={{ scale: 1.02 }}
            >
              <div
                className="flex items-center justify-center w-10 h-10 rounded-xl"
                style={{
                  background: 'linear-gradient(135deg, #0ea5e9, #10b981)',
                  boxShadow: '0 0 20px rgba(14,165,233,0.4)',
                }}
              >
                <Brain size={20} color="#fff" strokeWidth={2.5} />
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.25rem',
                  letterSpacing: '-0.02em',
                }}
                className="gradient-text-premium"
              >
                PitchMind AI
              </span>
            </motion.a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + 0.3 }}
                  style={{
                    color: 'var(--color-text-secondary)',
                    fontFamily: 'var(--font-body)',
                    fontWeight: 500,
                    fontSize: '0.875rem',
                    letterSpacing: '0.01em',
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                  }}
                  whileHover={{ color: '#f0f4ff' }}
                  className="hover:text-white"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <motion.a
                href="#live-match"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="btn-ghost flex items-center gap-2"
                style={{ textDecoration: 'none', fontSize: '0.85rem', padding: '10px 22px' }}
              >
                Sign In
              </motion.a>
              <motion.a
                href="#predictions"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="btn-primary flex items-center gap-2"
                style={{ textDecoration: 'none', fontSize: '0.85rem', padding: '10px 22px' }}
              >
                Get Started <ChevronRight size={14} />
              </motion.a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 rounded-lg"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} color="#f0f4ff" /> : <Menu size={20} color="#f0f4ff" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-0 right-0 z-40 p-6"
            style={{
              background: 'rgba(2,4,9,0.97)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(148,163,184,0.1)',
            }}
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    color: 'var(--color-text-secondary)',
                    textDecoration: 'none',
                    fontWeight: 500,
                    padding: '12px 0',
                    borderBottom: '1px solid rgba(148,163,184,0.08)',
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
              <a href="#predictions" className="btn-primary text-center mt-2" style={{ textDecoration: 'none' }}>
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
