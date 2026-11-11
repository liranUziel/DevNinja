import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { Container } from './Container';
import CopyButton from './CopyButton';

/**
 * The contact section at the bottom of the home page: the email address with
 * a copy button, and a message form.
 *
 * The form checks that the name and the email are filled in, then shows
 * "Dispatch Confirmed" for four seconds. It doesn't send the message
 * anywhere yet.
 */
export function ContactSection() {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim()) return;
    setContactSent(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
    setTimeout(() => setContactSent(false), 4000);
  };

  return (
    <section id="section-contact" className="py-20 border-t border-line">
      <Container>
        <div className="rounded-xl p-8 sm:p-12 border grid grid-cols-1 lg:grid-cols-12 gap-10 bg-surface border-line shadow-xs">
          <div className="lg:col-span-5 space-y-4">
            <div className="font-mono text-xs text-subtle">
              IV. Direct Correspondence
            </div>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Initiate a Technical{' '}
              <span className="font-serif italic font-normal">
                Conversation
              </span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted">
              Evaluating Staff/Principal engineering leadership or bespoke
              systems architecture consulting? Send a note directly or copy my
              address below.
            </p>
            <div className="pt-2 font-mono text-xs space-y-2">
              <div className="flex items-center gap-3">
                <span className="opacity-80">liran.uzi.l@gmail.com</span>
                <CopyButton
                  text="liran.uzi.l@gmail.com"
                  label="Copy Email"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[3px] border text-[11px] cursor-pointer transition-colors bg-raised border-line-strong text-muted hover:text-ink"
                />
              </div>
              <div className="opacity-75">Location: Israel (IST / UTC+3)</div>
            </div>
          </div>

          <form
            onSubmit={handleContactSubmit}
            className="lg:col-span-7 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs mb-1.5 opacity-75"
                >
                  Name / Organization
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Elena Rostova · Vanguard Cloud"
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm border outline-none transition-colors bg-page border-line-strong focus:border-accent"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs mb-1.5 opacity-75"
                >
                  Return Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="elena@vanguard.cloud"
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm border outline-none transition-colors bg-page border-line-strong focus:border-accent"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs mb-1.5 opacity-75"
              >
                Project Scope or Role Context
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                placeholder="Sharing context on our distributed systems / creative engineering team..."
                className="w-full px-3.5 py-2.5 rounded-lg text-sm border outline-none transition-colors bg-page border-line-strong focus:border-accent"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap bg-accent text-on-accent hover:bg-accent-hover"
              >
                {contactSent ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Dispatch Confirmed</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Dispatch</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}
