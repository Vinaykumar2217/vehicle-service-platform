type ServiceFiltersProps = {
  area: string
  setArea: (value: string) => void
  vehicleType: string
  setVehicleType: (value: string) => void
  brand: string
  setBrand: (value: string) => void
  priceRange: string
  setPriceRange: (value: string) => void
  areaOptions: string[]
  vehicleOptions: string[]
  brandOptions: string[]
  priceOptions: string[]
}

export default function ServiceFilters({
  area,
  setArea,
  vehicleType,
  setVehicleType,
  brand,
  setBrand,
  priceRange,
  setPriceRange,
  areaOptions,
  vehicleOptions,
  brandOptions,
  priceOptions,
}: ServiceFiltersProps) {
  return (
    <div className="mt-8 rounded-2xl border border-white/10 bg-zinc-900 p-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <label className="text-sm text-gray-300">
          <span className="mb-2 block">Area</span>
          <select value={area} onChange={(event) => setArea(event.target.value)} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none">
            {areaOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm text-gray-300">
          <span className="mb-2 block">Vehicle Type</span>
          <select value={vehicleType} onChange={(event) => setVehicleType(event.target.value)} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none">
            {vehicleOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm text-gray-300">
          <span className="mb-2 block">Brand</span>
          <select value={brand} onChange={(event) => setBrand(event.target.value)} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none">
            {brandOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm text-gray-300">
          <span className="mb-2 block">Price Range</span>
          <select value={priceRange} onChange={(event) => setPriceRange(event.target.value)} className="w-full rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-white outline-none">
            {priceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  )
}
