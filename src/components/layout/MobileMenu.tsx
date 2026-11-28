'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { X, ChevronDown, ChevronUp, ShieldAlert, Download } from 'lucide-react';
import { NavItem, Locale } from '@/types';
import { translateText } from '@/i18n/dictionaries';
import { LanguageSwitcher } from './LanguageSwitcher';

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  navItems,
  locale,
  onLocaleChange,
}) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-mountain-950 text-white"
      role="dialog"
      aria-modal="true"
      aria-label="SWAT RIDE site menu"
    >
      <div className="mx-auto flex min-h-full w-full max-w-3xl flex-1 flex-col border-x border-white/5 bg-mountain-950 shadow-2xl">
        <div className="flex items-center justify-between border-b border-mountain-800 bg-mountain-900/70 px-4 py-4 sm:px-6">
          <Link href="/" onClick={onClose} className="flex items-center gap-3">
            <img src="/logo.jpg" alt="" className="h-9 w-9 rounded-xl border border-white/15 object-cover" />
            <span className="flex flex-col">
              <span className="text-lg font-black leading-tight tracking-tight text-white">SWAT RIDE</span>
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-swat-400">Swat · KPK · Pakistan</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-mountain-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-swat-400"
            aria-label="Close site menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center justify-between border-b border-mountain-800/60 bg-mountain-900/30 px-4 py-3 sm:px-6">
          <span className="text-xs font-medium text-mountain-400">Select language</span>
          <LanguageSwitcher currentLocale={locale} onLocaleChange={onLocaleChange} />
        </div>

        <nav aria-label="All website pages" className="flex-1 space-y-1 px-4 py-4 sm:px-6">
          {navItems.map((item, index) => {
            const itemLabel = translateText(item.label, locale);
            const hasChildren = Boolean(item.children?.length);
            const isExpanded = expandedIndex === index;

            return (
              <div key={index} className="border-b border-mountain-800/50 pb-1">
                <div className="flex items-center gap-2">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="min-h-11 flex-1 rounded-lg px-3 py-2.5 text-sm font-semibold text-mountain-100 transition-colors hover:bg-white/5 hover:text-swat-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-swat-400"
                  >
                    {itemLabel}
                  </Link>
                  {hasChildren && (
                    <button
                      type="button"
                      onClick={() => setExpandedIndex(isExpanded ? null : index)}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-mountain-400 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-swat-400"
                      aria-label={isExpanded ? 'Collapse submenu' : 'Expand submenu'}
                      aria-expanded={isExpanded}
                    >
                      {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                    </button>
                  )}
                </div>
                {hasChildren && isExpanded && (
                  <div className="mb-2 ml-3 space-y-1 border-l-2 border-swat-500/40 pl-3">
                    {item.children!.map((child, childIndex) => (
                      <Link
                        key={childIndex}
                        href={child.href}
                        onClick={onClose}
                        className="block rounded-lg px-3 py-2 text-sm text-mountain-300 transition-colors hover:bg-white/5 hover:text-white"
                      >
                        {translateText(child.label, locale)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-mountain-800 bg-mountain-900/70 p-4 sm:p-6">
          <Link
            href="/safety"
            onClick={onClose}
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-600/10 px-4 py-3 text-sm font-semibold text-red-200 transition-colors hover:bg-red-600/20"
          >
            <ShieldAlert className="h-4 w-4" />
            <span>Safety information</span>
          </Link>
          <Link
            href="/download"
            onClick={onClose}
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-swat-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-swat-600/20 transition-colors hover:bg-swat-500"
          >
            <Download className="h-4 w-4" />
            <span>Download App</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
