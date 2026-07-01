'use client';

import { useMemo } from 'react';

const steps = [
  {
    title: 'Booking Confirmed',
    icon: '✅',
    time: '09:30 AM',
    date: 'Jun 30, 2026',
    status: 'Completed',
    completed: true,
  },
  {
    title: 'Vehicle Picked Up',
    icon: '🚐',
    time: '10:15 AM',
    date: 'Jun 30, 2026',
    status: 'Completed',
    completed: true,
  },
  {
    title: 'Workshop Received',
    icon: '🏭',
    time: '10:45 AM',
    date: 'Jun 30, 2026',
    status: 'Completed',
    completed: true,
  },
  {
    title: 'Service Started',
    icon: '🔧',
    time: '11:30 AM',
    date: 'Jun 30, 2026',
    status: 'In Progress',
    completed: true,
  },
  {
    title: 'Quality Inspection',
    icon: '🔍',
    time: '01:30 PM',
    date: 'Jun 30, 2026',
    status: 'Pending',
    completed: false,
  },
  {
    title: 'Ready for Delivery',
    icon: '📦',
    time: '03:00 PM',
    date: 'Jun 30, 2026',
    status: 'Pending',
    completed: false,
  },
  {
    title: 'Completed',
    icon: '🎉',
    time: '04:00 PM',
    date: 'Jun 30, 2026',
    status: 'Pending',
    completed: false,
  },
];

export default function TrackingPage() {
  const progressPercent = useMemo(() => Math.round((4 / steps.length) * 100), []);

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="rounded-[2rem] border border-sky-400/20 bg-gradient-to-br from-slate-950 via-black to-slate-900 p-6 shadow-2xl shadow-sky-950/30 md:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Service Tracking</p>
              <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Live booking progress for your vehicle</h1>
              <p className="mt-3 max-w-2xl text-gray-300">
                Track every milestone from booking confirmation to final delivery with real-time updates.
              </p>
            </div>
            <div className="rounded-2xl border border-sky-400/20 bg-sky-400/10 px-4 py-3 text-sm text-sky-200">
              Estimated Completion: <span className="font-semibold text-white">04:00 PM</span>
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-white/10 bg-zinc-900/90 p-6">
            <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Booking ID: ACH-102341</h2>
                <p className="text-sm text-white/60">Maruti Swift Dzire • General Service • Koramangala</p>
              </div>
              <div className="rounded-full border border-green-400/20 bg-green-500/10 px-3 py-1 text-sm text-green-300">
                In Progress
              </div>
            </div>

            <div className="mb-6">
              <div className="mb-2 flex items-center justify-between text-sm text-white/60">
                <span>Progress</span>
                <span>{progressPercent}%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-blue-600 transition-all duration-500" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>

            <div className="space-y-4">
              {steps.map((step, index) => (
                <div key={step.title} className="relative">
                  <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full text-xl ${
                      step.completed
                        ? 'bg-gradient-to-r from-sky-400 to-blue-600 text-white shadow-lg shadow-sky-500/20'
                        : 'bg-white/10 text-white/70'
                    }`}>
                      {step.icon}
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                        <div>
                          <h3 className={`font-semibold ${step.completed ? 'text-white' : 'text-white/70'}`}>
                            {step.title}
                          </h3>
                          <p className={`text-sm ${step.completed ? 'text-sky-300' : 'text-white/50'}`}>
                            {step.status}
                          </p>
                        </div>
                        <div className="text-sm text-white/60">
                          <p>{step.time}</p>
                          <p>{step.date}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="ml-6 mt-2 h-6 w-px bg-white/10" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
