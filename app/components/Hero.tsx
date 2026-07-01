"use client"
import React from 'react'

export default function Hero(): React.ReactElement {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-black text-white">
      <img
  src="/hero-bg.png.PNG"
  alt="Hero Background"
  className="absolute inset-0 h-full w-full object-cover"
/>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.3),_transparent_35%),linear-gradient(90deg,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.72)_45%,rgba(0,0,0,0.9)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 via-transparent to-blue-900/30 animate-pulse" />

      <div className="relative z-10 flex min-h-screen items-center px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl animate-fade-in space-y-7">
            <div className="inline-flex items-center gap-3 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-2 text-sm text-sky-200 backdrop-blur">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
              All Services on Single Platform
            </div>

            <div className="space-y-4">
              <h1 className="animate-fade-in text-4xl font-black leading-tight text-white sm:text-5xl lg:text-7xl">
                Premium care for <span className="text-sky-300">Every Vehicle</span>.
              </h1>
              <p className="max-w-xl text-lg text-gray-300 sm:text-xl">
                Velciti connects you with trusted garages, doorstep vehicle services, certified mechanics, and real-time booking, all in one place. 
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#booking"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-black shadow-xl shadow-sky-900/30 transition duration-300 hover:-translate-y-1 hover:bg-sky-100"
              >
                Book Service
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/20"
              >
                Explore Services
              </a>
            </div>

            <div className="grid gap-4 pt-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur">
                <div className="text-2xl font-semibold text-white">10,000+</div>
                <div className="text-sm text-gray-400">Happy Customers</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur">
                <div className="text-2xl font-semibold text-white">500+</div>
                <div className="text-sm text-gray-400">Verified Centers</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur">
                <div className="text-2xl font-semibold text-white">4.9★</div>
                <div className="text-sm text-gray-400">Average Rating</div>
              </div>
            </div>
          </div>

          <div className="w-full max-w-md animate-fade-in rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-sky-200">Today’s spotlight</p>
                <p className="text-xl font-semibold text-white">AI maintenance scan</p>
              </div>
              <div className="rounded-full bg-sky-400/20 px-3 py-1 text-sm font-medium text-sky-200">
                Live
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-gray-300">
              <p className="mb-3">Your vehicle is due for a brake and tyre review before the next Bengaluru commute.</p>
              <div className="flex items-center justify-between text-white">
                <span>Estimated pickup</span>
                <span className="font-semibold">Within 30 mins</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
