import React, { useState } from 'react'
import { FiCopy, FiCheck } from 'react-icons/fi'
import MobileBottomNav from '../components/Layout/MobileBottomNav'

export default function Affiliate() {
  const [copied, setCopied] = useState(false)
  const affiliateLink = 'https://crypgo.com/ref/0x1234...5678'

  const handleCopy = () => {
    navigator.clipboard.writeText(affiliateLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <main className="min-h-screen bg-[#080814] text-white pt-32 pb-28 md:pb-20">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Affiliate Program</h1>
            <p className="text-white/60 text-lg">Earn rewards by referring users to crypgo</p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {/* Referral Link Card */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8">
              <h2 className="text-2xl font-bold mb-4">Your Referral Link</h2>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 flex items-center">
                  <span className="text-white/80 font-mono text-sm truncate">{affiliateLink}</span>
                </div>
                <button
                  onClick={handleCopy}
                  className="px-6 py-3 bg-primary hover:bg-primary/80 rounded-lg font-medium flex items-center justify-center gap-2 transition"
                >
                  {copied ? (
                    <>
                      <FiCheck className="w-5 h-5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <FiCopy className="w-5 h-5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                <div className="text-white/60 text-sm mb-2">Total Referrals</div>
                <div className="text-3xl font-bold text-white mb-1">127</div>
                <div className="text-primary text-sm">+12 this month</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                <div className="text-white/60 text-sm mb-2">Total Earnings</div>
                <div className="text-3xl font-bold text-primary mb-1">$2,450</div>
                <div className="text-white/60 text-sm">Available: $1,200</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                <div className="text-white/60 text-sm mb-2">Commission Rate</div>
                <div className="text-3xl font-bold text-white mb-1">5%</div>
                <div className="text-white/60 text-sm">Per transaction</div>
              </div>
            </div>

            {/* How It Works */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8">
              <h2 className="text-2xl font-bold mb-6">How It Works</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">1</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Share Your Link</h3>
                  <p className="text-white/60 text-sm">Copy and share your unique referral link with friends</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">2</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">They Trade</h3>
                  <p className="text-white/60 text-sm">When they use your link and make swaps, you earn</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">3</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Get Rewards</h3>
                  <p className="text-white/60 text-sm">Earn 5% commission on all their transaction volume</p>
                </div>
              </div>
            </div>

            {/* Recent Referrals */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8">
              <h2 className="text-2xl font-bold mb-6">Recent Referrals</h2>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((item) => (
                  <div key={item} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">
                          {String.fromCharCode(65 + (item - 1))}
                        </span>
                      </div>
                      <div>
                        <div className="text-white font-medium">0x{Math.random().toString(16).substring(2, 10)}...</div>
                        <div className="text-white/60 text-sm">2 days ago</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-primary font-semibold">
                        ${(Math.random() * 500).toFixed(2)}
                      </div>
                      <div className="text-white/60 text-sm">Earned</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <MobileBottomNav />
    </>
  )
}

