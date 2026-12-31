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
          ? 'bg-[#CBDDD1]/95 backdrop-blur-md border-b border-[#262626]/10'
          : 'bg-[#CBDDD1]/85 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand (Compact editorial wordmark) */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="font-poster-sub text-lg tracking-wider text-[#262626] transition-colors hover:text-[#457D58] sm:text-xl"
        >
          {t.brand.name}
        </a>

        {/* Desktop Centered Pill Nav */}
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
                    : 'text-[#262626]/80 hover:bg-[#457D58]/10 hover:text-[#262626]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right Controls: Language Toggle + Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={t.nav.langToggleAria}
            className="flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#457D58]/40 bg-[#F4F7F4]/70 px-3.5 py-1.5 text-xs font-medium text-[#262626] transition-colors hover:border-[#457D58] hover:bg-[#F4F7F4] cursor-pointer"
          >
            <span className={lang === 'en' ? 'font-bold text-[#457D58]' : 'text-[#262626]/60'}>
              EN
            </span>
            <span className="text-[#262626]/25">|</span>
            <span className={lang === 'ar' ? 'font-bold text-[#457D58]' : 'text-[#262626]/60'}>
              عربي
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#457D58]/40 bg-[#F4F7F4]/70 text-[#262626] transition-colors hover:border-[#457D58] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-[#262626]/10 bg-[#CBDDD1] px-5 pb-8 pt-4 md:hidden">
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
                      : 'text-[#262626] hover:bg-[#457D58]/10'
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
