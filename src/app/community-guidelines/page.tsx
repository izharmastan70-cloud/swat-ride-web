import React from 'react';
import { AlertCircle, HeartHandshake } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

const sections = [
  {
    title: '1. Respect everyone',
    body: 'Treat passengers, drivers, parents, students, restaurant teams, delivery partners, hotel staff, and guides with courtesy. Harassment, threats, intimidation, discriminatory abuse, and unwanted contact are not acceptable.',
  },
  {
    title: '2. Keep journeys and handovers safe',
    body: 'Follow road-safety rules, use appropriate seat belts and child restraints where required, and do not pressure a driver or partner to act unsafely. For student transport, parents and guardians should agree the pickup and handover arrangements directly with the provider.',
  },
  {
    title: '3. Honest bookings and listings',
    body: 'Use accurate pickup, destination, contact, order, and listing information. Do not impersonate another person, create misleading partner listings, manipulate reviews, or misuse promotions and payment processes.',
  },
  {
    title: '4. Protect privacy',
    body: 'Do not publish another person’s phone number, location, identity documents, trip details, photos, or private messages without a lawful basis and appropriate permission. Never ask another user to disclose an OTP, password, wallet PIN, or card security code.',
  },
  {
    title: '5. Prohibited and dangerous conduct',
    body: 'Do not use SWAT RIDE to arrange unlawful activity, transport prohibited or dangerous goods, carry weapons where prohibited, damage property, threaten others, or evade safety checks. Follow the law and the service-specific rules shown in the app.',
  },
  {
    title: '6. Report a concern',
    body: 'If a situation is unsafe, prioritise immediate personal safety and contact local emergency services where necessary. For a platform-related concern, use in-app Help & Support where available and provide the relevant booking reference. Reports are reviewed according to the available support process; no fixed response time is promised by this draft.',
  },
];

export default function CommunityGuidelinesPage() {
  return (
    <div className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Legal & Policies', href: '/community-guidelines' }, { label: 'Community Guidelines' }]} />
        <div className="mb-7 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-950/40 p-4 text-xs leading-relaxed text-amber-100 sm:p-5">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
          <div><strong className="mb-1 block text-sm text-white">Working draft</strong>These guidelines are a practical starting point and should be reviewed alongside the final service terms and local legal requirements.</div>
        </div>
        <div className="mb-9 space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-swat-500/30 bg-swat-500/10 px-3 py-1 text-xs font-semibold text-swat-300"><HeartHandshake className="h-3.5 w-3.5" /> Community standards</span>
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">SWAT RIDE Community Guidelines</h1>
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
