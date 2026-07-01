'use client';

const vehicles = [
  { plate: 'KA 01 AB 1234', model: 'Maruti Swift Dzire', type: 'Sedan' },
  { plate: 'KA 05 CD 5678', model: 'Hyundai Creta', type: 'SUV' },
];

const savedAddresses = [
  { label: 'Home', address: 'No. 12, 5th Cross, Koramangala, Bengaluru' },
  { label: 'Office', address: 'Tech Park, Whitefield, Bengaluru' },
];

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="rounded-[2rem] border border-sky-400/20 bg-gradient-to-br from-slate-950 via-black to-slate-900 p-6 shadow-2xl shadow-sky-950/30 md:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-3xl">
                👤
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Profile</p>
                <h1 className="mt-2 text-3xl font-semibold">Rahul Sharma</h1>
                <p className="text-white/60">Premium Member • Bengaluru</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="rounded-xl bg-gradient-to-r from-sky-400 to-blue-600 px-4 py-2 font-semibold text-white transition hover:scale-[1.02]">
                Edit Profile
              </button>
              <button className="rounded-xl border border-white/10 px-4 py-2 text-sm text-white/70 transition hover:border-sky-400/40 hover:text-white">
                Change Password
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6">
              <h2 className="text-xl font-semibold text-white">Personal Details</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-sm text-white/60">Name</p>
                  <p className="mt-1 font-semibold text-white">Rahul Sharma</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-sm text-white/60">Email</p>
                  <p className="mt-1 font-semibold text-white">rahul@example.com</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-sm text-white/60">Phone</p>
                  <p className="mt-1 font-semibold text-white">+91 98765 43210</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-sm text-white/60">Address</p>
                  <p className="mt-1 font-semibold text-white">Koramangala, Bengaluru</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Vehicles</h2>
                <button className="text-sm text-sky-300">+ Add</button>
              </div>
              <div className="space-y-3">
                {vehicles.map((vehicle) => (
                  <div key={vehicle.plate} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-white">{vehicle.model}</p>
                        <p className="text-sm text-white/60">{vehicle.type}</p>
                      </div>
                      <div className="text-sm text-sky-300">{vehicle.plate}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6">
              <h2 className="text-xl font-semibold text-white">Emergency Contact</h2>
              <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="font-semibold text-white">Ananya Sharma</p>
                <p className="mt-1 text-sm text-white/60">Relationship: Sister</p>
                <p className="mt-1 text-sm text-white/60">Phone: +91 99887 66554</p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6">
              <h2 className="text-xl font-semibold text-white">Saved Addresses</h2>
              <div className="mt-4 space-y-3">
                {savedAddresses.map((address) => (
                  <div key={address.label} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <p className="font-semibold text-white">{address.label}</p>
                    <p className="mt-1 text-sm text-white/60">{address.address}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-zinc-900/90 p-6">
              <h2 className="text-xl font-semibold text-white">Account Actions</h2>
              <div className="mt-4 flex flex-col gap-3">
                <button className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-left text-sm text-white/80 transition hover:bg-white/20">
                  🔐 Change Password
                </button>
                <button className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-left text-sm text-white/80 transition hover:bg-white/20">
                  ✏️ Edit Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
