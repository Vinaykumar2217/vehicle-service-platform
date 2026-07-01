import React from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export default function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 py-12">
      {/* Animated background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-sky-400/5 via-black to-blue-600/5 pointer-events-none" />

      {/* Main container */}
      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-block text-5xl mb-4">🚗</div>
          <h1 className="text-3xl font-bold text-white mb-2">Velciti</h1>
          <p className="text-white/60">Bengaluru Vehicle Service</p>
        </div>

        {/* Card */}
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
          {/* Title */}
          <h2 className="text-2xl font-bold text-white mb-2 text-center">{title}</h2>
          {subtitle && <p className="text-white/60 text-center mb-8">{subtitle}</p>}

          {/* Content */}
          {children}
        </div>

        {/* Footer */}
        <p className="text-center text-white/50 text-sm mt-6">
          © 2026 Velciti. All rights reserved.
        </p>
      </div>
    </div>
  );
}
