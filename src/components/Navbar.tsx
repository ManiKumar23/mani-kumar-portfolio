import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_CONFIG, PROFILE } from '../data/portfolio';

export function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const item = NAV_ITEMS[i];
        const element = document.getElementById(item.id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(item.id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#080B16]/88 backdrop-blur-md border-b border-[#A5AEC2]/12'
          : 'bg-[#080B16]/40 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="font-display text-lg font-bold tracking-tight text-[#F5F7FF] hover:text-[#35C5FF] transition-colors whitespace-nowrap shrink-0"
        >
          {PROFILE.shortBrand}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#F5F7FF]'
                    : 'text-[#A5AEC2] hover:text-[#F5F7FF]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#7957FF] to-[#35C5FF] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Optional Resume action (only when a real PDF URL is configured) & Mobile Menu */}
        <div className="flex items-center gap-3 shrink-0">
          {PORTFOLIO_CONFIG.RESUME_PDF_URL ? (
            <a
              href={PORTFOLIO_CONFIG.RESUME_PDF_URL}
              download
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#F5F7FF] rounded-lg bg-gradient-to-r from-[#7957FF] to-[#318BFF] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          ) : (
            <a
              href="#contact"
              className="hidden lg:inline-flex items-center px-4 py-2 text-sm font-semibold text-[#F5F7FF] rounded-lg bg-[#131C32] border border-[#A5AEC2]/20 hover:border-[#7957FF]/60 hover:bg-[#192441] transition-colors whitespace-nowrap shrink-0"
            >
              Get in Touch
            </a>
          )}

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#F5F7FF] bg-[#131C32]/80 border border-[#A5AEC2]/15 hover:border-[#7957FF]/50 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[#0B1020]/98 backdrop-blur-xl border-b border-[#A5AEC2]/14 px-5 py-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'text-[#F5F7FF] bg-[#7957FF]/18'
                      : 'text-[#A5AEC2] hover:text-[#F5F7FF] hover:bg-[#131C32]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            {PORTFOLIO_CONFIG.RESUME_PDF_URL && (
              <a
                href={PORTFOLIO_CONFIG.RESUME_PDF_URL}
                download
                onClick={handleLinkClick}
                className="mt-3 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#F5F7FF] rounded-lg bg-gradient-to-r from-[#7957FF] to-[#318BFF]"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
