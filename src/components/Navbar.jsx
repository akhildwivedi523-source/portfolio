import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav shadow-lg shadow-emerald-950/10' : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between"
      >
        {/* Brand Monogram */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-emerald-950 dark:text-emerald-50 font-display font-bold tracking-tight"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600/15 dark:bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 group-hover:scale-105 group-hover:bg-emerald-500/25 transition-all">
            <Terminal className="w-4 h-4" />
          </span>
          <span className="text-lg">
            {PERSONAL_INFO.initials}
            <span className="text-emerald-500">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-emerald-900/80 dark:text-emerald-100/75 hover:text-emerald-700 dark:hover:text-emerald-300 hover:bg-emerald-500/10 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-600/20 dark:border-emerald-400/20 bg-white/60 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 hover:border-emerald-500/50 hover:bg-emerald-500/15 transition-all cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-emerald-300" />
            ) : (
              <Moon className="w-4 h-4 text-emerald-700" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-emerald-950 shadow-sm shadow-emerald-500/25 transition-all"
          >
            Hire / Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-600/20 dark:border-emerald-400/20 bg-white/60 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-100 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden glass-nav border-t border-emerald-500/15"
          >
            <div className="px-4 py-4 space-y-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="block px-4 py-2.5 rounded-xl text-sm font-medium text-emerald-950 dark:text-emerald-100 hover:bg-emerald-500/15 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PERSONAL_INFO.resume.url}
                download={PERSONAL_INFO.resume.fileName}
                onClick={handleNavClick}
                className="block mt-2 px-4 py-2.5 rounded-xl text-center text-sm font-semibold bg-emerald-600 dark:bg-emerald-500 text-white dark:text-emerald-950"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
