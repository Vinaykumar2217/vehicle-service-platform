import Link from 'next/link'

export type ServiceItem = {
  id: number
  title: string
  description: string
  price: number
  duration: string
  rating: number
  area: string
  vehicleType: string
  brand: string
  icon: string
  gradient: string
}

type ServiceCardProps = {
  item: ServiceItem
}

export default function ServiceCard({ item }: ServiceCardProps) {
  return (
    <article className="group rounded-3xl border border-white/10 bg-zinc-900/90 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] transition hover:-translate-y-1 hover:border-sky-400/40">
      <div className={`relative h-40 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${item.gradient}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.16),_transparent_60%)]" />
        <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-200">
          {item.area}
        </div>
        <div className="absolute bottom-4 left-4 text-5xl">{item.icon}</div>
      </div>

      <div className="mt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-white">{item.title}</h3>
            <p className="mt-1 text-sm text-gray-400">{item.description}</p>
          </div>
          <div className="rounded-full border border-sky-400/20 bg-sky-400/10 px-2.5 py-1 text-xs text-sky-300">
            ★ {item.rating}
          </div>
        </div>

        <div className="mt-4 grid gap-2 text-sm text-gray-300 sm:grid-cols-3">
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-gray-500">Starts from</div>
            <div className="font-semibold text-white">₹{item.price}</div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-gray-500">Duration</div>
            <div className="font-semibold text-white">{item.duration}</div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-gray-500">Vehicle</div>
            <div className="font-semibold text-white">{item.vehicleType}</div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="text-sm text-gray-400">{item.brand}</div>
          <Link
  href={`/booking?service=${encodeURIComponent(item.title)}&price=${item.price}`}
  className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
>
  Book Now
</Link>
        </div>
      </div>
    </article>
  )
}
