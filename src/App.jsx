// src/App.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import { DynamicContextProvider } from "@dynamic-labs/sdk-react-core";
import { BitcoinWalletConnectors } from "@dynamic-labs/bitcoin";
import { EthereumWalletConnectors } from "@dynamic-labs/ethereum";
import { SolanaWalletConnectors } from "@dynamic-labs/solana";
import { ThemeProvider } from "next-themes";
import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Aoscompo from "./utils/aos";
import { DM_Sans } from "./font/google";

const font = DM_Sans({ subsets: ['latin'] });

export default function App() {
  return (
    <DynamicContextProvider
      settings={{
        environmentId: "0ad21992-2cad-4e87-b180-24200f3a65f3",
        walletConnectors: [BitcoinWalletConnectors, EthereumWalletConnectors, SolanaWalletConnectors]
      }}
    >
      <ThemeProvider
        attribute="class"
        enableSystem={true}
        defaultTheme="system"
      >
        <div className={`min-h-screen flex flex-col bg-[#080814] text-white overflow-x-hidden ${font.className}`}>
          <Aoscompo>
            <Header />
            <Outlet />
            <Footer />
          </Aoscompo>
          <ScrollToTop />
        </div>
      </ThemeProvider>
    </DynamicContextProvider>
  );
}
