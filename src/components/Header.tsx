import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onRequestDemo: () => void;
}

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Modules', href: '#modules' },
  { label: 'Workflows', href: '#workflows' },
  { label: 'Industries', href: '#industries' },
  { label: 'FAQ', href: '#faq' },
];

export function Header({ onRequestDemo }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileAction = () => {
    setMobileOpen(false);
    onRequestDemo();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E5E4] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-5 py-3.5 sm:px-8 lg:px-12">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#171412] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A5B00]"
        >
          AiMS<span className="text-[#FCAF3B]">.</span>
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#9A5B00] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A5B00]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestDemo}
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-[#FCAF3B] px-4 py-2 text-sm font-semibold text-[#171412] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D99520] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B00]"
          >
            Request a Demo
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E5E4] text-[#171412] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B00]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E7E5E4] bg-white px-5 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-[#44403C] hover:text-[#9A5B00]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleMobileAction}
              className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-[#FCAF3B] px-4 py-2.5 text-sm font-semibold text-[#171412] transition-colors hover:bg-[#D99520]"
            >
              Request a Demo
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
