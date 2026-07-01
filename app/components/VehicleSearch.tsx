"use client"
import React, { useState } from 'react'

const areas = ['Koramangala', 'Indiranagar', 'Whitefield', 'HSR Layout', 'Electronic City']
const vehicleTypes = ['Car', 'Bike', 'SUV', 'Truck' , 'EV']
const brands = ['BMW', 'Mercedes', 'Audi', 'Toyota', 'Volkswagen', 'Hyundai', 'Mahindra', 'Kia', 'Renault', 'Honda', 'MG', 'Royal Enfield', 'Tata','KTM', 'TVS', 'Bajaj', 'Hero', 'Suzuki', 'Yamaha', 'Piaggio', 'Vespa', 'Ducati', 'Harley-Davidson', 'Triumph', 'Aprilia', 'Kawasaki', 'Nissan', 'Ford', 'Chevrolet', 'Jeep']
const services = ['Full Service', 'AC Repair', 'Dent & Paint', 'Battery Replacement', 'Tyre Change', 'Detailing']
const budgets = ['Under ₹2,000', '₹2,000 - ₹5,000', '₹5,000 - ₹10,000', 'Above ₹10,000']

export default function VehicleSearch() {
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState({
    area: '',
    vehicleType: '',
    brand: '',
    service: '',
    budget: '',
  })

  const clearFilters = () => {
    setQuery('')
    setFilters({ area: '', vehicleType: '', brand: '', service: '', budget: '' })
  }

  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-14 sm:px-8 lg:px-12">
      <div className="rounded-[2rem] border border-sky-400/20 bg-gradient-to-br from-slate-950 via-black to-slate-900 p-6 shadow-2xl shadow-sky-950/30 sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-300">Bengaluru service search</p>
            <h3 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Find premium vehicle care near you</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20">
              Current Location
            </button>
            <button className="rounded-full bg-sky-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-300">
              Search Nearby
            </button>
          </div>
        </div>

        <form className="mt-6 grid gap-4 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <label className="mb-2 block text-sm text-gray-300">Search</label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Model, make or service"
              className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">Area</label>
            <select
              value={filters.area}
              onChange={(e) => setFilters({ ...filters, area: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
            >
              <option value="">Select Area</option>
              {areas.map((area) => (
                <option
  key={area}
  value={area}
  className="bg-slate-900 text-white"
>
  {area}
</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">Vehicle Type</label>
            <select
              value={filters.vehicleType}
              onChange={(e) => setFilters({ ...filters, vehicleType: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
            >
              <option value="">Select Type</option>
              {vehicleTypes.map((type) => (
                <option
  key={type}
  value={type}
  className="bg-slate-900 text-white"
>
  {type}
</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">Brand</label>
            <select
              value={filters.brand}
              onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
            >
              <option value="">Select Brand</option>
              {brands.map((brand) => (
                <option
  key={brand}
  value={brand}
  className="bg-slate-900 text-white"
>
  {brand}
</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">Service</label>
            <select
              value={filters.service}
              onChange={(e) => setFilters({ ...filters, service: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
            >
              <option value="">Select Service</option>
              {services.map((service) => (
                <option
  key={service}
  value={service}
  className="bg-slate-900 text-white"
>
  {service}
</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">Budget (₹)</label>
            <select
              value={filters.budget}
              onChange={(e) => setFilters({ ...filters, budget: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
            >
              <option value="">Select Budget</option>
              {budgets.map((budget) => (
                <option
  key={budget}
  value={budget}
  className="bg-slate-900 text-white"
>
  {budget}
</option>
              ))}
            </select>
          </div>
        </form>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <p className="text-sm text-gray-400">Serving premium neighborhoods across Bengaluru with verified specialists.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
          >
            Clear Filters
          </button>
        </div>
      </div>
    </section>
  )
}
