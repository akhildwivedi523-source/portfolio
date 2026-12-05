import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { CONTACT_INFO, PERSONAL_INFO } from '../data/portfolio';

export default function Hero({ onNotify }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = PERSONAL_INFO.rotatingRoles;

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [roles.length]);

  const handleSocialClick = (e, item, platformName) => {
    if (!item.url) {
      e.preventDefault();
      onNotify?.(
        `${platformName} profile link is currently a placeholder (${item.label}). Update src/data/portfolio.js to publish your live link.`
      );
    }
  };

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden emerald-grid-bg"
    >
      {/* Ambient Emerald Glow Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl dark:bg-emerald-500/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[26rem] w-[26rem] rounded-full bg-teal-400/15 blur-3xl dark:bg-emerald-400/10"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Eyebrow & Location Pills */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                {PERSONAL_INFO.eyebrow}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-emerald-900/75 dark:text-emerald-200/75 bg-white/60 dark:bg-emerald-950/60 border border-emerald-500/20">
                <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-emerald-950 dark:text-emerald-50">
              Building Digital{' '}
              <span className="text-gradient-emerald">Experiences</span> That
              Matter.
            </h1>

            {/* Animated Role Ticker */}
            <div className="flex flex-wrap items-center gap-2.5 text-base sm:text-lg font-medium text-emerald-900/85 dark:text-emerald-100/85">
              <span className="font-mono text-sm uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                &gt;_
              </span>
              <span>Aspiring</span>
              <span className="relative inline-flex h-8 min-w-[180px] items-center overflow-hidden rounded-lg bg-emerald-500/12 dark:bg-emerald-500/15 px-3 border border-emerald-500/25">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[roleIndex]}
                    initial={{ y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -16, opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="font-mono text-sm sm:text-base font-semibold text-emerald-700 dark:text-emerald-300"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg leading-relaxed text-emerald-900/80 dark:text-emerald-100/75 max-w-2xl">
              {PERSONAL_INFO.heroDescription}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-emerald-600 hover:bg-emerald-500 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-emerald-950 shadow-lg shadow-emerald-600/25 hover:-translate-y-0.5 transition-all"
              >
                View My Projects
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.resume.url}
                download={PERSONAL_INFO.resume.fileName}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm glass-card text-emerald-950 dark:text-emerald-100 hover:border-emerald-500/50 hover:-translate-y-0.5 transition-all"
              >
                <Download className="w-4 h-4 text-emerald-500" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border border-emerald-600/25 dark:border-emerald-400/25 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-500/10 hover:-translate-y-0.5 transition-all"
              >
                <Mail className="w-4 h-4 text-emerald-500" />
                Contact Me
              </a>
            </div>

            {/* Social Icons & Title */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <div className="flex items-center gap-2.5">
                <a
                  href={CONTACT_INFO.github.url || '#contact'}
                  target={CONTACT_INFO.github.url ? '_blank' : undefined}
                  rel={CONTACT_INFO.github.url ? 'noreferrer' : undefined}
                  onClick={(e) => handleSocialClick(e, CONTACT_INFO.github, 'GitHub')}
                  aria-label="GitHub Profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl glass-card text-emerald-900 dark:text-emerald-200 hover:text-emerald-600 dark:hover:text-emerald-300 hover:border-emerald-500/50 hover:-translate-y-0.5 transition-all"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={CONTACT_INFO.linkedin.url || '#contact'}
                  target={CONTACT_INFO.linkedin.url ? '_blank' : undefined}
                  rel={CONTACT_INFO.linkedin.url ? 'noreferrer' : undefined}
                  onClick={(e) => handleSocialClick(e, CONTACT_INFO.linkedin, 'LinkedIn')}
                  aria-label="LinkedIn Profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl glass-card text-emerald-900 dark:text-emerald-200 hover:text-emerald-600 dark:hover:text-emerald-300 hover:border-emerald-500/50 hover:-translate-y-0.5 transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
              <span className="h-5 w-px bg-emerald-500/25 hidden sm:block" />
              <p className="text-xs sm:text-sm font-mono text-emerald-800/75 dark:text-emerald-300/75">
                {PERSONAL_INFO.title}
              </p>
            </div>
          </motion.div>

          {/* Right Profile Card Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-emerald-500/25 via-teal-400/10 to-emerald-300/20 blur-2xl"
              />
              <div className="relative glass-card rounded-3xl p-4 sm:p-5 overflow-hidden group">
                <div className="relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-emerald-950">
                  <img
                    src={PERSONAL_INFO.profileImage.src}
                    alt={PERSONAL_INFO.profileImage.alt}
                    className="w-full h-auto object-cover aspect-[10/11] group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>

                {/* Bottom Card Meta */}
                <div className="mt-4 flex items-center justify-between gap-3 px-1">
                  <div>
                    <p className="font-display font-bold text-base text-emerald-950 dark:text-emerald-50">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="text-xs text-emerald-800/75 dark:text-emerald-300/75">
                      {PERSONAL_INFO.educationSummary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                    <Sparkles className="w-3.5 h-3.5" />
                    Open to Learn
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
