import { NAV_LINKS } from '../data/agencyData';

export function Footer() {
  return (
    <footer className="border-t border-[#EFE3E8] bg-[#FCF9FA]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 px-6 py-12 md:flex-row lg:px-8">
        <div className="text-center md:text-left">
          <a
            href="#top"
            className="font-display text-[1.45rem] font-semibold tracking-[-0.02em] text-[#4A1942]"
          >
            Vanguard
          </a>
          <p className="mt-1 text-[0.82rem] text-[#6E5D6B]">
            Creator Talent &amp; Media Agency
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.88rem] font-medium text-[#6E5D6B] transition-colors hover:text-[#4A1942]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-[0.82rem] text-[#6E5D6B]">
          &copy; 2026 Vanguard Creator Agency. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
