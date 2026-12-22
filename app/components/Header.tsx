'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/app/context/LanguageContext';
import { languages, Language } from '@/app/i18n';
import { trackBookingClick } from '@/app/lib/analytics';
import MobileMenu from './MobileMenu';

export default function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Dismissing the menu returns focus to the button that opened it
  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle active section highlight
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection('#' + entry.target.id);
          }
        });
      },
      {
        rootMargin: '-50% 0px -50% 0px', // Trigger when section is in the middle of viewport
        threshold: 0,
      }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  // Close menu on resize to desktop (same width as --breakpoint-nav in globals.css)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1100) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);



  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { href: '#about', label: t.nav.about },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#safety', label: t.nav.safety },
    { href: '#preparation', label: t.nav.preparation },
    { href: '#training', label: t.nav.training },
    { href: '#pricing', label: t.nav.pricing },
    { href: '#faq', label: t.nav.faq },
  ];

  const isLandingPage = pathname === '/' || pathname === '/en' || pathname === '/ru';

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);

    if (href === '#booking') {
      trackBookingClick('header');
    }

    // If not on a landing page (e.g. /privacy), route back to the active language landing page with hash
    if (!isLandingPage) {
      const basePath = language === 'lt' ? '/' : `/${language}`;
      router.push(basePath + href);
      return;
    }

    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <button
        onClick={() => {
          const main = document.getElementById('main-content');
          if (main) {
            main.focus();
            main.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-[100] focus-visible:px-4 focus-visible:py-2 focus-visible:bg-ink focus-visible:text-white focus-visible:rounded-md focus-visible:shadow-lg"
      >
        {t.a11y.skipToContent}
      </button>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-white/90 backdrop-blur-md shadow-sm'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex flex-col">
              <a
                href="#hero"
                onClick={(e) => handleNavClick(e, '#hero')}
                className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-amber-700 via-brand-copper to-orange-700 bg-clip-text text-transparent"
              >
                {t.footer.brand}
              </a>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden nav:flex items-center gap-4 xl:gap-7">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`whitespace-nowrap font-medium transition-colors text-[14px] xl:text-[15px] ${activeSection === item.href
                    ? 'text-amber-700'
                    : 'text-gray-600 hover:text-amber-700'
                    }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#booking"
                onClick={(e) => handleNavClick(e, '#booking')}
                className="whitespace-nowrap px-4 py-1.5 xl:py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-ink font-semibold rounded-full text-[14px] xl:text-[15px] hover:from-amber-600 hover:to-orange-600 transition-all"
              >
                {t.nav.booking}
              </a>
            </nav>

            {/* Right side: Language + Hamburger */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Language Switcher - Compact */}
              <div className="flex gap-0.5 bg-gray-100 rounded-full p-0.5">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code as Language)}
                    className={`px-2 py-1 sm:px-3 sm:py-1.5 rounded-full text-xs font-medium transition-all ${language === lang.code
                      ? 'bg-gradient-to-r from-amber-500 via-brand-gold to-orange-500 text-ink shadow-md'
                      : 'text-ink-soft hover:bg-gray-200'
                      }`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>

              {/* Hamburger Menu Button - Mobile only */}
              <button
                ref={menuButtonRef}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="nav:hidden p-2 text-gray-600 hover:text-amber-700 transition-colors"
                aria-label={isMenuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>



      <MobileMenu
        isOpen={isMenuOpen}
        onClose={closeMenu}
        navItems={navItems}
        activeSection={activeSection}
        onNavClick={handleNavClick}
        brandName={t.footer.brand}
        bookingLabel={t.nav.booking}
        menuLabel={t.a11y.menu}
        closeLabel={t.a11y.closeMenu}
      />
    </>
  );
}
