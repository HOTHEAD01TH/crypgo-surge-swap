import React from 'react'
import MobileBottomNav from '../components/Layout/MobileBottomNav'

export default function Leaderboard() {
  return (
    <>
      <main className="min-h-screen bg-[#080814] text-white pt-32 pb-28 md:pb-20">
        <div className="container px-4 pb-24 md:pb-0">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Leaderboard</h1>
            <p className="text-white/60 text-lg">Top traders and their performance</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Top Traders</h2>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-primary/20 text-primary rounded-lg border border-primary/30 text-sm font-medium">
                    All Time
                  </button>
                  <button className="px-4 py-2 bg-white/5 text-white/60 rounded-lg border border-white/10 text-sm font-medium hover:bg-white/10">
                    Weekly
                  </button>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/5 border-b border-white/10">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Rank</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Address</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Volume</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Swaps</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Rewards</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((rank) => (
                    <tr key={rank} className="border-b border-white/5 hover:bg-white/5 transition">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className={`text-lg font-bold ${rank <= 3 ? 'text-primary' : 'text-white/60'}`}>
                            #{rank}
                          </span>
                          {rank === 1 && <span className="text-2xl">🥇</span>}
                          {rank === 2 && <span className="text-2xl">🥈</span>}
                          {rank === 3 && <span className="text-2xl">🥉</span>}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                            <span className="text-xs font-semibold text-primary">
                              {String.fromCharCode(65 + (rank - 1))}
                            </span>
                          </div>
                          <span className="text-white/80 font-mono text-sm">
                            0x{Math.random().toString(16).substring(2, 10)}...{Math.random().toString(16).substring(2, 6)}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-white/80">
                        ${(Math.random() * 1000000).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                      </td>
                      <td className="px-6 py-4 text-white/80">
                        {Math.floor(Math.random() * 500) + 50}
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-primary font-semibold">
                          ${(Math.random() * 10000).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <div className="text-white/60 text-sm mb-2">Total Volume</div>
              <div className="text-3xl font-bold text-white">$12.5M</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <div className="text-white/60 text-sm mb-2">Active Traders</div>
              <div className="text-3xl font-bold text-white">1,234</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <div className="text-white/60 text-sm mb-2">Total Rewards</div>
              <div className="text-3xl font-bold text-primary">$250K</div>
            </div>
          </div>
        </div>
      </main>
      <MobileBottomNav />
    </>
  )
}
