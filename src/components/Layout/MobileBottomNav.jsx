import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AiOutlineSwap } from "react-icons/ai";
import { MdOutlineLeaderboard } from "react-icons/md";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { FiUser, FiSettings } from "react-icons/fi";

const NAV_ITEMS = [
  { key: "swap", label: "Swap", path: "/swap", icon: AiOutlineSwap },
  { key: "leaderboard", label: "Leaderboard", path: "/leaderboard", icon: MdOutlineLeaderboard },
  { key: "affiliate", label: "Affiliate", path: "/affiliate", icon: RiMoneyDollarCircleLine },
  { key: "profile", label: "Profile", path: "/profile", icon: FiUser }
];

export default function MobileBottomNav({ onOpenSettings }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSettingsClick = () => {
    if (typeof onOpenSettings === "function") {
      onOpenSettings();
    } else {
      navigate("/swap", { state: { openSettings: true } });
    }
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-[#080814]/95 backdrop-blur-sm shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
      <div className="flex items-center justify-between px-2 py-3 text-[10px] sm:text-[11px] font-medium text-white/60">
        {NAV_ITEMS.map(({ key, label, path, icon: Icon }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={key}
              to={path}
              className={`flex flex-col items-center gap-1 flex-1 transition ${
                isActive ? "text-primary" : "text-white/60"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={handleSettingsClick}
          className="flex flex-col items-center gap-1 flex-1 text-white/60 transition hover:text-primary"
        >
          <FiSettings className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </div>
    </nav>
  );
}
