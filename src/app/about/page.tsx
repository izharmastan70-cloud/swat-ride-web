'use client';

import React from 'react';
import Link from 'next/link';
import {
  Car,
  ShieldCheck,
  Heart,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CTASection } from '@/components/common/CTASection';

export default function AboutPage() {
  return (
    <div className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Company', href: '/about' }, { label: 'About SWAT RIDE' }]} />

        <div className="mx-auto mb-14 max-w-3xl space-y-5 text-center sm:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-swat-500/30 bg-swat-500/10 px-3.5 py-1.5 text-xs font-semibold text-swat-300">
            <Car className="h-4 w-4" /> SWAT RIDE · A local-first platform
          </span>
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">Built around the journeys and services of Swat.</h1>
          <p className="text-sm leading-7 text-mountain-300 sm:text-lg">
            SWAT RIDE is being developed as a local mobility and services platform for Swat, Khyber Pakhtunkhwa. The website brings together information about rides, City-to-City journeys, food, cargo, student transport, stays, tours, and partner opportunities.
          </p>
        </div>

        <div className="mb-14 grid grid-cols-1 gap-5 md:grid-cols-3 sm:mb-16">
          <article className="space-y-4 rounded-3xl border border-mountain-800 bg-mountain-900/80 p-6 sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-swat-500/25 bg-swat-600/15 text-swat-300"><ShieldCheck className="h-6 w-6" /></div>
            <h2 className="text-lg font-bold text-white">Clear information</h2>
            <p className="text-sm leading-6 text-mountain-300">Review the service details, available options, estimated costs, and booking conditions shown before you make a request.</p>
          </article>
          <article className="space-y-4 rounded-3xl border border-mountain-800 bg-mountain-900/80 p-6 sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/25 bg-amber-500/10 text-amber-300"><Heart className="h-6 w-6" /></div>
            <h2 className="text-lg font-bold text-white">Local opportunity</h2>
            <p className="text-sm leading-6 text-mountain-300">The platform is designed to help local drivers, restaurants, delivery partners, hotels, and tourism providers learn about participation opportunities.</p>
          </article>
          <article className="space-y-4 rounded-3xl border border-mountain-800 bg-mountain-900/80 p-6 sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-300"><MapPin className="h-6 w-6" /></div>
            <h2 className="text-lg font-bold text-white">Designed for local routes</h2>
            <p className="text-sm leading-6 text-mountain-300">Service information is organised around Swat locations and regional travel needs. Actual service areas and partner availability can vary.</p>
          </article>
        </div>

        <div className="mb-14 rounded-3xl border border-swat-500/20 bg-gradient-to-r from-mountain-900 via-mountain-950 to-swat-950/40 p-7 text-center shadow-glass-lg sm:mb-16 sm:p-10">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">A platform growing with Swat</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-mountain-300">Services, partner coverage, and operating procedures are being introduced in stages. Please check the app or the relevant booking page for current availability and confirmed details.</p>
          <Link href="/contact" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-swat-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-swat-500">Contact information <ArrowRight className="h-4 w-4" /></Link>
        </div>

        <CTASection />
      </div>
    </div>
  );
}
