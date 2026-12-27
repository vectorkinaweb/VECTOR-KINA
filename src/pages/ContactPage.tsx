import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone, RotateCcw } from 'lucide-react';
import {
  BUSINESS_TYPES,
  STUDIO_CITY,
  STUDIO_EMAIL,
  STUDIO_FOUNDER,
  WHATSAPP_LOCAL_NUMBER,
  WHATSAPP_NUMBER,
} from '../config/siteConfig';
import { SERVICES, SERVICE_TITLES } from '../data/services';
import {
  buildWhatsAppUrl,
  formatWhatsAppMessage,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/whatsapp';
import { SocialIcon } from '../components/SocialIcons';

interface ContactPageProps {
  initialServiceSlug?: string;
}

function resolveServiceTitle(slug?: string): string {
  if (!slug) return '';
  const match = SERVICES.find((s) => s.id === slug.toLowerCase());
  return match ? match.title : '';
}

export function ContactPage({ initialServiceSlug }: ContactPageProps) {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    phone: '',
    businessName: '',
    service: resolveServiceTitle(initialServiceSlug),
    businessType: '',
    area: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedPreview, setSubmittedPreview] = useState<string>('');

  useEffect(() => {
    const resolved = resolveServiceTitle(initialServiceSlug);
    if (resolved) {
      setValues((prev) => ({ ...prev, service: resolved }));
    }
  }, [initialServiceSlug]);

  const updateField = <K extends keyof ContactFormValues>(
    key: K,
    value: ContactFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedUrl(null);
      return;
    }

    const url = buildWhatsAppUrl(values, WHATSAPP_NUMBER);
    const preview = formatWhatsAppMessage(values);
    setErrors({});
    setSubmittedPreview(preview);
    setSubmittedUrl(url);

    // Open WhatsApp safely via synthetic anchor click (avoids window.open)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleReset = () => {
    setSubmittedUrl(null);
    setSubmittedPreview('');
    setErrors({});
    setValues({
      name: '',
      phone: '',
      businessName: '',
      service: '',
      businessType: '',
      area: '',
      message: '',
    });
  };

  const inputBase =
    'mt-1.5 w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#7C5CFF] focus:bg-white/[0.05] focus:outline-none';

  return (
    <div className="vk-page-enter">
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          {/* Left direct info column */}
          <div className="space-y-8">
            <div>
              <p className="text-sm font-medium text-[#B7A4FF]">Contact Vector Kina</p>
              <h1 className="mt-3 font-display text-[clamp(2.2rem,4.4vw,3.4rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
                Send your details straight to{' '}
                <span className="text-vk-gradient">WhatsApp.</span>
              </h1>
              <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-300">
                Fill in a quick brief and tap “Send on WhatsApp”. Your neatly formatted message
                opens directly in {STUDIO_FOUNDER}’s chat so you get a fast, human reply.
              </p>
            </div>

            <div className="space-y-4 border-t border-white/[0.08] pt-7">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 text-sm text-zinc-200 transition-colors hover:text-white"
              >
                <span className="vk-glass inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#3EE67C]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-zinc-400">WhatsApp &amp; phone</p>
                  <p className="font-semibold tabular-nums">+91 {WHATSAPP_LOCAL_NUMBER}</p>
                </div>
              </a>

              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="flex items-center gap-3.5 text-sm text-zinc-200 transition-colors hover:text-white"
              >
                <span className="vk-glass inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#C8BCFF]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-zinc-400">Email</p>
                  <p className="font-semibold">{STUDIO_EMAIL}</p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 text-sm text-zinc-200">
                <span className="vk-glass inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#FF85B3]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-zinc-400">Based in</p>
                  <p className="font-semibold">{STUDIO_CITY}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-6">
              <p className="text-xs font-semibold text-zinc-300">Areas we work closely with</p>
              <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-relaxed text-zinc-400">
                <span className="whitespace-nowrap">Rajouri Garden</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="whitespace-nowrap">Janakpuri</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="whitespace-nowrap">Punjabi Bagh</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="whitespace-nowrap">Vikaspuri</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="whitespace-nowrap">South Delhi</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="whitespace-nowrap">All India (remote)</span>
              </p>
            </div>
          </div>

          {/* Right glass form card */}
          <div className="vk-glass relative overflow-hidden rounded-3xl p-6 md:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-20 blur-[95px]"
              style={{ background: 'radial-gradient(circle, #7C5CFF, transparent 70%)' }}
            />

            {submittedUrl ? (
              <div className="relative z-10 py-6 text-center" data-testid="contact-success">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#25D366]/40 bg-[#25D366]/12">
                  <svg
                    viewBox="0 0 36 36"
                    fill="none"
                    className="h-9 w-9 text-[#3EE67C]"
                    aria-hidden="true"
                  >
                    <path
                      d="M9 18.5l6 6 12-13"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="vk-check-path"
                    />
                  </svg>
                </div>

                <h2 className="mt-5 font-display text-2xl font-bold tracking-[-0.025em] text-white">
                  Your WhatsApp message is ready
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-300">
                  We have formatted your details for +91 {WHATSAPP_LOCAL_NUMBER}. If WhatsApp did
                  not open automatically, tap the button below.
                </p>

                <pre className="mx-auto mt-6 max-w-md overflow-x-auto whitespace-pre-wrap rounded-2xl border border-white/[0.08] bg-black/40 p-4 text-left font-sans text-xs leading-relaxed text-zinc-300">
                  {submittedPreview}
                </pre>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="whatsapp-confirm-link"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-[#051B0D] transition-all hover:brightness-110"
                  >
                    <SocialIcon platform="whatsapp" className="h-4 w-4" />
                    <span>Open WhatsApp Chat</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="vk-glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-zinc-300 hover:text-white"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Send another</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="relative z-10 space-y-5"
                data-testid="contact-form"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="vk-name" className="block text-xs font-semibold text-zinc-200">
                      Full name <span className="text-[#FF85B3]">*</span>
                    </label>
                    <input
                      id="vk-name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="e.g. Priya Malhotra"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'vk-name-err' : undefined}
                      className={`${inputBase} ${
                        errors.name ? 'border-[#FF4D8D]' : 'border-white/10'
                      }`}
                    />
                    {errors.name && (
                      <p id="vk-name-err" role="alert" className="mt-1.5 text-xs text-[#FF85B3]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="vk-phone" className="block text-xs font-semibold text-zinc-200">
                      Phone number <span className="text-[#FF85B3]">*</span>
                    </label>
                    <input
                      id="vk-phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="e.g. 98111 22334"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'vk-phone-err' : undefined}
                      className={`${inputBase} ${
                        errors.phone ? 'border-[#FF4D8D]' : 'border-white/10'
                      }`}
                    />
                    {errors.phone && (
                      <p id="vk-phone-err" role="alert" className="mt-1.5 text-xs text-[#FF85B3]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="vk-business"
                      className="block text-xs font-semibold text-zinc-200"
                    >
                      Business name
                    </label>
                    <input
                      id="vk-business"
                      type="text"
                      value={values.businessName}
                      onChange={(e) => updateField('businessName', e.target.value)}
                      placeholder="e.g. Malhotra Bridal Studio"
                      className={`${inputBase} border-white/10`}
                    />
                  </div>

                  <div>
                    <label htmlFor="vk-area" className="block text-xs font-semibold text-zinc-200">
                      Area / Locality
                    </label>
                    <input
                      id="vk-area"
                      type="text"
                      value={values.area}
                      onChange={(e) => updateField('area', e.target.value)}
                      placeholder="e.g. Rajouri Garden, Delhi"
                      className={`${inputBase} border-white/10`}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="vk-service"
                      className="block text-xs font-semibold text-zinc-200"
                    >
                      Service needed <span className="text-[#FF85B3]">*</span>
                    </label>
                    <select
                      id="vk-service"
                      value={values.service}
                      onChange={(e) => updateField('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'vk-service-err' : undefined}
                      className={`${inputBase} ${
                        errors.service ? 'border-[#FF4D8D]' : 'border-white/10'
                      } bg-[#0D0D14]`}
                    >
                      <option value="" className="bg-[#0D0D14] text-zinc-400">
                        Select a service
                      </option>
                      {SERVICE_TITLES.map((title) => (
                        <option key={title} value={title} className="bg-[#0D0D14] text-white">
                          {title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="vk-service-err" role="alert" className="mt-1.5 text-xs text-[#FF85B3]">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="vk-type" className="block text-xs font-semibold text-zinc-200">
                      Business type <span className="text-[#FF85B3]">*</span>
                    </label>
                    <select
                      id="vk-type"
                      value={values.businessType}
                      onChange={(e) => updateField('businessType', e.target.value)}
                      aria-invalid={Boolean(errors.businessType)}
                      aria-describedby={errors.businessType ? 'vk-type-err' : undefined}
                      className={`${inputBase} ${
                        errors.businessType ? 'border-[#FF4D8D]' : 'border-white/10'
                      } bg-[#0D0D14]`}
                    >
                      <option value="" className="bg-[#0D0D14] text-zinc-400">
                        Select business type
                      </option>
                      {BUSINESS_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-[#0D0D14] text-white">
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.businessType && (
                      <p id="vk-type-err" role="alert" className="mt-1.5 text-xs text-[#FF85B3]">
                        {errors.businessType}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="vk-message" className="block text-xs font-semibold text-zinc-200">
                    Message <span className="text-[#FF85B3]">*</span>
                  </label>
                  <textarea
                    id="vk-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Tell us about your brand, timeline or Instagram handle..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'vk-message-err' : undefined}
                    className={`${inputBase} resize-y ${
                      errors.message ? 'border-[#FF4D8D]' : 'border-white/10'
                    }`}
                  />
                  {errors.message && (
                    <p id="vk-message-err" role="alert" className="mt-1.5 text-xs text-[#FF85B3]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#FF4D8D] px-6 text-sm font-semibold text-white shadow-[0_14px_36px_-14px_rgba(124,92,255,0.75)] transition-all duration-200 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <SocialIcon platform="whatsapp" className="h-[18px] w-[18px]" />
                  <span>Send on WhatsApp</span>
                </button>

                <p className="text-center text-xs text-zinc-500">
                  Opens directly in WhatsApp with +91 {WHATSAPP_LOCAL_NUMBER}. No spam, no middlemen.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
