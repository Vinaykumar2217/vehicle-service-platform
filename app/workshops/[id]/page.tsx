'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function WorkshopDetailsPage({ params }: { params: { id: string } }) {
  const [saved, setSaved] = useState(false);
  const [shared, setShared] = useState(false);

  // Mock workshop data - in real app, fetch based on params.id
  const workshop = {
    id: params.id,
    name: 'Premium Auto Care Center',
    logo: '🔧',
    verified: true,
    rating: 4.9,
    reviews: 1200,
    isOpen: true,
    coverImage: 'https://images.unsplash.com/photo-1486262715619-3b63b377495d?w=1200&h=400&fit=crop',
    address: 'No. 45, Koramangala 5th Block, Bengaluru, Karnataka 560034',
    phone: '+91 98765 43210',
    workingHours: 'Mon - Sat: 09:00 AM - 07:00 PM | Sun: 10:00 AM - 06:00 PM',
    yearsInBusiness: 15,
    ownerName: 'Rajesh Kumar',
    pickupDrop: true,
    warranty: true,
    genuineParts: true,
    insuranceAccepted: true,
  };

  const gallery = [
    'https://images.unsplash.com/photo-1486262715619-3b63b377495d?w=500&h=300&fit=crop',
    'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=500&h=300&fit=crop',
    'https://images.unsplash.com/photo-1487754180144-c332a6674e4d?w=500&h=300&fit=crop',
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=300&fit=crop',
    'https://images.unsplash.com/photo-1621905167918-48416bd8575a?w=500&h=300&fit=crop',
    'https://images.unsplash.com/photo-1517457373614-b7152f800fd1?w=500&h=300&fit=crop',
    'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=500&h=300&fit=crop',
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
  ];

  const services = [
    { icon: '🛢️', name: 'General Service', price: '₹2,499' },
    { icon: '🛢️', name: 'Oil Change', price: '₹799' },
    { icon: '❄️', name: 'AC Service', price: '₹1,499' },
    { icon: '🛑', name: 'Brake Repair', price: '₹1,999' },
    { icon: '🎯', name: 'Wheel Alignment', price: '₹1,299' },
    { icon: '🔋', name: 'Battery Replacement', price: '₹3,499' },
    { icon: '🎨', name: 'Denting & Painting', price: '₹5,999' },
    { icon: '💦', name: 'Car Wash', price: '₹299' },
  ];

  const pricing = [
    { service: 'General Service', labor: '₹1,200', parts: '₹1,299', total: '₹2,499' },
    { service: 'Oil Change', labor: '₹300', parts: '₹499', total: '₹799' },
    { service: 'AC Service', labor: '₹700', parts: '₹799', total: '₹1,499' },
    { service: 'Brake Pad Replacement', labor: '₹500', parts: '₹1,499', total: '₹1,999' },
    { service: 'Wheel Alignment', labor: '₹800', parts: '₹499', total: '₹1,299' },
    { service: 'Battery Replacement', labor: '₹300', parts: '₹3,199', total: '₹3,499' },
  ];

  const reviews = [
    {
      id: 1,
      avatar: '👨‍💼',
      name: 'Arjun Singh',
      rating: 5,
      date: '2 days ago',
      comment: 'Excellent service! The team was very professional and completed my general service on time.',
    },
    {
      id: 2,
      avatar: '👩‍💼',
      name: 'Priya Sharma',
      rating: 4.5,
      date: '1 week ago',
      comment: 'Great AC service. The staff was courteous and the work was done efficiently.',
    },
    {
      id: 3,
      avatar: '👨‍💻',
      name: 'Vikram Patel',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Best workshop in Koramangala! I always bring my car here. Highly recommended.',
    },
    {
      id: 4,
      avatar: '👩‍🔬',
      name: 'Neha Gupta',
      rating: 4,
      date: '3 weeks ago',
      comment: 'Good service but slightly overpriced. Still satisfied with the quality.',
    },
  ];

  const mechanics = [
    {
      id: 1,
      avatar: '👨‍🔧',
      name: 'Suresh Kumar',
      specialization: 'Engine & Transmission',
      experience: '12 years',
    },
    {
      id: 2,
      avatar: '👨‍🔧',
      name: 'Rajesh Verma',
      specialization: 'Electrical & AC',
      experience: '10 years',
    },
    {
      id: 3,
      avatar: '👨‍🔧',
      name: 'Mohan Singh',
      specialization: 'Suspension & Brakes',
      experience: '8 years',
    },
    {
      id: 4,
      avatar: '👨‍🔧',
      name: 'Aditya Das',
      specialization: 'Diagnostics',
      experience: '7 years',
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-black/80 backdrop-blur-md border-b border-white/10 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-white hover:text-sky-400 transition">
            🚗 
          </Link>
          <Link href="/workshops" className="text-white/70 hover:text-white transition">
            ← Back to Workshops
          </Link>
        </div>
      </nav>

      <div className="pt-20">
        {/* Hero Section */}
        <div className="relative h-80 overflow-hidden">
          <img
            src={workshop.coverImage}
            alt={workshop.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60" />
        </div>

        {/* Workshop Header Card */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-6 -mt-20 mb-12">
            {/* Logo */}
            <div className="w-32 h-32 bg-gradient-to-br from-sky-400 to-blue-600 rounded-2xl flex items-center justify-center text-6xl shadow-2xl border border-white/10">
              {workshop.logo}
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-4xl md:text-5xl font-bold text-white">{workshop.name}</h1>
                {workshop.verified && (
                  <div className="bg-green-500/20 border border-green-400 px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="text-green-400 text-lg">✓</span>
                    <span className="text-green-400 font-semibold text-sm">Verified</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <span className="text-yellow-400 text-xl">⭐</span>
                  <span className="text-white text-lg font-semibold">{workshop.rating}</span>
                  <span className="text-white/60 text-sm">({workshop.reviews.toLocaleString()}+ reviews)</span>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  workshop.isOpen
                    ? 'bg-green-500/20 border border-green-400 text-green-400'
                    : 'bg-red-500/20 border border-red-400 text-red-400'
                }`}>
                  {workshop.isOpen ? '🟢 Open Now' : '🔴 Closed'}
                </div>
              </div>

              <p className="text-white/70">{workshop.address}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 w-full md:w-auto">
              <button className="bg-gradient-to-r from-sky-400 to-blue-600 hover:from-sky-500 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-xl transition transform hover:scale-105">
                📞 Call Now
              </button>
              <Link
                href="/booking"
                className="bg-gradient-to-r from-sky-400 to-blue-600 hover:from-sky-500 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-xl transition transform hover:scale-105 text-center"
              >
                📅 Book Service
              </Link>
              <div className="flex gap-2">
                <button
                  onClick={() => setShared(!shared)}
                  className="flex-1 bg-white/10 hover:bg-white/20 text-white font-semibold py-2 px-4 rounded-xl transition border border-white/10"
                >
                  📤 Share
                </button>
                <button
                  onClick={() => setSaved(!saved)}
                  className={`flex-1 font-semibold py-2 px-4 rounded-xl transition border ${
                    saved
                      ? 'bg-red-500/20 text-red-400 border-red-400'
                      : 'bg-white/10 text-white border-white/10 hover:bg-white/20'
                  }`}
                >
                  {saved ? '❤️ Saved' : '🤍 Save'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Information Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-sky-400/50 transition">
              <p className="text-white/60 text-sm mb-2">📍 Address</p>
              <p className="text-white font-semibold">{workshop.address}</p>
            </div>

            <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-sky-400/50 transition">
              <p className="text-white/60 text-sm mb-2">📞 Phone Number</p>
              <a href={`tel:${workshop.phone}`} className="text-sky-400 font-semibold hover:text-sky-300">
                {workshop.phone}
              </a>
            </div>

            <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-sky-400/50 transition">
              <p className="text-white/60 text-sm mb-2">🕐 Working Hours</p>
              <p className="text-white font-semibold text-sm">{workshop.workingHours}</p>
            </div>

            <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-sky-400/50 transition">
              <p className="text-white/60 text-sm mb-2">👤 Owner</p>
              <p className="text-white font-semibold">{workshop.ownerName}</p>
              <p className="text-white/60 text-sm">Since {new Date().getFullYear() - workshop.yearsInBusiness} ({workshop.yearsInBusiness} years)</p>
            </div>
          </div>

          {/* Features */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8">Features & Services</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: '🚗', label: 'Pickup & Drop', available: workshop.pickupDrop },
                { icon: '✅', label: 'Warranty', available: workshop.warranty },
                { icon: '🔧', label: 'Genuine Parts', available: workshop.genuineParts },
                { icon: '🛡️', label: 'Insurance Accepted', available: workshop.insuranceAccepted },
              ].map((feature, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl border p-4 text-center transition ${
                    feature.available
                      ? 'bg-green-500/10 border-green-400 hover:border-green-300'
                      : 'bg-white/5 border-white/10 opacity-50'
                  }`}
                >
                  <div className="text-4xl mb-2">{feature.icon}</div>
                  <p className={feature.available ? 'text-green-400 font-semibold' : 'text-white/60'}>
                    {feature.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Gallery */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8">Workshop Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {gallery.map((image, idx) => (
                <div
                  key={idx}
                  className="relative h-48 rounded-xl overflow-hidden cursor-pointer group"
                >
                  <img
                    src={image}
                    alt={`Gallery ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition" />
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8">Our Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-sky-400/50 hover:-translate-y-1 transition"
                >
                  <div className="text-4xl mb-3">{service.icon}</div>
                  <h3 className="text-white font-bold mb-2">{service.name}</h3>
                  <p className="text-sky-400 font-semibold">{service.price}</p>
                  <button className="w-full mt-4 bg-white/10 hover:bg-sky-400/20 text-white font-semibold py-2 rounded-lg transition">
                    View Details
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Table */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8">Pricing</h2>
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    <th className="text-left px-6 py-4 text-white font-bold">Service</th>
                    <th className="text-left px-6 py-4 text-white font-bold">Labor</th>
                    <th className="text-left px-6 py-4 text-white font-bold">Parts</th>
                    <th className="text-left px-6 py-4 text-sky-400 font-bold">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {pricing.map((item, idx) => (
                    <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition">
                      <td className="px-6 py-4 text-white">{item.service}</td>
                      <td className="px-6 py-4 text-white/70">{item.labor}</td>
                      <td className="px-6 py-4 text-white/70">{item.parts}</td>
                      <td className="px-6 py-4 text-sky-400 font-bold">{item.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mechanics */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8">Our Expert Mechanics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mechanics.map((mechanic) => (
                <div
                  key={mechanic.id}
                  className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center hover:border-sky-400/50 transition"
                >
                  <div className="text-5xl mb-3">{mechanic.avatar}</div>
                  <h3 className="text-white font-bold mb-1">{mechanic.name}</h3>
                  <p className="text-sky-400 text-sm font-semibold mb-2">{mechanic.specialization}</p>
                  <p className="text-white/60 text-sm">{mechanic.experience} experience</p>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8">Customer Reviews</h2>
            <div className="space-y-6">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-sky-400/50 transition"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{review.avatar}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-white font-bold">{review.name}</h3>
                        <span className="text-white/60 text-sm">{review.date}</span>
                      </div>
                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < review.rating ? 'text-yellow-400' : 'text-white/30'}>
                            ⭐
                          </span>
                        ))}
                      </div>
                      <p className="text-white/80">{review.comment}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-sky-400/20 to-blue-600/20 border border-sky-400/30 rounded-2xl p-8 md:p-12 text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Service Your Vehicle?</h2>
            <p className="text-white/80 mb-8 text-lg">Book a service appointment with our expert mechanics today</p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-sky-400 to-blue-600 hover:from-sky-500 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-xl transition transform hover:scale-105">
                📅 Book Now
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white font-bold py-4 px-8 rounded-xl transition border border-white/20">
                📞 Call +91 98765 43210
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white/60">
          <p>&copy; 2026 Velciti. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
