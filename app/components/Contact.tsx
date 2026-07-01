"use client"
import React, { useState } from 'react'

export default function Contact(): React.ReactElement {
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/8 bg-black/40 p-6 backdrop-blur-lg shadow-lg">
          <h3 className="text-2xl font-semibold text-white">Bengaluru Office</h3>
          <p className="text-gray-400 mt-2">Visit or contact our primary Bengaluru operations for bookings, corporate partnerships, and support.</p>

          <div className="mt-6 space-y-4 text-gray-300">
            <div>
              <div className="text-sm text-gray-400">Address</div>
              <div className="font-medium">No. 12, 5th Cross, Koramangala, Bengaluru, Karnataka 560034</div>
            </div>

            <div>
              <div className="text-sm text-gray-400">Phone</div>
              <a href="tel:+918012345678" className="font-medium">+91 80 1234 5678</a>
            </div>

            <div>
              <div className="text-sm text-gray-400">WhatsApp</div>
              <a href="https://wa.me/918012345678" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full bg-sky-400 px-4 py-2 text-sm font-semibold text-slate-950">Message on WhatsApp</a>
            </div>

            <div>
              <div className="text-sm text-gray-400">Email</div>
              <a href="mailto:support@velcitiihub.in" className="font-medium">support@velcitiihub.in</a>
            </div>

            <div>
              <div className="text-sm text-gray-400">Working Hours</div>
              <div className="font-medium">Mon–Sat: 09:00 — 19:00</div>
            </div>
          </div>

          <div className="mt-6 w-full overflow-hidden rounded-lg border border-white/6 shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.9762340319536!2d77.6245!3d12.9352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1a05555555555%3A0x5555555555555555!2sKoramangala%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="224"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Velciti Bengaluru Location"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-white/8 bg-black/40 p-6 backdrop-blur-lg shadow-lg">
          <h4 className="text-lg font-semibold text-white">Send us a message</h4>
          <p className="text-sm text-gray-400 mt-1">We'll reply within one business day.</p>

          <form onSubmit={sendMessage} className="mt-4 grid gap-3">
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" className="rounded-lg px-4 py-3 bg-white/5 text-white outline-none" required />
            <input value={mobile} onChange={e => setMobile(e.target.value)} placeholder="Mobile (e.g. +91 98xxxx)" className="rounded-lg px-4 py-3 bg-white/5 text-white outline-none" required />
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="rounded-lg px-4 py-3 bg-white/5 text-white outline-none" type="email" />
            <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Message" className="rounded-lg px-4 py-3 bg-white/5 text-white h-32 outline-none" required />
            <div className="flex items-center gap-3">
              <button type="submit" className="rounded-lg bg-white text-black px-6 py-3 font-semibold">Send Message</button>
              <button type="button" onClick={() => { setName(''); setMobile(''); setEmail(''); setMessage(''); setSent(false) }} className="rounded-lg border border-white/20 px-6 py-3">Reset</button>
            </div>
          </form>

          {sent && <div className="mt-4 rounded-lg bg-emerald-500/10 border border-emerald-400/20 p-3 text-sm text-emerald-200">Thanks {name || 'Customer'}, your message has been received. We'll contact you shortly.</div>}
        </div>
      </div>
    </section>
  )
}
