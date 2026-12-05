import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Award,
  Presentation,
  Trophy,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { CREDENTIALS } from '../data/portfolio';

const SECTION_ICONS = {
  Briefcase,
  Award,
  Presentation,
  Trophy,
};

export default function Credentials() {
  const [activeTab, setActiveTab] = useState('all');

  const visibleSections =
    activeTab === 'all'
      ? CREDENTIALS.sections
      : CREDENTIALS.sections.filter((sec) => sec.id === activeTab);

  return (
    <section id="experience" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold">
              05 / Growth &amp; Milestones
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-emerald-950 dark:text-emerald-50">
              Experience &amp; Certifications
            </h2>
            <p className="mt-3 text-base text-emerald-900/75 dark:text-emerald-100/70">
              Dedicated sections for internships, certifications, workshops, and
              achievements—easy to populate as verified milestones are earned.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter experience and certifications"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-emerald-950 shadow-sm'
                  : 'glass-card text-emerald-900/80 dark:text-emerald-200/80 hover:border-emerald-500/40'
              }`}
            >
              All Sections
            </button>
            {CREDENTIALS.sections.map((section) => (
              <button
                key={section.id}
                type="button"
                role="tab"
                aria-selected={activeTab === section.id}
                onClick={() => setActiveTab(section.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                  activeTab === section.id
                    ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-emerald-950 shadow-sm'
                    : 'glass-card text-emerald-900/80 dark:text-emerald-200/80 hover:border-emerald-500/40'
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Separate Cards for Internships, Certifications, Workshops, Achievements */}
        <div className="grid md:grid-cols-2 gap-6">
          {visibleSections.map((section, idx) => {
            const Icon = SECTION_ICONS[section.icon] || Briefcase;
            const hasItems = section.items && section.items.length > 0;

            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:border-emerald-500/40 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-600 dark:text-emerald-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-emerald-950 dark:text-emerald-50">
                        {section.label}
                      </h3>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                      {hasItems ? `${section.items.length} Listed` : 'Ready to Update'}
                    </span>
                  </div>

                  {hasItems ? (
                    <div className="space-y-3">
                      {section.items.map((entry) => (
                        <div
                          key={entry.id}
                          className="rounded-2xl p-4 bg-white/60 dark:bg-[#07150f]/80 border border-emerald-500/15"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-semibold text-sm sm:text-base text-emerald-950 dark:text-emerald-50">
                                {entry.title}
                              </h4>
                              <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                                {entry.organization} • {entry.date}
                              </p>
                            </div>
                            {entry.link && (
                              <a
                                href={entry.link}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`Verify ${entry.title}`}
                                className="text-emerald-600 dark:text-emerald-300 hover:underline"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                          {entry.description && (
                            <p className="mt-2 text-xs sm:text-sm text-emerald-900/75 dark:text-emerald-100/70">
                              {entry.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-2xl p-5 sm:p-6 border border-dashed border-emerald-500/30 bg-emerald-500/5 dark:bg-[#07150f]/60 text-center space-y-2.5">
                      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <p className="font-medium text-sm sm:text-base text-emerald-950 dark:text-emerald-100">
                        {CREDENTIALS.emptyStateTitle}
                      </p>
                      <p className="text-xs sm:text-sm text-emerald-900/70 dark:text-emerald-200/65">
                        {section.emptyHint}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
