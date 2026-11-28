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
  { label: 'Student Ride', href: '/student-ride', icon: GraduationCap, hint: 'School travel' },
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
    } else {
      router.push('/');
    }
  };

  if (pathname === '/') {
    return (
      <section
        aria-label="Quick access to SWAT RIDE services"
        className="relative z-20 border-b border-white/10 bg-mountain-950/95 py-2.5 backdrop-blur-xl sm:py-3"
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="mb-2 flex items-center justify-between gap-2 sm:mb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-4 w-1 rounded-full bg-swat-400" aria-hidden="true" />
              <h2 className="text-xs font-bold tracking-wide text-white sm:text-sm">Explore services</h2>
            </div>
            <span className="hidden text-[11px] text-mountain-400 sm:inline">Choose what you need</span>
          </div>

          <div className="grid grid-cols-2 gap-2 min-[420px]:grid-cols-3 sm:grid-cols-4 sm:gap-2.5 lg:grid-cols-7">
            {HOME_SERVICES.map(({ label, href, icon: Icon, hint }) => (
              <Link
                key={href}
                href={href}
                className="swat-service-card group relative flex min-h-[66px] min-w-0 flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.075] to-white/[0.025] px-1.5 py-2 text-center shadow-[0_3px_10px_rgba(0,0,0,0.16)] transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out [transform:perspective(700px)] hover:-translate-y-1 hover:border-swat-400/50 hover:bg-swat-500/15 hover:shadow-[0_10px_22px_rgba(16,185,129,0.14)] active:translate-y-0 active:scale-[0.97] active:border-swat-300/70 active:bg-swat-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-swat-400 sm:min-h-[70px] sm:flex-row sm:justify-start sm:gap-2 sm:px-2.5 sm:text-left lg:min-h-[66px] lg:justify-center lg:gap-2 lg:px-2"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-swat-400/20 bg-swat-500/10 text-swat-300 transition-all duration-200 group-hover:scale-105 group-hover:border-swat-300/40 group-hover:bg-swat-500/25 group-hover:text-white group-active:scale-95 sm:h-8 sm:w-8">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[11px] font-bold leading-tight text-white sm:text-xs lg:text-[11px] 2xl:text-xs">
                    {label}
                  </span>
                  <span className="hidden truncate text-[9px] leading-tight text-mountain-400 lg:block">
                    {hint}
                  </span>
                </span>
                <ArrowUpRight className="absolute right-1.5 top-1.5 hidden h-3 w-3 text-mountain-500 transition-colors group-hover:text-swat-300 lg:block" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <nav aria-label="Page navigation" className="border-b border-white/5 bg-mountain-950/80">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-2.5 sm:gap-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex min-h-9 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.045] px-3 text-xs font-semibold text-mountain-200 transition-all hover:border-swat-400/40 hover:bg-swat-500/10 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-swat-400 sm:text-sm"
          aria-label="Go back to the previous page"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </button>
        <Link
          href="/"
          className="inline-flex min-h-9 items-center gap-2 rounded-xl border border-swat-500/25 bg-swat-500/10 px-3 text-xs font-semibold text-swat-200 transition-all hover:border-swat-400/50 hover:bg-swat-500/20 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-swat-400 sm:text-sm"
          aria-label="Go to SWAT RIDE home page"
        >
          <House className="h-4 w-4" aria-hidden="true" />
          Home
        </Link>
        <span className="ml-auto hidden text-[11px] font-semibold tracking-wider text-mountain-500 sm:block">SWAT RIDE</span>
      </div>
    </nav>
  );
};
