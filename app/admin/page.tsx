'use client'

const stats = [
  { label: 'Total Bookings', value: '1,842', change: '+12.4%' },
  { label: 'Total Customers', value: '986', change: '+8.1%' },
  { label: 'Revenue', value: '₹24.6L', change: '+15.2%' },
  { label: 'Active Service Centers', value: '24', change: '+3' },
]

const bookingBreakdown = [
  { label: 'Pending', value: 128, color: 'bg-amber-400' },
  { label: 'Completed', value: 1540, color: 'bg-emerald-400' },
  { label: 'Cancelled', value: 174, color: 'bg-rose-400' },
]

const customerSegments = [
  { label: 'Repeat Customers', value: '68%', color: 'bg-sky-400' },
  { label: 'New Customers', value: '32%', color: 'bg-white' },
]

const recentBookings = [
  { id: 'ACH-104201', customer: 'Rahul K.', service: 'AC Service', slot: 'Today, 2:00 PM', status: 'Pending' },
  { id: 'ACH-104205', customer: 'Priya M.', service: 'Battery Replacement', slot: 'Today, 5:30 PM', status: 'Confirmed' },
  { id: 'ACH-104221', customer: 'Sanjay P.', service: 'Wheel Alignment', slot: 'Tomorrow, 7:15 AM', status: 'In Progress' },
  { id: 'ACH-104235', customer: 'Megha R.', service: 'Oil Change', slot: 'Tomorrow, 10:30 AM', status: 'Completed' },
]

const services = ['General Service', 'Oil Change', 'EV Service', 'Battery Replacement', 'Wheel Alignment']
const customers = ['Rahul K.', 'Priya M.', 'Sanjay P.', 'Megha R.']
const reviews = ['Excellent service', 'Fast response', 'Great EV support']

