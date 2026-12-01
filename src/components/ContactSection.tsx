import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { getSettings } from '../data/content';
import { Container } from './Container';
import CopyButton from './CopyButton';

/**
 * Your Web3Forms access key. It isn't a secret: it only tells Web3Forms which
 * email address to send messages to, so it's safe in the site's code.
 */
const WEB3FORMS_KEY = 'baebb481-0c81-4dc5-baf9-4183721a3045';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

/**
 * The contact section at the bottom of the home page: your email, location
 * and links from "Your details", and a form that emails each message to you
 * through Web3Forms.
 */
export function ContactSection() {
  const { email, location, socialLinks } = getSettings();
  const [name, setName] = useState('');
  const [replyEmail, setReplyEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New message from ${name} on Dev Ninja`,
          from_name: 'Dev Ninja',
          name,
          email: replyEmail,
          message,
        }),
      });
      const result: { success: boolean } = await response.json();
      if (!result.success) throw new Error('Web3Forms said no');
      setStatus('sent');
      setName('');
      setReplyEmail('');
      setMessage('');
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('failed');
    }
  };

  return (
    <section id="section-contact" className="py-20 border-t border-line">
      <Container>
        <div className="rounded-xl p-8 sm:p-12 border grid grid-cols-1 lg:grid-cols-12 gap-10 bg-surface border-line shadow-xs">
          <div className="lg:col-span-5 space-y-4">
            <div className="font-mono text-xs text-subtle">Contact</div>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Let's <span className="font-serif italic font-normal">talk</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted">
              Have a role in mind, or a question about something I built? Send a
              message and it comes straight to my inbox, or copy my email below.
            </p>
            <div className="pt-2 font-mono text-xs space-y-2">
              {email && (
                <div className="flex items-center gap-3">
                  <span className="opacity-80">{email}</span>
                  <CopyButton text={email} label="Copy Email" />
                </div>
              )}
              {location && (
                <div className="opacity-75">Location: {location}</div>
              )}
              {socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-4 pt-1">
                  {socialLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent hover:underline"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs mb-1.5 opacity-75"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm border outline-none transition-colors bg-page border-line-strong focus:border-accent"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs mb-1.5 opacity-75"
                >
                  Your email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={replyEmail}
                  onChange={(e) => setReplyEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm border outline-none transition-colors bg-page border-line-strong focus:border-accent"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs mb-1.5 opacity-75"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What would you like to talk about?"
                className="w-full px-3.5 py-2.5 rounded-lg text-sm border outline-none transition-colors bg-page border-line-strong focus:border-accent"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap bg-accent text-on-accent hover:bg-accent-hover disabled:opacity-60 disabled:cursor-wait"
              >
                {status === 'sent' ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Message sent</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>
                      {status === 'sending' ? 'Sending…' : 'Send message'}
                    </span>
                  </>
                )}
              </button>

              <p aria-live="polite" className="text-sm text-muted">
                {status === 'failed' &&
                  `It didn't send. Please try again${email ? `, or email me at ${email}` : ''}.`}
              </p>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}
