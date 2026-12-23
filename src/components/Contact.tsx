import { type FormEvent, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Info,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, PROFILE } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { ref, isVisible } = useReveal();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error' | 'unconfigured'
  >('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const isEndpointConfigured = Boolean(PORTFOLIO_CONFIG.CONTACT_ENDPOINT);

  const prefilledMailto = useMemo(() => {
    const subject = form.subject.trim() || 'Portfolio Inquiry';
    const bodyLines = [
      form.message.trim(),
      '',
      form.name.trim() ? `From: ${form.name.trim()}` : '',
      form.email.trim() ? `Reply-To: ${form.email.trim()}` : '',
    ].filter((line, index, arr) => !(line === '' && index === arr.length - 1));

    const params = new URLSearchParams({
      subject,
      body: bodyLines.join('\n'),
    });
    return `mailto:${PROFILE.email}?${params.toString()}`;
  }, [form]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'success' || status === 'error' || status === 'unconfigured') {
      setStatus('idle');
      setFeedbackMessage('');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!PORTFOLIO_CONFIG.CONTACT_ENDPOINT) {
      setStatus('unconfigured');
      setFeedbackMessage(
        'This form is validated and ready, but no backend or webhook endpoint is currently connected. Use the button below to open your pre-filled email draft directly.'
      );
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    try {
      const response = await fetch(PORTFOLIO_CONFIG.CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus('success');
      setFeedbackMessage('Your message was delivered successfully. Thank you for reaching out.');
      setForm(INITIAL_FORM);
    } catch {
      setStatus('error');
      setFeedbackMessage(
        'Could not send your message to the configured endpoint. Please try again or email me directly.'
      );
    }
  };

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; direct links remain usable.
    }
  };

  const inputBaseClass =
    'w-full rounded-xl bg-[#0C1222] border px-4 py-3 text-sm text-[#F5F7FF] placeholder:text-[#A5AEC2]/55 transition-colors focus:outline-none focus:border-[#35C5FF]';

  return (
    <section id="contact" className="py-20 sm:py-24 border-t border-[#A5AEC2]/10">
      <div
        ref={ref}
        className={`max-w-[1200px] mx-auto px-5 sm:px-8 reveal-block ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FF] mb-3">
            Let&apos;s Build Something Together
          </h2>
          <p className="text-base leading-[1.65] text-[#A5AEC2]">
            I&apos;m open to opportunities in AI automation, workflow development, and ServiceNow ITSM. Feel free to contact me for job opportunities or professional discussions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel rounded-2xl p-6 sm:p-7 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#7957FF]/14 border border-[#7957FF]/28 flex items-center justify-center text-[#35C5FF] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#A5AEC2] mb-0.5">
                    Location
                  </p>
                  <p className="text-sm sm:text-[15px] font-medium text-[#F5F7FF]">
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#7957FF]/14 border border-[#7957FF]/28 flex items-center justify-center text-[#35C5FF] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#A5AEC2] mb-0.5">
                      Phone
                    </p>
                    <a
                      href={PROFILE.phoneHref}
                      className="text-sm sm:text-[15px] font-medium text-[#F5F7FF] hover:text-[#35C5FF] transition-colors tabular-nums"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phone)}
                  aria-label="Copy phone number"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#A5AEC2] hover:text-[#F5F7FF] hover:bg-[#192441] transition-colors shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-[#35C5FF]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#7957FF]/14 border border-[#7957FF]/28 flex items-center justify-center text-[#35C5FF] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#A5AEC2] mb-0.5">
                      Email
                    </p>
                    <a
                      href={PROFILE.emailHref}
                      className="text-sm sm:text-[15px] font-medium text-[#F5F7FF] hover:text-[#35C5FF] transition-colors break-all"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  aria-label="Copy email address"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#A5AEC2] hover:text-[#F5F7FF] hover:bg-[#192441] transition-colors shrink-0"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-[#35C5FF]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#7957FF]/14 border border-[#7957FF]/28 flex items-center justify-center text-[#35C5FF] shrink-0">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#A5AEC2] mb-0.5">
                    LinkedIn
                  </p>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm sm:text-[15px] font-medium text-[#F5F7FF] hover:text-[#35C5FF] transition-colors"
                  >
                    <span>mani-kumar-thiyyala</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Direct Primary Contact Buttons */}
              <div className="pt-4 border-t border-[#A5AEC2]/12 flex flex-wrap gap-3">
                <a
                  href={PROFILE.emailHref}
                  className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#F5F7FF] bg-gradient-to-r from-[#7957FF] to-[#318BFF] hover:brightness-110 transition-all whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" />
                  Email Me
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#F5F7FF] bg-[#131C32] border border-[#A5AEC2]/20 hover:border-[#35C5FF]/55 hover:bg-[#192441] transition-colors whitespace-nowrap"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5"
            >
              {!isEndpointConfigured && (
                <div className="flex items-start gap-2.5 rounded-xl bg-[#318BFF]/10 border border-[#318BFF]/28 px-4 py-3 text-xs sm:text-sm leading-[1.55] text-[#F5F7FF]/90">
                  <Info className="w-4 h-4 text-[#35C5FF] shrink-0 mt-0.5" />
                  <span>
                    Form submission requires a backend or webhook endpoint to be connected. You can still validate your message here and open it as a pre-filled email draft using Email Me.
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#F5F7FF] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(event) => handleChange('name', event.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className={`${inputBaseClass} ${
                      errors.name ? 'border-rose-400/70' : 'border-[#A5AEC2]/18'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#F5F7FF] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) => handleChange('email', event.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`${inputBaseClass} ${
                      errors.email ? 'border-rose-400/70' : 'border-[#A5AEC2]/18'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#F5F7FF] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(event) => handleChange('subject', event.target.value)}
                  placeholder="Job opportunity or project inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className={`${inputBaseClass} ${
                    errors.subject ? 'border-rose-400/70' : 'border-[#A5AEC2]/18'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-300">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#F5F7FF] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(event) => handleChange('message', event.target.value)}
                  placeholder="Share details about the opportunity or discussion..."
                  aria-invalid={Boolean(errors.message)}
                  className={`${inputBaseClass} resize-y min-h-[128px] ${
                    errors.message ? 'border-rose-400/70' : 'border-[#A5AEC2]/18'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-300">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-[#F5F7FF] bg-gradient-to-r from-[#7957FF] to-[#318BFF] hover:brightness-110 disabled:opacity-60 transition-all whitespace-nowrap"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      {isEndpointConfigured ? 'Send Message' : 'Validate Message'}
                    </>
                  )}
                </button>

                {!isEndpointConfigured && status === 'unconfigured' && (
                  <a
                    href={prefilledMailto}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-[#F5F7FF] bg-[#131C32] border border-[#35C5FF]/45 hover:bg-[#192441] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 text-[#35C5FF]" />
                    Open in Email App
                  </a>
                )}
              </div>

              {feedbackMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm leading-[1.55] ${
                    status === 'success'
                      ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-100'
                      : status === 'error'
                        ? 'bg-rose-500/10 border-rose-400/35 text-rose-100'
                        : 'bg-[#7957FF]/12 border-[#7957FF]/35 text-[#F5F7FF]/92'
                  }`}
                >
                  {status === 'success' ? (
                    <Check className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        status === 'error' ? 'text-rose-300' : 'text-[#B8A5FF]'
                      }`}
                    />
                  )}
                  <span>{feedbackMessage}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
