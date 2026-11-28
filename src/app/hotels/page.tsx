import React from 'react';
import Link from 'next/link';
import {
  Hotel,
  MapPin,
  Calendar,
  Car,
  RefreshCw,
  ShieldCheck,
  ArrowRight,
  BedDouble,
  Info,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CTASection } from '@/components/common/CTASection';

const hotelTopics = [
  {
    title: 'Explore places to stay',
    desc: 'Discover hotel and accommodation information for Swat destinations as partner listings become available.',
    icon: <MapPin className="h-5 w-5 text-swat-300" />,
  },
  {
    title: 'Review room details',
    desc: 'Check room descriptions, amenities, occupancy, photos, and property rules supplied for the specific listing.',
    icon: <BedDouble className="h-5 w-5 text-swat-300" />,
  },
  {
    title: 'Confirm dates and availability',
    desc: 'A property page or sample image is not a confirmed reservation. Check dates and receive booking confirmation before travelling.',
    icon: <Calendar className="h-5 w-5 text-swat-300" />,
  },
  {
    title: 'Plan local transport',
    desc: 'Explore ride and City-to-City options separately and confirm transport availability for your route and travel time.',
    icon: <Car className="h-5 w-5 text-swat-300" />,
  },
  {
    title: 'Understand property conditions',
    desc: 'Review check-in rules, deposits, taxes, cancellation deadlines, and any supplier-specific conditions before payment.',
    icon: <RefreshCw className="h-5 w-5 text-swat-300" />,
  },
  {
    title: 'Use clear booking information',
    desc: 'Keep the property name, reservation reference, dates, guest count, and payment confirmation for your records.',
    icon: <ShieldCheck className="h-5 w-5 text-swat-300" />,
  },
];

export default function HotelsServicePage() {
  return (
    <div className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Services', href: '/#services' }, { label: 'Hotels & Stays' }]} />

        <div className="mb-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-swat-500/30 bg-swat-500/10 px-3.5 py-1.5 text-xs font-semibold text-swat-300">
              <Hotel className="h-4 w-4" /> SWAT RIDE · Hotels & stays
            </span>
            <h1 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">
              Find your next stay in <span className="bg-gradient-to-r from-swat-400 to-emerald-200 bg-clip-text text-transparent">Swat Valley</span>
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-mountain-300 sm:text-lg">
              Explore accommodation information for Mingora, Malam Jabba, Bahrain, Kalam, and other Swat destinations. Property listings, prices, and reservation options will be shown when partner information and availability are confirmed.
            </p>
            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <Link href="/download" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-swat-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-swat-600/20 transition-colors hover:bg-swat-500">
                <span>Check App Availability</span><ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/hotel-partner" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-swat-400/40 hover:bg-white/10">
                <span>List Your Property</span><Hotel className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-mountain-800 bg-gradient-to-br from-mountain-900 to-swat-950/40 p-6 shadow-glass-lg sm:p-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-swat-400/25 bg-swat-500/10 text-swat-300">
                <Hotel className="h-8 w-8" />
              </div>
              <h2 className="mt-5 text-center text-xl font-bold text-white">Hotel partner listings</h2>
              <p className="mt-2 text-center text-sm leading-6 text-mountain-300">Live properties will appear here after partner details and booking availability are confirmed. We do not display invented hotel names, ratings, or room availability as real listings.</p>
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-swat-500/20 bg-swat-500/5 p-3 text-xs leading-5 text-mountain-300">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-swat-300" />
                <span>Always check the final property confirmation and cancellation conditions before travelling.</span>
              </div>
            </div>
          </div>
        </div>

        <SectionHeader badge="Plan with confidence" title="What to check before booking a stay" subtitle="Clear property details and confirmed availability matter more than sample listings." />
        <div className="mb-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {hotelTopics.map((item) => (
            <article key={item.title} className="rounded-2xl border border-mountain-800 bg-mountain-900/70 p-5 transition-all hover:-translate-y-0.5 hover:border-swat-500/30">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-swat-500/20 bg-swat-500/10">{item.icon}</div>
              <h3 className="mb-2 text-base font-bold text-white">{item.title}</h3>
              <p className="text-sm leading-6 text-mountain-300">{item.desc}</p>
            </article>
          ))}
        </div>

        <CTASection
          title="Planning a trip to Swat Valley?"
          subtitle="Explore available SWAT RIDE services and check confirmed booking details before you travel."
          primaryCtaText="Explore the App"
          primaryCtaLink="/download"
          secondaryCtaText="Become a Hotel Partner"
          secondaryCtaLink="/hotel-partner"
        />
      </div>
    </div>
  );
}
