import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/agencyData';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = document.querySelectorAll<HTMLElement>('main section[id]');
      let current = '';
      sections.forEach((section) => {
        const top = section.offsetTop - 130;
        if (window.scrollY >= top) {
          current = section.id;
        }
      });
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-white/92 backdrop-blur-md border-b border-[#EFE3E8] shadow-[0_6px_28px_-18px_rgba(74,25,66,0.18)]'
          : 'bg-white/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-[1.5rem] font-semibold tracking-[-0.02em] text-[#4A1942] whitespace-nowrap shrink-0 transition-colors hover:text-[#6D214F]"
        >
          Vanguard
        </a>

        {/* Zone 2: Primary navigation links (desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-[0.9rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#C9A227] after:transition-transform after:duration-250 after:origin-left ${
                  isActive
                    ? 'text-[#4A1942] after:w-full after:scale-x-100'
                    : 'text-[#6E5D6B] hover:text-[#4A1942] after:w-full after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#work-with-us"
            className="hidden md:inline-flex items-center justify-center rounded-full bg-[#4A1942] px-5 py-2.5 text-[0.875rem] font-medium text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#6D214F] hover:-translate-y-px shadow-[0_8px_20px_-10px_rgba(74,25,66,0.55)]"
          >
            Work With Us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-[#EFE3E8] text-[#4A1942] transition-colors hover:bg-[#FDECEF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        className={`md:hidden overflow-hidden border-t border-[#EFE3E8] bg-white/98 backdrop-blur-md transition-all duration-300 ease-out ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 pointer-events-none border-t-0'
        }`}
      >
        <nav
          aria-label="Mobile Navigation"
          className="mx-auto flex max-w-[1200px] flex-col px-6 py-5 gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="flex items-center justify-between border-b border-[#EFE3E8]/70 py-3.5 text-[1rem] font-medium text-[#1F151E] transition-colors hover:text-[#4A1942]"
            >
              <span>{link.label}</span>
              <span className="h-[1px] w-4 bg-[#C9A227]/70" aria-hidden="true" />
            </a>
          ))}
          <a
            href="#work-with-us"
            onClick={closeMenu}
            className="mt-4 inline-flex items-center justify-center rounded-full bg-[#4A1942] px-6 py-3.5 text-[0.95rem] font-medium text-white transition-colors hover:bg-[#6D214F]"
          >
            Work With Us
          </a>
        </nav>
      </div>
    </header>
  );
}
