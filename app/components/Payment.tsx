"use client"
import React, { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'

type PaymentMethod = 'card' | 'upi' | 'netbanking' | 'cash'

interface PaymentFormState {
  cardNumber: string
  cardHolder: string
  expiryDate: string
  cvv: string
  upiId: string
}

export default function Payment(): React.ReactElement {
  const router = useRouter()
  const [method, setMethod] = useState<PaymentMethod>('card')
  const [form, setForm] = useState<PaymentFormState>({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
    upiId: '',
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [bookingId, setBookingId] = useState('')

  const totalAmount = 2499

  const handlePayment = (e: FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      const generatedBookingId = `ACH-${Math.floor(100000 + Math.random() * 900000)}`
      setBookingId(generatedBookingId)
      setShowSuccess(true)
      // Reset form
      setForm({
        cardNumber: '',
        cardHolder: '',
        expiryDate: '',
        cvv: '',
        upiId: '',
      })

      window.setTimeout(() => {
        router.push('/dashboard')
      }, 2200)
    }, 2000)
  }

  return (
    <section id="payment" className="mx-auto max-w-2xl px-6 py-12">
      <div className="rounded-2xl border border-white/8 bg-gradient-to-br from-slate-950 via-black to-slate-900 p-8 shadow-2xl shadow-sky-950/30">
        <h2 className="text-3xl font-bold text-white">Secure Payment</h2>
        <p className="text-gray-400 mt-2">Choose your preferred payment method to complete the transaction.</p>

        {/* Payment Method Selector */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { id: 'card', label: 'Credit/Debit Card', icon: '💳' },
            { id: 'upi', label: 'UPI', icon: '📱' },
            { id: 'netbanking', label: 'Net Banking', icon: '🏦' },
            { id: 'cash', label: 'Cash on Service', icon: '💵' },
          ].map(m => (
            <button
              key={m.id}
              onClick={() => setMethod(m.id as PaymentMethod)}
              className={`rounded-xl border-2 px-4 py-3 text-sm font-medium transition ${
                method === m.id
                  ? 'border-sky-400 bg-sky-400/10 text-white'
                  : 'border-white/10 bg-white/5 text-gray-300 hover:border-white/20 hover:bg-white/8'
              }`}
            >
              <div className="text-lg">{m.icon}</div>
              <div className="text-xs">{m.label}</div>
            </button>
          ))}
        </div>

        {/* Payment Form */}
        <form onSubmit={handlePayment} className="mt-8 space-y-4">
          {method === 'card' && (
            <>
              <div>
                <label className="block text-sm text-gray-300">Card Number</label>
                <input
                  value={form.cardNumber}
                  onChange={e => setForm({ ...form, cardNumber: e.target.value.replace(/\s/g, '').slice(0, 16) })}
                  placeholder="1234 5678 9012 3456"
                  className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition hover:border-white/20 focus:border-sky-400"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-300">Card Holder Name</label>
                  <input
                    value={form.cardHolder}
                    onChange={e => setForm({ ...form, cardHolder: e.target.value })}
                    placeholder="John Doe"
                    className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition hover:border-white/20 focus:border-sky-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-300">Expiry Date</label>
                  <input
                    value={form.expiryDate}
                    onChange={e => setForm({ ...form, expiryDate: e.target.value })}
                    placeholder="MM/YY"
                    className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition hover:border-white/20 focus:border-sky-400"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-300">CVV</label>
                <input
                  value={form.cvv}
                  onChange={e => setForm({ ...form, cvv: e.target.value.slice(0, 4) })}
                  placeholder="123"
                  className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition hover:border-white/20 focus:border-sky-400"
                  maxLength={4}
                  required
                />
              </div>
            </>
          )}

          {method === 'upi' && (
            <div>
              <label className="block text-sm text-gray-300">UPI ID</label>
              <input
                value={form.upiId}
                onChange={e => setForm({ ...form, upiId: e.target.value })}
                placeholder="yourname@upi"
                className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition hover:border-white/20 focus:border-sky-400"
                required
              />
            </div>
          )}

          {method === 'netbanking' && (
            <div>
              <label className="block text-sm text-gray-300">Select Your Bank</label>
              <select className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition hover:border-white/20 focus:border-sky-400">
                <option>Choose your bank</option>
                <option>HDFC Bank</option>
                <option>ICICI Bank</option>
                <option>SBI Bank</option>
                <option>Axis Bank</option>
                <option>Kotak Mahindra Bank</option>
              </select>
            </div>
          )}

          {method === 'cash' && (
            <div className="rounded-lg border border-sky-400/20 bg-sky-500/10 p-4 text-sm text-sky-200">
              <div className="font-semibold">Cash on Service</div>
              <p className="mt-2">Pay in cash when our technician arrives at your location. No prepayment required.</p>
            </div>
          )}

          {/* Total Amount Card */}
          <div className="mt-6 rounded-xl border border-sky-400/30 bg-sky-500/10 p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-300">Total Amount</div>
              <div className="text-2xl font-bold text-white">₹{totalAmount}</div>
            </div>
            <div className="text-xs text-gray-400 mt-2">Including taxes and service charges</div>
          </div>

          {/* Pay Now Button */}
          <button
            type="submit"
            disabled={isProcessing}
            className="mt-6 w-full rounded-lg bg-white px-6 py-3 font-semibold text-black transition hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isProcessing ? 'Processing Payment...' : `Pay Now ₹${totalAmount}`}
          </button>

          <div className="text-center text-xs text-gray-500">
            <div>🔒 Your payment is secure and encrypted</div>
          </div>
        </form>
      </div>

      {/* Success Popup */}
      {showSuccess && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50 px-4">
          <div className="animate-fade-in w-full max-w-md rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-slate-950 via-black to-slate-900 p-8 shadow-2xl shadow-emerald-950/30">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-4xl text-emerald-400">
                ✓
              </div>
              <h3 className="mt-5 text-2xl font-bold text-white">Payment Successful</h3>
              <p className="mt-2 text-sm text-white/70">Booking Confirmed</p>
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4 text-left text-sm text-gray-300">
                <div className="flex items-center justify-between py-2">
                  <span className="text-white/60">Booking ID</span>
                  <span className="font-semibold text-white">{bookingId}</span>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 py-2">
                  <span className="text-white/60">Estimated Service Time</span>
                  <span className="font-semibold text-sky-300">2-3 Hours</span>
                </div>
              </div>
              <p className="mt-4 text-sm text-white/60">Redirecting you to your dashboard now...</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
