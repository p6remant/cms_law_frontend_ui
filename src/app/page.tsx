
'use client';

import { FormEvent, useState } from 'react';
import {
  MessageCircle,
  X,
  Send,
  CheckCircle2,
  Loader2,
} from 'lucide-react';

type Contact = {
  name: string;
  label: string;
  color: string;
  initial: string;
};

type DisplayMode = 'always' | 'expandable';

const contacts: Contact[] = [
  {
    name: 'WhatsApp',
    label: 'Chat with us on WhatsApp',
    color: '#25D366',
    initial: 'W',
  },
  {
    name: 'Viber',
    label: 'Chat with us on Viber',
    color: '#7360F2',
    initial: 'V',
  },
  {
    name: 'Messenger',
    label: 'Chat with us on Messenger',
    color: '#0084FF',
    initial: 'M',
  },
];

function ContactIcon({ contact }: { contact: Contact }) {
  return (
    <span
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white shadow-md transition-transform duration-200 group-hover:scale-110"
      style={{ backgroundColor: contact.color }}
    >
      {contact.initial}
    </span>
  );
}

function FloatingContact({ mode }: { mode: DisplayMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const openContact = (contact: Contact) => {
    setSelectedContact(contact);
    setIsOpen(true);
    setSuccessMessage('');
    setErrorMessage('');
    setMessage('');
  };

  const closePopup = () => {
    if (isSubmitting) return;

    setSelectedContact(null);
    setSuccessMessage('');
    setErrorMessage('');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedContact) return;

    setIsSubmitting(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          platform: selectedContact.name,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Something went wrong.');
      }

      setSuccessMessage(result.message);
      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to send your message.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Floating contact options */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
        <div
          className={`flex flex-col items-end gap-3 transition-all duration-300 ${
            mode === 'always' || isOpen
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-4 opacity-0'
          }`}
        >
          {contacts.map((contact) => (
            <button
              key={contact.name}
              type="button"
              onClick={() => openContact(contact)}
              aria-label={contact.label}
              title={contact.label}
              className="group flex items-center gap-3 rounded-full transition-all duration-200 hover:-translate-x-1"
            >
              <span className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-800 shadow-lg">
                {contact.name}
              </span>

              <ContactIcon contact={contact} />
            </button>
          ))}
        </div>

        {/* Main floating button */}
        {mode === 'expandable' && (
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close contact options' : 'Open contact options'}
            aria-expanded={isOpen}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl transition-all duration-300 hover:scale-105 hover:bg-blue-700"
          >
            {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
          </button>
        )}
      </div>

      {/* In-page contact popup */}
      {selectedContact && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 p-4 sm:items-center">
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            {/* Popup header */}
            <div
              className="flex items-center justify-between p-5 text-white"
              style={{ backgroundColor: selectedContact.color }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 font-bold">
                  {selectedContact.initial}
                </div>

                <div>
                  <h2 className="font-semibold">
                    {selectedContact.name}
                  </h2>
                  <p className="text-xs text-white/80">
                    Typically replies shortly
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closePopup}
                disabled={isSubmitting}
                aria-label="Close popup"
                className="rounded-full p-2 transition hover:bg-white/20 disabled:opacity-50"
              >
                <X size={22} />
              </button>
            </div>

            {/* Popup content */}
            <div className="p-5">
              {successMessage ? (
                <div className="py-8 text-center">
                  <CheckCircle2
                    size={48}
                    className="mx-auto mb-4 text-green-500"
                  />

                  <h3 className="text-lg font-semibold text-gray-900">
                    Message received!
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {successMessage}
                  </p>

                  <button
                    type="button"
                    onClick={closePopup}
                    className="mt-6 rounded-lg bg-gray-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-gray-700"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <p className="mb-5 text-sm text-gray-500">
                    Send us a message using the form below. Our team will
                    get back to you.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-sm font-medium text-gray-700"
                      >
                        Your name
                      </label>

                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-sm font-medium text-gray-700"
                      >
                        Email address
                      </label>

                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-sm font-medium text-gray-700"
                      >
                        Message
                      </label>

                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={`Write your message for ${selectedContact.name}...`}
                        className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    {errorMessage && (
                      <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                        {errorMessage}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={17} />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function ContactTestPage() {
  const [mode, setMode] = useState<DisplayMode>('expandable');

  return (
    <main className="min-h-screen bg-gray-50 px-5 py-12 text-gray-900">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700">
            Contact Widget Demo
          </span>

          <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Quick Contact Options
          </h1>

          <p className="mx-auto max-w-xl text-gray-500">
            Contact our support team through your preferred platform.
          </p>
        </div>

        {/* Display mode selector */}
        <div className="mx-auto mb-12 flex max-w-md rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
          <button
            type="button"
            onClick={() => setMode('always')}
            className={`flex-1 rounded-lg px-4 py-3 text-sm font-semibold transition ${
              mode === 'always'
                ? 'bg-blue-600 text-white shadow'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Always Visible
          </button>

          <button
            type="button"
            onClick={() => setMode('expandable')}
            className={`flex-1 rounded-lg px-4 py-3 text-sm font-semibold transition ${
              mode === 'expandable'
                ? 'bg-blue-600 text-white shadow'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Expandable
          </button>
        </div>

        {/* Website preview */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
          <h2 className="text-xl font-bold">
            {mode === 'always'
              ? 'Always Visible Widget'
              : 'Expandable Widget'}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {mode === 'always'
              ? 'All contact options remain visible.'
              : 'Click the floating button to reveal contact options.'}
          </p>

          <div className="relative mt-8 min-h-[430px] overflow-hidden rounded-xl border border-gray-200 bg-gray-100 p-5 sm:p-10">
            <div className="mb-8 flex items-center justify-between">
              <div className="h-8 w-28 rounded bg-gray-300" />
              <div className="flex gap-2">
                <div className="h-7 w-12 rounded bg-gray-300" />
                <div className="h-7 w-12 rounded bg-gray-300" />
                <div className="h-7 w-12 rounded bg-gray-300" />
              </div>
            </div>

            <div className="mx-auto max-w-md pt-10 text-center">
              <h3 className="mb-3 text-2xl font-bold sm:text-3xl">
                How can we help you?
              </h3>

              <p className="mb-8 text-sm text-gray-500">
                Contact our support team using your preferred messaging
                platform.
              </p>

              <div className="mx-auto h-11 w-36 rounded-lg bg-blue-600" />
            </div>

            <div className="absolute bottom-5 left-5 rounded-lg bg-white/80 px-3 py-2 text-xs text-gray-500">
              Website preview
            </div>
          </div>

          <p className="mt-6 text-sm text-gray-500">
            <strong>Testing:</strong> Click a contact option in the
            bottom-right corner. The contact form will open without
            navigating away from this page.
          </p>
        </section>
      </div>

      <FloatingContact mode={mode} />
    </main>
  );
}
