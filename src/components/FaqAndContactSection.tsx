import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { CORE_MODULES, FAQ_ITEMS } from '../data/aimsData';

interface FaqAndContactSectionProps {
  preselectedTopic: string;
}

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  businessType: string;
  selectedModules: string[];
  notes: string;
}

interface ServerConfig {
  recaptchaSiteKey: string;
  recaptchaEnabled: boolean;
  smtpConfigured: boolean;
  recipientEmail: string;
}

interface SubmissionResult {
  delivered: boolean;
  recipient: string;
  message: string;
}

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      render: (
        container: HTMLElement,
        params: {
          sitekey: string;
          callback: (token: string) => void;
          'expired-callback'?: () => void;
        }
      ) => number;
      reset: (widgetId?: number) => void;
    };
  }
}

const BUSINESS_TYPES = [
  'Retail Store',
  'Restaurant / Café',
  'Bakery / Production',
  'Multi-Branch Organization',
  'Other Business',
];

export function FaqAndContactSection({ preselectedTopic }: FaqAndContactSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [form, setForm] = useState<FormState>({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    businessType: 'Retail Store',
    selectedModules: ['Point of Sale', 'Inventory Management'],
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null);

  const [config, setConfig] = useState<ServerConfig>({
    recaptchaSiteKey: '',
    recaptchaEnabled: false,
    smtpConfigured: false,
    recipientEmail: 'hello@awonsa.com',
  });
  const [recaptchaToken, setRecaptchaToken] = useState<string>('');
  const [recaptchaFallbackChecked, setRecaptchaFallbackChecked] = useState<boolean>(false);
  const recaptchaContainerRef = useRef<HTMLDivElement | null>(null);
  const recaptchaWidgetIdRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ServerConfig | null) => {
        if (!cancelled && data) {
          setConfig(data);
        }
      })
      .catch(() => {
        // Fallback config already initialized
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!config.recaptchaEnabled || !config.recaptchaSiteKey) return;

    const renderWidget = () => {
      if (
        !recaptchaContainerRef.current ||
        !window.grecaptcha ||
        recaptchaWidgetIdRef.current !== null
      ) {
        return;
      }
      window.grecaptcha.ready(() => {
        if (!recaptchaContainerRef.current || recaptchaWidgetIdRef.current !== null) return;
        recaptchaWidgetIdRef.current = window.grecaptcha!.render(
          recaptchaContainerRef.current,
          {
            sitekey: config.recaptchaSiteKey,
            callback: (token: string) => {
              setRecaptchaToken(token);
              setErrors((prev) => {
                const next = { ...prev };
                delete next.recaptcha;
                return next;
              });
            },
            'expired-callback': () => {
              setRecaptchaToken('');
            },
          }
        );
      });
    };

    if (window.grecaptcha) {
      renderWidget();
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-aims-recaptcha="true"]'
    );
    if (existingScript) {
      existingScript.addEventListener('load', renderWidget);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://www.google.com/recaptcha/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.dataset.aimsRecaptcha = 'true';
    script.addEventListener('load', renderWidget);
    document.head.appendChild(script);
  }, [config.recaptchaEnabled, config.recaptchaSiteKey]);

  useEffect(() => {
    if (!preselectedTopic) return;
    setSubmissionResult(null);
    setForm((prev) => {
      const hasModule = CORE_MODULES.some((m) => m.title === preselectedTopic);
      const updatedModules =
        hasModule && !prev.selectedModules.includes(preselectedTopic)
          ? [...prev.selectedModules, preselectedTopic]
          : prev.selectedModules;

      return {
        ...prev,
        selectedModules: updatedModules,
        notes: prev.notes
          ? prev.notes
          : `Interested in learning more about ${preselectedTopic} in AiMS.`,
      };
    });
  }, [preselectedTopic]);

  const toggleModule = (title: string) => {
    setForm((prev) => {
      const exists = prev.selectedModules.includes(title);
      return {
        ...prev,
        selectedModules: exists
          ? prev.selectedModules.filter((m) => m !== title)
          : [...prev.selectedModules, title],
      };
    });
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your name.';
    }
    if (!form.businessName.trim()) {
      nextErrors.businessName = 'Please enter your business name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && form.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid phone number or leave blank.';
    }
    if (config.recaptchaEnabled) {
      if (!recaptchaToken) {
        nextErrors.recaptcha = 'Please complete the Google reCAPTCHA challenge.';
      }
    } else if (!recaptchaFallbackChecked) {
      nextErrors.recaptcha = 'Please verify you are human before submitting.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`AiMS Inquiry: ${form.businessName} (${form.businessType})`);
    const body = encodeURIComponent(
      [
        `Full Name: ${form.fullName}`,
        `Business Name: ${form.businessName}`,
        `Email: ${form.email}`,
        `Phone: ${form.phone || 'Not provided'}`,
        `Business Type: ${form.businessType}`,
        `Modules of Interest: ${form.selectedModules.join(', ') || 'None'}`,
        '',
        `Notes: ${form.notes || 'None'}`,
      ].join('\n')
    );
    return `mailto:${config.recipientEmail}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          recaptchaToken,
          recaptchaFallbackChecked,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        recipient?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitError(data.error || 'Unable to submit inquiry. Please try again.');
        if (config.recaptchaEnabled && window.grecaptcha && recaptchaWidgetIdRef.current !== null) {
          window.grecaptcha.reset(recaptchaWidgetIdRef.current);
          setRecaptchaToken('');
        }
        return;
      }

      setSubmissionResult({
        delivered: Boolean(data.delivered),
        recipient: data.recipient || 'hello@awonsa.com',
        message: data.message || 'Inquiry submitted.',
      });
    } catch {
      setSubmitError('Network error while submitting your inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmissionResult(null);
    setSubmitError('');
    setRecaptchaFallbackChecked(false);
    setRecaptchaToken('');
    if (config.recaptchaEnabled && window.grecaptcha && recaptchaWidgetIdRef.current !== null) {
      window.grecaptcha.reset(recaptchaWidgetIdRef.current);
    }
  };

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="scroll-mt-20 border-y border-[#E7E5E4] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-wide text-[#9A5B00]">
                Frequently Asked Questions
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#171412]">
                Questions about AiMS?
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#57534E]">
                Learn more about how Advance Integrated Management System fits retail, restaurant,
                bakery, and multi-branch operations.
              </p>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center justify-center rounded-xl border border-[#E7E5E4] bg-[#FAFAF9] px-4 py-2 text-sm font-semibold text-[#171412] transition-colors hover:border-[#FCAF3B] hover:bg-[#FFF9ED]"
              >
                Ask us a question
              </a>
            </div>

            <div className="divide-y divide-[#E7E5E4] border-y border-[#E7E5E4] lg:col-span-8">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B00]"
                    >
                      <span className="text-base font-semibold text-[#171412] sm:text-lg">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#D99520] transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm leading-7 text-[#57534E]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Conversion / Contact Section */}
      <section id="contact" className="scroll-mt-20 bg-[#FAFAF9] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Awonsa Contact Details */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#0C0A09] p-8 text-white lg:col-span-5 lg:p-10">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#FCAF3B]">
                  AiMS by Awonsa
                </p>
                <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white">
                  Ready to bring your business together?
                </h2>
                <p className="mt-4 text-sm leading-7 text-stone-300">
                  Tell us about your business, the way your team works, and the operational
                  challenges you want to simplify. Let us walk you through whether AiMS is the right
                  fit.
                </p>
              </div>

              <div className="mt-10 space-y-5 border-t border-white/15 pt-7 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FCAF3B]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-stone-400">Phone</p>
                    <a
                      href="tel:+630866281736"
                      className="font-mono font-medium text-white hover:text-[#FFD58A]"
                    >
                      +63 086 628 1736
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FCAF3B]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-stone-400">Direct Inquiry Recipient</p>
                    <a
                      href="mailto:hello@awonsa.com"
                      className="font-medium text-white hover:text-[#FFD58A]"
                    >
                      hello@awonsa.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FCAF3B]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-stone-400">Business Location</p>
                    <p className="leading-6 text-stone-200">
                      P-2 San Isidro, Bislig City, Surigao Del Sur, Mindanao 8311, Philippines
                    </p>
                    <p className="mt-1 text-xs text-stone-400">
                      Remote operations · Worldwide clients
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Validated Inquiry Form + reCAPTCHA */}
            <div className="rounded-3xl border border-[#E7E5E4] bg-white p-8 lg:col-span-7 lg:p-10">
              {submissionResult ? (
                <div className="flex h-full flex-col items-start justify-center py-6">
                  <CheckCircle2 className="h-10 w-10 text-[#D99520]" aria-hidden="true" />
                  <h3 className="mt-4 text-2xl font-bold text-[#171412]">
                    {submissionResult.delivered
                      ? `Inquiry sent to ${submissionResult.recipient}`
                      : `Inquiry verified for ${form.businessName}`}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-[#57534E]">
                    {submissionResult.delivered
                      ? `Thank you, ${form.fullName}. Your AiMS inquiry has been delivered to ${submissionResult.recipient}. We will reply to ${form.email} shortly.`
                      : `Thank you, ${form.fullName}. Your inquiry and security check passed. Because Mailgun credentials are not configured in this preview environment yet, click below to send directly via your email client to ${submissionResult.recipient}.`}
                  </p>
                  {form.selectedModules.length > 0 && (
                    <p className="mt-3 text-xs text-[#78716C]">
                      Selected modules: {form.selectedModules.join(' · ')}
                    </p>
                  )}

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {!submissionResult.delivered && (
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#FCAF3B] px-5 py-2.5 text-sm font-semibold text-[#171412] hover:bg-[#D99520]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Send via Email App ({submissionResult.recipient})</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-xl border border-[#E7E5E4] px-4 py-2.5 text-sm font-semibold text-[#171412] hover:border-[#FCAF3B]"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="text-xl font-bold text-[#171412]">
                      Talk to Awonsa about AiMS
                    </h3>
                    <p className="mt-1 text-sm text-[#78716C]">
                      Inquiries route to <span className="font-medium text-[#171412]">hello@awonsa.com</span>.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="aims-full-name"
                        className="block text-xs font-semibold text-[#44403C]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="aims-full-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Maria Santos"
                        className="mt-1.5 w-full rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2.5 text-sm text-[#171412] focus:border-[#FCAF3B] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="aims-business-name"
                        className="block text-xs font-semibold text-[#44403C]"
                      >
                        Business Name *
                      </label>
                      <input
                        id="aims-business-name"
                        type="text"
                        value={form.businessName}
                        onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                        placeholder="Daily Harvest Bakery"
                        className="mt-1.5 w-full rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2.5 text-sm text-[#171412] focus:border-[#FCAF3B] focus:outline-none"
                      />
                      {errors.businessName && (
                        <p className="mt-1 text-xs text-red-700">{errors.businessName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="aims-email"
                        className="block text-xs font-semibold text-[#44403C]"
                      >
                        Work Email *
                      </label>
                      <input
                        id="aims-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="maria@company.com"
                        className="mt-1.5 w-full rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2.5 text-sm text-[#171412] focus:border-[#FCAF3B] focus:outline-none"
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                    </div>

                    <div>
                      <label
                        htmlFor="aims-phone"
                        className="block text-xs font-semibold text-[#44403C]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="aims-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+63 917 000 0000"
                        className="mt-1.5 w-full rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2.5 text-sm text-[#171412] focus:border-[#FCAF3B] focus:outline-none"
                      />
                      {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="aims-business-type"
                      className="block text-xs font-semibold text-[#44403C]"
                    >
                      Business Type
                    </label>
                    <select
                      id="aims-business-type"
                      value={form.businessType}
                      onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2.5 text-sm text-[#171412] focus:border-[#FCAF3B] focus:outline-none"
                    >
                      {BUSINESS_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#44403C]">Modules of Interest</p>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {CORE_MODULES.map((mod) => {
                        const checked = form.selectedModules.includes(mod.title);
                        return (
                          <label
                            key={mod.id}
                            className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                              checked
                                ? 'border-[#FCAF3B] bg-[#FFF9ED] text-[#171412]'
                                : 'border-[#E7E5E4] bg-[#FAFAF9] text-[#57534E]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleModule(mod.title)}
                              className="h-3.5 w-3.5 accent-[#D99520]"
                            />
                            <span>{mod.title}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="aims-notes"
                      className="block text-xs font-semibold text-[#44403C]"
                    >
                      Operational Notes
                    </label>
                    <textarea
                      id="aims-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Tell us about your branches, kitchen or bakery setup, or current reporting challenges."
                      className="mt-1.5 w-full rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2.5 text-sm text-[#171412] focus:border-[#FCAF3B] focus:outline-none"
                    />
                  </div>

                  {/* Google reCAPTCHA Widget or Human Verification Check */}
                  <div className="rounded-xl border border-[#E7E5E4] bg-[#FAFAF9] p-4">
                    {config.recaptchaEnabled ? (
                      <div>
                        <div ref={recaptchaContainerRef} />
                        <p className="mt-2 text-xs text-[#78716C]">
                          Protected by Google reCAPTCHA verification.
                        </p>
                      </div>
                    ) : (
                      <div>
                        <label className="flex cursor-pointer items-center justify-between gap-4">
                          <span className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={recaptchaFallbackChecked}
                              onChange={(e) => {
                                setRecaptchaFallbackChecked(e.target.checked);
                                if (e.target.checked) {
                                  setErrors((prev) => {
                                    const next = { ...prev };
                                    delete next.recaptcha;
                                    return next;
                                  });
                                }
                              }}
                              className="h-5 w-5 rounded border-[#D6D3D1] accent-[#D99520]"
                            />
                            <span className="text-sm font-medium text-[#171412]">
                              I&apos;m not a robot
                            </span>
                          </span>
                          <span className="flex items-center gap-1.5 text-xs text-[#78716C]">
                            <ShieldCheck className="h-4 w-4 text-[#D99520]" aria-hidden="true" />
                            <span>reCAPTCHA</span>
                          </span>
                        </label>
                        <p className="mt-2 text-xs text-[#78716C]">
                          Add <span className="font-mono">RECAPTCHA_SITE_KEY</span> and{' '}
                          <span className="font-mono">RECAPTCHA_SECRET_KEY</span> in Secrets to
                          activate your live Google reCAPTCHA challenge.
                        </p>
                      </div>
                    )}
                    {errors.recaptcha && (
                      <p className="mt-2 text-xs text-red-700">{errors.recaptcha}</p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
                    >
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center rounded-xl bg-[#FCAF3B] px-6 py-3 text-sm font-semibold text-[#171412] transition-colors duration-150 hover:bg-[#D99520] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B00] sm:w-auto"
                  >
                    {submitting ? 'Sending Inquiry...' : 'Request AiMS Walkthrough'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
