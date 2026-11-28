import React from 'react';
import { AlertCircle, FileText } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

const sections = [
  {
    title: '1. About these terms',
    body: 'These draft Terms of Service explain the basic rules for accessing the SWAT RIDE website and any SWAT RIDE application features made available to you. Some services may be unavailable, limited to selected areas, or still being introduced. The terms shown in the app or at the time of a specific booking may contain additional service-specific information.',
  },
  {
    title: '2. Accounts and accurate information',
    body: 'Keep your account details accurate, protect your sign-in credentials, and tell us through the available support channel if you suspect unauthorised use. Do not create accounts using another person’s details or submit documents that you are not authorised to provide. Additional guardian consent or eligibility requirements may apply to student transport and other services involving minors.',
  },
  {
    title: '3. Service availability and bookings',
    body: 'A service page describes the intended service and does not guarantee that a vehicle, driver, restaurant, hotel, tour, route, or delivery partner is available. A request is not confirmed until the app or the relevant booking channel clearly confirms it. Check the service area, partner details, pickup and drop-off information, and all displayed conditions before confirming.',
  },
  {
    title: '4. Prices and payments',
    body: 'Any fare, fee, estimate, tax, or payment method shown before confirmation should be reviewed before you proceed. Estimates may change if the route, requested service, waiting time, order contents, or supplier conditions change; any applicable adjustment should be communicated before acceptance where the service flow allows. Only use payment methods explicitly presented by the app or booking channel. Do not send money to an individual or account based only on an unverified message.',
  },
  {
    title: '5. Users and service partners',
    body: 'Users must behave respectfully, provide accurate booking information, and follow applicable safety instructions. Drivers, restaurants, delivery partners, hotels, and tour providers may be independent third-party service providers. Their participation, approval status, and availability should be checked in the app or booking confirmation. SWAT RIDE does not promise partner earnings, order volume, or uninterrupted availability.',
  },
  {
    title: '6. Cancellations, refunds and complaints',
    body: 'Cancellation eligibility, fees, refunds, and changes can differ by service and by the status of a booking. Review the conditions displayed before confirming and consult the Cancellation Policy and Refund Policy. If something goes wrong, use in-app Help & Support where available and include the relevant booking reference. Do not include passwords, OTPs, or full payment-card details in a complaint.',
  },
  {
    title: '7. Safety and emergencies',
    body: 'Use any safety, trip-sharing, or SOS feature only as described in the version of the app available to you, and check the permissions and recipient details. App features depend on device, network, and service availability and are not a substitute for contacting local emergency services directly. SWAT RIDE is not an emergency-response authority and does not guarantee rescue or emergency response times.',
  },
  {
    title: '8. Website content and availability',
    body: 'We aim to keep website information accurate and current, but service descriptions, images, examples, and availability may change. The website may be temporarily unavailable for maintenance or technical reasons. Do not rely on illustrative images, sample listings, or promotional wording as confirmation of a live booking or partner listing.',
  },
  {
    title: '9. Changes and legal review',
    body: 'These terms may be updated as services and operating procedures develop. The version and effective date will be updated when a revised policy is published. This is a working draft for public information, not legal advice. Before commercial launch, the operator’s legal identity, contact details, consumer rights, tax treatment, and applicable Pakistan and Khyber Pakhtunkhwa requirements must be confirmed by qualified local counsel.',
  },
];

export default function TermsOfServicePage() {
  return (
    <div className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Legal & Privacy', href: '/terms' }, { label: 'Terms & Conditions' }]} />
        <div className="mb-7 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-950/40 p-4 text-xs leading-relaxed text-amber-100 sm:p-5">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
          <div><strong className="mb-1 block text-sm text-white">Draft policy — legal review required</strong>This editable draft is provided for initial website information. It must be reviewed and completed by qualified legal counsel in Pakistan before commercial launch.</div>
        </div>
        <div className="mb-9 space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-swat-500/30 bg-swat-500/10 px-3 py-1 text-xs font-semibold text-swat-300"><FileText className="h-3.5 w-3.5" /> Website policy</span>
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">SWAT RIDE Terms & Conditions</h1>
          <p className="text-xs text-mountain-400">Working draft · Last reviewed: 28 November 2026</p>
          <p className="max-w-3xl text-sm leading-relaxed text-mountain-300">Please read these terms before using the website or requesting a service. Service-specific terms shown during booking also apply.</p>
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
