'use client'

import { useMemo, useState } from 'react'
import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import ServiceCard, { type ServiceItem } from '../components/ServiceCard'
import ServiceFilters from '../components/ServiceFilters'

const services: ServiceItem[] = [
  {
    id: 1,
    title: 'General Service',
    description: 'Complete maintenance package for everyday reliability.',
    price: 2499,
    duration: '3-4 hrs',
    rating: 4.8,
    area: 'Koramangala',
    vehicleType: 'Car',
    brand: 'Maruti',
    icon: '🔧',
    gradient: 'from-sky-600 via-blue-700 to-slate-950',
  },
  {
    id: 2,
    title: 'Oil Change',
    description: 'Premium synthetic oil replacement with filter service.',
    price: 1299,
    duration: '1 hr',
    rating: 4.7,
    area: 'Indiranagar',
    vehicleType: 'Car',
    brand: 'Hyundai',
    icon: '🛢️',
    gradient: 'from-slate-700 via-slate-800 to-slate-950',
  },
  {
    id: 3,
    title: 'Car Wash',
    description: 'Exterior polishing and interior detailing for a fresh finish.',
    price: 799,
    duration: '45 mins',
    rating: 4.9,
    area: 'Whitefield',
    vehicleType: 'Car',
    brand: 'Toyota',
    icon: '🚗',
    gradient: 'from-cyan-500 via-slate-700 to-slate-950',
  },
  {
    id: 4,
    title: 'Bike Service',
    description: 'Quick tune-up and performance inspection for two-wheelers.',
    price: 1099,
    duration: '1.5 hrs',
    rating: 4.6,
    area: 'Jayanagar',
    vehicleType: 'Bike',
    brand: 'Royal Enfield',
    icon: '🏍️',
    gradient: 'from-slate-600 via-cyan-800 to-slate-950',
  },
  {
    id: 5,
    title: 'EV Service',
    description: 'Battery health checks and EV system diagnostics.',
    price: 1799,
    duration: '2 hrs',
    rating: 4.8,
    area: 'Electronic City',
    vehicleType: 'EV',
    brand: 'Tata',
    icon: '⚡',
    gradient: 'from-sky-400 via-blue-700 to-slate-950',
  },
  {
    id: 6,
    title: 'Battery Replacement',
    description: 'Reliable battery testing and fast replacement support.',
    price: 3499,
    duration: '1 hr',
    rating: 4.5,
    area: 'HSR Layout',
    vehicleType: 'Car',
    brand: 'Honda',
    icon: '🔋',
    gradient: 'from-blue-600 via-slate-800 to-slate-950',
  },
  {
    id: 7,
    title: 'Denting & Painting',
    description: 'Panel correction and premium paint finish for showroom results.',
    price: 6499,
    duration: '1 day',
    rating: 4.8,
    area: 'Bellandur',
    vehicleType: 'Car',
    brand: 'Volkswagen',
    icon: '🎨',
    gradient: 'from-sky-500 via-indigo-700 to-slate-950',
  },
  {
    id: 8,
    title: 'Wheel Alignment',
    description: 'Precision alignment and balancing for smoother rides.',
    price: 1599,
    duration: '1 hr',
    rating: 4.9,
    area: 'MG Road',
    vehicleType: 'Car',
    brand: 'BMW',
    icon: '🛞',
    gradient: 'from-slate-600 via-blue-700 to-slate-950',
  },
  {
    id: 9,
    title: 'AC Service',
    description: 'Cooling system check, gas refill and filter change.',
    price: 1399,
    duration: '1.5 hrs',
    rating: 4.7,
    area: 'Banashankari',
    vehicleType: 'Car',
    brand: 'Hyundai',
    icon: '❄️',
    gradient: 'from-cyan-400 via-sky-700 to-slate-950',
  },
  {
    id: 10,
    title: 'Detailing',
    description: 'Interior deep clean and exterior protection service.',
    price: 1999,
    duration: '2 hrs',
    rating: 4.8,
    area: 'Marathahalli',
    vehicleType: 'Car',
    brand: 'TVS',
    icon: '✨',
    gradient: 'from-sky-500 via-indigo-600 to-slate-950',
  },
]

