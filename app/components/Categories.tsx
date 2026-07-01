"use client"
import React from 'react'

type ServiceItem = { title: string; desc: string; duration?: string; priceFrom?: string; icon: string }

const items: ServiceItem[] = [
  { title: 'Oil Change', desc: 'Premium engine oil replacement for smooth city and highway driving.', duration: '30-45 mins', priceFrom: '₹799', icon: '🛢️' },
  { title: 'AC Service', desc: 'Cooling system check, gas refill and filter replacement.', duration: '1-2 hrs', priceFrom: '₹999', icon: '❄️' },
  { title: 'Brake Repair', desc: 'Brake pad, disc and safety inspection for confident stopping.', duration: '1-2 hrs', priceFrom: '₹1,199', icon: '🛑' },
  { title: 'Diagnostics', desc: 'Advanced scan for engine, electronics and performance checks.', duration: '45-60 mins', priceFrom: '₹1,499', icon: '🔧' },
  { title: 'Tire Service', desc: 'Wheel alignment, balancing and puncture support for all terrains.', duration: '1-2 hrs', priceFrom: '₹499', icon: '◼️' },
  { title: 'Detailing', desc: 'Interior and exterior detailing for that showroom finish.', duration: '2-3 hrs', priceFrom: '₹1,999', icon: '✨' },
]

export default function Categories(): React.ReactElement {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-semibold text-white">Service Categories</h3>
          <p className="mt-2 text-gray-400">Premium care options designed for every kind of journey.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(i => (
          <div key={i.title} className="group rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-slate-950 via-black to-slate-900 p-6 shadow-lg shadow-sky-950/20 transition duration-300 hover:-translate-y-1 hover:scale-[1.01]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-400/10 text-3xl shadow-inner shadow-sky-500/20">
              {i.icon}
            </div>
            <h4 className="mt-4 text-xl font-bold text-white">{i.title}</h4>
            <p className="mt-2 text-sm leading-6 text-gray-400">{i.desc}</p>
            <div className="mt-4 flex items-center justify-between text-sm text-gray-300">
              <span>{i.duration}</span>
              <span className="font-semibold text-sky-300">From {i.priceFrom}</span>
            </div>
            <button className="mt-5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:bg-white hover:text-black">
              Book Now
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
