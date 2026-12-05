import { Github, Linkedin, Mail, Phone, ArrowUp } from 'lucide-react';
import { CONTACT_INFO, FOOTER_INFO, PERSONAL_INFO } from '../data/portfolio';

export default function Footer({ onNotify }) {
  const currentYear = new Date().getFullYear();

  const handlePlaceholder = (e, url, message) => {
    if (!url) {
      e.preventDefault();
      onNotify?.(message);
    }
  };

  return (
    <footer className="border-t border-emerald-500/15 bg-white/50 dark:bg-[#040a07]/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-bold text-emerald-950 dark:text-emerald-50">
              {FOOTER_INFO.credit}
            </p>
            <p className="mt-1 text-sm text-emerald-900/70 dark:text-emerald-200/70">
              {FOOTER_INFO.tagline}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={CONTACT_INFO.github.url || '#contact'}
              target={CONTACT_INFO.github.url ? '_blank' : undefined}
              rel={CONTACT_INFO.github.url ? 'noreferrer' : undefined}
              onClick={(e) =>
                handlePlaceholder(
                  e,
                  CONTACT_INFO.github.url,
                  `GitHub (${CONTACT_INFO.github.label}) is a placeholder. Update src/data/portfolio.js.`
                )
              }
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl glass-card text-emerald-900 dark:text-emerald-200 hover:text-emerald-600 dark:hover:text-emerald-300 hover:border-emerald-500/45 transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_INFO.linkedin.url || '#contact'}
              target={CONTACT_INFO.linkedin.url ? '_blank' : undefined}
              rel={CONTACT_INFO.linkedin.url ? 'noreferrer' : undefined}
              onClick={(e) =>
                handlePlaceholder(
                  e,
                  CONTACT_INFO.linkedin.url,
                  `LinkedIn (${CONTACT_INFO.linkedin.label}) is a placeholder. Update src/data/portfolio.js.`
                )
              }
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl glass-card text-emerald-900 dark:text-emerald-200 hover:text-emerald-600 dark:hover:text-emerald-300 hover:border-emerald-500/45 transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              onClick={(e) =>
                handlePlaceholder(
                  e,
                  CONTACT_INFO.emailIsPlaceholder ? '' : CONTACT_INFO.email,
                  `Email (${CONTACT_INFO.email}) is a placeholder. Update src/data/portfolio.js.`
                )
              }
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl glass-card text-emerald-900 dark:text-emerald-200 hover:text-emerald-600 dark:hover:text-emerald-300 hover:border-emerald-500/45 transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
            {CONTACT_INFO.phone?.display && (
              <a
                href={CONTACT_INFO.phone.href}
                aria-label="Phone"
                className="flex h-10 w-10 items-center justify-center rounded-xl glass-card text-emerald-900 dark:text-emerald-200 hover:text-emerald-600 dark:hover:text-emerald-300 hover:border-emerald-500/45 transition-all"
              >
                <Phone className="w-4 h-4" />
              </a>
            )}
            <a
              href="#top"
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500 hover:text-white dark:hover:text-emerald-950 transition-all"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-emerald-500/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-emerald-900/65 dark:text-emerald-200/60">
          <p>
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p>{PERSONAL_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
