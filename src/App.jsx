// src/App.jsx
import React, { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { DynamicContextProvider } from "@dynamic-labs/sdk-react-core";
import { BitcoinWalletConnectors } from "@dynamic-labs/bitcoin";
import { EthereumWalletConnectors } from "@dynamic-labs/ethereum";
import { SolanaWalletConnectors } from "@dynamic-labs/solana";
import { ThemeProvider } from "next-themes";
import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";
import RouteTransitionLoader from "./components/Common/RouteTransitionLoader";
import ScrollToTop from "./components/ScrollToTop";
import Aoscompo from "./utils/aos";
import { DM_Sans } from "./font/google";

const font = DM_Sans({ subsets: ['latin'] });

const HOME_PATH = "/";
const SWAP_PATH = "/swap";
const TRANSITION_DURATION = 1800;

function shouldShowLoader(previousPath, nextPath) {
  return (
    (previousPath === HOME_PATH && nextPath === SWAP_PATH) ||
    (previousPath === SWAP_PATH && nextPath === HOME_PATH)
  );
}

export default function App() {
  const location = useLocation();
  const [showLoader, setShowLoader] = useState(false);
  const previousPathRef = useRef(location.pathname);
  const loaderTimeoutRef = useRef(null);
  const transitionActiveRef = useRef(false);

  useEffect(() => {
    const previousPath = previousPathRef.current;
    const nextPath = location.pathname;

    const shouldTrigger = shouldShowLoader(previousPath, nextPath);
    if (previousPath !== nextPath && shouldTrigger) {
      transitionActiveRef.current = true;
      setShowLoader(true);
      if (loaderTimeoutRef.current) {
        clearTimeout(loaderTimeoutRef.current);
      }
      loaderTimeoutRef.current = setTimeout(() => {
        setShowLoader(false);
        loaderTimeoutRef.current = null;
        transitionActiveRef.current = false;
      }, TRANSITION_DURATION);
    } else {
      transitionActiveRef.current = false;
    }

    previousPathRef.current = nextPath;
  }, [location.pathname]);

  useEffect(() => {
    return () => {
      if (loaderTimeoutRef.current) {
        clearTimeout(loaderTimeoutRef.current);
      }
    };
  }, []);

  const handleLoaderFinish = () => {
    if (loaderTimeoutRef.current) {
      clearTimeout(loaderTimeoutRef.current);
    }
    setShowLoader(false);
    loaderTimeoutRef.current = null;
    transitionActiveRef.current = false;
  };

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
        <div className={`min-h-screen flex flex-col bg-[#080814] text-white overflow-x-hidden relative ${font.className}`}>
          <RouteTransitionLoader videoSrc="/loader1.webm" visible={showLoader} onFinish={handleLoaderFinish} />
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
