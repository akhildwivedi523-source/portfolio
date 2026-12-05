import { motion } from 'framer-motion';
import { Sparkles, BookOpen, Hammer, Target } from 'lucide-react';
import { ABOUT_INFO, PERSONAL_INFO } from '../data/portfolio';

const ICON_MAP = {
  Sparkles,
  BookOpen,
  Hammer,
};

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold">
            01 / Introduction
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-emerald-950 dark:text-emerald-50">
            {ABOUT_INFO.heading}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Narrative & Career Objective */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 space-y-5"
          >
            {ABOUT_INFO.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base sm:text-[17px] leading-relaxed text-emerald-900/85 dark:text-emerald-100/80"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-4 mt-4 border-t border-emerald-500/15">
              <div className="flex items-start gap-3.5 rounded-2xl bg-emerald-500/8 dark:bg-emerald-500/10 border border-emerald-500/20 p-4 sm:p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider font-semibold text-emerald-700 dark:text-emerald-300">
                    Career Objective
                  </p>
                  <p className="mt-1 text-sm sm:text-base leading-relaxed text-emerald-950 dark:text-emerald-100">
                    {PERSONAL_INFO.careerObjective}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Three Mindset Cards */}
          <div className="lg:col-span-5 grid gap-4">
            {ABOUT_INFO.highlights.map((card, index) => {
              const Icon = ICON_MAP[card.icon] || Sparkles;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="glass-card rounded-2xl p-5 sm:p-6 hover:border-emerald-500/45 hover:-translate-y-1 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-600 dark:text-emerald-300 group-hover:bg-emerald-500 group-hover:text-white dark:group-hover:text-emerald-950 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-emerald-950 dark:text-emerald-50">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-emerald-900/75 dark:text-emerald-100/70">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