const areaOptions = ['All Bengaluru', 'Koramangala', 'Indiranagar', 'Whitefield', 'Jayanagar', 'Electronic City', 'HSR Layout', 'MG Road', 'Banashankari', 'Bellandur', 'Marathahalli']
const vehicleOptions = ['All', 'Car', 'Bike', 'EV']
const brandOptions = ['All', 'Maruti', 'Hyundai', 'Toyota', 'Honda', 'Tata', 'BMW', 'Volkswagen', 'Royal Enfield', 'TVS']
const priceOptions = ['All', 'Under ₹1,500', '₹1,500 - ₹3,000', '₹3,000 - ₹5,000', 'Above ₹5,000']

export default function ServicesPage() {
  const [area, setArea] = useState('All Bengaluru')
  const [vehicleType, setVehicleType] = useState('All')
  const [brand, setBrand] = useState('All')
  const [priceRange, setPriceRange] = useState('All')

  const filteredServices = useMemo(() => {
    return services.filter((item) => {
      const matchesArea = area === 'All Bengaluru' || item.area === area
      const matchesVehicle = vehicleType === 'All' || item.vehicleType === vehicleType
      const matchesBrand = brand === 'All' || item.brand === brand

      let matchesPrice = true
      if (priceRange === 'Under ₹1,500') matchesPrice = item.price < 1500
      if (priceRange === '₹1,500 - ₹3,000') matchesPrice = item.price >= 1500 && item.price <= 3000
      if (priceRange === '₹3,000 - ₹5,000') matchesPrice = item.price > 3000 && item.price <= 5000
      if (priceRange === 'Above ₹5,000') matchesPrice = item.price > 5000

      return matchesArea && matchesVehicle && matchesBrand && matchesPrice
    })
  }, [area, vehicleType, brand, priceRange])

  return (
    <main className="min-h-screen bg-black text-white">
      <NavBar />
      <section className="px-6 pb-16 pt-24">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[2rem] border border-sky-400/20 bg-gradient-to-br from-slate-950 via-black to-slate-900 p-8 shadow-2xl shadow-sky-950/30 md:p-12">
            <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
              <div>
                <div className="inline-flex items-center rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-sm text-sky-300">
                  Vehicle care Reimagined
                </div>
                <h1 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                  Premium Services for Every Vehicle
                </h1>
                <p className="mt-4 max-w-2xl text-base text-gray-300 sm:text-lg">
                  Discover trusted Bengaluru service hubs for scheduled maintenance, detailing, EV care, painting and more.
                </p>
                <div className="mt-6 flex flex-wrap gap-3 text-sm text-gray-300">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">Fast booking</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">Certified centers</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">Transparent pricing</span>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
                <div className="text-sm text-gray-400">Popular this week</div>
                <div className="mt-3 text-3xl font-semibold text-white">4.8/5 average rating</div>
                <div className="mt-5 space-y-3 text-sm text-gray-300">
                  <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
                    <span>EV service</span>
                    <span className="text-sky-300">₹1,799</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
                    <span>Wheel alignment</span>
                    <span className="text-sky-300">₹1,599</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
                    <span>AC service</span>
                    <span className="text-sky-300">₹1,399</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ServiceFilters
            area={area}
            setArea={setArea}
            vehicleType={vehicleType}
            setVehicleType={setVehicleType}
            brand={brand}
            setBrand={setBrand}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            areaOptions={areaOptions}
            vehicleOptions={vehicleOptions}
            brandOptions={brandOptions}
            priceOptions={priceOptions}
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} item={service} />
            ))}
          </div>

          {filteredServices.length === 0 && (
            <div className="mt-8 rounded-2xl border border-white/10 bg-zinc-900 p-6 text-center text-gray-300">
              No services match this combination. Try adjusting the filters.
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  )
}
