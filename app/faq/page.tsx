'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'How do I book a vehicle service?',
    answer:
      'Go to the Workshops page, choose a workshop, click Book Now, fill in your vehicle details, select a date and time, and complete the payment.',
  },
  {
    question: 'Do you provide pickup and drop service?',
    answer:
      'Yes. Most partner workshops provide doorstep pickup and drop. You can check availability while booking.',
  },
  {
    question: 'Can I cancel or reschedule my booking?',
    answer:
      'Yes. You can cancel or reschedule your booking from your Dashboard before the scheduled service time.',
  },
  {
    question: 'What payment methods are accepted?',
    answer:
      'We accept UPI, Credit Cards, Debit Cards, Net Banking and Cash on Delivery (where available).',
  },
  {
    question: 'How can I track my service?',
    answer:
      'Open the Dashboard and click Track Service to view the live status of your vehicle.',
  },
  {
    question: 'Are the workshops verified?',
    answer:
      'Yes. Every workshop listed on Velciti is verified for quality, customer ratings and service standards.',
  },
  {
    question: 'How do loyalty rewards work?',
    answer:
      'You earn reward points after every completed service. These points can be redeemed for discounts and premium services.',
  },
  {
    question: 'How can I contact customer support?',
    answer:
      'Use the Contact page or the Live Chat widget to reach our support team 24/7.',
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="rounded-[2rem] border border-sky-400/20 bg-gradient-to-br from-slate-950 via-black to-slate-900 p-8 shadow-2xl shadow-sky-950/30">

          <div className="text-center">
            <p className="uppercase tracking-[0.35em] text-sky-300 text-sm">
              Help Center
            </p>

            <h1 className="mt-3 text-4xl font-bold">
              Frequently Asked Questions
            </h1>

            <p className="mt-4 text-gray-400">
              Find answers to the most common questions about Velciti.
            </p>
          </div>

          <div className="mt-10 space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/10 bg-zinc-900 overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <span className="text-lg font-semibold text-white">
                    {faq.question}
                  </span>

                  <span className="text-2xl text-sky-400">
                    {openIndex === index ? '−' : '+'}
                  </span>
                </button>

                {openIndex === index && (
                  <div className="border-t border-white/10 px-6 py-5 text-gray-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-sky-400/20 bg-sky-400/10 p-8 text-center">
            <h2 className="text-2xl font-bold text-white">
              Still need help?
            </h2>

            <p className="mt-3 text-gray-300">
              Our support team is available 24/7 to help you with bookings,
              payments, tracking and vehicle services.
            </p>

            <a
              href="/#contact"
              className="mt-6 inline-block rounded-xl bg-sky-400 px-6 py-3 font-semibold text-black transition hover:bg-sky-300"
            >
              Contact Support
            </a>
          </div>

        </div>
      </section>
    </main>
  );
}