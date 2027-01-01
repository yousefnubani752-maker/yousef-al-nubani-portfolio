import { useState } from 'react';
import {
  Mail,
  MessageCircle,
  MapPin,
  Instagram,
  Linkedin,
  Send,
  CheckCircle2,
  ArrowDownRight,
  ArrowDownLeft,
} from 'lucide-react';
import { CONTACT_CONFIG } from '../data/translations';
import { ABOUT_PORTRAIT_IMAGE } from '../data/photos';

const INITIAL_FORM = {
  name: '',
  email: '',
  shootType: '',
  message: '',
};

export default function ContactSection({ lang, t }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowDownLeft : ArrowDownRight;

  const whatsappText = encodeURIComponent(
    lang === 'ar'
      ? 'مرحباً يوسف، أرغب بالاستفسار عن حجز جلسة تصوير.'
      : 'Hi Yousef, I would love to inquire about booking a photography session.'
  );
  const whatsappHref = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${whatsappText}`;

  const contactRows = [
    { icon: Mail, label: CONTACT_CONFIG.email, href: `mailto:${CONTACT_CONFIG.email}`, ltr: true },
    { icon: MessageCircle, label: CONTACT_CONFIG.phoneDisplay, href: whatsappHref, external: true, ltr: true },
    { icon: Instagram, label: CONTACT_CONFIG.instagramHandle, href: CONTACT_CONFIG.instagramUrl, external: true, ltr: true },
    { icon: Linkedin, label: CONTACT_CONFIG.linkedinLabel, href: CONTACT_CONFIG.linkedinUrl, external: true, ltr: true },
    { icon: MapPin, label: t.contact.locationValue, href: null, ltr: false },
  ];

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = t.contact.form.errors.name;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) nextErrors.email = t.contact.form.errors.email;
    if (!formData.shootType) nextErrors.shootType = t.contact.form.errors.shootType;
    if (formData.message.trim().length < 10) nextErrors.message = t.contact.form.errors.message;
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');

    try {
      if (CONTACT_CONFIG.formEndpoint) {
        const response = await fetch(CONTACT_CONFIG.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            shootType: formData.shootType,
            message: formData.message,
            language: lang,
          }),
        });

        const data = await response.json().catch(() => null);
        if (!response.ok || (data && data.code && data.code !== 200)) {
          throw new Error('Form submission failed');
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 600));
      }

      setStatus('success');
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[#CBDDD1]/10 bg-[#0E100F] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-poster-display text-6xl font-normal uppercase leading-[0.95] text-[#F4F7F4] sm:text-7xl md:text-8xl">
              <span className="block">{t.contact.headlineLine1}</span>
              <span className="block text-[#63A378]">{t.contact.headlineLine2}</span>
            </h2>

            <div className="mt-6 max-w-xl space-y-3 text-base leading-relaxed text-[#CBDDD1]/85 sm:text-lg">
              <p>{t.contact.intro1}</p>
              <p>{t.contact.intro2}</p>
            </div>

            <div className="mt-7">
              <ArrowIcon className="h-8 w-8 text-[#457D58]" strokeWidth={2.2} />
            </div>

            <ul className="mt-6 space-y-3.5">
              {contactRows.map(({ icon: Icon, label, href, external, ltr }) => (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="group inline-flex items-center gap-3.5 text-base font-medium text-[#F4F7F4] transition-colors hover:text-[#63A378] sm:text-lg"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#457D58]/40 bg-[#161A18] text-[#63A378] transition-all group-hover:scale-105 group-hover:bg-[#457D58] group-hover:text-[#F4F7F4]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span dir={ltr ? 'ltr' : undefined} className="break-all">
                        {label}
                      </span>
                    </a>
                  ) : (
                    <div className="inline-flex items-center gap-3.5 text-base font-medium text-[#F4F7F4] sm:text-lg">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#457D58]/40 bg-[#161A18] text-[#63A378]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span>{label}</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Framed B&W Portrait with Rich Black Frame over Solid Leaf-Green Circle */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative p-4">
              <div
                aria-hidden="true"
                className="absolute -bottom-2 -end-2 h-48 w-48 rounded-full bg-[#457D58] sm:h-56 sm:w-56"
              />
              <div className="relative aspect-[4/5] w-60 overflow-hidden rounded-xl border-4 border-[#141414] bg-[#141414] shadow-xl sm:w-72">
                <img
                  src={ABOUT_PORTRAIT_IMAGE}
                  alt={t.brand.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top grayscale contrast-110"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Preserved Book a Session Form (Rich Black Card + Leaf Green Accents + Formcarry) */}
        <div className="mt-16 rounded-2xl border border-[#CBDDD1]/15 bg-[#151817] p-6 text-[#F4F7F4] shadow-xl sm:p-8 md:p-10">
          {status === 'success' ? (
            <div className="flex min-h-[260px] flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#457D58] text-[#F4F7F4]">
                <CheckCircle2 className="h-7 w-7" />
              </span>
              <h3 className="font-poster-sub mt-4 text-3xl tracking-wide text-[#F4F7F4]">
                {t.contact.form.successTitle}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#CBDDD1]">
                {t.contact.form.successText}
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-6 rounded-full border border-[#457D58] px-6 py-2.5 text-sm font-semibold text-[#63A378] transition-colors hover:bg-[#457D58] hover:text-[#F4F7F4] cursor-pointer"
              >
                {t.contact.form.sendAnother}
              </button>
            </div>
          ) : (
            <>
              <h3 className="font-poster-sub text-3xl tracking-wide text-[#63A378]">
                {t.contact.form.title}
              </h3>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#CBDDD1]/85"
                    >
                      {t.contact.form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange('name')}
                      placeholder={t.contact.form.namePlaceholder}
                      className={`mt-2 w-full rounded-xl border bg-[#1D1D1D] px-4 py-3 text-sm text-[#F4F7F4] placeholder-[#CBDDD1]/40 transition-colors focus:bg-[#242424] focus:outline-none ${
                        errors.name
                          ? 'border-red-400 focus:border-red-400'
                          : 'border-[#F4F7F4]/15 focus:border-[#457D58]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#CBDDD1]/85"
                    >
                      {t.contact.form.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      dir="ltr"
                      value={formData.email}
                      onChange={handleChange('email')}
                      placeholder={t.contact.form.emailPlaceholder}
                      className={`mt-2 w-full rounded-xl border bg-[#1D1D1D] px-4 py-3 text-sm text-[#F4F7F4] placeholder-[#CBDDD1]/40 transition-colors focus:bg-[#242424] focus:outline-none ${
                        errors.email
                          ? 'border-red-400 focus:border-red-400'
                          : 'border-[#F4F7F4]/15 focus:border-[#457D58]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-shoot-type"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#CBDDD1]/85"
                  >
                    {t.contact.form.shootTypeLabel}
                  </label>
                  <select
                    id="contact-shoot-type"
                    value={formData.shootType}
                    onChange={handleChange('shootType')}
                    className={`mt-2 w-full rounded-xl border bg-[#1D1D1D] px-4 py-3 text-sm transition-colors focus:bg-[#242424] focus:outline-none ${
                      formData.shootType ? 'text-[#F4F7F4]' : 'text-[#CBDDD1]/55'
                    } ${
                      errors.shootType
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-[#F4F7F4]/15 focus:border-[#457D58]'
                    }`}
                  >
                    <option value="" disabled>
                      {t.contact.form.shootTypePlaceholder}
                    </option>
                    <option value="food">{t.contact.form.shootTypes.food}</option>
                    <option value="people">{t.contact.form.shootTypes.people}</option>
                    <option value="places">{t.contact.form.shootTypes.places}</option>
                    <option value="other">{t.contact.form.shootTypes.other}</option>
                  </select>
                  {errors.shootType && (
                    <p className="mt-1.5 text-xs font-medium text-red-400">{errors.shootType}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#CBDDD1]/85"
                  >
                    {t.contact.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange('message')}
                    placeholder={t.contact.form.messagePlaceholder}
                    className={`mt-2 w-full resize-none rounded-xl border bg-[#1D1D1D] px-4 py-3 text-sm text-[#F4F7F4] placeholder-[#CBDDD1]/40 transition-colors focus:bg-[#242424] focus:outline-none ${
                      errors.message
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-[#F4F7F4]/15 focus:border-[#457D58]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-400">{errors.message}</p>
                  )}
                </div>

                {status === 'error' && (
                  <p className="rounded-xl border border-red-400/30 bg-red-950/50 px-4 py-3 text-xs text-red-300">
                    {t.contact.form.errors.submit}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#457D58] px-8 py-3 text-sm font-semibold text-[#F4F7F4] transition-all hover:bg-[#366546] disabled:opacity-60 sm:w-auto cursor-pointer"
                >
                  <span>
                    {status === 'submitting'
                      ? t.contact.form.submitting
                      : t.contact.form.submit}
                  </span>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
