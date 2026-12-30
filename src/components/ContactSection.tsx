import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import { LEAD_API_URL, SITE_CONFIG } from '../config/siteConfig';
import { MagneticButton } from './MagneticButton';

interface LeadPayload {
  full_name: string;
  email: string;
  phone: string;
  company: string;
  project_type: string;
  brief: string;
  source: string;
  submitted_at: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  brief?: string;
}

export function ContactSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [projectType, setProjectType] = useState(
    SITE_CONFIG.contact.projectTypes[0]
  );
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [submitNote, setSubmitNote] = useState('');
  const [lastPayload, setLastPayload] = useState<LeadPayload | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) next.fullName = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email.';
    }
    if (phone.trim() && !/^[+\d\s\-()]{7,18}$/.test(phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (brief.trim().length < 10) {
      next.brief = 'Share a short note about what you want to build.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const payload: LeadPayload = {
      full_name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim(),
      project_type: projectType,
      brief: brief.trim(),
      source: 'bawaal-media-web',
      submitted_at: new Date().toISOString(),
    };

    setStatus('submitting');
    setSubmitNote('');

    try {
      if (LEAD_API_URL.trim().length > 0) {
        const res = await fetch(LEAD_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        setSubmitNote('Sent directly to your FastAPI backend.');
      } else {
        await new Promise((resolve) => setTimeout(resolve, 850));
        setSubmitNote(
          'Simulated success — set LEAD_API_URL in src/config/siteConfig.ts to connect FastAPI.'
        );
      }
      setLastPayload(payload);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setSubmitNote(
        err instanceof Error
          ? err.message
          : 'Could not submit right now. Please try again.'
      );
    }
  };

  const resetForm = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setBrief('');
    setErrors({});
    setStatus('idle');
    setSubmitNote('');
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 border-t border-zinc-200 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
              Let’s Talk
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06] text-zinc-950 dark:text-white">
              Ready to create some{' '}
              <span
                className="italic font-normal"
                style={{
                  fontFamily: 'var(--font-serif)',
                  color: 'var(--bawaal-accent)',
                }}
              >
                bawaal?
              </span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              {SITE_CONFIG.contact.responseWindow} Tell us about your brand, website, or next campaign — we’ll bring bold ideas to the call.
            </p>

            <div className="space-y-3 border-t border-zinc-200 dark:border-white/10 pt-5">
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Email</p>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-1.5 font-display text-lg font-bold text-zinc-950 dark:text-white hover:text-[var(--bawaal-accent)] transition-colors"
                >
                  {SITE_CONFIG.contact.email}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Phone</p>
                <a
                  href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                  className="font-mono text-sm font-medium text-zinc-800 dark:text-zinc-200 tabular-nums"
                >
                  {SITE_CONFIG.contact.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111115] p-6 sm:p-9">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5 py-3"
                  >
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2
                        className="h-9 w-9 shrink-0"
                        style={{ color: 'var(--bawaal-accent)' }}
                      />
                      <div>
                        <h3 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
                          Brief received — let’s roll.
                        </h3>
                        <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-1">
                          Thanks, {lastPayload?.full_name}. We’ll reply to{' '}
                          <strong>{lastPayload?.email}</strong> within 24 hours.
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                          {submitNote}
                        </p>
                      </div>
                    </div>

                    {lastPayload && (
                      <div className="rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-black/40 p-4 overflow-x-auto">
                        <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 mb-2">
                          FastAPI JSON payload preview
                        </p>
                        <pre className="font-mono text-xs text-zinc-800 dark:text-zinc-200 whitespace-pre-wrap break-words">
                          {JSON.stringify(lastPayload, null, 2)}
                        </pre>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={resetForm}
                      className="rounded-xl border border-zinc-300 dark:border-white/20 px-5 py-2.5 text-sm font-semibold text-zinc-900 dark:text-white cursor-pointer"
                    >
                      Send another brief
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                          Full name *
                        </span>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your name"
                          className={`w-full rounded-xl border bg-zinc-50 dark:bg-[#0B0B0E] px-4 py-3 text-sm text-zinc-950 dark:text-white focus:border-[var(--bawaal-accent)] focus:outline-none ${
                            errors.fullName
                              ? 'border-red-500'
                              : 'border-zinc-200 dark:border-white/15'
                          }`}
                        />
                        {errors.fullName && (
                          <span className="text-xs text-red-500">{errors.fullName}</span>
                        )}
                      </label>

                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                          Email *
                        </span>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@brand.com"
                          className={`w-full rounded-xl border bg-zinc-50 dark:bg-[#0B0B0E] px-4 py-3 text-sm text-zinc-950 dark:text-white focus:border-[var(--bawaal-accent)] focus:outline-none ${
                            errors.email
                              ? 'border-red-500'
                              : 'border-zinc-200 dark:border-white/15'
                          }`}
                        />
                        {errors.email && (
                          <span className="text-xs text-red-500">{errors.email}</span>
                        )}
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                          Phone / WhatsApp
                        </span>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98200 12345"
                          className="w-full rounded-xl border border-zinc-200 dark:border-white/15 bg-zinc-50 dark:bg-[#0B0B0E] px-4 py-3 text-sm text-zinc-950 dark:text-white focus:border-[var(--bawaal-accent)] focus:outline-none"
                        />
                        {errors.phone && (
                          <span className="text-xs text-red-500">{errors.phone}</span>
                        )}
                      </label>

                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                          Brand / Company
                        </span>
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Company name"
                          className="w-full rounded-xl border border-zinc-200 dark:border-white/15 bg-zinc-50 dark:bg-[#0B0B0E] px-4 py-3 text-sm text-zinc-950 dark:text-white focus:border-[var(--bawaal-accent)] focus:outline-none"
                        />
                      </label>
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                        What do you need?
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {SITE_CONFIG.contact.projectTypes.map((type) => {
                          const active = projectType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setProjectType(type)}
                              className={`rounded-lg px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                                active
                                  ? 'text-white border-transparent'
                                  : 'border-zinc-200 dark:border-white/15 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-white/30'
                              }`}
                              style={
                                active
                                  ? { backgroundColor: 'var(--bawaal-accent)' }
                                  : undefined
                              }
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                        Project brief *
                      </span>
                      <textarea
                        rows={4}
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        placeholder="Tell us what you are launching and your ideal timeline..."
                        className={`w-full rounded-xl border bg-zinc-50 dark:bg-[#0B0B0E] px-4 py-3 text-sm text-zinc-950 dark:text-white focus:border-[var(--bawaal-accent)] focus:outline-none resize-y ${
                          errors.brief
                            ? 'border-red-500'
                            : 'border-zinc-200 dark:border-white/15'
                        }`}
                      />
                      {errors.brief && (
                        <span className="text-xs text-red-500">{errors.brief}</span>
                      )}
                    </label>

                    {status === 'error' && (
                      <div className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-300">
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>{submitNote}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <MagneticButton
                        type="submit"
                        disabled={status === 'submitting'}
                        cursorLabel="Send"
                        className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 text-white dark:bg-[var(--bawaal-accent)] px-6 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 cursor-pointer whitespace-nowrap"
                      >
                        {status === 'submitting' ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            <span>Book Discovery Call</span>
                          </>
                        )}
                      </MagneticButton>
                      <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                        {LEAD_API_URL ? 'Connected to live API' : 'FastAPI endpoint ready'}
                      </span>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
