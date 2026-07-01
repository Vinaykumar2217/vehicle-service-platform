'use client'
import React, { useState } from 'react'
import Link from 'next/link'
interface Workshop {
  id: number
  name: string
  image: string
  rating: number
  reviews: number
  address: string
  area: string
  distance: number
  isOpen: boolean
  startingPrice: number
  hasPickupDrop: boolean
  isVerified: boolean
  vehicleTypes: string[]
  brand?: string
}

const workshops: Workshop[] = [
  { id: 1, name: 'Velciti Elite', image: 'https://images.unsplash.com/photo-1486262715619-67b519e0abe5?auto=format&fit=crop&w=500&q=60', rating: 4.8, reviews: 342, address: '123, 5th Cross, Koramangala', area: 'Koramangala', distance: 2.1, isOpen: true, startingPrice: 799, hasPickupDrop: true, isVerified: true, vehicleTypes: ['Car', 'Bike'], brand: 'Multi-brand' },
  { id: 2, name: 'TechnoServe Garage', image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?auto=format&fit=crop&w=500&q=60', rating: 4.6, reviews: 281, address: '45, Indiranagar Main Road', area: 'Indiranagar', distance: 4.3, isOpen: true, startingPrice: 899, hasPickupDrop: true, isVerified: true, vehicleTypes: ['Car', 'SUV'], brand: 'Hyundai, Maruti' },
  { id: 3, name: 'Premium Service Hub', image: 'https://images.unsplash.com/photo-1487587785143-f2979e5ceee1?auto=format&fit=crop&w=500&q=60', rating: 4.9, reviews: 521, address: '67, Whitefield Tech Park', area: 'Whitefield', distance: 12.5, isOpen: true, startingPrice: 1099, hasPickupDrop: true, isVerified: true, vehicleTypes: ['Car', 'SUV', 'Truck'], brand: 'BMW, Audi, Mercedes' },
  { id: 4, name: 'HSR Automotive Care', image: 'https://images.unsplash.com/photo-1487667408051-357e0eac997d?auto=format&fit=crop&w=500&q=60', rating: 4.5, reviews: 198, address: '89, HSR Layout', area: 'HSR Layout', distance: 7.2, isOpen: false, startingPrice: 699, hasPickupDrop: false, isVerified: true, vehicleTypes: ['Bike', 'Scooter'], brand: 'Royal Enfield, Hero' },
  { id: 5, name: 'Electronic City Garage', image: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=500&q=60', rating: 4.7, reviews: 412, address: '234, Electronic City Phase 1', area: 'Electronic City', distance: 18.9, isOpen: true, startingPrice: 849, hasPickupDrop: true, isVerified: true, vehicleTypes: ['Car', 'SUV'], brand: 'Hyundai, Kia, Volkswagen' },
  { id: 6, name: 'Jayanagar Full Service', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=500&q=60', rating: 4.4, reviews: 156, address: '156, 5th Block Jayanagar', area: 'Jayanagar', distance: 5.8, isOpen: true, startingPrice: 749, hasPickupDrop: true, isVerified: true, vehicleTypes: ['Car', 'Bike'], brand: 'Maruti, Tata' },
  { id: 7, name: 'MG Road Premium Auto', image: 'https://images.unsplash.com/photo-1486406146926-c627033eeca0?auto=format&fit=crop&w=500&q=60', rating: 4.7, reviews: 389, address: '345, MG Road', area: 'MG Road', distance: 3.4, isOpen: true, startingPrice: 1199, hasPickupDrop: true, isVerified: true, vehicleTypes: ['Car', 'SUV'], brand: 'Mercedes, BMW, Audi' },
  { id: 8, name: 'Yelahanka Service Center', image: 'https://images.unsplash.com/photo-1487881594728-f3d2e4f11e5a?auto=format&fit=crop&w=500&q=60', rating: 4.3, reviews: 134, address: '512, Yelahanka', area: 'Yelahanka', distance: 9.1, isOpen: false, startingPrice: 649, hasPickupDrop: false, isVerified: true, vehicleTypes: ['Bike'], brand: 'Honda, Bajaj' },
  { id: 9, name: 'Malleshwaram Garage', image: 'https://images.unsplash.com/photo-1553789603-432ca8c8e6f9?auto=format&fit=crop&w=500&q=60', rating: 4.6, reviews: 267, address: '678, Malleshwaram Main Road', area: 'Malleshwaram', distance: 6.5, isOpen: true, startingPrice: 799, hasPickupDrop: true, isVerified: true, vehicleTypes: ['Car', 'Bike', 'SUV'], brand: 'Multi-brand' },
  { id: 10, name: 'BTM Layout Quick Repair', image: 'https://images.unsplash.com/photo-1492496913980-951911let81?auto=format&fit=crop&w=500&q=60', rating: 4.5, reviews: 189, address: '234, BTM Layout', area: 'BTM Layout', distance: 11.3, isOpen: true, startingPrice: 699, hasPickupDrop: false, isVerified: true, vehicleTypes: ['Car'], brand: 'Maruti, Hyundai, Toyota' },
  { id: 11, name: 'Indiranagar Premium Auto', image: 'https://images.unsplash.com/photo-1486406146926-c627033eeca0?auto=format&fit=crop&w=500&q=60', rating: 4.8, reviews: 456, address: '890, Indiranagar 100 Feet Road', area: 'Indiranagar', distance: 4.7, isOpen: true, startingPrice: 999, hasPickupDrop: true, isVerified: true, vehicleTypes: ['Car', 'SUV'], brand: 'Toyota, Honda, Hyundai' },
  { id: 12, name: 'Koramangala Express Service', image: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=500&q=60', rating: 4.9, reviews: 598, address: '456, Koramangala 4th Cross', area: 'Koramangala', distance: 2.5, isOpen: true, startingPrice: 899, hasPickupDrop: true, isVerified: true, vehicleTypes: ['Car', 'Bike', 'SUV'], brand: 'Multi-brand' },
]

export default function WorkshopsPage(): React.ReactElement {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedArea, setSelectedArea] = useState('')
  const [selectedVehicleType, setSelectedVehicleType] = useState('')
  const [selectedRating, setSelectedRating] = useState('')
  const [openNow, setOpenNow] = useState(false)
  const [pickupDrop, setPickupDrop] = useState(false)
  const [priceRange, setPriceRange] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)

  const itemsPerPage = 6

  const areas = ['Koramangala', 'Indiranagar', 'Whitefield', 'HSR Layout', 'Electronic City', 'Jayanagar', 'MG Road', 'Yelahanka', 'Malleshwaram', 'BTM Layout']
  const vehicleTypes = ['Car', 'Bike', 'SUV', 'Scooter']
  const ratings = ['4.5+', '4.7+', '4.9+']

  const filtered = workshops.filter(w => {
    const matchesSearch = w.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesArea = !selectedArea || w.area === selectedArea
    const matchesVehicle = !selectedVehicleType || w.vehicleTypes.includes(selectedVehicleType)
    const matchesRating = !selectedRating || w.rating >= parseFloat(selectedRating)
    const matchesOpen = !openNow || w.isOpen
    const matchesPickup = !pickupDrop || w.hasPickupDrop
    const matchesPrice = priceRange === 'all' || 
      (priceRange === 'under-1000' && w.startingPrice < 1000) ||
      (priceRange === '1000-1500' && w.startingPrice >= 1000 && w.startingPrice < 1500) ||
      (priceRange === 'above-1500' && w.startingPrice >= 1500)
    
    return matchesSearch && matchesArea && matchesVehicle && matchesRating && matchesOpen && matchesPickup && matchesPrice
  })

  const totalPages = Math.ceil(filtered.length / itemsPerPage)
  const paginatedWorkshops = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const handleClearFilters = () => {
    setSearchQuery('')
    setSelectedArea('')
    setSelectedVehicleType('')
    setSelectedRating('')
    setOpenNow(false)
    setPickupDrop(false)
    setPriceRange('all')
    setCurrentPage(1)
  }

  return (
    <main className="min-h-screen bg-black text-white pt-24">
      <section className="px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <h1 className="text-4xl font-bold sm:text-5xl">Verified Workshops in Bengaluru</h1>
            <p className="mt-3 text-gray-400">Discover premium service centers with verified technicians and transparent pricing.</p>
          </div>

          <div className="rounded-2xl border border-sky-400/20 bg-gradient-to-br from-slate-950 via-black to-slate-900 p-6 shadow-lg shadow-sky-950/30">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-sm text-gray-300">Search workshop</label>
                <input
                  value={searchQuery}
                  onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1) }}
                  placeholder="Workshop name"
                  className="mt-2 w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-white outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300">Area</label>
                <select
                  value={selectedArea}
                  onChange={e => { setSelectedArea(e.target.value); setCurrentPage(1) }}
                  className="mt-2 w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-white outline-none focus:border-sky-400"
                >
                  <option value="">All Areas</option>
                  {areas.map(area => <option key={area} value={area}>{area}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-300">Vehicle Type</label>
                <select
                  value={selectedVehicleType}
                  onChange={e => { setSelectedVehicleType(e.target.value); setCurrentPage(1) }}
                  className="mt-2 w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-white outline-none focus:border-sky-400"
                >
                  <option value="">All Types</option>
                  {vehicleTypes.map(type => <option key={type} value={type}>{type}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-300">Minimum Rating</label>
                <select
                  value={selectedRating}
                  onChange={e => { setSelectedRating(e.target.value); setCurrentPage(1) }}
                  className="mt-2 w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-white outline-none focus:border-sky-400"
                >
                  <option value="">Any Rating</option>
                  {ratings.map(rating => <option key={rating} value={rating}>{rating} ⭐</option>)}
                </select>
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-sm text-gray-300">Price Range (₹)</label>
                <select
                  value={priceRange}
                  onChange={e => { setPriceRange(e.target.value); setCurrentPage(1) }}
                  className="mt-2 w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-white outline-none focus:border-sky-400"
                >
                  <option value="all">All Prices</option>
                  <option value="under-1000">Under ₹1,000</option>
                  <option value="1000-1500">₹1,000 - ₹1,500</option>
                  <option value="above-1500">Above ₹1,500</option>
                </select>
              </div>

              <div className="flex items-end gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={openNow}
                    onChange={e => { setOpenNow(e.target.checked); setCurrentPage(1) }}
                    className="rounded bg-white/10"
                  />
                  <span className="text-sm">Open Now</span>
                </label>
              </div>

              <div className="flex items-end gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pickupDrop}
                    onChange={e => { setPickupDrop(e.target.checked); setCurrentPage(1) }}
                    className="rounded bg-white/10"
                  />
                  <span className="text-sm">Pickup & Drop</span>
                </label>
              </div>

              <div className="flex items-end gap-2">
                <button
                  onClick={handleClearFilters}
                  className="w-full rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <div className="text-sm text-gray-400">
              Showing <span className="font-semibold text-white">{filtered.length}</span> workshops
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paginatedWorkshops.map(workshop => (
              <div key={workshop.id} className="group rounded-2xl border border-white/10 bg-black/40 overflow-hidden shadow-lg transition hover:border-sky-400/50 hover:shadow-sky-950/30">
                <div className="relative h-48 overflow-hidden bg-zinc-900">
                  <img src={workshop.image} alt={workshop.name} className="h-full w-full object-cover transition group-hover:scale-105" />
                  <div className="absolute top-3 right-3 flex gap-2">
                    {workshop.isVerified && <div className="rounded-full bg-emerald-500/80 px-3 py-1 text-xs font-semibold text-white">✓ Verified</div>}
                    {workshop.hasPickupDrop && <div className="rounded-full bg-sky-500/80 px-3 py-1 text-xs font-semibold text-white">🚗 Pickup & Drop</div>}
                  </div>
                  <div className="absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1 text-sm font-semibold">{workshop.isOpen ? '🟢 Open' : '🔴 Closed'}</div>
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-bold text-white">{workshop.name}</h3>
                  
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-sm text-sky-300">★ {workshop.rating}</span>
                    <span className="text-sm text-gray-400">({workshop.reviews} reviews)</span>
                  </div>

                  <div className="mt-3 space-y-2 text-sm text-gray-400">
                    <div>📍 {workshop.address}</div>
                    <div className="flex items-center justify-between">
                      <span>🚗 {workshop.distance} km away</span>
                      <span className="text-sky-300 font-semibold">From ₹{workshop.startingPrice}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
  <Link
    href={`/workshops/${workshop.id}`}
    className="flex-1 rounded-lg border border-white/20 px-3 py-2 text-center text-sm font-medium text-white transition hover:bg-white/10"
  >
    View Details
  </Link>

  <Link
    href="/booking"
    className="flex-1 rounded-lg bg-sky-400 px-3 py-2 text-center text-sm font-semibold text-black transition hover:bg-sky-300"
  >
    Book Now
  </Link>
</div>
                </div>
              </div>
            ))}
          </div>

          {paginatedWorkshops.length === 0 && (
            <div className="mt-12 rounded-2xl border border-white/10 bg-black/40 p-12 text-center">
              <div className="text-xl font-semibold text-gray-400">No workshops found</div>
              <p className="mt-2 text-gray-500">Try adjusting your filters to find available workshops.</p>
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
              >
                ← Previous
              </button>
              
              <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium ${
                      page === currentPage
                        ? 'bg-sky-400 text-black'
                        : 'border border-white/20 text-white hover:bg-white/10'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
