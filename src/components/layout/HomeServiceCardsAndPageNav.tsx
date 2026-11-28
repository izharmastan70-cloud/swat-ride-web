'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  CarFront,
  Route,
  Utensils,
  Package,
  GraduationCap,
  Hotel,
  Mountain,
  House,
  ArrowUpRight,
} from 'lucide-react';

const HOME_SERVICES = [
  { label: 'Ride', href: '/ride', icon: CarFront, hint: 'Local rides' },
  { label: 'City-to-City', href: '/city-to-city', icon: Route, hint: 'Town journeys' },
  { label: 'Food', href: '/food', icon: Utensils, hint: 'Food delivery' },
  { label: 'Cargo', href: '/cargo', icon: Package, hint: 'Send parcels' },
  { label: 'Student', href: '/student-ride', icon: GraduationCap, hint: 'School travel' },
  { label: 'Hotels', href: '/hotels', icon: Hotel, hint: 'Places to stay' },
  { label: 'Tours', href: '/tours', icon: Mountain, hint: 'Explore Swat' },
];

export const HomeServiceCardsAndPageNav: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();

  const handleBack = () => {
    const historyState = window.history.state as { idx?: number } | null;
    if (typeof historyState?.idx === 'number' && historyState.idx > 0) {
      router.back();
      return;
    }
    router.push('/');
  };

  if (pathname === '/') {
    return (
      <section
        aria-label="Quick access to SWAT RIDE services"
        className="relative z-20 border-b border-white/10 bg-mountain-950/90 py-3 backdrop-blur-xl sm:py-4"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-2 flex items-center justify-between gap-3 sm:mb-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-swat-400 sm:text-xs">
                Quick access
              </p>
              <h2 className="text-sm font-bold text-white sm:text-base">Choose a service</h2>
            </div>
            <span className="hidden text-xs text-mountain-400 sm:inline">Tap a card to explore</span>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-7">
            {HOME_SERVICES.map(({ label, href, icon: Icon, hint }) => (
              <Link
                key={href}
                href={href}
                className="group flex min-h-[76px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.045] px-2.5 py-2.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-swat-400/50 hover:bg-swat-500/10 hover:shadow-lg hover:shadow-swat-950/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-swat-400 sm:min-h-[84px] sm:flex-col sm:items-start sm:justify-center sm:gap-1.5 sm:rounded-2xl sm:px-3.5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-swat-400/20 bg-swat-500/10 text-swat-300 transition-colors group-hover:bg-swat-500/20 sm:h-10 sm:w-10 sm:rounded-xl">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[11px] font-bold leading-tight text-white sm:text-sm">
                    {label}
                  </span>
                  <span className="hidden truncate text-[10px] text-mountain-400 sm:block">
                    {hint}
                  </span>
                </span>
                <ArrowUpRight className="ml-auto hidden h-3.5 w-3.5 text-mountain-500 transition group-hover:text-swat-300 sm:block" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="border-b border-white/5 bg-mountain-950/70">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.045] px-3 text-xs font-semibold text-mountain-200 transition-colors hover:border-swat-400/40 hover:bg-swat-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-swat-400 sm:text-sm"
          aria-label="Go back to the previous page"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </button>
        <Link
          href="/"
          className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-swat-500/25 bg-swat-500/10 px-3 text-xs font-semibold text-swat-200 transition-colors hover:border-swat-400/50 hover:bg-swat-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-swat-400 sm:text-sm"
          aria-label="Go to SWAT RIDE home page"
        >
          <House className="h-4 w-4" aria-hidden="true" />
          Home
        </Link>
        <span className="ml-auto hidden text-xs text-mountain-500 sm:block">SWAT RIDE</span>
      </div>
    </div>
  );
};
