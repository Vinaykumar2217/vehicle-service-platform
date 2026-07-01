"use client"
import React, { useState } from 'react'

type Suggestion = { title: string; detail: string; urgency: 'Low' | 'Medium' | 'High' }

function monthsBetween(a?: string, b: Date = new Date()) {
  if (!a) return undefined
  const d = new Date(a)
  const years = b.getFullYear() - d.getFullYear()
  const months = b.getMonth() - d.getMonth()
  return years * 12 + months
}

function addMonths(date: Date, months: number) {
  const d = new Date(date)
  d.setMonth(d.getMonth() + months)
  return d
}

export default function AIMaintenance(): React.ReactElement {
  const [vehicleType, setVehicleType] = useState('Car')
  const [lastServiceDate, setLastServiceDate] = useState('')
  const [kilometers, setKilometers] = useState('')
  const [results, setResults] = useState<Suggestion[]>([])

  const runScan = () => {
    const kms = Number(kilometers || 0)
    const months = monthsBetween(lastServiceDate)
    const res: Suggestion[] = []

    // Oil change logic
    if (kms >= 5000 || (months !== undefined && months >= 6)) {
      res.push({ title: 'Oil Change', detail: `Recommend an engine oil change — driven ${kms.toLocaleString()} km since last service.`, urgency: 'High' })
    } else {
      res.push({ title: 'Oil Change', detail: `Oil looks fine for now. Next check in ${6 - (months ?? 0)} months or after 5,000 km.`, urgency: 'Low' })
    }

    // Battery
    if (kms >= 30000 || (months !== undefined && months >= 12)) {
      res.push({ title: 'Battery Health', detail: 'Battery aging detected — recommend full health check and potential replacement.', urgency: 'High' })
    } else if (kms >= 15000) {
      res.push({ title: 'Battery Health', detail: 'Battery showing moderate wear; check health during next service.', urgency: 'Medium' })
    } else {
      res.push({ title: 'Battery Health', detail: 'Battery condition within normal range.', urgency: 'Low' })
    }

    // Brake
    if (kms >= 15000 || (months !== undefined && months >= 6)) {
      res.push({ title: 'Brake Check', detail: 'Brake pads wear recommended inspection; schedule a brake check.', urgency: 'Medium' })
    } else {
      res.push({ title: 'Brake Check', detail: 'Brake condition nominal — next inspection at 15,000 km or 6 months.', urgency: 'Low' })
    }

    // Tyre rotation
    if (kms >= 8000 || (months !== undefined && months >= 6)) {
      res.push({ title: 'Tyre Rotation', detail: 'Uneven wear risk detected — rotate tyres and check alignment.', urgency: 'Medium' })
    } else {
      res.push({ title: 'Tyre Rotation', detail: 'Tyres look fine — rotate at 8,000 km or 6 months.', urgency: 'Low' })
    }

    // Engine
    if (kms >= 25000 || (months !== undefined && months >= 12)) {
      res.push({ title: 'Engine Inspection', detail: 'Recommend a detailed engine diagnostic scan.', urgency: 'High' })
    } else {
      res.push({ title: 'Engine Inspection', detail: 'Engine running smoothly; routine diagnostics at annual service.', urgency: 'Low' })
    }

    setResults(res)
  }

  const estimatedNextService = () => {
    if (lastServiceDate) {
      const d = addMonths(new Date(lastServiceDate), 6)
      return d.toLocaleDateString()
    }
    const d = addMonths(new Date(), 3)
    return d.toLocaleDateString()
  }

  return (
    <section id="ai" className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-semibold text-white">AI Maintenance Assistant</h3>
          <p className="text-gray-400 mt-1">Personalized suggestions based on vehicle type, last service and kilometres driven.</p>
        </div>
        <div className="text-sm text-gray-300">Estimated next service: <span className="font-semibold text-white">{estimatedNextService()}</span></div>
      </div>

      <div className="rounded-2xl border border-sky-400/10 bg-gradient-to-br from-slate-950 via-black to-slate-900 p-6 shadow-lg shadow-sky-900/30">
        <div className="grid gap-4 md:grid-cols-4">
          <div>
            <label className="block text-sm text-gray-300">Vehicle Type</label>
            <select value={vehicleType} onChange={e => setVehicleType(e.target.value)} className="mt-2 w-full rounded-lg bg-white/5 px-3 py-2 text-white outline-none">
              <option>Car</option>
              <option>Bike</option>
              <option>SUV</option>
              <option>Truck</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-300">Last Service Date</label>
            <input value={lastServiceDate} onChange={e => setLastServiceDate(e.target.value)} type="date" className="mt-2 w-full rounded-lg bg-white/5 px-3 py-2 text-white outline-none" />
          </div>

          <div>
            <label className="block text-sm text-gray-300">Kilometers Driven</label>
            <input value={kilometers} onChange={e => setKilometers(e.target.value)} placeholder="e.g. 12000" className="mt-2 w-full rounded-lg bg-white/5 px-3 py-2 text-white outline-none" inputMode="numeric" />
          </div>

          <div className="flex items-end gap-3">
            <button type="button" onClick={runScan} className="w-full rounded-full bg-sky-400 px-4 py-2 font-semibold text-slate-950">Run Scan</button>
            <button type="button" onClick={() => { setVehicleType('Car'); setLastServiceDate(''); setKilometers(''); setResults([]) }} className="w-full rounded-full border border-white/10 px-4 py-2 text-white">Clear</button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-white/6 bg-zinc-900 p-6 text-gray-300">Run the scan to see personalized maintenance suggestions in premium cards.</div>
          ) : (
            results.map(r => (
              <div key={r.title} className="animate-fade-in rounded-2xl border border-white/8 bg-black/40 p-5 backdrop-blur-lg">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-lg font-semibold text-white">{r.title}</h4>
                    <p className="mt-2 text-sm text-gray-300">{r.detail}</p>
                  </div>
                  <div className={`rounded-full px-3 py-1 text-sm font-medium ${r.urgency === 'High' ? 'bg-red-600/20 text-red-300' : r.urgency === 'Medium' ? 'bg-amber-600/20 text-amber-300' : 'bg-green-600/10 text-green-300'}`}>{r.urgency}</div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-black">Schedule</button>
                  <div className="text-sm text-gray-400">Recommended action</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
