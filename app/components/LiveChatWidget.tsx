'use client'

import { useState } from 'react'

export default function LiveChatWidget() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="w-80 rounded-2xl border border-sky-400/20 bg-zinc-950/95 p-4 shadow-2xl shadow-sky-950/30">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-white">Velciti Live Chat</div>
              <div className="text-xs text-gray-400">Bengaluru support • Online</div>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-full border border-white/10 px-2 py-1 text-xs text-gray-300">Close</button>
          </div>

          <div className="mt-4 space-y-2 text-sm">
            <div className="rounded-xl bg-white/5 p-3 text-gray-300">Hi! I can help with service slots, loyalty rewards, and payment support.</div>
            <div className="rounded-xl bg-sky-500/10 p-3 text-sky-200">We are currently offering a demo payment experience for Bengaluru bookings.</div>
          </div>

          <div className="mt-4 flex gap-2">
            <input className="flex-1 rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-sm text-white outline-none" placeholder="Type a message" />
            <button className="rounded-xl bg-white px-3 py-2 text-sm font-semibold text-slate-950">Send</button>
          </div>
        </div>
      ) : (
        <button onClick={() => setOpen(true)} className="rounded-full bg-white px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-slate-900/30 transition hover:bg-sky-300">
          💬 Live Chat
        </button>
      )}
    </div>
  )
}
