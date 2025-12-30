import React, { useCallback } from "react";
import { Link } from "react-router-dom";
import { useDynamicContext } from "@dynamic-labs/sdk-react-core";
import { FiBell, FiSettings, FiUser, FiMoreHorizontal } from "react-icons/fi";
import { IoWallet } from "react-icons/io5";
import { MdOutlineExitToApp, MdOutlineLeaderboard } from "react-icons/md";
import { AiOutlineSwap } from "react-icons/ai";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import logo from "../assets/logo.png";

const NAV_ITEMS = [
  { key: "swap", label: "Swap", path: "/swap" },
  { key: "leaderboard", label: "Leaderboard", path: "/leaderboard" },
  { key: "affiliate", label: "Affiliate", path: "/affiliate" },
  { key: "profile", label: "Profile", path: "/profile" },
  { key: "more", label: "More", path: "/more" }
];

const MOBILE_ITEMS = [
  { key: "swap", label: "Swap", path: "/swap", icon: AiOutlineSwap },
  { key: "leaderboard", label: "Leaderboard", path: "/leaderboard", icon: MdOutlineLeaderboard },
  { key: "affiliate", label: "Affiliate", path: "/affiliate", icon: RiMoneyDollarCircleLine },
  { key: "profile", label: "Profile", path: "/profile", icon: FiUser },
  { key: "more", label: "More", path: "/more", icon: FiMoreHorizontal }
];

export default function SecondaryPageLayout({ page, title, description, children }) {
  const { primaryWallet, setShowAuthFlow } = useDynamicContext();

  const handleConnectWallet = useCallback(() => {
    setShowAuthFlow(true);
  }, [setShowAuthFlow]);

  const handleDisconnectWallet = useCallback(() => {
    primaryWallet?.connector?.disconnect?.();
  }, [primaryWallet]);

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-900 pb-24 md:pb-0">
      <header className="w-full py-0">
        <div className="container mx-auto px-6 lg:px-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <img
              src={logo}
              alt="crypgo"
              className="object-contain"
              style={{ width: "clamp(80px, 15vw, 120px)", height: "clamp(80px, 15vw, 120px)" }}
            />
            <nav className="hidden md:flex items-center gap-8">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.key}
                  to={item.path}
                  className={
                    page === item.key
                      ? "text-[#1d56ff] text-lg font-semibold"
                      : "text-lg text-slate-700 font-medium hover:text-slate-900"
                  }
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button
              aria-label="notifications"
              className="hidden lg:inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/60 border border-slate-100 shadow-sm text-slate-700"
            >
              <FiBell className="w-5 h-5" />
            </button>

            <button
              aria-label="settings"
              className="hidden lg:inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/60 border border-slate-100 shadow-sm text-slate-700"
            >
              <FiSettings className="w-5 h-5" />
            </button>

            <button className="hidden md:inline-flex items-center gap-3 px-4 py-2 rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm text-base font-medium">
              <MdOutlineExitToApp className="w-4 h-4" />
              Log in to Profile
            </button>

            <div className="hidden md:inline-flex">
              <button
                onClick={primaryWallet ? handleDisconnectWallet : handleConnectWallet}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1d3df2] text-white shadow-md text-base font-semibold transition-colors hover:bg-[#1d56ff]"
              >
                <IoWallet className="w-4 h-4" />
                <span>{primaryWallet ? "Disconnect" : "Connect Wallet"}</span>
              </button>
            </div>

            <div className="md:hidden w-10">
              <button
                onClick={primaryWallet ? handleDisconnectWallet : handleConnectWallet}
                className="w-10 h-10 rounded-full bg-[#2342ff] text-white shadow-md flex items-center justify-center transition-colors hover:bg-[#1d56ff]"
                aria-label={primaryWallet ? "Disconnect wallet" : "Connect wallet"}
              >
                <IoWallet className="w-4 h-4" aria-hidden="true" />
                <span className="sr-only">{primaryWallet ? "Disconnect" : "Connect"}</span>
              </button>
            </div>

            <button className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/60 border border-slate-100 shadow-sm text-slate-700">
              <FiSettings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 lg:px-20 pt-8 pb-16 md:pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden" style={{ boxShadow: "0 18px 40px rgba(2,6,23,0.08)" }}>
            <div className="px-6 py-6 border-b border-slate-100">
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900">{title}</h1>
              {description && <p className="mt-2 text-sm md:text-base text-slate-500">{description}</p>}
            </div>
            <div className="p-6 bg-[#fbfcfe]">{children}</div>
          </div>
        </div>
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-sm shadow-[0_-10px_30px_rgba(15,23,42,0.08)]">
        <div className="flex items-center justify-between px-4 py-3 text-[11px] font-medium text-slate-500">
          {MOBILE_ITEMS.map(({ key, label, path,}) => (
            <Link
              key={key}
              to={path}
              className={`flex flex-col items-center gap-1 flex-1 ${page === key ? "text-[#1d56ff]" : ""}`}
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
