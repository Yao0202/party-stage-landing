import { useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';

interface NavbarProps {
  onOpenSandbox: () => void;
  onOpenBooking: (planId?: string) => void;
}

export function Navbar({ onOpenSandbox, onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-amber-500/15 bg-[#0B0D14]/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B041]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#D92638] to-[#F5B041] text-[#0B0D14] shadow-sm">
            <Sparkles className="h-4 w-4 stroke-[2.4]" aria-hidden="true" />
          </span>
          <span className="text-base font-bold tracking-tight text-[#F5F3EF] sm:text-lg">
            2026 互動舞台系統
          </span>
        </a>

        {/* Zone 2: Quick Jump Navigation Links */}
        <nav
          aria-label="主導覽列"
          className="hidden items-center gap-7 text-sm font-medium text-neutral-300 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#F5B041] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B041]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Dual CTAs */}
        <div className="hidden shrink-0 items-center gap-3 sm:flex">
          <button
            type="button"
            onClick={onOpenSandbox}
            className="shrink-0 whitespace-nowrap rounded-lg border border-amber-500/40 bg-white/[0.03] px-4 py-2 text-sm font-medium text-[#F5B041] transition-colors duration-150 hover:border-[#F5B041] hover:bg-amber-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B041]"
          >
            免費試玩體驗
          </button>
          <button
            type="button"
            onClick={() => onOpenBooking('standard')}
            className="btn-gold shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B041]"
          >
            預約開通
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? '關閉導覽選單' : '開啟導覽選單'}
          aria-expanded={mobileMenuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/20 bg-white/[0.04] text-neutral-200 transition-colors hover:border-amber-500/40 sm:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-amber-500/20 bg-[#0F121D]/98 px-4 pb-5 pt-3 backdrop-blur-xl sm:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-200 transition-colors hover:bg-white/5 hover:text-[#F5B041]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSandbox();
              }}
              className="rounded-lg border border-amber-500/40 bg-white/[0.03] px-3 py-2.5 text-sm font-medium text-[#F5B041]"
            >
              免費試玩體驗
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking('standard');
              }}
              className="btn-gold rounded-lg px-3 py-2.5 text-sm font-bold"
            >
              預約開通
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
