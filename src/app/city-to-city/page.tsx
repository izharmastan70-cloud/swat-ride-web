import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin, Route, Wallet, CarFront, ShieldCheck, Clock3 } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { SectionHeader } from '@/components/ui/SectionHeader';

export const metadata: Metadata = {
  title: 'City-to-City Rides in Swat',
  description: 'Plan point-to-point journeys across Swat with SWAT RIDE. Review your route and fare in the app before requesting an available vehicle.',
  alternates: { canonical: '/city-to-city' },
  openGraph: {
    title: 'City-to-City Rides in Swat | SWAT RIDE',
    description: 'Plan a direct journey across Swat and review route and fare details in the SWAT RIDE app.',
    url: '/city-to-city',
    siteName: 'SWAT RIDE',
    locale: 'en_PK',
    type: 'website',
  },
};

const steps = [
  { icon: MapPin, number: '01', title: 'Choose pickup and destination', detail: 'Enter the places you want to travel between in the SWAT RIDE app.' },
  { icon: Route, number: '02', title: 'Review your route and fare', detail: 'Review the route and the fare calculated for the journey before you send a request.' },
  { icon: CarFront, number: '03', title: 'Request an available vehicle', detail: 'Choose an available vehicle option and wait for the app to confirm your booking.' },
];

const highlights = [
  { icon: Route, title: 'Point-to-point journeys', detail: 'Set your own pickup and drop-off locations for trips across Swat.' },
  { icon: Wallet, title: 'Fare shown before request', detail: 'Review the route-based estimate displayed in the app before requesting.' },
  { icon: Clock3, title: 'Booking status in the app', detail: 'Follow the request and trip details from your mobile app.' },
  { icon: ShieldCheck, title: 'Clear confirmation status', detail: 'A request is only confirmed when the app confirms an eligible driver.' },
];

export default function CityToCityPage() {
  return (
    <div className="relative py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Services', href: '/#services' }, { label: 'City-to-City' }]} />
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center py-8 sm:py-14">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-swat-400/30 bg-swat-950/50 px-3 py-1.5 text-xs font-semibold text-swat-200">
              <Route className="h-4 w-4" /> SWAT RIDE • CITY-TO-CITY
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white">
              Your journey across Swat, <span className="bg-gradient-to-r from-swat-300 to-swat-200 bg-clip-text text-transparent">one route at a time.</span>
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-mountain-300">
              Plan a direct trip between towns and destinations in Swat. Enter your pickup and drop-off in the SWAT RIDE app, review the route-based fare, and request a suitable vehicle.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/download" className="inline-flex items-center justify-center gap-2 rounded-xl bg-swat-600 px-6 py-3.5 font-bold text-white transition hover:bg-swat-500">
                Open app download <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/help" className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10">
                Booking help
              </Link>
            </div>
            <p className="text-xs leading-relaxed text-mountain-400">
              Availability note: sending a request does not guarantee a ride. Your booking is confirmed only when the app confirms an eligible driver; vehicle availability may vary by route and time.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-swat-400/20 bg-gradient-to-br from-swat-950 via-mountain-900 to-mountain-950 p-7 sm:p-9 shadow-glass-lg">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-swat-400/10 blur-3xl" />
              <div className="relative space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-swat-200">Trip planner</span>
                  <Route className="h-6 w-6 text-swat-300" />
                </div>
                <div className="rounded-2xl border border-white/10 bg-mountain-950/70 p-4">
                  <div className="flex items-center gap-3"><span className="h-3 w-3 rounded-full bg-emerald-400" /><div><p className="text-[11px] uppercase tracking-wide text-mountain-400">Pickup</p><p className="font-semibold text-white">Your chosen starting point</p></div></div>
                  <div className="ml-1.5 my-3 h-8 border-l border-dashed border-swat-400/60" />
                  <div className="flex items-center gap-3"><span className="h-3 w-3 rounded-full bg-swat-400" /><div><p className="text-[11px] uppercase tracking-wide text-mountain-400">Drop-off</p><p className="font-semibold text-white">Your chosen destination</p></div></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3"><p className="text-xs text-mountain-400">Route</p><p className="mt-1 text-sm font-bold text-white">Point-to-point</p></div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3"><p className="text-xs text-mountain-400">Fare</p><p className="mt-1 text-sm font-bold text-white">Shown in app</p></div>
                </div>
                <p className="text-xs text-mountain-400">This is an illustration of the booking flow, not a live fare quote or driver availability check.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-16">
          <SectionHeader badge="Simple booking flow" title="How City-to-City works" subtitle="Three clear steps. Your actual route, fare and availability are confirmed inside the mobile app." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {steps.map((step) => {
              const Icon = step.icon;
              return <article key={step.number} className="rounded-2xl border border-mountain-800 bg-mountain-900/70 p-6 space-y-4">
                <div className="flex items-center justify-between"><span className="font-mono text-sm font-bold text-swat-300">STEP {step.number}</span><span className="flex h-10 w-10 items-center justify-center rounded-xl border border-mountain-700 bg-mountain-950"><Icon className="h-5 w-5 text-swat-300" /></span></div>
                <h2 className="text-lg font-bold text-white">{step.title}</h2><p className="text-sm leading-relaxed text-mountain-300">{step.detail}</p>
              </article>;
            })}
          </div>
        </section>

        <section className="py-8 sm:py-12">
          <SectionHeader badge="Journey essentials" title="Designed around your trip" subtitle="See the key details before you request a City-to-City ride." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return <article key={item.title} className="rounded-2xl border border-mountain-800 bg-mountain-900/60 p-5"><Icon className="h-6 w-6 text-swat-300" /><h3 className="mt-4 font-bold text-white">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-mountain-300">{item.detail}</p></article>;
            })}
          </div>
        </section>
        <section className="my-10 rounded-3xl border border-swat-500/25 bg-gradient-to-r from-swat-950/80 to-mountain-900 p-7 sm:p-10 text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-white">Ready to plan your next trip?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-mountain-300">Download SWAT RIDE and check the available route and fare in the app before requesting.</p>
          <Link href="/download" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-swat-600 px-6 py-3 font-bold text-white hover:bg-swat-500">Download SWAT RIDE <ArrowRight className="h-4 w-4" /></Link>
        </section>
      </div>
    </div>
  );
}
