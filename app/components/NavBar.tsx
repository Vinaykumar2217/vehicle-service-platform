"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Workshops', href: '/workshops' },
  { label: 'Accessories', href: '/accessories' },
  { label: 'Booking', href: '/booking' },
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Contact', href: '#contact' },
  { label: 'Login', href: '/login' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
]

export default function NavBar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="w-full bg-black/90 text-white fixed top-0 left-0 z-50 shadow-xl shadow-slate-950/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Velciti Logo" className="h-10 w-10 rounded-full" />
          <div>
  <h1 className="text-lg font-bold tracking-wide">
    Vel<span className="text-sky-400">citi</span>
  </h1>
  <p className="text-[10px] text-white/60">
    Vehicle Care Reimagined
  </p>
</div>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => {
            const isActive = link.href === pathname || (link.href === '#contact' && pathname === '/')
            const baseClass = 'transition text-sm font-medium'
            const activeClass = isActive ? 'text-sky-400' : 'text-white/70 hover:text-white'
            return link.href === '#contact' ? (
              <a
                key={link.label}
                href={link.href}
                className={`${baseClass} ${activeClass}`}
              >
                {link.label}
              </a>
            ) : (
              <Link key={link.label} href={link.href} className={`${baseClass} ${activeClass}`}>
                {link.label}
              </Link>
            )
          })}
        </nav>

        <button
          className="md:hidden rounded-xl border border-white/10 bg-white/5 p-2 text-white transition hover:bg-white/10"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d={open ? 'M6 18L18 6M6 6l12 12' : 'M3 6h18M3 12h18M3 18h18'} />
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-black/95 px-6 py-4">
          {navLinks.map((link) => (
            <div key={link.label} className="py-2">
              {link.href === '#contact' ? (
                <a href={link.href} className="block text-white/80 transition hover:text-white">
                  {link.label}
                </a>
              ) : (
                <Link href={link.href} className="block text-white/80 transition hover:text-white" onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  )
}
