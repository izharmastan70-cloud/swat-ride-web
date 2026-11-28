import Link from 'next/link';
import { MessageSquare, ShieldAlert, Smartphone, CircleHelp } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

export default function ContactFeedbackPage() {
  return (
    <main className="relative py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Support & Help', href: '/help' },
            { label: 'Feedback & Contact Support' },
          ]}
        />

        <section className="mx-auto mb-12 max-w-3xl space-y-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-swat-500/40 bg-swat-950/80 px-3.5 py-1.5 text-xs font-semibold text-swat-300">
            <MessageSquare className="h-4 w-4 text-swat-400" />
            SWAT RIDE • Support & Feedback
          </span>
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">How can we help?</h1>
          <p className="text-base leading-relaxed text-mountain-300">
            For booking and account help, use the Help & Support section in the SWAT RIDE app.
            Website ticket submission is not connected to the support CRM yet.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article className="space-y-5 rounded-3xl border border-mountain-800 bg-mountain-900/80 p-7 shadow-glass-lg sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-swat-500/30 bg-swat-950/70">
              <Smartphone className="h-6 w-6 text-swat-300" />
            </div>
            <h2 className="text-2xl font-bold text-white">Support through the app</h2>
            <p className="text-sm leading-relaxed text-mountain-300">
              For ride, food, cargo, student transport, or account questions, open Help & Support in your SWAT RIDE app.
              This is the existing customer support route while the website CRM connection is being completed.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/download" className="inline-flex items-center justify-center gap-2 rounded-xl bg-swat-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-swat-500">
                Download the app
              </Link>
              <Link href="/help" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5">
                <CircleHelp className="h-4 w-4" /> Help & FAQ
              </Link>
            </div>
          </article>

          <article className="space-y-5 rounded-3xl border border-amber-500/25 bg-mountain-900/80 p-7 shadow-glass-sm sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-950/40">
              <ShieldAlert className="h-6 w-6 text-amber-300" />
            </div>
            <h2 className="text-2xl font-bold text-white">Website support form — coming soon</h2>
            <p className="text-sm leading-relaxed text-mountain-300">
              We are preparing a secure connection to the official support ticket system. Until the CRM endpoint,
              spam protection, and delivery confirmation have been tested, this website will not collect your
              personal details or claim that a ticket has been created.
            </p>
            <p className="rounded-2xl border border-amber-500/20 bg-amber-950/20 p-4 text-xs leading-relaxed text-amber-100">
              No support ticket is created from this page at present. Please do not send trip details or personal
              information through an unconnected website form.
            </p>
            <p className="text-xs leading-relaxed text-mountain-400">
              Emergency notice: this website is not an emergency response service. If you are in immediate danger,
              contact local emergency services. Do not rely on this page for emergency dispatch.
            </p>
          </article>
        </section>
      </div>
    </main>
  );
}
