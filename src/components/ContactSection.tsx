import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE, SERVICES } from '../data/portfolio';

interface ContactSectionProps {
  preselectedService: string;
}

interface InquiryForm {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
}

interface SavedInquiry extends InquiryForm {
  id: string;
  createdAt: string;
}

type FormErrors = Partial<Record<keyof InquiryForm, string>>;

const BUDGET_OPTIONS = [
  'Under $500 / ₹40k',
  '$500 – $1,500 / ₹40k – ₹1.2L',
  '$1,500 – $3,500 / ₹1.2L – ₹3L',
  '$3,500+ / ₹3L+',
  'Not sure yet',
];

const STORAGE_KEY = 'atreya_portfolio_inquiries_v1';

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [form, setForm] = useState<InquiryForm>({
    name: '',
    email: '',
    phone: '',
    service: preselectedService || SERVICES[0].title,
    budget: BUDGET_OPTIONS[1],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SavedInquiry | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
      setSubmitted(null);
    }
  }, [preselectedService]);

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable; silently skip
    }
  };

  const validate = (values: InquiryForm): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(values.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (values.message.trim().length < 15) {
      nextErrors.message = 'Please share a brief overview (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const record: SavedInquiry = {
      ...form,
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const existing: SavedInquiry[] = raw ? JSON.parse(raw) : [];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 20)));
    } catch {
      // Ignore storage quota errors
    }

    setSubmitted(record);
  };

  const buildMailtoUrl = (record: SavedInquiry) => {
    const subject = encodeURIComponent(`Freelance Inquiry: ${record.service} — ${record.name}`);
    const body = encodeURIComponent(
      [
        `Hi Atreya,`,
        ``,
        `Name: ${record.name}`,
        `Email: ${record.email}`,
        record.phone ? `Phone: ${record.phone}` : null,
        `Service: ${record.service}`,
        `Estimated Budget: ${record.budget}`,
        ``,
        `Project Details:`,
        record.message,
      ]
        .filter((line) => line !== null)
        .join('\n')
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppUrl = (record: SavedInquiry) => {
    const text = encodeURIComponent(
      `Hi Atreya, I'm ${record.name} (${record.email}). I'd like to discuss "${record.service}" (${record.budget}).\n\n${record.message}`
    );
    return `https://wa.me/${PROFILE.whatsappNumber}?text=${text}`;
  };

  const resetForm = () => {
    setSubmitted(null);
    setForm({
      name: '',
      email: '',
      phone: '',
      service: SERVICES[0].title,
      budget: BUDGET_OPTIONS[1],
      message: '',
    });
    setErrors({});
  };

  return (
    <section id="contact" className="py-20 md:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left column: Direct contact info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#1D4ED8] mb-2">Start a Conversation</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.025em] text-[#111110] text-balance">
                Let’s build your next project.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#57534E]">
                Tell me what you’re planning—an MVP, an AI feature, or a custom full-stack web app.
                Reach out through the form or contact me directly by phone, WhatsApp, or email.
              </p>

              <div className="mt-8 divide-y divide-[#E5E5E0] border-t border-b border-[#E5E5E0]">
                {/* Email */}
                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#57534E]">Email</p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-sm font-medium text-[#111110] hover:text-[#1D4ED8] transition-colors truncate block"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#57534E] hover:text-[#111110] border border-[#E5E5E0] rounded-md bg-[#FAFAFA] hover:bg-[#F3F3F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <Phone className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#57534E]">Phone / Call</p>
                      <a
                        href={`tel:${PROFILE.phoneTel}`}
                        className="font-mono text-sm font-medium text-[#111110] hover:text-[#1D4ED8] transition-colors tabular-nums block"
                      >
                        {PROFILE.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phoneRaw, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#57534E] hover:text-[#111110] border border-[#E5E5E0] rounded-md bg-[#FAFAFA] hover:bg-[#F3F3F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="py-4 flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#57534E]">Location</p>
                    <p className="text-sm font-medium text-[#111110]">
                      {PROFILE.location} · Available remotely worldwide
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${PROFILE.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#111110] bg-[#FAFAFA] border border-[#E5E5E0] hover:bg-[#F3F3F0] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                  Message on WhatsApp
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#111110] bg-[#FAFAFA] border border-[#E5E5E0] hover:bg-[#F3F3F0] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4 text-[#57534E]" aria-hidden="true" />
                  Open Email App
                </a>
              </div>
            </div>

            <p className="mt-8 text-xs text-[#57534E]">
              Typical reply time: within 24 hours · Direct collaboration with no agency middlemen.
            </p>
          </div>

          {/* Right column: Validated contact form */}
          <div className="lg:col-span-7">
            <div className="bg-[#FAFAFA] border border-[#E5E5E0] rounded-xl p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#1D4ED8] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#111110]">
                        Inquiry prepared for {submitted.name}
                      </h3>
                      <p className="mt-1 text-sm leading-[1.6] text-[#57534E]">
                        Your project brief has been saved locally. Click below to send it directly
                        to Atreya via email or WhatsApp so it arrives right away.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white border border-[#E5E5E0] rounded-lg p-4 space-y-2 text-sm">
                    <p>
                      <span className="text-[#57534E]">Service:</span>{' '}
                      <span className="font-medium text-[#111110]">{submitted.service}</span>
                    </p>
                    <p>
                      <span className="text-[#57534E]">Budget:</span>{' '}
                      <span className="font-medium text-[#111110]">{submitted.budget}</span>
                    </p>
                    <p className="pt-2 border-t border-[#E5E5E0] text-[#57534E] whitespace-pre-line">
                      {submitted.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoUrl(submitted)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      Send via Email
                    </a>

                    <a
                      href={buildWhatsAppUrl(submitted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#111110] bg-white border border-[#E5E5E0] hover:bg-[#F3F3F0] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageSquare className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                      Send via WhatsApp
                    </a>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-4 py-2.5 text-sm font-medium text-[#57534E] hover:text-[#111110] transition-colors cursor-pointer"
                    >
                      Edit or send another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#111110] mb-1.5"
                      >
                        Your Name <span className="text-[#1D4ED8]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. Rohan Mehta"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="w-full px-3.5 py-2.5 text-sm text-[#111110] bg-white border border-[#E5E5E0] rounded-lg placeholder:text-[#A8A29E] focus:border-[#1D4ED8] focus:outline-none transition-colors"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#111110] mb-1.5"
                      >
                        Email Address <span className="text-[#1D4ED8]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="w-full px-3.5 py-2.5 text-sm text-[#111110] bg-white border border-[#E5E5E0] rounded-lg placeholder:text-[#A8A29E] focus:border-[#1D4ED8] focus:outline-none transition-colors"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-[#111110] mb-1.5"
                      >
                        Phone / WhatsApp <span className="text-[#57534E] font-normal">(optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                        className="w-full px-3.5 py-2.5 text-sm text-[#111110] bg-white border border-[#E5E5E0] rounded-lg placeholder:text-[#A8A29E] focus:border-[#1D4ED8] focus:outline-none transition-colors"
                      />
                      {errors.phone && (
                        <p
                          id="contact-phone-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-medium text-[#111110] mb-1.5"
                      >
                        Service Needed
                      </label>
                      <select
                        id="contact-service"
                        value={form.service}
                        onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                        className="w-full px-3.5 py-2.5 text-sm text-[#111110] bg-white border border-[#E5E5E0] rounded-lg focus:border-[#1D4ED8] focus:outline-none transition-colors"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Custom Project / Consultation">
                          Custom Project / Consultation
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-sm font-medium text-[#111110] mb-1.5"
                    >
                      Estimated Budget
                    </label>
                    <select
                      id="contact-budget"
                      value={form.budget}
                      onChange={(e) => setForm((prev) => ({ ...prev, budget: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm text-[#111110] bg-white border border-[#E5E5E0] rounded-lg focus:border-[#1D4ED8] focus:outline-none transition-colors"
                    >
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#111110] mb-1.5"
                    >
                      Project Details <span className="text-[#1D4ED8]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Briefly describe what you want to build, your target timeline, and any existing links or references."
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm text-[#111110] bg-white border border-[#E5E5E0] rounded-lg placeholder:text-[#A8A29E] focus:border-[#1D4ED8] focus:outline-none transition-colors resize-y"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      Send Project Inquiry
                    </button>

                    <p className="text-xs text-[#57534E]">
                      Or call directly:{' '}
                      <a
                        href={`tel:${PROFILE.phoneTel}`}
                        className="font-mono text-[#111110] hover:text-[#1D4ED8] tabular-nums"
                      >
                        {PROFILE.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
