import React, { useState } from 'react'
import { useDynamicContext } from "@dynamic-labs/sdk-react-core"
import { IoWallet } from "react-icons/io5"
import { FiSettings, FiUser, FiCopy, FiCheck } from "react-icons/fi"
import { MdOutlineExitToApp } from "react-icons/md"
import MobileBottomNav from '../components/Layout/MobileBottomNav'

export default function Profile() {
  const { primaryWallet, setShowAuthFlow, handleLogOut } = useDynamicContext()
  const [copied, setCopied] = useState(false)
  const isWalletConnected = Boolean(primaryWallet)
  const walletAddress = primaryWallet?.address || ''

  const handleCopy = () => {
    if (walletAddress) {
      navigator.clipboard.writeText(walletAddress)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <>
      <main className="min-h-screen bg-[#080814] text-white pt-32 pb-28 md:pb-20">
        <div className="container px-4 max-w-4xl mx-auto pb-24 md:pb-0">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Profile</h1>
            <p className="text-white/60 text-lg">Manage your account and settings</p>
          </div>

          {!isWalletConnected ? (
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-8 md:p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6">
                <FiUser className="w-10 h-10 text-white/60" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Connect Your Wallet</h2>
              <p className="text-white/60 mb-8">Connect your wallet to view your profile and transaction history</p>
              <button
                onClick={() => setShowAuthFlow(true)}
                className="px-8 py-3 bg-primary hover:bg-primary/80 rounded-lg font-semibold flex items-center gap-2 mx-auto transition"
              >
                <IoWallet className="w-5 h-5" />
                Connect Wallet
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8">
                <h2 className="text-2xl font-bold mb-6">Wallet Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-white/60 text-sm mb-2 block">Wallet Address</label>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3">
                        <span className="text-white font-mono text-sm break-all">
                          {walletAddress}
                        </span>
                      </div>
                      <button
                        onClick={handleCopy}
                        className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition"
                      >
                        {copied ? (
                          <FiCheck className="w-5 h-5 text-primary" />
                        ) : (
                          <FiCopy className="w-5 h-5 text-white/60" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                      <div className="text-white/60 text-sm mb-1">Network</div>
                      <div className="text-white font-semibold">Ethereum</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                      <div className="text-white/60 text-sm mb-1">Balance</div>
                      <div className="text-white font-semibold">0.00 ETH</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                  <div className="text-white/60 text-sm mb-2">Total Swaps</div>
                  <div className="text-3xl font-bold text-white">24</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                  <div className="text-white/60 text-sm mb-2">Total Volume</div>
                  <div className="text-3xl font-bold text-primary">$12,450</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                  <div className="text-white/60 text-sm mb-2">Rewards Earned</div>
                  <div className="text-3xl font-bold text-white">$245</div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8">
                <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
                <div className="space-y-4">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                          <span className="text-sm font-semibold text-primary">S</span>
                        </div>
                        <div>
                          <div className="text-white font-medium">Swap Completed</div>
                          <div className="text-white/60 text-sm">2 hours ago</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-primary font-semibold">+$125.50</div>
                        <div className="text-white/60 text-sm">0.5 ETH → 1,250 USDT</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8">
                <h2 className="text-2xl font-bold mb-6">Account Actions</h2>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition">
                    <div className="flex items-center gap-3">
                      <FiSettings className="w-5 h-5 text-white/60" />
                      <span className="text-white font-medium">Settings</span>
                    </div>
                    <span className="text-white/40">→</span>
                  </button>
                  <button
                    onClick={handleLogOut}
                    className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-red-500/20 border border-white/10 rounded-lg transition"
                  >
                    <div className="flex items-center gap-3">
                      <MdOutlineExitToApp className="w-5 h-5 text-red-400" />
                      <span className="text-red-400 font-medium">Disconnect Wallet</span>
                    </div>
                    <span className="text-white/40">→</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <MobileBottomNav />
    </>
  )
}
