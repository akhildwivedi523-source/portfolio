import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, AlertCircle } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold">
            04 / Academic Journey
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-emerald-950 dark:text-emerald-50">
            Education
          </h2>
          <p className="mt-3 text-base text-emerald-900/75 dark:text-emerald-100/70">
            Academic background and timeline. Exact institute name, degree, and year
            are kept as editable placeholders until verified.
          </p>
        </motion.div>

        <div className="relative pl-6 sm:pl-8 border-l-2 border-emerald-500/30 space-y-8">
          {EDUCATION.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[33px] sm:-left-[41px] top-6 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 ring-4 ring-[#f4faf7] dark:ring-[#060d0a]"
              >
                <span className="h-2 w-2 rounded-full bg-white dark:bg-[#060d0a]" />
              </span>

              <div className="glass-card rounded-3xl p-6 sm:p-8 hover:border-emerald-500/45 transition-all">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-600 dark:text-emerald-300">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-emerald-950 dark:text-emerald-50">
                        {item.institution}
                      </h3>
                      <p className="mt-1 text-base font-medium text-emerald-700 dark:text-emerald-300">
                        {item.degree}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                    {item.status}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-4 text-sm text-emerald-900/75 dark:text-emerald-100/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-emerald-500" />
                    {item.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-500" />
                    {item.location}
                  </span>
                </div>

                <ul className="mt-5 space-y-2 pt-5 border-t border-emerald-500/15">
                  {item.highlights.map((note, nIdx) => (
                    <li
                      key={nIdx}
                      className="flex items-start gap-2.5 text-sm text-emerald-900/80 dark:text-emerald-100/75"
                    >
                      <AlertCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
