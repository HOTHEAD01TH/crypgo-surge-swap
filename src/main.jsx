// src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Landing from "./pages/landing";
import Swap from "./pages/swap";
import Leaderboard from "./pages/leaderboard";
import Affiliate from "./pages/affiliate";
import Profile from "./pages/profile";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Landing />} />
          <Route path="swap" element={<Swap />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="affiliate" element={<Affiliate />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
