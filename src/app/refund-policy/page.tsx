import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

const sections = [
  {
    title: '1. Before requesting a refund',
    body: 'Refund eligibility depends on the service, booking status, payment method, partner terms, and applicable law. Review the amount, cancellation conditions, and any supplier-specific rules shown before you confirm a booking. A refund is not automatic simply because a request was submitted.',
  },
  {
    title: '2. Rides and City-to-City',
    body: 'If a ride was charged incorrectly, cancelled after payment, or not provided as confirmed, submit the booking reference and a short explanation through in-app Help & Support where available. The request will need to be checked against the booking and payment record. Any approved adjustment will depend on the payment method and circumstances.',
  },
  {
    title: '3. Food and Cargo',
    body: 'For an incomplete, incorrect, damaged, or undelivered order, report the issue as soon as reasonably possible and include the order reference and relevant details. Photos may help explain a damaged item, but do not upload sensitive personal documents or payment credentials. The outcome may be a correction, replacement, credit, or refund where appropriate and available.',
  },
  {
    title: '4. Student Ride, Hotels and Tours',
    body: 'Recurring student transport arrangements and third-party hotel or tour bookings may have separate written terms. The supplier’s cancellation and refund conditions shown at the time of booking should be checked before payment. If the terms are missing or unclear, ask for clarification before confirming.',
  },
  {
    title: '5. Review and processing',
    body: 'We do not publish a guaranteed refund percentage or processing time in this draft. If a refund is approved, the actual time for funds to appear may depend on the bank, wallet, payment provider, and payment method. Keep your transaction reference until the matter is resolved.',
  },
  {
    title: '6. How to contact support',
    body: 'Use in-app Help & Support where available and provide the booking or transaction reference. The public website contact form is not currently connected to the support CRM and must not be used for urgent or emergency requests. Never send an OTP, password, PIN, or full card number.',
  },
];

export default function RefundPolicyPage() {
  return (
    <div className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Legal & Policies', href: '/refund-policy' }, { label: 'Refund Policy' }]} />
        <div className="mb-7 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-950/40 p-4 text-xs leading-relaxed text-amber-100 sm:p-5">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
          <div><strong className="mb-1 block text-sm text-white">Draft policy — service rules must be confirmed</strong>Refund rights and final wording must be checked against each active payment flow, partner agreement, and applicable Pakistan consumer law before launch.</div>
        </div>
        <div className="mb-9 space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-swat-500/30 bg-swat-500/10 px-3 py-1 text-xs font-semibold text-swat-300"><RefreshCw className="h-3.5 w-3.5" /> Payments and adjustments</span>
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">SWAT RIDE Refund Policy</h1>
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
