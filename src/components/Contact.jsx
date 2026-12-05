import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  MapPin,
  Send,
  CheckCircle2,
  AlertTriangle,
  Loader2,
} from 'lucide-react';
import { CONTACT_INFO, PERSONAL_INFO } from '../data/portfolio';

export default function Contact({ onNotify }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    company: '', // Honeypot field
  });
  const [status, setStatus] = useState({
    type: 'idle', // 'idle' | 'submitting' | 'success' | 'error'
    text: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        type: 'error',
        text: 'Please fill in your name, email address, and message.',
      });
      return;
    }

    setStatus({ type: 'submitting', text: '' });

    try {
      const response = await fetch(CONTACT_INFO.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(payload.error || 'Unable to send your message right now.');
      }

      setStatus({
        type: 'success',
        text:
          payload.message ||
          'Thank you! Your message has been received and saved.',
      });
      setFormData({ name: '', email: '', message: '', company: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        text:
          err.message ||
          'Could not reach the backend server. Please verify the API is running or use email directly.',
      });
    }
  };

  const handlePlaceholderSocial = (e, item, label) => {
    if (!item.url) {
      e.preventDefault();
      onNotify?.(
        `${label} link (${item.label}) is a placeholder. Replace it in src/data/portfolio.js with your live profile URL.`
      );
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold">
            06 / Get In Touch
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-emerald-950 dark:text-emerald-50">
            {CONTACT_INFO.heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-emerald-900/75 dark:text-emerald-100/70">
            {CONTACT_INFO.description}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              onClick={(e) => {
                if (CONTACT_INFO.emailIsPlaceholder) {
                  e.preventDefault();
                  onNotify?.(
                    `Email (${CONTACT_INFO.email}) is a placeholder. Update CONTACT_INFO.email in src/data/portfolio.js.`
                  );
                }
              }}
              className="block glass-card rounded-2xl p-5 hover:border-emerald-500/45 hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Email {CONTACT_INFO.emailIsPlaceholder ? '(Placeholder)' : ''}
                  </p>
                  <p className="mt-0.5 font-semibold text-sm sm:text-base text-emerald-950 dark:text-emerald-50 truncate">
                    {CONTACT_INFO.email}
                  </p>
                </div>
              </div>
            </a>

            {CONTACT_INFO.phone?.display && (
              <a
                href={CONTACT_INFO.phone.href}
                className="block glass-card rounded-2xl p-5 hover:border-emerald-500/45 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      Phone
                    </p>
                    <p className="mt-0.5 font-semibold text-sm sm:text-base text-emerald-950 dark:text-emerald-50 truncate">
                      {CONTACT_INFO.phone.display}
                    </p>
                  </div>
                </div>
              </a>
            )}

            <a
              href={CONTACT_INFO.linkedin.url || '#contact'}
              target={CONTACT_INFO.linkedin.url ? '_blank' : undefined}
              rel={CONTACT_INFO.linkedin.url ? 'noreferrer' : undefined}
              onClick={(e) =>
                handlePlaceholderSocial(e, CONTACT_INFO.linkedin, 'LinkedIn')
              }
              className="block glass-card rounded-2xl p-5 hover:border-emerald-500/45 hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    LinkedIn{' '}
                    {CONTACT_INFO.linkedin.isPlaceholder ? '(Placeholder)' : ''}
                  </p>
                  <p className="mt-0.5 font-semibold text-sm sm:text-base text-emerald-950 dark:text-emerald-50 truncate">
                    {CONTACT_INFO.linkedin.label}
                  </p>
                </div>
              </div>
            </a>

            <a
              href={CONTACT_INFO.github.url || '#contact'}
              target={CONTACT_INFO.github.url ? '_blank' : undefined}
              rel={CONTACT_INFO.github.url ? 'noreferrer' : undefined}
              onClick={(e) =>
                handlePlaceholderSocial(e, CONTACT_INFO.github, 'GitHub')
              }
              className="block glass-card rounded-2xl p-5 hover:border-emerald-500/45 hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                  <Github className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    GitHub {CONTACT_INFO.github.isPlaceholder ? '(Placeholder)' : ''}
                  </p>
                  <p className="mt-0.5 font-semibold text-sm sm:text-base text-emerald-950 dark:text-emerald-50 truncate">
                    {CONTACT_INFO.github.label}
                  </p>
                </div>
              </div>
            </a>

            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Location
                  </p>
                  <p className="mt-0.5 font-semibold text-sm sm:text-base text-emerald-950 dark:text-emerald-50">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-emerald-950 dark:text-emerald-100 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-[#07150f] border border-emerald-500/25 text-emerald-950 dark:text-emerald-50 placeholder:text-emerald-800/40 dark:placeholder:text-emerald-200/35 focus:border-emerald-500 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-emerald-950 dark:text-emerald-100 mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-[#07150f] border border-emerald-500/25 text-emerald-950 dark:text-emerald-50 placeholder:text-emerald-800/40 dark:placeholder:text-emerald-200/35 focus:border-emerald-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-emerald-950 dark:text-emerald-100 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your idea, project, or collaboration..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-[#07150f] border border-emerald-500/25 text-emerald-950 dark:text-emerald-50 placeholder:text-emerald-800/40 dark:placeholder:text-emerald-200/35 focus:border-emerald-500 focus:outline-none transition-colors resize-y"
                />
              </div>

              {status.type !== 'idle' && status.type !== 'submitting' && (
                <div
                  role="status"
                  className={`flex items-start gap-3 p-4 rounded-xl text-sm border ${
                    status.type === 'success'
                      ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-800 dark:text-emerald-200'
                      : 'bg-rose-500/12 border-rose-500/35 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status.type === 'submitting'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm bg-emerald-600 hover:bg-emerald-500 disabled:opacity-65 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-emerald-950 shadow-lg shadow-emerald-500/25 transition-all cursor-pointer"
              >
                {status.type === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
