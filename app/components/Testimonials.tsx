"use client"
import React, { useState } from 'react'

type Review = { name: string; area: string; note: string; rating: number }

const data: Review[] = [
  { name: 'Rohit K', area: 'Koramangala', note: 'Quick pickup and the service was top-notch. Recommended for Bangalore traffic conditions.', rating: 5 },
  { name: 'Megha S', area: 'Indiranagar', note: 'Friendly staff and clear updates. My car runs smoother post service.', rating: 4 },
  { name: 'Sanjay P', area: 'Whitefield', note: 'Reasonable pricing and timely delivery. Great AI suggestions helped me avoid a breakdown.', rating: 5 },
]

export default function Testimonials(): React.ReactElement {
  const [idx, setIdx] = useState(0)
  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <h3 className="text-2xl font-semibold text-white">Bengaluru Customer Reviews</h3>
      <div className="mt-6 bg-zinc-900 p-6 rounded-2xl">
        <p className="text-gray-300">“{data[idx].note}”</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-gray-400">— {data[idx].name}, {data[idx].area} • {Array.from({length: data[idx].rating}).map((_,i)=>( '★' ))}</div>
          <div className="flex gap-2">
            <button onClick={() => setIdx((idx-1+data.length)%data.length)} className="px-3 py-1 border rounded">Prev</button>
            <button onClick={() => setIdx((idx+1)%data.length)} className="px-3 py-1 border rounded">Next</button>
          </div>
        </div>
      </div>
    </section>
  )
}
