import { motion } from 'framer-motion';
import { Layout, Code2, Database, Compass, Info } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';

const CATEGORY_ICONS = {
  Layout,
  Code2,
  Database,
  Compass,
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold">
              02 / Technical Toolkit
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-emerald-950 dark:text-emerald-50">
              Skills &amp; Areas of Interest
            </h2>
            <p className="mt-3 text-base text-emerald-900/75 dark:text-emerald-100/70">
              Technologies I work with and domains I am actively exploring—presented
              honestly with editable labels rather than arbitrary percentages.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20">
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span>Editable skill tags in src/data/portfolio.js</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.icon] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card rounded-3xl p-6 sm:p-7 hover:border-emerald-500/40 transition-all group"
              >
                <div className="flex items-center gap-3.5 mb-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-600 dark:text-emerald-300 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-emerald-950 dark:text-emerald-50">
                      {category.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-emerald-800/70 dark:text-emerald-200/65">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-white/60 dark:bg-[#07150f]/80 border border-emerald-500/15 hover:border-emerald-500/40 transition-colors"
                    >
                      <span className="font-semibold text-sm sm:text-base text-emerald-950 dark:text-emerald-50">
                        {skill.name}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                        {skill.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
