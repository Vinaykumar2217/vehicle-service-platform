'use client';

import { useState } from 'react';

const initialNotifications = [
  {
    id: 1,
    title: 'Booking Confirmed',
    message: 'Your service appointment for July 4 has been confirmed at Velciti Koramangala.',
    time: '10 mins ago',
    unread: true,
    icon: '✅',
  },
  {
    id: 2,
    title: 'Vehicle Received',
    message: 'Your vehicle has been received by the workshop team and inspection has started.',
    time: '1 hour ago',
    unread: true,
    icon: '🚐',
  },
  {
    id: 3,
    title: 'Service Started',
    message: 'The mechanic team has started the engine and AC servicing process.',
    time: '2 hours ago',
    unread: false,
    icon: '🔧',
  },
  {
    id: 4,
    title: 'Payment Successful',
    message: '₹2,499 payment for your booking was successfully processed.',
    time: 'Yesterday',
    unread: false,
    icon: '💳',
  },
  {
    id: 5,
    title: 'Vehicle Ready',
    message: 'Your car is now ready for pickup. A delivery confirmation will be sent shortly.',
    time: 'Yesterday',
    unread: false,
    icon: '🚗',
  },
  {
    id: 6,
    title: 'Reward Points Earned',
    message: 'You earned 250 loyalty points for this service visit.',
    time: '2 days ago',
    unread: false,
    icon: '🎁',
  },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const markAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item))
    );
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="rounded-[2rem] border border-sky-400/20 bg-gradient-to-br from-slate-950 via-black to-slate-900 p-6 shadow-2xl shadow-sky-950/30 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Notifications</p>
              <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Stay updated on every service milestone</h1>
              <p className="mt-3 max-w-2xl text-gray-300">
                Manage your alerts and keep track of service updates, payments, and rewards in one place.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
              {notifications.filter((n) => n.unread).length} unread notifications
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              onClick={() => markAsRead(notification.id)}
              className={`cursor-pointer rounded-3xl border p-5 transition hover:-translate-y-1 hover:border-sky-400/40 ${
                notification.unread
                  ? 'border-sky-400/30 bg-gradient-to-r from-sky-400/10 to-white/5'
                  : 'border-white/10 bg-zinc-900/90'
              }`}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-xl">
                    {notification.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold text-white">{notification.title}</h3>
                      {notification.unread && (
                        <span className="rounded-full bg-sky-400/20 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-300">
                          New
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-white/70">{notification.message}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm text-white/60">
                  <span>{notification.time}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      markAsRead(notification.id);
                    }}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs transition hover:border-sky-400/40 hover:text-white"
                  >
                    {notification.unread ? 'Mark Read' : 'Read'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
