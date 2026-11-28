import React from 'react';
import Link from 'next/link';
import {
  ShieldAlert,
  ShieldCheck,
  Users,
  CarFront,
  PackageCheck,
  AlertTriangle,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { SectionHeader } from '@/components/ui/SectionHeader';

const safetyAreas = [
  {
    title: 'Check your driver and vehicle',
    desc: 'Before starting a ride, compare the driver and vehicle details shown in your booking with the person and vehicle that arrive. Do not begin a trip if the details do not match.',
    icon: <CarFront className="h-6 w-6 text-red-300" />,
  },
  {
    title: 'Share trip details carefully',
    desc: 'If trip sharing or trusted contacts are available in your app version, review the recipient and sharing settings before you start. Feature availability can depend on the app, device, and network.',
    icon: <Users className="h-6 w-6 text-red-300" />,
  },
  {
    title: 'Student pickup and handover',
    desc: 'Parents and guardians should agree pickup, drop-off, and authorised handover arrangements directly with the transport provider before a student journey begins.',
    icon: <ShieldCheck className="h-6 w-6 text-red-300" />,
  },
  {
    title: 'Food and cargo orders',
    desc: 'Check order details and delivery status in the app where available. Use any delivery verification step only when it is presented in your confirmed order.',
    icon: <PackageCheck className="h-6 w-6 text-red-300" />,
  },
  {
    title: 'Mountain and long-distance travel',
    desc: 'Check weather, road conditions, vehicle suitability, daylight, and any local travel advisories before travelling to remote or high-altitude areas.',
    icon: <MapPin className="h-6 w-6 text-red-300" />,
  },
  {
    title: 'Protect your account',
    desc: 'Never share your password, one-time code, wallet PIN, or payment credentials. Review app permissions and only enable device access needed for a feature you choose to use.',
    icon: <AlertTriangle className="h-6 w-6 text-red-300" />,
  },
];

export default function SafetyCenterPage() {
  return (
    <div className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Safety & Support', href: '/safety' }, { label: 'Safety Information' }]} />

        <div className="mb-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-950/50 px-3.5 py-1.5 text-xs font-semibold text-red-200">
              <ShieldAlert className="h-4 w-4" /> SWAT RIDE · Safety information
            </span>
            <h1 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">
              Make every journey a more informed journey.
            </h1>
            <p className="max-w-3xl text-sm leading-7 text-mountain-300 sm:text-base">
              Review these practical checks before using a ride, delivery, student transport, hotel, or tour service. Available in-app safety tools may vary by app version, device, network, and service.
            </p>
            <div className="rounded-2xl border border-red-500/30 bg-red-950/30 p-4 text-sm leading-6 text-red-100 sm:p-5">
              <strong className="mb-1 block text-white">Emergency notice</strong>
              SWAT RIDE is not an emergency-response service and does not operate a guaranteed 24/7 rescue desk. If you are in immediate danger or need urgent medical, police, or rescue assistance, contact local emergency services directly. Do not wait for an app response.
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-red-500/20 bg-gradient-to-br from-mountain-900 to-red-950/30 p-7 text-center shadow-glass-lg">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-red-500/30 bg-red-600/10 text-red-300">
                <ShieldAlert className="h-8 w-8" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-white">Safety starts with you</h2>
              <p className="mt-2 text-sm leading-6 text-mountain-300">Confirm details, use available app tools carefully, and seek direct emergency help when needed.</p>
            </div>
          </div>
        </div>

        <SectionHeader badge="Practical checks" title="Before and during your journey" subtitle="Simple steps for passengers, parents, drivers, and service partners." />
        <div className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {safetyAreas.map((area) => (
            <article key={area.title} className="rounded-2xl border border-mountain-800 bg-mountain-900/70 p-5 transition-all hover:-translate-y-0.5 hover:border-red-500/30">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-red-500/20 bg-red-600/10">{area.icon}</div>
              <h3 className="mb-2 text-base font-bold text-white">{area.title}</h3>
              <p className="text-sm leading-6 text-mountain-300">{area.desc}</p>
            </article>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-white/10 bg-mountain-900/80 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">Need help with a SWAT RIDE booking?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-mountain-300">Use in-app Help & Support where available. The website contact form is not currently connected to the support CRM and is not an emergency channel.</p>
          </div>
          <Link href="/help" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-swat-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-swat-500">
            Help Center <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
