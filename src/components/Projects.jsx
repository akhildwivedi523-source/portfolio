import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  CheckCircle2,
  FolderGit2,
  X,
  PlusCircle,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

export default function Projects({ onNotify }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleLinkAction = (e, url, fallbackMessage, project) => {
    if (!url) {
      e.preventDefault();
      setSelectedProject(project);
      onNotify?.(fallbackMessage);
    }
  };

  return (
    <section id="projects" className="py-20 sm:py-28 relative">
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
              03 / Featured Work
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-emerald-950 dark:text-emerald-50">
              Featured Projects
            </h2>
            <p className="mt-3 text-base text-emerald-900/75 dark:text-emerald-100/70">
              Ideas turned into digital concepts and practical builds. New projects can
              be added anytime in <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-emerald-500/12">src/data/portfolio.js</code>.
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-3xl overflow-hidden flex flex-col hover:border-emerald-500/45 hover:-translate-y-1 transition-all group"
            >
              {/* Screenshot Preview */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="relative block w-full text-left overflow-hidden border-b border-emerald-500/15 bg-emerald-950 cursor-pointer"
                aria-label={`Inspect ${project.title} details`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#060d0a]/80 text-emerald-300 border border-emerald-400/30 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
                <div className="absolute top-3.5 right-3.5">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 backdrop-blur-md">
                    {project.status}
                  </span>
                </div>
              </button>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold text-emerald-950 dark:text-emerald-50">
                    {project.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-mono text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer shrink-0 pt-1"
                  >
                    Details &rarr;
                  </button>
                </div>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-emerald-900/80 dark:text-emerald-100/75">
                  {project.description}
                </p>

                {/* Key Features */}
                <div className="mt-5">
                  <p className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold mb-2.5">
                    Key Highlights
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-xs sm:text-sm text-emerald-900/85 dark:text-emerald-100/80"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technology Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/12 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-6 pt-5 border-t border-emerald-500/15 flex flex-wrap gap-3">
                  <a
                    href={project.primaryAction.url || '#projects'}
                    target={project.primaryAction.url ? '_blank' : undefined}
                    rel={project.primaryAction.url ? 'noreferrer' : undefined}
                    onClick={(e) =>
                      handleLinkAction(
                        e,
                        project.primaryAction.url,
                        project.primaryAction.placeholderNote,
                        project
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-emerald-950 shadow-sm shadow-emerald-500/20 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {project.primaryAction.label}
                  </a>

                  <a
                    href={project.githubUrl || '#projects'}
                    target={project.githubUrl ? '_blank' : undefined}
                    rel={project.githubUrl ? 'noreferrer' : undefined}
                    onClick={(e) =>
                      handleLinkAction(
                        e,
                        project.githubUrl,
                        project.githubPlaceholderNote,
                        project
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-emerald-600/25 dark:border-emerald-400/25 text-emerald-900 dark:text-emerald-100 hover:bg-emerald-500/10 transition-all"
                  >
                    <Github className="w-4 h-4" />
                    GitHub Repository
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Easy-to-extend subtle callout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-8 glass-card rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-dashed border-emerald-500/30"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-sm text-emerald-950 dark:text-emerald-50">
                More Projects Coming Soon
              </p>
              <p className="text-xs sm:text-sm text-emerald-900/70 dark:text-emerald-100/65">
                Designed with a modular data structure—append new projects anytime in{' '}
                <code className="font-mono text-xs">PROJECTS</code> inside{' '}
                <code className="font-mono text-xs">src/data/portfolio.js</code>.
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25 transition-colors shrink-0"
          >
            <FolderGit2 className="w-4 h-4" />
            Collaborate on an Idea
          </a>
        </motion.div>
      </div>

      {/* Interactive Project Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl glass-card rounded-3xl overflow-hidden bg-white dark:bg-[#091711] max-h-[90vh] overflow-y-auto"
            >
              <div className="relative">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="w-full aspect-[16/9] object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white hover:bg-emerald-600 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold">
                    {selectedProject.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                    {selectedProject.status}
                  </span>
                </div>
                <h3
                  id="modal-project-title"
                  className="font-display text-2xl font-bold text-emerald-950 dark:text-emerald-50"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-emerald-900/80 dark:text-emerald-100/80">
                  {selectedProject.description}
                </p>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold mb-2">
                    Features &amp; Scope
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {selectedProject.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2 text-sm text-emerald-900/85 dark:text-emerald-100/80"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl p-4 bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm text-emerald-900/80 dark:text-emerald-200/85">
                  <strong>Note before publishing:</strong> Confirm final tech stack,
                  live demo URL, and GitHub repository link for{' '}
                  <strong>{selectedProject.title}</strong> in{' '}
                  <code className="font-mono">src/data/portfolio.js</code>.
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
