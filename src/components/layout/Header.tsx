'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Download } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from '@/data/navigation';
import { Locale } from '@/types';
import { translateText } from '@/i18n/dictionaries';
import { cn } from '@/lib/utils';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileMenu } from './MobileMenu';

export interface HeaderProps {
  locale?: Locale;
  onLocaleChange?: (locale: Locale) => void;
}

export const Header: React.FC<HeaderProps> = ({
  locale = 'en',
  onLocaleChange = () => {},
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keep the desktop header calm and readable; the full service/partner directory
  // remains available from the always-visible menu button.
  const desktopItems = PRIMARY_NAV_ITEMS.slice(0, 5);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full border-b transition-all duration-300',
          isScrolled
            ? 'border-white/10 bg-mountain-950/95 py-2.5 shadow-glass-md backdrop-blur-xl'
            : 'border-white/5 bg-mountain-950/85 py-3 backdrop-blur-lg'
        )}
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="flex min-h-12 items-center justify-between gap-3 sm:gap-5">
            <Link
              href="/"
              aria-label="SWAT RIDE home"
              className="group flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3"
            >
              <img
                src="/logo.jpg"
                alt="SWAT RIDE logo"
                className="h-9 w-9 rounded-xl border border-white/20 object-cover shadow-glow-emerald transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11"
              />
              <span className="flex min-w-0 flex-col">
                <span className="whitespace-nowrap text-[17px] font-black leading-tight tracking-tight text-white transition-colors group-hover:text-swat-300 sm:text-xl">
                  SWAT RIDE
                </span>
                <span className="mt-0.5 whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.16em] text-swat-400 sm:text-[10px] sm:tracking-[0.2em]">
                  Swat · KPK · Pakistan
                </span>
              </span>
            </Link>

            <nav aria-label="Main navigation" className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex">
              {desktopItems.map((item, index) => {
                const active = item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <Link
                    key={index}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'whitespace-nowrap rounded-lg px-2.5 py-2 text-[12px] font-semibold transition-colors 2xl:px-3 2xl:text-sm',
                      active
                        ? 'bg-swat-500/15 text-swat-300'
                        : 'text-mountain-200 hover:bg-white/5 hover:text-white'
                    )}
                  >
                    {translateText(item.label, locale)}
                  </Link>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <div className="hidden md:flex">
                <LanguageSwitcher currentLocale={locale} onLocaleChange={onLocaleChange} />
              </div>

              <Link
                href="/download"
                className="hidden min-h-10 items-center gap-2 rounded-xl bg-swat-600 px-3.5 text-xs font-bold text-white shadow-lg shadow-swat-600/20 transition-all hover:-translate-y-0.5 hover:bg-swat-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-swat-300 sm:inline-flex 2xl:px-4 2xl:text-sm"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download App</span>
              </Link>

              <button
                type="button"
                onClick={() => setIsMenuOpen(true)}
                aria-label="Open SWAT RIDE site menu"
                aria-expanded={isMenuOpen}
                aria-haspopup="dialog"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:border-swat-400/50 hover:bg-swat-500/15 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-swat-400 sm:px-3"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
                <span className="hidden sm:inline">Menu</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        navItems={PRIMARY_NAV_ITEMS}
        locale={locale}
        onLocaleChange={onLocaleChange}
      />
    </>
  );
};
