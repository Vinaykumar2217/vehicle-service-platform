"use client"
import React, { useState } from 'react'

type Coupon = { code: string; desc: string; expiry: string }

const initialCoupons: Coupon[] = [
  { code: 'BLR50', desc: '₹50 off on next service', expiry: '2026-09-30' },
  { code: 'ACFREE', desc: 'Free AC checkup (min bill ₹1000)', expiry: '2026-12-31' },
]

export default function Rewards(): React.ReactElement {
  const [points, setPoints] = useState(1250)
  const [level] = useState('Gold')
  const [nextReward] = useState(1500)
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons)
  const [redeemed, setRedeemed] = useState<string | null>(null)

  const progress = Math.min(100, Math.round((points / nextReward) * 100))

  const redeemCoupon = (code: string) => {
    if (redeemed === code) return
    setRedeemed(code)
    // simulate points deduction for redeem
    setPoints(p => Math.max(0, p - 50))
    setCoupons(coupons.filter(c => c.code !== code))
  }

  const referralCode = 'ACH-REF-2026'

  return (
    <section id="rewards" className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/8 bg-black/50 p-6 backdrop-blur-lg shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-400">Total Points</div>
              <div className="mt-2 text-3xl font-bold text-white">{points}</div>
              <div className="text-sm text-gray-400">Membership: <span className="font-semibold text-white">{level}</span></div>
            </div>
            <div className="rounded-full bg-sky-400/10 px-3 py-2 text-sm font-medium text-sky-200">{level}</div>
          </div>

          <div className="mt-6">
            <div className="text-sm text-gray-300">Rewards Progress</div>
            <div className="mt-2 w-full rounded-full bg-white/6 h-4 overflow-hidden">
              <div className="h-4 bg-gradient-to-r from-sky-400 to-blue-600 transition-all duration-1000" style={{ width: `${progress}%` }} />
            </div>
            <div className="mt-2 text-sm text-gray-400">{points} / {nextReward} points • {progress}%</div>
          </div>

          <div className="mt-6 space-y-2">
            <button className="w-full rounded-full bg-white px-4 py-2 font-semibold text-black">Redeem Points</button>
            <button className="w-full rounded-full border border-white/10 px-4 py-2 text-white">View Benefits</button>
          </div>
        </div>

        <div className="rounded-2xl border border-white/8 bg-black/40 p-6 backdrop-blur-xl shadow-lg">
          <h4 className="text-lg font-semibold text-white">Redeem Coupons</h4>
          <p className="text-sm text-gray-400 mt-2">Use available coupons or redeem for free services.</p>

          <ul className="mt-4 space-y-3">
            {coupons.length === 0 && <li className="text-sm text-gray-400">No coupons available</li>}
            {coupons.map(c => (
              <li key={c.code} className="flex items-center justify-between rounded-xl border border-white/6 bg-black/30 px-4 py-3">
                <div>
                  <div className="font-semibold text-white">{c.code}</div>
                  <div className="text-xs text-gray-400">{c.desc}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-xs text-gray-500">{c.expiry}</div>
                  <button onClick={() => redeemCoupon(c.code)} className="rounded-full bg-sky-400 px-3 py-1 text-sm font-semibold text-slate-950">Redeem</button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-lg border border-white/6 bg-black/20 p-4 text-sm text-gray-300">
            <div className="font-medium text-white">Free Car Wash</div>
            <div className="text-xs mt-1 text-gray-400">Earn a complimentary car wash after {nextReward} points.</div>
            <div className="mt-3"><button className="rounded-full bg-white px-3 py-2 text-sm font-semibold text-black">Claim Offer</button></div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/8 bg-black/40 p-6 backdrop-blur-xl shadow-lg">
          <h4 className="text-lg font-semibold text-white">Referral Rewards</h4>
          <p className="text-sm text-gray-400 mt-2">Share your referral code and earn points when friends book a service.</p>
          <div className="mt-4 flex items-center gap-3">
            <div className="rounded-lg bg-white/6 px-3 py-2 text-sm font-mono text-white">{referralCode}</div>
            <button onClick={() => navigator.clipboard?.writeText(referralCode)} className="rounded-full bg-sky-400 px-3 py-2 text-sm font-semibold text-slate-950">Copy</button>
          </div>

          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-white/6 bg-black/30 p-4">
              <div className="text-sm text-gray-300">Discount Offers</div>
              <div className="mt-2 font-semibold text-white">Up to 20% off on select services</div>
            </div>

            <div className="rounded-xl border border-white/6 bg-black/30 p-4">
              <div className="text-sm text-gray-300">Invite Friends</div>
              <div className="mt-2 text-white">Earn 200 points per successful referral</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
