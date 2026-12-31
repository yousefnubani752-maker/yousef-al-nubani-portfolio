import { Instagram, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { CONTACT_CONFIG } from '../data/translations';

export default function Footer({ t }) {
  const quickLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#why-me', label: t.nav.whyMe },
    { href: '#projects', label: t.nav.projects },
    { href: '#contact', label: t.nav.contact },
  ];

  const socials = [
    { name: 'Instagram', href: CONTACT_CONFIG.instagramUrl, icon: Instagram },
    { name: 'LinkedIn', href: CONTACT_CONFIG.linkedinUrl, icon: Linkedin },
    { name: 'Email', href: `mailto:${CONTACT_CONFIG.email}`, icon: Mail },
  ];

  return (
    <footer className="border-t border-[#262626]/10 bg-[#CBDDD1]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-poster-sub text-xl tracking-wider text-[#262626]">
              {t.brand.name}
            </p>
            <p className="mt-1 text-xs text-[#262626]/70">{t.footer.tagline}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#262626]/75 transition-colors hover:text-[#457D58]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {socials.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#457D58]/35 bg-[#F4F7F4]/70 text-[#262626] transition-colors hover:border-[#457D58] hover:bg-[#457D58] hover:text-[#F4F7F4]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#457D58] text-[#F4F7F4] transition-colors hover:bg-[#366546]"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-[#262626]/10 pt-6 text-center text-xs text-[#262626]/65 sm:text-start">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
