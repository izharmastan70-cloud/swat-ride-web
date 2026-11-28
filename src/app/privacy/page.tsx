import React from 'react';
import { AlertCircle, Lock, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

const sections = [
  {
    title: '1. Information you provide',
    body: 'Depending on the service you choose, you may provide details such as your name, phone number, account preferences, pickup and destination details, order information, messages to support, or documents requested during a partner application. Please provide only information that is necessary and that you are authorised to share.',
  },
  {
    title: '2. Location and device permissions',
    body: 'Location information may be used when you request a location-based service or use a feature that needs it. Your device controls location, camera, microphone, notification, and other permissions. The app or website should request a permission when a relevant feature needs it; you can review or change permissions in your device settings. Background access, if offered by a specific app feature, should be explained in that feature’s permission prompt.',
  },
  {
    title: '3. How information may be used',
    body: 'Information may be used to process service requests, show relevant booking details, connect a user with a selected service partner, support payments where enabled, respond to support requests, protect accounts, prevent misuse, and maintain or improve the platform. The exact data used depends on the service and app version.',
  },
  {
    title: '4. Sharing with service providers',
    body: 'When you request a service, relevant booking details may be shared with the partner who needs them to fulfil that request. Information may also be processed by hosting, mapping, messaging, payment, or technical providers where those integrations are enabled. We do not state that every listed integration is active; the actual data flow depends on the feature you use.',
  },
  {
    title: '5. Storage, security and retention',
    body: 'We use reasonable technical and organisational safeguards appropriate to the platform, but no internet service can promise absolute security. Information should be retained only as long as needed for the relevant service, support, security, legal, or accounting purpose, subject to applicable requirements. The final retention periods and operator details must be confirmed before launch.',
  },
  {
    title: '6. Your choices and requests',
    body: 'You can manage device permissions through your phone settings. For account or privacy requests, use in-app Help & Support where available and identify the account or booking concerned. The public website contact form is not currently connected to the support CRM, so it should not be treated as an emergency or guaranteed response channel.',
  },
  {
    title: '7. Children and student transport',
    body: 'Student transport may involve information about a child and a parent or guardian. A parent or authorised guardian should provide the information and review any consent, pickup, and handover requirements presented for that service. Do not submit a child’s personal information through a general website form.',
  },
  {
    title: '8. Updates and legal review',
    body: 'This policy may be updated when platform features or data practices change. This is a working draft, not legal advice. Before commercial launch, the operator’s legal identity, contact channel, data processors, retention schedule, cross-border processing, and applicable Pakistan privacy and consumer requirements must be checked by qualified local counsel.',
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Legal & Privacy', href: '/privacy' }, { label: 'Privacy Policy' }]} />
        <div className="mb-7 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-950/40 p-4 text-xs leading-relaxed text-amber-100 sm:p-5">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
          <div><strong className="mb-1 block text-sm text-white">Draft policy — verify actual data practices</strong>This draft must be reconciled with the app’s live permissions, backend, vendors, retention settings, and legal requirements before launch.</div>
        </div>
        <div className="mb-9 space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-swat-500/30 bg-swat-500/10 px-3 py-1 text-xs font-semibold text-swat-300"><Lock className="h-3.5 w-3.5" /> Privacy information</span>
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">SWAT RIDE Privacy Policy</h1>
          <p className="text-xs text-mountain-400">Working draft · Last reviewed: 28 November 2026</p>
          <p className="max-w-3xl text-sm leading-relaxed text-mountain-300">This page explains the types of information that may be involved when you use SWAT RIDE. The exact information depends on the service, permissions, and features you choose.</p>
        </div>
        <div className="mb-7 flex items-start gap-3 rounded-2xl border border-swat-500/20 bg-swat-500/5 p-4 text-sm text-mountain-200">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-swat-300" />
          <p className="leading-6">SWAT RIDE should access device features only when the relevant app feature and permissions require them. Never share your password or one-time verification code with another person.</p>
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
