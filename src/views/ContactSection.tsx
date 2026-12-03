'use client';

import { FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send, Terminal } from 'lucide-react';
import {
  ContactChannel,
  ContactData,
  ContactFormState,
  ContactFormStatus,
} from '@/models/portfolio.types';

interface ContactSectionProps {
  data: ContactData;
  formState: ContactFormState;
  formStatus: ContactFormStatus;
  copiedKey: string | null;
  onUpdateField: (field: keyof ContactFormState, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCopy: (key: string, value: string) => void;
}

function renderChannelIcon(key: ContactChannel['key']) {
  switch (key) {
    case 'email':
      return <Mail className="h-4 w-4 text-[#0D9488]" />;
    case 'phone':
      return <Phone className="h-4 w-4 text-[#7C3AED]" />;
    default:
      return <Terminal className="h-4 w-4 text-[#F97316]" />;
  }
}

export default function ContactSection({
  data,
  formState,
  formStatus,
  copiedKey,
  onUpdateField,
  onSubmit,
  onCopy,
}: ContactSectionProps) {
  return (
    <section id="contact" className="bg-white py-20 text-[#0B192C] sm:py-24">
      <div className="reveal-group mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="reveal-card lg:col-span-5">
            <span className="inline-flex items-center rounded-full bg-[#F97316]/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#F97316]">
              {data.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl">
              {data.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{data.subtitle}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/10 px-3 py-1.5 text-[#047857]">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                {data.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#0D9488]" />
                {data.location}
              </span>
            </div>

            <div className="mt-8 grid gap-3">
              {data.channels.map((channel) => {
                const isCopied = copiedKey === channel.key;
                return (
                  <button
                    key={channel.key}
                    type="button"
                    onClick={() => onCopy(channel.key, channel.value)}
                    className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-left transition hover:border-[#0D9488]/40 hover:bg-white hover:shadow-md"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm">
                        {renderChannelIcon(channel.key)}
                      </div>
                      <div>
                        <span className="block text-[11px] font-medium text-slate-500">
                          {channel.label}
                        </span>
                        <span className="block text-sm font-semibold text-[#0B192C]">
                          {channel.value}
                        </span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-600 shadow-sm">
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#10B981]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-slate-400" />
                          Copy
                        </>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="reveal-card lg:col-span-7">
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-3xl border border-slate-200 bg-[#0B192C] p-6 text-white shadow-2xl sm:p-8"
            >
              <h3 className="text-xl font-bold tracking-tight">Send a Direct Message</h3>
              <p className="mt-1 text-xs text-slate-400">
                Share your product goals, timeline, or front-end architecture needs.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formState.name}
                    onChange={(e) => onUpdateField('name', e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#0D9488] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formState.email}
                    onChange={(e) => onUpdateField('email', e.target.value)}
                    placeholder="alex@company.com"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#0D9488] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300">
                  Topic (Optional)
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formState.subject}
                  onChange={(e) => onUpdateField('subject', e.target.value)}
                  placeholder="Next.js App Architecture / Front-End Role"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#0D9488] focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={formState.message}
                  onChange={(e) => onUpdateField('message', e.target.value)}
                  placeholder="Tell me about your team, stack, and project scope..."
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#0D9488] focus:outline-none"
                />
              </div>

              {formStatus.type !== 'idle' && (
                <div
                  role="status"
                  className={`mt-4 rounded-xl border px-4 py-3 text-xs font-medium ${
                    formStatus.type === 'success'
                      ? 'border-[#10B981]/40 bg-[#10B981]/15 text-[#6ee7b7]'
                      : 'border-[#F97316]/40 bg-[#F97316]/15 text-[#fdba74]'
                  }`}
                >
                  {formStatus.message}
                </div>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F97316] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#F97316]/25 transition hover:bg-[#ea580c] sm:w-auto"
              >
                <Send className="h-4 w-4" />
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
