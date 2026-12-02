'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenModal: (tab?: 'early-access' | 'whatsapp') => void;
}

const NAV_LINKS = [
  { href: '#fitur', label: 'Fitur' },
  { href: '#alur', label: 'Alur' },
  { href: '#model', label: 'Model' },
  { href: '#privasi', label: 'Privasi' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 bg-panel/95 backdrop-blur-sm border-b border-border px-4 sm:px-6 flex items-center">
      <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 text-text-primary hover:opacity-90 transition-opacity duration-150"
        >
          <span
            className="w-3.5 h-3.5 bg-primary rounded-[2px] inline-block shrink-0"
            aria-hidden="true"
          />
          <span className="font-display text-base font-bold tracking-wider whitespace-nowrap shrink-0">
            GAUNG
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-text-secondary hover:text-text-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (+ mobile menu trigger on <md) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenModal('early-access')}
            className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold bg-primary text-on-primary border border-primary rounded-sm hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 min-h-[36px]"
          >
            Minta Akses Awal
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm bg-elevated border border-border text-text-primary hover:bg-hover transition-colors duration-150"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-16 inset-x-0 bg-panel border-b border-border px-4 py-4 flex flex-col gap-2 z-50">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-elevated rounded-sm transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
