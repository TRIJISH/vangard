import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, ChevronDown, Instagram, Mail, MapPin, Send } from 'lucide-react';
import {
  getRoleDisplayLabel,
  validateInquiry,
  type InquiryFieldErrors,
  type InquiryFormValues,
  type InquiryRole,
} from '../utils/agency';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ContactSectionProps {
  prefillInquiry: {
    creatorName: string;
    token: number;
  } | null;
}

interface SubmittedReceipt {
  name: string;
  email: string;
  roleLabel: string;
}

const INITIAL_VALUES: InquiryFormValues = {
  name: '',
  email: '',
  role: '',
  message: '',
};

export function ContactSection({ prefillInquiry }: ContactSectionProps) {
  const [values, setValues] = useState<InquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<InquiryFieldErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  const { ref, visible } = useScrollReveal<HTMLDivElement>(0.12);

  useEffect(() => {
    if (!prefillInquiry) return;
    setReceipt(null);
    setValues((prev) => ({
      ...prev,
      role: 'brand',
      message: `We would love to discuss a brand partnership featuring ${prefillInquiry.creatorName}. Please share availability and rate details.`,
    }));
    setErrors((prev) => ({ ...prev, role: undefined, message: undefined }));
  }, [prefillInquiry]);

  const handleChange = <K extends keyof InquiryFormValues>(
    field: K,
    value: InquiryFormValues[K]
  ) => {
    const next = { ...values, [field]: value };
    setValues(next);

    if (touched[field]) {
      const validation = validateInquiry(next);
      setErrors((prev) => ({ ...prev, [field]: validation.errors[field] }));
    }
  };

  const handleBlur = (field: keyof InquiryFormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const validation = validateInquiry(values);
    setErrors((prev) => ({ ...prev, [field]: validation.errors[field] }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validateInquiry(values);
    setTouched({ name: true, email: true, role: true, message: true });
    setErrors(validation.errors);

    if (!validation.isValid) {
      return;
    }

    setSubmitting(true);

    const snapshot: SubmittedReceipt = {
      name: values.name.trim(),
      email: values.email.trim(),
      roleLabel: getRoleDisplayLabel(values.role),
    };

    window.setTimeout(() => {
      setSubmitting(false);
      setReceipt(snapshot);
      setValues(INITIAL_VALUES);
      setErrors({});
      setTouched({});
    }, 550);
  };

  const inputBaseClass =
    'w-full rounded-[12px] border bg-white px-4 py-3 text-[0.95rem] text-[#1F151E] placeholder:text-[#9D8D9A] transition-all duration-200 focus:outline-none focus:ring-2';

  const getFieldClass = (hasError: boolean) =>
    hasError
      ? `${inputBaseClass} border-[#B4234F] focus:border-[#B4234F] focus:ring-[#F8D7E0]`
      : `${inputBaseClass} border-[#E8D8E0] hover:border-[#C9A227]/60 focus:border-[#C9A227] focus:ring-[#FDECEF]`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-white py-20 lg:py-28"
    >
      {/* Anchor alias for "Work With Us" links */}
      <span id="work-with-us" className="absolute -top-24 left-0" aria-hidden="true" />

      <div
        ref={ref}
        className={`mx-auto max-w-[1200px] px-6 lg:px-8 reveal-base ${
          visible ? 'reveal-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-12 rounded-[24px] border border-[#F8D7E0] bg-gradient-to-br from-[#FCF9FA] via-white to-[#FDECEF]/50 p-8 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14 editorial-shadow">
          {/* Left Editorial Contact Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#C9A227]" aria-hidden="true" />
                <p className="text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-[#8A6A12]">
                  Private Inquiries
                </p>
              </div>

              <h2
                id="contact-heading"
                className="font-display text-[clamp(2rem,3.4vw,2.8rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#1F151E]"
              >
                Let&rsquo;s build something enduring together
              </h2>

              <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#6E5D6B]">
                Whether you&rsquo;re a brand planning a signature creator launch
                or a creator ready for full-service management, share your brief
                and a senior agent will respond within one business day.
              </p>

              <address className="mt-9 space-y-4 not-italic text-[0.94rem]">
                <a
                  href="mailto:hello@vanguardagency.com"
                  className="group flex items-center gap-3 text-[#1F151E] transition-colors hover:text-[#4A1942]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8D7E0] bg-[#FDECEF] text-[#4A1942] transition-colors group-hover:border-[#C9A227]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-medium">hello@vanguardagency.com</span>
                </a>

                <a
                  href="https://instagram.com/vanguardcreators"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 text-[#1F151E] transition-colors hover:text-[#4A1942]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8D7E0] bg-[#FDECEF] text-[#4A1942] transition-colors group-hover:border-[#C9A227]">
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-medium">@vanguardcreators</span>
                </a>

                <div className="flex items-center gap-3 text-[#6E5D6B]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8D7E0] bg-[#FDECEF] text-[#4A1942]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>London · Mumbai · Paris</span>
                </div>
              </address>
            </div>

            <div className="mt-10 border-t border-[#EFE3E8] pt-5 text-[0.82rem] text-[#6E5D6B]">
              Typical response window: <strong className="text-[#1F151E]">Within 24 hours</strong>
            </div>
          </div>

          {/* Right Form Area */}
          <div className="lg:col-span-7">
            {receipt ? (
              <div
                role="status"
                aria-live="polite"
                data-testid="inquiry-confirmation"
                className="flex h-full min-h-[380px] flex-col items-start justify-center rounded-[18px] border border-[#F8D7E0] bg-white p-8 sm:p-10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FDECEF] text-[#4A1942]">
                  <CheckCircle2 className="h-6 w-6 text-[#4A1942]" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-[1.9rem] font-semibold text-[#1F151E]">
                  Inquiry received, {receipt.name}
                </h3>

                <p className="mt-3 max-w-[46ch] text-[0.96rem] leading-[1.7] text-[#6E5D6B]">
                  Thank you for reaching out regarding a{' '}
                  <strong className="font-semibold text-[#4A1942]">
                    {receipt.roleLabel}
                  </strong>{' '}
                  collaboration. Our partnerships desk will follow up at{' '}
                  <strong className="font-semibold text-[#1F151E]">
                    {receipt.email}
                  </strong>{' '}
                  shortly.
                </p>

                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="mt-8 inline-flex items-center justify-center rounded-full border border-[#4A1942] px-6 py-2.5 text-[0.88rem] font-medium text-[#4A1942] transition-colors hover:bg-[#4A1942] hover:text-white cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 rounded-[18px] border border-[#EFE3E8] bg-white p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-[0.84rem] font-semibold text-[#1F151E]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Clara Sterling"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      onBlur={() => handleBlur('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={getFieldClass(Boolean(errors.name))}
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-[0.8rem] font-medium text-[#B4234F]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-[0.84rem] font-semibold text-[#1F151E]"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="clara@maison.com"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={getFieldClass(Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-[0.8rem] font-medium text-[#B4234F]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-role"
                    className="mb-1.5 block text-[0.84rem] font-semibold text-[#1F151E]"
                  >
                    I am a&hellip;
                  </label>
                  <div className="relative">
                    <select
                      id="contact-role"
                      name="role"
                      value={values.role}
                      onChange={(e) => handleChange('role', e.target.value as InquiryRole)}
                      onBlur={() => handleBlur('role')}
                      aria-invalid={Boolean(errors.role)}
                      aria-describedby={errors.role ? 'error-role' : undefined}
                      className={`${getFieldClass(Boolean(errors.role))} appearance-none pr-10 cursor-pointer`}
                    >
                      <option value="">Select an option</option>
                      <option value="brand">Brand / Advertiser</option>
                      <option value="creator">Content Creator</option>
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E5D6B]"
                    />
                  </div>
                  {errors.role && (
                    <p
                      id="error-role"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-[0.8rem] font-medium text-[#B4234F]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.role}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-[0.84rem] font-semibold text-[#1F151E]"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell us about your upcoming campaign timeline, goals, or creator channel..."
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    onBlur={() => handleBlur('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className={`${getFieldClass(Boolean(errors.message))} resize-y`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-[0.8rem] font-medium text-[#B4234F]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4A1942] px-7 py-3.5 text-[0.95rem] font-medium text-white transition-all duration-200 hover:bg-[#6D214F] disabled:opacity-70 disabled:cursor-not-allowed shadow-[0_12px_24px_-12px_rgba(74,25,66,0.55)] cursor-pointer"
                >
                  {submitting ? (
                    'Sending...'
                  ) : (
                    <>
                      <span>Send Inquiry</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
