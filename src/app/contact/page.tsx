'use client';

import React, { useState } from 'react';
import {
  MessageSquare,
  Send,
  CheckCircle2,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  AlertTriangle,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

type FeedbackType = 'complaint' | 'suggestion' | 'service_feedback' | 'technical_issue' | 'safety_issue';

export default function ContactFeedbackPage() {
  const [feedbackType, setFeedbackType] = useState<FeedbackType>('service_feedback');
  const [name, setName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phoneOrEmail.trim() || !message.trim()) {
      setError('Please fill out your name, contact details, and feedback message.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    // Simulate secure submission without exposing internal moderation/admin workflows
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setName('');
      setPhoneOrEmail('');
      setSubject('');
      setMessage('');
    }, 900);
  };

  return (
    <div className="relative py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Support & Help', href: '/help' },
            { label: 'Feedback & Contact Support' },
          ]}
        />

        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-swat-950/80 border border-swat-500/40 text-xs font-semibold text-swat-300">
            <MessageSquare className="w-4 h-4 text-swat-400" />
            <span>SWAT RIDE • Public Feedback & Support Desk</span>
          </span>

          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            We Value Your Voice in Swat
          </h1>

          <p className="text-base text-mountain-300 leading-relaxed">
            For booking and account help, use the Help & Support section in the SWAT RIDE app. Website ticket submission is not connected to the support CRM yet, so this page will not pretend that a message has been received.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          {/* Left Form Col */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-mountain-900/80 border border-mountain-800 shadow-glass-lg space-y-6">
              <div className="border-b border-mountain-800 pb-4">
                <h2 className="text-xl font-bold text-white">Website support form — coming soon</h2>
                <p className="text-xs text-mountain-400 mt-1">
                  We are connecting this form to the official support ticket system. Until that integration is tested, please do not enter personal or trip information here.
                </p>
              </div>
              <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-5 space-y-3">
                <p className="font-semibold text-amber-200">No ticket is created from this website page yet.</p>
                <p className="text-sm leading-relaxed text-mountain-300">For an existing booking or account issue, open Help & Support inside the SWAT RIDE app. For immediate danger, contact local emergency services; do not rely on this website for emergency dispatch.</p>
                <a href="/download" className="inline-flex items-center justify-center rounded-xl bg-swat-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-swat-500">Get the SWAT RIDE app</a>
                <a href="/help" className="ml-2 inline-flex items-center justify-center rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5">Read Help & FAQ</a>
              </div>

              <p className="text-xs text-mountain-400">The public website form is intentionally paused until a secure CRM endpoint, spam protection, and delivery confirmation are verified.</p>
            </div>
          </div>

          {/* Right Col: Safe contact guidance */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-mountain-900/80 border border-mountain-800 space-y-5 shadow-glass-sm">
              <h3 className="text-xl font-bold text-white">Need help with SWAT RIDE?</h3>
              <div className="space-y-3 text-sm text-mountain-300">
                <p>Use the in-app Help & Support section for ride, food, cargo, student transport, and account-related questions.</p>
                <p>Website support ticket creation will be enabled after the CRM connection and security checks are complete.</p>
              </div>
              <a href="/help" className="inline-flex items-center justify-center rounded-xl border border-swat-500/40 bg-swat-950/50 px-5 py-3 text-sm font-semibold text-swat-200 hover:bg-swat-900/70">Open Help & FAQ</a>
              <div className="rounded-2xl border border-red-500/30 bg-red-950/20 p-4 text-xs leading-relaxed text-red-100">
                <strong>Emergency notice:</strong> This website is not an emergency response service. If you are in immediate danger, contact local emergency services.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
