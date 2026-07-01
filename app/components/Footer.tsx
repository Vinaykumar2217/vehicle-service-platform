import React from 'react'

export default function Footer(){
  return (
    <footer className="mt-12 border-t border-white/6 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-400">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white text-black font-bold flex items-center justify-center rounded-md">V</div>
          <div>© {new Date().getFullYear()} Vehicle Service Platform</div>
        </div>
        <div className="flex gap-4">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  )
}
