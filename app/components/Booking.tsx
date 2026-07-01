"use client"
import React, { useState, type FormEvent } from 'react'

type BookingState = {
  name: string
  mobile: string
  email: string
  vehicleNumber: string
  brand: string
  model: string
  serviceType: string
  preferredDate: string
  preferredTime: string
  pickupDrop: string
  paymentMethod: string
}

const defaultState: BookingState = {
  name: '',
  mobile: '',
  email: '',
  vehicleNumber: '',
  brand: '',
  model: '',
  serviceType: 'Full-Service (Comprehensive)',
  preferredDate: '',
  preferredTime: '',
  pickupDrop: 'No Pickup',
  paymentMethod: 'Cash',
}

export default function Booking(): React.ReactElement {
  const [form, setForm] = useState<BookingState>(defaultState)
  const [submitted, setSubmitted] = useState(false)
  const [bookingId, setBookingId] = useState('')

  const reset = () => {
    setForm(defaultState)
    setSubmitted(false)
    setBookingId('')
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const id = `ACH-${Math.floor(100000 + Math.random() * 900000)}`
    setBookingId(id)
    setSubmitted(true)
  }

  return (
    <section id="booking" className="mx-auto max-w-4xl px-6 py-12">
      <div className="rounded-2xl border border-sky-400/20 bg-gradient-to-br from-slate-950 via-black to-slate-900 p-6 shadow-2xl shadow-sky-950/30">
        <h3 className="text-2xl font-semibold text-white">Quick Booking</h3>
        <p className="text-gray-400 mt-2">Schedule a premium service slot anywhere in Bengaluru.</p>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm text-gray-300">Customer Name</label>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name" className="w-full rounded-lg px-4 py-3 bg-white/5 text-white outline-none" required />
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-300">Mobile Number</label>
            <input value={form.mobile} onChange={e => setForm({ ...form, mobile: e.target.value })} placeholder="+91 98xxxx" className="w-full rounded-lg px-4 py-3 bg-white/5 text-white outline-none" required />
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-300">Email</label>
            <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className="w-full rounded-lg px-4 py-3 bg-white/5 text-white outline-none" type="email" />
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-300">Vehicle Number</label>
            <input value={form.vehicleNumber} onChange={e => setForm({ ...form, vehicleNumber: e.target.value })} placeholder="KA-01-AB-1234" className="w-full rounded-lg px-4 py-3 bg-white/5 text-white outline-none" />
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-300">Vehicle Brand</label>
            <input value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} placeholder="Maruti, Hyundai" className="w-full rounded-lg px-4 py-3 bg-white/5 text-white outline-none" />
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-300">Vehicle Model</label>
            <input value={form.model} onChange={e => setForm({ ...form, model: e.target.value })} placeholder="i20, Creta, Activa" className="w-full rounded-lg px-4 py-3 bg-white/5 text-white outline-none" />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm text-gray-300">Service Required</label>
            <select value={form.serviceType} onChange={e => setForm({ ...form, serviceType: e.target.value })} className="w-full rounded-lg px-4 py-3 bg-white/5 text-white outline-none">
              <option>Full-Service (Comprehensive)</option>
              <option>Engine Tuning & Diagnostics</option>
              <option>Battery Replacement & Health Check</option>
              <option>AC Repair & Gas Recharge</option>
              <option>Wheel Alignment & Tire Service</option>
              <option>Brake Repair & Pad Replacement</option>
              <option>Detailing & Polishing</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-300">Preferred Date</label>
            <input value={form.preferredDate} onChange={e => setForm({ ...form, preferredDate: e.target.value })} type="date" className="w-full rounded-lg px-4 py-3 bg-white/5 text-white outline-none" />
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-300">Preferred Time</label>
            <input value={form.preferredTime} onChange={e => setForm({ ...form, preferredTime: e.target.value })} type="time" className="w-full rounded-lg px-4 py-3 bg-white/5 text-white outline-none" />
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-300">Pickup & Drop</label>
            <select value={form.pickupDrop} onChange={e => setForm({ ...form, pickupDrop: e.target.value })} className="w-full rounded-lg px-4 py-3 bg-white/5 text-white outline-none">
              <option>No Pickup</option>
              <option>Pickup Only</option>
              <option>Pickup & Drop</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-300">Payment Method</label>
            <select value={form.paymentMethod} onChange={e => setForm({ ...form, paymentMethod: e.target.value })} className="w-full rounded-lg px-4 py-3 bg-white/5 text-white outline-none">
              <option>Cash</option>
              <option>Card</option>
              <option>Razorpay Demo</option>
            </select>
          </div>

          <div className="sm:col-span-2 mt-2 flex items-center gap-3">
            <button type="submit" className="rounded-lg bg-white text-black px-6 py-3 font-semibold">Confirm Booking</button>
            <button type="button" onClick={reset} className="rounded-lg border border-white/20 px-6 py-3">Clear</button>
          </div>
        </form>

        {submitted && (
          <div className="mt-6 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-4 text-sm text-emerald-200">
            <div className="text-lg font-semibold">Booking Confirmed</div>
            <div className="mt-2">Booking ID: {bookingId}</div>
            <div className="mt-1">Name: {form.name || 'Customer'}</div>
            <div className="mt-1">Service: {form.serviceType}</div>
            <div className="mt-1">Preferred: {form.preferredDate || 'Any'} {form.preferredTime}</div>
            <div className="mt-1">Pickup & Drop: {form.pickupDrop}</div>
            <div className="mt-1">Payment: {form.paymentMethod}</div>
            <div className="mt-2 text-gray-200">We will contact {form.mobile} to confirm the slot. A confirmation message has been sent to {form.email || 'your email'}.</div>
          </div>
        )}
      </div>
    </section>
  )
}
