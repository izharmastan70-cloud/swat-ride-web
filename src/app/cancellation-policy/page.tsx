import React from 'react';
import { AlertCircle, CalendarX } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

const sections = [
  {
    title: '1. General rule',
    body: 'Cancellation options and any applicable fee depend on the service and the current booking status. Before confirming a booking, read the cancellation conditions displayed in the app or supplied by the booking partner. This draft does not set a universal free-cancellation window or fee.',
  },
  {
    title: '2. Ride and City-to-City',
    body: 'If you need to cancel, use the cancellation option in the app as early as possible. A fee may apply only where it was disclosed for that booking and is permitted by applicable law. If the driver or service provider cancels, check the booking status and any payment adjustment shown in the app.',
  },
  {
    title: '3. Food and Cargo',
    body: 'Food orders may become difficult to cancel after a restaurant has accepted the order or preparation has started. Cargo requests may have different conditions after a driver has been assigned, pickup has begun, or goods are in transit. Check the status and contact the relevant support channel promptly.',
  },
  {
    title: '4. Student Ride subscriptions',
    body: 'Monthly or recurring student transport arrangements should have their own written start date, billing cycle, notice period, missed-trip, and cancellation terms. Confirm those details with the service provider before starting a subscription; do not assume that a general ride cancellation rule applies.',
  },
  {
    title: '5. Hotels and Tours',
    body: 'Hotel stays, tours, and third-party activities may use supplier-specific cancellation deadlines, deposits, or non-refundable conditions. The exact terms presented for the selected property or tour at the time of booking take priority, subject to applicable law.',
  },
  {
    title: '6. Need help?',
    body: 'Use in-app Help & Support where available and include your booking reference and reason for cancellation. The public website contact form is not currently connected to the support CRM and is not an emergency channel. Keep any confirmation or cancellation reference for your records.',
  },
];

export default function CancellationPolicyPage() {
  return (
    <div className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Legal & Policies', href: '/cancellation-policy' }, { label: 'Cancellation Policy' }]} />
        <div className="mb-7 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-950/40 p-4 text-xs leading-relaxed text-amber-100 sm:p-5">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
          <div><strong className="mb-1 block text-sm text-white">Draft policy — confirm booking-specific rules</strong>Final cancellation windows and fees must match the live app, supplier agreements, and applicable law before commercial launch.</div>
        </div>
        <div className="mb-9 space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-swat-500/30 bg-swat-500/10 px-3 py-1 text-xs font-semibold text-swat-300"><CalendarX className="h-3.5 w-3.5" /> Booking changes</span>
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">SWAT RIDE Cancellation Policy</h1>
          <p className="text-xs text-mountain-400">Working draft · Last reviewed: 28 November 2026</p>
        </div>
        <div className="space-y-7">
          {sections.map((section) => (
            <section key={section.title} className="border-b border-white/10 pb-6">
              <h2 className="mb-2 text-lg font-bold text-white sm:text-xl">{section.title}</h2>
              <p className="text-sm leading-7 text-mountain-300">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
