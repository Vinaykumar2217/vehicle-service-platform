'use client'

import Link from 'next/link'
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const upcomingBookings = [
  { id: 'ACH-102341', service: 'General Service', date: 'July 04, 2026', time: '10:30 AM', status: 'Confirmed' },
  { id: 'ACH-102512', service: 'AC Service', date: 'July 09, 2026', time: '2:00 PM', status: 'Pending' },
]

const serviceHistory = [
  { id: 'SRV-8902', service: 'Oil Change', date: 'Jun 12', cost: '₹1,299' },
  { id: 'SRV-8840', service: 'Wheel Alignment', date: 'May 28', cost: '₹1,599' },
  { id: 'SRV-8801', service: 'Battery Check', date: 'Apr 15', cost: '₹499' },
]

const savedVehicles = [
  { plate: 'KA 01 AB 1234', brand: 'Maruti Swift', fuel: 'Petrol' },
  { plate: 'KA 05 CD 5678', brand: 'Hyundai Creta', fuel: 'Diesel' },
]

const notifications = [
  'Two bonus points will expire soon.',
  'Your next service is due in 2 weeks.',
  'New EV maintenance package available.',
]

export default function DashboardPage() {
    const [profile, setProfile] = useState<any>(null);
const [vehicles, setVehicles] = useState<any[]>([]);
const [bookings, setBookings] = useState<any[]>([]);
const [notifications, setNotifications] = useState<any[]>([]);
useEffect(() => {
  fetchDashboard();
}, []);

const fetchDashboard = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  // Profile
  const { data: profileData } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  setProfile(profileData);

  // Vehicles
  const { data: vehiclesData } = await supabase
    .from("vehicles")
    .select("*")
    .eq("user_id", user.id);

  setVehicles(vehiclesData || []);

  // Bookings
  const { data: bookingsData } = await supabase
    .from("bookings")
    .select("*")
    .eq("user_id", user.id);

  setBookings(bookingsData || []);

  // Notifications
  const { data: notificationsData } = await supabase
    .from("notifications")
    .select("*")
    .eq("user_id", user.id);

  setNotifications(notificationsData || []);
};
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[2rem] border border-sky-400/20 bg-gradient-to-br from-slate-950 via-black to-slate-900 p-8 shadow-2xl shadow-sky-950/30 md:p-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-sm uppercase tracking-[0.3em] text-sky-300">User Dashboard</div>
                <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Welcome back, {profile?.full_name || 'User'}</h1>
                <p className="mt-3 max-w-2xl text-gray-300">Track bookings, stay ahead of maintenance, and enjoy premium perks.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/booking" className="rounded-xl bg-white px-4 py-2 font-semibold text-slate-950 transition hover:bg-sky-300">Book Service</Link>
                <Link href="/services" className="rounded-xl border border-white/10 px-4 py-2 text-sm text-gray-200 transition hover:border-sky-400/40">Browse Services</Link>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-sky-300">Welcome card</div>
                    <h2 className="mt-1 text-2xl font-semibold">Your Velciti experience is in great shape</h2>
                  </div>
                  <div className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-sm text-sky-200">Gold Member</div>
                </div>
                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="text-sm text-gray-400">Upcoming</div>
                    <div className="mt-1 text-2xl font-semibold">{bookings.length}</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="text-sm text-gray-400">Loyalty</div>
                    <div className="mt-1 text-2xl font-semibold">1,250 pts</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="text-sm text-gray-400">Invoice</div>
                    <div className="mt-1 text-2xl font-semibold">Ready</div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Upcoming bookings</h2>
                  <span className="text-sm text-gray-400">Next 2 visits</span>
                </div>
                <div className="mt-4 space-y-3">
                  {upcomingBookings.map((booking) => (
                    <div key={booking.id} className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/20 p-4 md:flex-row md:items-center md:justify-between">
                      <div>
                        <div className="font-semibold text-white">{booking.service}</div>
                        <div className="text-sm text-gray-400">{booking.id} • {booking.date} • {booking.time}</div>
                      </div>
                      <div className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-sm text-sky-200">{booking.status}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Previous service history</h2>
                  <span className="text-sm text-gray-400">Last 3 visits</span>
                </div>
                <div className="mt-4 space-y-3">
                  {serviceHistory.map((item) => (
                    <div key={item.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div>
                        <div className="font-semibold text-white">{item.service}</div>
                        <div className="text-sm text-gray-400">{item.id} • {item.date}</div>
                      </div>
                      <div className="text-sky-300">{item.cost}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Loyalty points</h2>
                  <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-sm text-sky-200">+250 this month</span>
                </div>
                <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-4xl font-semibold text-white">1,250</div>
                  <div className="mt-2 text-sm text-gray-400">Redeem for free detailing or priority booking.</div>
                </div>
                <div className="mt-4 h-32 rounded-2xl border border-white/10 bg-[linear-gradient(90deg,_rgba(56,189,248,0.18),_rgba(255,255,255,0.03))] p-4">
                  <div className="flex h-full items-end gap-2">
                    {[28, 44, 36, 60, 72, 54].map((height, index) => (
                      <div key={index} className="flex-1 rounded-t-xl bg-sky-400/70" style={{ height: `${height}%` }} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6">
                <h2 className="text-xl font-semibold">AI maintenance suggestions</h2>
                <ul className="mt-4 space-y-3 text-sm text-gray-300">
                  <li className="rounded-2xl border border-white/10 bg-black/20 p-3">Brake inspection recommended in 2 weeks.</li>
                  <li className="rounded-2xl border border-white/10 bg-black/20 p-3">Battery health is at 78% — monitor before monsoon.</li>
                  <li className="rounded-2xl border border-white/10 bg-black/20 p-3">Tyre rotation due after 5,000 km.</li>
                </ul>
              </div>

              <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Saved vehicles</h2>
                  <button className="text-sm text-sky-300">Add</button>
                </div>
                <div className="mt-4 space-y-3">
                  {savedVehicles.map((vehicle) => (
                    <div key={vehicle.plate} className="rounded-2xl border border-white/10 bg-black/20 p-3">
                      <div className="font-semibold text-white">{vehicle.plate}</div>
                      <div className="text-sm text-gray-400">{vehicle.brand} • {vehicle.fuel}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Notifications</h2>
                  <span className="text-sm text-gray-400">3 new</span>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-gray-300">
                  {notifications.map((item) => (
                    <li key={item} className="rounded-2xl border border-white/10 bg-black/20 p-3">{item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6">
                <h2 className="text-xl font-semibold">Quick actions</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-950">Download invoice</button>
                  <button className="rounded-xl border border-white/10 px-4 py-2 text-sm text-gray-200">Edit profile</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
