'use client'

import { useSearchParams } from "next/navigation";
import { supabase } from "../lib/supabase";
import Link from 'next/link'
import { useState, type FormEvent } from 'react'

type FormValues = {
  name: string
  phone: string
  email: string
  vehicleNumber: string
  brand: string
  model: string
  fuelType: string
  serviceType: string
  date: string
  time: string
  pickupDrop: string
  address: string
  specialInstructions: string
  paymentMethod: string
  coupon: string
  loyaltyPoints: string
}

const initialValues: FormValues = {
  name: '',
  phone: '',
  email: '',
  vehicleNumber: '',
  brand: '',
  model: '',
  fuelType: 'Petrol',
  serviceType: 'General Service',
  date: '',
  time: '',
  pickupDrop: 'No',
  address: '',
  specialInstructions: '',
  paymentMethod: 'UPI',
  coupon: '',
  loyaltyPoints: '0',
}

export default function BookingPage() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<Partial<FormValues>>({})
  const [submitted, setSubmitted] = useState(false)
  const [bookingId, setBookingId] = useState('')
  const [emailSent, setEmailSent] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const searchParams = useSearchParams();
  const selectedService = searchParams.get("service");
  const selectedPrice = searchParams.get("price");

  const serviceCharge = 2499
  const gst = Math.round(serviceCharge * 0.18)
  const pickupCharge = values.pickupDrop === 'Yes' ? 300 : 0
  const couponDiscount = values.coupon.toUpperCase() === 'AUTO10' ? 250 : 0
  const loyaltyDiscount = Number(values.loyaltyPoints || 0) > 0 ? 150 : 0
  const total = Math.max(serviceCharge + gst + pickupCharge - couponDiscount - loyaltyDiscount, 0)

  const validate = () => {
    const nextErrors: Partial<FormValues> = {}
    if (!values.name.trim()) nextErrors.name = 'Customer name is required.'
    if (!/^\+?[0-9\s-]{10,}$/.test(values.phone.trim())) nextErrors.phone = 'Enter a valid phone number.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (!values.vehicleNumber.trim()) nextErrors.vehicleNumber = 'Vehicle number is required.'
    if (!values.brand.trim()) nextErrors.brand = 'Vehicle brand is required.'
    if (!values.model.trim()) nextErrors.model = 'Vehicle model is required.'
    if (!values.date) nextErrors.date = 'Preferred date is required.'
    if (!values.time) nextErrors.time = 'Preferred time is required.'
    if (!values.address.trim()) nextErrors.address = 'Address is required.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!validate()) return

    setIsProcessing(true)
    const {
  data: { user },
} = await supabase.auth.getUser();

const generatedId = `ACH-${Math.floor(100000 + Math.random() * 900000)}`;

const { error } = await supabase.from("bookings").insert({
  user_id: user?.id,
  booking_id: generatedId,
  customer_name: values.name,
  phone: values.phone,
  email: values.email,
  vehicle_number: values.vehicleNumber,
  brand: values.brand,
  model: values.model,
  fuel_type: values.fuelType,
  service_type: values.serviceType,
  booking_date: values.date,
  booking_time: values.time,
  address: values.address,
  total_amount: total,
  status: "Pending",
});

if (error) {
  alert(error.message);
  setIsProcessing(false);
  return;
}

setBookingId(generatedId);
setSubmitted(true);
setEmailSent(true);
setIsProcessing(false);
  }

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl animate-fade-in rounded-[2rem] border border-sky-400/20 bg-gradient-to-br from-slate-950 via-black to-slate-900 p-8 shadow-2xl shadow-sky-950/30 md:p-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm uppercase tracking-[0.3em] text-sky-300">Velciti</div>
              <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Complete Your Booking</h1>
              <p className="mt-3 max-w-2xl text-gray-300">Reserve a premium Bengaluru service slot with secure payment options and instant confirmation.</p>
            </div>
            <Link href="/services" className="rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-200 transition hover:border-sky-400/40 hover:text-white">
              Back to Services
            </Link>
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-zinc-900/80 p-6">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm text-gray-300">
                  <span className="mb-2 block">Customer Name</span>
                  <input value={values.name} onChange={(e) => handleChange('name', e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none" placeholder="Enter your name" />
                  {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                </label>
                <label className="text-sm text-gray-300">
                  <span className="mb-2 block">Phone Number</span>
                  <input value={values.phone} onChange={(e) => handleChange('phone', e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none" placeholder="+91 98xxxx" />
                  {errors.phone && <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>}
                </label>
                <label className="text-sm text-gray-300">
                  <span className="mb-2 block">Email</span>
                  <input type="email" value={values.email} onChange={(e) => handleChange('email', e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none" placeholder="you@email.com" />
                  {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                </label>
                <label className="text-sm text-gray-300">
                  <span className="mb-2 block">Vehicle Number</span>
                  <input value={values.vehicleNumber} onChange={(e) => handleChange('vehicleNumber', e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none" placeholder="KA 01 AB 1234" />
                  {errors.vehicleNumber && <p className="mt-1 text-xs text-rose-400">{errors.vehicleNumber}</p>}
                </label>
                <label className="text-sm text-gray-300">
                  <span className="mb-2 block">Vehicle Brand</span>
                  <input value={values.brand} onChange={(e) => handleChange('brand', e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none" placeholder="Maruti, Hyundai" />
                  {errors.brand && <p className="mt-1 text-xs text-rose-400">{errors.brand}</p>}
                </label>
                <label className="text-sm text-gray-300">
                  <span className="mb-2 block">Vehicle Model</span>
                  <input value={values.model} onChange={(e) => handleChange('model', e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none" placeholder="Swift / Creta" />
                  {errors.model && <p className="mt-1 text-xs text-rose-400">{errors.model}</p>}
                </label>
                <label className="text-sm text-gray-300">
                  <span className="mb-2 block">Fuel Type</span>
                  <select value={values.fuelType} onChange={(e) => handleChange('fuelType', e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none">
                    <option>Petrol</option>
                    <option>Diesel</option>
                    <option>EV</option>
                    <option>CNG</option>
                  </select>
                </label>
                <label className="text-sm text-gray-300">
                  <span className="mb-2 block">Service Type</span>
                  <select value={values.serviceType} onChange={(e) => handleChange('serviceType', e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none">
                    <option>General Service</option>
                    <option>Oil Change</option>
                    <option>Car Wash</option>
                    <option>Bike Service</option>
                    <option>EV Service</option>
                    <option>Battery Replacement</option>
                    <option>Denting & Painting</option>
                    <option>Wheel Alignment</option>
                    <option>AC Service</option>
                    <option>Detailing</option>
                  </select>
                </label>
                <label className="text-sm text-gray-300">
                  <span className="mb-2 block">Preferred Date</span>
                  <input type="date" value={values.date} onChange={(e) => handleChange('date', e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none" />
                  {errors.date && <p className="mt-1 text-xs text-rose-400">{errors.date}</p>}
                </label>
                <label className="text-sm text-gray-300">
                  <span className="mb-2 block">Preferred Time</span>
                  <input type="time" value={values.time} onChange={(e) => handleChange('time', e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none" />
                  {errors.time && <p className="mt-1 text-xs text-rose-400">{errors.time}</p>}
                </label>
                <label className="text-sm text-gray-300">
                  <span className="mb-2 block">Pickup & Drop</span>
                  <select value={values.pickupDrop} onChange={(e) => handleChange('pickupDrop', e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none">
                    <option>No</option>
                    <option>Yes</option>
                  </select>
                </label>
                <label className="text-sm text-gray-300">
                  <span className="mb-2 block">Payment Method</span>
                  <select value={values.paymentMethod} onChange={(e) => handleChange('paymentMethod', e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none">
                    <option>UPI</option>
                    <option>Credit/Debit Card</option>
                    <option>Cash</option>
                  </select>
                </label>
                <label className="text-sm text-gray-300 md:col-span-2">
                  <span className="mb-2 block">Address</span>
                  <textarea value={values.address} onChange={(e) => handleChange('address', e.target.value)} rows={3} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none" placeholder="Enter your full address" />
                  {errors.address && <p className="mt-1 text-xs text-rose-400">{errors.address}</p>}
                </label>
                <label className="text-sm text-gray-300 md:col-span-2">
                  <span className="mb-2 block">Special Instructions</span>
                  <textarea value={values.specialInstructions} onChange={(e) => handleChange('specialInstructions', e.target.value)} rows={3} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none" placeholder="Add any special requests or notes" />
                </label>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
                <div className="flex items-center justify-between gap-3">
                  <label className="text-sm text-gray-300">Apply Coupon</label>
                  <input value={values.coupon} onChange={(e) => handleChange('coupon', e.target.value)} placeholder="AUTO10" className="rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none" />
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <label className="text-sm text-gray-300">Loyalty Points Discount</label>
                  <input value={values.loyaltyPoints} onChange={(e) => handleChange('loyaltyPoints', e.target.value)} placeholder="0" className="w-24 rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none" />
                </div>
              </div>

              <Link href="/payment" className="mt-6 block rounded-xl bg-white px-5 py-3 font-semibold text-slate-950 transition hover:bg-sky-300 text-center">
                Continue to Payment
              </Link>
            </form>

            <div className="rounded-2xl border border-white/10 bg-zinc-900/80 p-6">
              <h2 className="text-xl font-semibold">Price Breakdown</h2>
              <div className="mt-4 space-y-3 text-sm text-gray-300">
                <div className="flex items-center justify-between"><span>Service Charge</span><span>₹{serviceCharge}</span></div>
                <div className="flex items-center justify-between"><span>GST</span><span>₹{gst}</span></div>
                <div className="flex items-center justify-between"><span>Pickup Charge</span><span>₹{pickupCharge}</span></div>
                <div className="flex items-center justify-between"><span>Discount</span><span>-₹{couponDiscount + loyaltyDiscount}</span></div>
                <div className="flex items-center justify-between border-t border-white/10 pt-3 text-base font-semibold text-white"><span>Total Amount</span><span>₹{total}</span></div>
              </div>

              <div className="mt-5 rounded-2xl border border-sky-400/20 bg-sky-500/10 p-4 text-sm text-sky-200">
                <div className="font-semibold">AI maintenance insight</div>
                <div className="mt-1">Based on your service type, we recommend a quick check for brake wear and tyre pressure before your Bengaluru visit.</div>
              </div>

              <div className="mt-3 rounded-2xl border border-amber-400/20 bg-amber-500/10 p-4 text-sm text-amber-200">
                <div className="font-semibold">Loyalty rewards</div>
                <div className="mt-1">You will earn 125 loyalty points on this booking and unlock a free detailing voucher.</div>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                  <div className="text-lg font-semibold">Booking confirmed</div>
                  <div className="mt-2">Booking ID: {bookingId}</div>
                  <div className="mt-1">Payment status: Demo Razorpay payment successful</div>
                  <div className="mt-1">Estimated completion time: 2-3 hours</div>
                  {emailSent && <div className="mt-2">Email confirmation sent to your inbox.</div>}
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-gray-400">
                  Complete the form to receive a booking confirmation, Razorpay demo payment success, and arrival window.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
