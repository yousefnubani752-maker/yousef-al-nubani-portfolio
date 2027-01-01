import { useState, useEffect } from 'react';
import { TRANSLATIONS } from './data/translations';
import Navbar, { NAV_IDS } from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import WhyMeSection from './components/WhyMeSection';
import PortfolioGallery from './components/PortfolioGallery';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CameraCursor from './components/CameraCursor';

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('yousef-portfolio-lang');
      return saved === 'ar' || saved === 'en' ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const [activeSection, setActiveSection] = useState('home');

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = t.meta.title;
    try {
      localStorage.setItem('yousef-portfolio-lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, t.meta.title]);

  // Update active nav pill accurately on scroll (handles very tall sections like Projects)
  useEffect(() => {
    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If near the very bottom of the page, highlight Contact
      if (scrollY + windowHeight >= docHeight - 60) {
        setActiveSection(NAV_IDS[NAV_IDS.length - 1]);
        return;
      }

      const offset = 150;
      let current = NAV_IDS[0];
      for (const id of NAV_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <div className="min-h-screen bg-[#0E100F] text-[#F4F7F4]">
      <CameraCursor />
      <Navbar
        lang={lang}
        onToggleLang={toggleLanguage}
        t={t}
        activeSection={activeSection}
      />
      <main>
        <Hero lang={lang} t={t} />
        <AboutSection lang={lang} t={t} />
        <WhyMeSection lang={lang} t={t} />
        <PortfolioGallery lang={lang} t={t} />
        <ContactSection lang={lang} t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
