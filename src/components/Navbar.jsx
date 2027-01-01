import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_IDS = ['home', 'about', 'why-me', 'projects', 'contact'];

export default function Navbar({ lang, onToggleLang, t, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'why-me', label: t.nav.whyMe },
    { id: 'projects', label: t.nav.projects },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#0E100F]/95 backdrop-blur-md border-b border-[#CBDDD1]/12'
          : 'bg-[#0E100F]/85 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand: NUBANI VISUALS exact condensed poster wordmark (no side icon) */}
        <a
          href="#home"
          onClick={handleLinkClick}
          dir="ltr"
          aria-label="Nubani Visuals"
          style={{ fontFamily: 'var(--font-display-en)' }}
          className="inline-flex items-baseline gap-1.5 text-2xl font-medium uppercase tracking-[0.06em] text-[#F4F7F4] transition-colors hover:text-[#CBDDD1] sm:text-3xl"
        >
          <span>
            N
            <span className="relative inline-block pb-[3px]">
              U
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#457D58]"
              />
            </span>
            BANI
          </span>
          <span>
            VIS
            <span className="relative inline-block pb-[3px]">
              U
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#457D58]"
              />
            </span>
            ALS
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#457D58] text-[#F4F7F4] font-semibold'
                    : 'text-[#CBDDD1]/85 hover:bg-[#F4F7F4]/10 hover:text-[#F4F7F4]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={t.nav.langToggleAria}
            className="flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#457D58]/50 bg-[#161A18] px-3.5 py-1.5 text-xs font-medium text-[#CBDDD1] transition-colors hover:border-[#63A378] cursor-pointer"
          >
            <span className={lang === 'en' ? 'font-bold text-[#63A378]' : 'text-[#CBDDD1]/65'}>
              EN
            </span>
            <span className="text-[#CBDDD1]/30">|</span>
            <span className={lang === 'ar' ? 'font-bold text-[#63A378]' : 'text-[#CBDDD1]/65'}>
              عربي
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#141414] bg-[#141414] text-[#F4F7F4] transition-colors hover:border-[#457D58] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-[#CBDDD1]/12 bg-[#0E100F] px-5 pb-8 pt-4 md:hidden">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleLinkClick}
                  className={`rounded-full px-5 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#457D58] text-[#F4F7F4] font-semibold'
                      : 'text-[#CBDDD1] hover:bg-[#F4F7F4]/10'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

export { NAV_IDS };