const revenueCards = [
  { title: 'Service Revenue', amount: '₹12.4L', subtitle: 'This month' },
  { title: 'Membership Revenue', amount: '₹3.8L', subtitle: 'Loyalty plans' },
  { title: 'Package Revenue', amount: '₹8.4L', subtitle: 'Annual packages' },
]

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[2rem] border border-sky-400/20 bg-gradient-to-br from-slate-950 via-black to-slate-900 p-8 shadow-2xl shadow-sky-950/30 md:p-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-sm uppercase tracking-[0.3em] text-sky-300">Admin Dashboard</div>
                <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Operations at a glance</h1>
                <p className="mt-3 max-w-2xl text-gray-300">Monitor bookings, customer activity, service center health and platform performance.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-300">
                Last sync: 5 mins ago
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6 shadow-lg shadow-black/20">
                <div className="text-sm text-gray-400">{stat.label}</div>
                <div className="mt-3 text-3xl font-semibold text-white">{stat.value}</div>
                <div className="mt-2 text-sm text-sky-300">{stat.change}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6 shadow-lg shadow-black/20">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Analytics Charts</h2>
                <span className="text-sm text-gray-400">Monthly</span>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-sm text-gray-400">Bookings trend</div>
                  <div className="mt-4 flex h-32 items-end gap-2">
                    {[30, 44, 36, 58, 72, 64].map((height, index) => (
                      <div key={index} className="flex-1 rounded-t-xl bg-sky-400/70" style={{ height: `${height}%` }} />
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-sm text-gray-400">Booking status share</div>
                  <div className="mt-5 space-y-3">
                    {bookingBreakdown.map((item) => (
                      <div key={item.label}>
                        <div className="mb-1 flex items-center justify-between text-sm text-gray-300">
                          <span>{item.label}</span>
                          <span>{item.value}</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10">
                          <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${Math.min((item.value / 1540) * 100, 100)}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6 shadow-lg shadow-black/20">
                <h2 className="text-xl font-semibold">Quick manage</h2>
                <div className="mt-4 grid gap-3">
                  <button className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-left text-sm text-gray-200">Manage Services</button>
                  <button className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-left text-sm text-gray-200">Manage Customers</button>
                  <button className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-left text-sm text-gray-200">Manage Reviews</button>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6 shadow-lg shadow-black/20">
                <h2 className="text-xl font-semibold">Pending Bookings</h2>
                <div className="mt-4 space-y-3 text-sm text-gray-300">
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-3">ACH-104201 • AC Service • 2:00 PM</div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-3">ACH-104205 • Battery Replacement • 5:30 PM</div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-3">ACH-104221 • Wheel Alignment • 7:15 PM</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {revenueCards.map((card) => (
              <div key={card.title} className="rounded-3xl border border-sky-400/20 bg-gradient-to-br from-sky-500/10 to-black/80 p-6 shadow-lg shadow-sky-950/20">
                <div className="text-sm text-gray-400">{card.title}</div>
                <div className="mt-3 text-3xl font-semibold text-white">{card.amount}</div>
                <div className="mt-2 text-sm text-sky-200">{card.subtitle}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6 shadow-lg shadow-black/20">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Recent Bookings</h2>
                <button className="text-sm text-sky-300">View All</button>
              </div>
              <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
                <table className="min-w-full text-left text-sm text-gray-300">
                  <thead className="bg-black/40 text-gray-400">
                    <tr>
                      <th className="px-4 py-3">Booking ID</th>
                      <th className="px-4 py-3">Customer</th>
                      <th className="px-4 py-3">Service</th>
                      <th className="px-4 py-3">Slot</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map((booking) => (
                      <tr key={booking.id} className="border-t border-white/10 bg-black/20">
                        <td className="px-4 py-3 text-white">{booking.id}</td>
                        <td className="px-4 py-3">{booking.customer}</td>
                        <td className="px-4 py-3">{booking.service}</td>
                        <td className="px-4 py-3">{booking.slot}</td>
                        <td className="px-4 py-3">
                          <span className={`rounded-full px-2.5 py-1 text-xs ${booking.status === 'Pending' ? 'bg-amber-500/20 text-amber-300' : booking.status === 'Confirmed' ? 'bg-sky-500/20 text-sky-300' : booking.status === 'In Progress' ? 'bg-violet-500/20 text-violet-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6 shadow-lg shadow-black/20">
                <h2 className="text-xl font-semibold">Customer Analytics</h2>
                <div className="mt-5 space-y-3">
                  {customerSegments.map((segment) => (
                    <div key={segment.label}>
                      <div className="mb-1 flex items-center justify-between text-sm text-gray-300">
                        <span>{segment.label}</span>
                        <span>{segment.value}</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10">
                        <div className={`h-2 rounded-full ${segment.color}`} style={{ width: segment.value }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6 shadow-lg shadow-black/20">
                <h2 className="text-xl font-semibold">Manage Services</h2>
                <ul className="mt-4 space-y-2 text-sm text-gray-300">
                  {services.map((service) => <li key={service} className="rounded-2xl border border-white/10 bg-black/20 p-3">{service}</li>)}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6 shadow-lg shadow-black/20">
              <h2 className="text-xl font-semibold">Manage Customers</h2>
              <ul className="mt-4 space-y-2 text-sm text-gray-300">
                {customers.map((customer) => <li key={customer} className="rounded-2xl border border-white/10 bg-black/20 p-3">{customer}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6 shadow-lg shadow-black/20">
              <h2 className="text-xl font-semibold">Manage Reviews</h2>
              <ul className="mt-4 space-y-2 text-sm text-gray-300">
                {reviews.map((review) => <li key={review} className="rounded-2xl border border-white/10 bg-black/20 p-3">{review}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl border border-sky-400/20 bg-gradient-to-br from-slate-950 to-slate-900 p-6 shadow-lg shadow-sky-950/20">
              <h2 className="text-xl font-semibold">Service Health</h2>
              <div className="mt-4 space-y-3 text-sm text-gray-300">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-3"><span>Center uptime</span><span className="text-emerald-300">99.2%</span></div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-3"><span>Avg. response</span><span className="text-sky-300">12 mins</span></div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-3"><span>Technician availability</span><span className="text-white">24/7</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
