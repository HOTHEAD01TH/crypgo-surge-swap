// src/pages/Swap.jsx
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiSettings,
  FiFileText,
  FiBell,
  FiChevronLeft,
  FiChevronDown,
  FiSearch,
  FiUser,
  FiMoreHorizontal,
  FiX
} from "react-icons/fi";
import {
  MdOutlineCompareArrows,
  MdOutlineLocalGasStation,
  MdOutlineExitToApp,
  MdOutlineLeaderboard
} from "react-icons/md";
import { AiOutlineSwap } from "react-icons/ai";
import { IoWallet } from "react-icons/io5";
import { RiMoneyDollarCircleLine } from "react-icons/ri";

import { useDynamicContext } from "@dynamic-labs/sdk-react-core";
import bitcoinIcon from "../assets/coins/bitcoin.svg";
import bnbIcon from "../assets/coins/bnb.svg";
import chainlinkIcon from "../assets/coins/chainlink.svg";
import daiIcon from "../assets/coins/dai.svg";
import cosmosIcon from "../assets/coins/cosmos.svg";
import dogecoinIcon from "../assets/coins/dogecoin.svg";
import ethereumIcon from "../assets/coins/ethereum.svg";
import polygonIcon from "../assets/coins/polygon.svg";
import shibaIcon from "../assets/coins/shiba.svg";
import solanaIcon from "../assets/coins/solanaa.svg";
import tetherIcon from "../assets/coins/tether.svg";
import tronIcon from "../assets/coins/tronn.svg";
import usdIcon from "../assets/coins/usd.svg";
import xrpIcon from "../assets/coins/xrp.svg";
import moneroIcon from "../assets/coins/monero.svg";
import raydiumIcon from "../assets/coins/raydium-ray.svg";
import suiIcon from "../assets/coins/sui-sui.svg";
import tetherGoldIcon from "../assets/coins/tether-gold-xaut.svg";
import tonIcon from "../assets/coins/toncoin-ton.svg";
import uniswapIcon from "../assets/coins/uniswap-uni.svg";
import polkadotIcon from "../assets/coins/polkadot-dot.svg";
import osmosisIcon from "../assets/coins/osmosis-osmo.svg";
import heliumIcon from "../assets/coins/helium-hnt.svg";
import fantomIcon from "../assets/coins/fantom-ftm.svg";
import cardanoIcon from "../assets/coins/cardano.svg";
import bitcoinCashIcon from "../assets/coins/bitcoin-cash.svg";
import avalancheIcon from "../assets/coins/avalanche-avax.svg";
import arbitrumIcon from "../assets/coins/arbitrum-arb.svg";
import akashIcon from "../assets/coins/akash.svg"
import auroraIcon from "../assets/coins/aurora.svg"
import baseIcon from "../assets/coins/base.svg"
import berachainIcon from "../assets/coins/berachain.svg"
import bitsongIcon from "../assets/coins/bitsong.svg"
import blastIcon from "../assets/coins/blast.svg"
import bobaIcon from "../assets/coins/boba.svg"
import chihuahuaIcon from "../assets/coins/chihuahua.svg"
import comdexIcon from "../assets/coins/comdex.svg"
import cronosIcon from "../assets/coins/cronos.svg"
import cryptoorgIcon from "../assets/coins/cryptoorg.svg"
import dydxIcon from "../assets/coins/dydx.svg"
import injectiveIcon from "../assets/coins/injective.svg"
import junoIcon from "../assets/coins/juno.svg"
import kiIcon from "../assets/coins/ki.svg"
import kujiraIcon from "../assets/coins/kujira.svg"
import lineaIcon from "../assets/coins/lineaa.svg"
import litecoinIcon from "../assets/coins/litecoin.svg"
import lumanetworkIcon from "../assets/coins/lumanetwork.svg"
import mayachainIcon from "../assets/coins/mayachain.svg"
import metisIcon from "../assets/coins/metis.svg"
import modeIcon from "../assets/coins/mode.svg"
import moonbeamIcon from "../assets/coins/moonbeam.svg"
import moonriverIcon from "../assets/coins/moonriver.svg"
import neutronIcon from "../assets/coins/neutron.svg"
import nobleIcon from "../assets/coins/noble.svg"
import okxchainIcon from "../assets/coins/okxchain.svg"
import optimismIcon from "../assets/coins/optimismm.svg"
import persistenceIcon from "../assets/coins/persistence.svg"
import regennetworkIcon from "../assets/coins/regennetwork.svg"
import secretIcon from "../assets/coins/secret.svg"
import sentinalIcon from "../assets/coins/sentinal.svg"
import sonicIcon from "../assets/coins/sonic.svg"
import stargazeIcon from "../assets/coins/stargaze.svg"
import strideIcon from "../assets/coins/stride.svg"
import starknetIcon from "../assets/coins/starknet.svg"
import taikoIcon from "../assets/coins/taiko.svg"
import terraIcon from "../assets/coins/terra2.0.svg"
import thorchainIcon from "../assets/coins/thorchainn.svg"
import unichainIcon from "../assets/coins/unichain.svg"
import xlayerIcon from "../assets/coins/xlayer.svg"
import xrplIcon from "../assets/coins/xrpl.svg"
import zoraIcon from "../assets/coins/zora.svg"
import { formatEther } from "viem";

const PRICE_CACHE_KEY = "swap:tokenPrices";

const TOKEN_OPTIONS = [
  { symbol: "BTC", name: "Bitcoin", chain: "Bitcoin", icon: bitcoinIcon, coingeckoId: "bitcoin" },
  { symbol: "ETH", name: "Ethereum", chain: "Ethereum", icon: ethereumIcon, coingeckoId: "ethereum" },
  { symbol: "USDT", name: "Tether USD", chain: "Ethereum", icon: tetherIcon, coingeckoId: "tether" },
  { symbol: "SOL", name: "Solana", chain: "Solana", icon: solanaIcon, coingeckoId: "solana" },
  { symbol: "USDT", name: "Tether USD", chain: "Solana", icon: tetherIcon, coingeckoId: "tether" },
  { symbol: "XMR", name: "Monero", chain: "Monero", icon: moneroIcon, coingeckoId: "monero" },
  { symbol: "TRX", name: "Tron", chain: "Tron", icon: tronIcon, coingeckoId: "tron" },
  { symbol: "USDT", name: "Tether USD", chain: "Tron", icon: tetherIcon, coingeckoId: "tether" },
  { symbol: "USDC", name: "USD Coin", chain: "Ethereum", icon: usdIcon, coingeckoId: "usd-coin" },
  { symbol: "BNB", name: "BNB", chain: "BNB Chain", icon: bnbIcon, coingeckoId: "binancecoin" },
  { symbol: "USDT", name: "Tether USD", chain: "BNB Chain", icon: tetherIcon, coingeckoId: "tether" },
  { symbol: "LINK", name: "Chainlink", chain: "Ethereum", icon: chainlinkIcon, coingeckoId: "chainlink" },
  { symbol: "DAI", name: "Dai", chain: "Ethereum", icon: daiIcon, coingeckoId: "dai" },
  { symbol: "ATOM", name: "Cosmos", chain: "Cosmos", icon: cosmosIcon, coingeckoId: "cosmos" },
  { symbol: "DOGE", name: "Dogecoin", chain: "Dogecoin", icon: dogecoinIcon, coingeckoId: "dogecoin" },
  { symbol: "MATIC", name: "Polygon", chain: "Polygon", icon: polygonIcon, coingeckoId: "matic-network" },
  { symbol: "USDT", name: "Tether USD", chain: "Polygon", icon: tetherIcon, coingeckoId: "tether" },
  { symbol: "SHIB", name: "Shiba Inu", chain: "Ethereum", icon: shibaIcon, coingeckoId: "shiba-inu" },
  { symbol: "XRP", name: "XRP", chain: "XRP Ledger", icon: xrpIcon, coingeckoId: "ripple" },
  { symbol: "RAY", name: "Raydium", chain: "Ethereum", icon: raydiumIcon, coingeckoId: "raydium" },
  { symbol: "SUI", name: "SUI", chain: "Ethereum", icon: suiIcon, coingeckoId: "sui-data" },
  { symbol: "USDE", name: "Tether Gold", chain: "Ethereum", icon: tetherGoldIcon, coingeckoId: "tether-gold" },
  { symbol: "TON", name: "TON", chain: "Ethereum", icon: tonIcon, coingeckoId: "toncoin" },
  { symbol: "UNI", name: "Uniswap", chain: "Ethereum", icon: uniswapIcon, coingeckoId: "uniswap" },
  { symbol: "DOT", name: "Polkadot", chain: "Polkadot", icon: polkadotIcon, coingeckoId: "polkadot" },
  { symbol: "OSMO", name: "Osmosis", chain: "Osmosis", icon: osmosisIcon, coingeckoId: "osmosis" },
  { symbol: "HNT", name: "Helium", chain: "Helium", icon: heliumIcon, coingeckoId: "helium" },
  { symbol: "FTM", name: "Fantom", chain: "Fantom", icon: fantomIcon, coingeckoId: "fantom" },
  { symbol: "ADA", name: "Cardano", chain: "Cardano", icon: cardanoIcon, coingeckoId: "cardano" },
  { symbol: "BCH", name: "Bitcoin Cash", chain: "Bitcoin Cash", icon: bitcoinCashIcon, coingeckoId: "bitcoin-cash" },
  { symbol: "AVAX", name: "Avalanche", chain: "Avalanche", icon: avalancheIcon, coingeckoId: "avalanche-avax" },
  { symbol: "USDT", name: "Tether USD", chain: "Avalanche", icon: tetherIcon, coingeckoId: "tether" },
  { symbol: "ARB", name: "Arbitrum", chain: "Arbitrum", icon: arbitrumIcon, coingeckoId: "arbitrum" },
  { symbol: "USDT", name: "Tether USD", chain: "Arbitrum", icon: tetherIcon, coingeckoId: "tether" },
  { symbol: "AKASH", name: "Akash", chain: "Akash", icon: akashIcon, coingeckoId: "akash" },
  { symbol: "AURORA", name: "Aurora", chain: "Aurora", icon: auroraIcon, coingeckoId: "aurora" },
  { symbol: "BASE", name: "Base", chain: "Base", icon: baseIcon, coingeckoId: "base" },
  { symbol: "USDT", name: "Tether USD", chain: "Base", icon: tetherIcon, coingeckoId: "tether" },
  { symbol: "BERACHAIN", name: "Berachain", chain: "Berachain", icon: berachainIcon, coingeckoId: "berachain" },
  { symbol: "BITSONG", name: "BitSong", chain: "BitSong", icon: bitsongIcon, coingeckoId: "bitsong" },
  { symbol: "BLAST", name: "Blast", chain: "Blast", icon: blastIcon, coingeckoId: "blast" },
  { symbol: "BOBA", name: "Boba", chain: "Boba", icon: bobaIcon, coingeckoId: "boba" },
  { symbol: "CHIHUAHUA", name: "Chihuahua", chain: "Chihuahua", icon: chihuahuaIcon, coingeckoId: "chihuahua" },
  { symbol: "COMDEX", name: "Comdex", chain: "Comdex", icon: comdexIcon, coingeckoId: "comdex" },
  { symbol: "CRONOS", name: "Cronos", chain: "Cronos", icon: cronosIcon, coingeckoId: "cronos" },
  { symbol: "CRYPTOORG", name: "CryptoOrg", chain: "CryptoOrg", icon: cryptoorgIcon, coingeckoId: "cryptoorg" },
  { symbol: "DYDX", name: "Dydx", chain: "Dydx", icon: dydxIcon, coingeckoId: "dydx" },
  { symbol: "INJECTIVE", name: "Injective", chain: "Injective", icon: injectiveIcon, coingeckoId: "injective" },
  { symbol: "JUNO", name: "Juno", chain: "Juno", icon: junoIcon, coingeckoId: "juno" },
  { symbol: "KI", name: "Ki", chain: "Ki", icon: kiIcon, coingeckoId: "ki" },
  { symbol: "KUJIRA", name: "Kujira", chain: "Kujira", icon: kujiraIcon, coingeckoId: "kujira" },
  { symbol: "LINEA", name: "Linea", chain: "Linea", icon: lineaIcon, coingeckoId: "linea" },
  { symbol: "LITECOIN", name: "Litecoin", chain: "Litecoin", icon: litecoinIcon, coingeckoId: "litecoin" },
  { symbol: "LUMANETWORK", name: "Lumanetwork", chain: "Lumanetwork", icon: lumanetworkIcon, coingeckoId: "lumanetwork" },
  { symbol: "MAYACHAIN", name: "Mayachain", chain: "Mayachain", icon: mayachainIcon, coingeckoId: "mayachain" },
  { symbol: "METIS", name: "Metis", chain: "Metis", icon: metisIcon, coingeckoId: "metis" },
  { symbol: "MODE", name: "Mode", chain: "Mode", icon: modeIcon, coingeckoId: "mode" },
  { symbol: "MOONBEAM", name: "Moonbeam", chain: "Moonbeam", icon: moonbeamIcon, coingeckoId: "moonbeam" },
  { symbol: "MOONRIVER", name: "Moonriver", chain: "Moonriver", icon: moonriverIcon, coingeckoId: "moonriver" },
  { symbol: "NEUTRON", name: "Neutron", chain: "Neutron", icon: neutronIcon, coingeckoId: "neutron" },
  { symbol: "NOBLE", name: "Noble", chain: "Noble", icon: nobleIcon, coingeckoId: "noble" },
  { symbol: "OKXCHAIN", name: "Okxchain", chain: "Okxchain", icon: okxchainIcon, coingeckoId: "okxchain" },
  { symbol: "OPTIMISM", name: "Optimism", chain: "Optimism", icon: optimismIcon, coingeckoId: "optimism" },
  { symbol: "USDT", name: "Tether USD", chain: "Optimism", icon: tetherIcon, coingeckoId: "tether" },
  { symbol: "PERSISTENCE", name: "Persistence", chain: "Persistence", icon: persistenceIcon, coingeckoId: "persistence" },
  { symbol: "REGENNETWORK", name: "Regennetwork", chain: "Regennetwork", icon: regennetworkIcon, coingeckoId: "regennetwork" },
  { symbol: "SECRET", name: "Secret", chain: "Secret", icon: secretIcon, coingeckoId: "secret" },
  { symbol: "SENTINAL", name: "Sentinal", chain: "Sentinal", icon: sentinalIcon, coingeckoId: "sentinal" },
  { symbol: "SONIC", name: "Sonic", chain: "Sonic", icon: sonicIcon, coingeckoId: "sonic" },
  { symbol: "STARGAZE", name: "Stargaze", chain: "Stargaze", icon: stargazeIcon, coingeckoId: "stargaze" },
  { symbol: "STRIDE", name: "Stride", chain: "Stride", icon: strideIcon, coingeckoId: "stride" },
  { symbol: "STARKNET", name: "Starknet", chain: "Starknet", icon: starknetIcon, coingeckoId: "starknet" },
  { symbol: "TAIKO", name: "Taiko", chain: "Taiko", icon: taikoIcon, coingeckoId: "taiko" },
  { symbol: "TERRA", name: "Terra", chain: "Terra", icon: terraIcon, coingeckoId: "terra" },
  { symbol: "THORCHAIN", name: "Thorchain", chain: "Thorchain", icon: thorchainIcon, coingeckoId: "thorchain" },
  { symbol: "UNICHAIN", name: "Unichain", chain: "Unichain", icon: unichainIcon, coingeckoId: "unichain" },
  { symbol: "XLAVER", name: "Xlayer", chain: "Xlayer", icon: xlayerIcon, coingeckoId: "xlayer" },
  { symbol: "XRPL", name: "Xrpl", chain: "Xrpl", icon: xrplIcon, coingeckoId: "xrpl" },
  { symbol: "ZORA", name: "Zora", chain: "Zora", icon: zoraIcon, coingeckoId: "zora" },
];

const CHAIN_ICON_MAP = TOKEN_OPTIONS.reduce((acc, token) => {
  if (token.chain && token.icon && !acc[token.chain]) {
    acc[token.chain] = token.icon;
  }
  return acc;
}, {});

function formatUsd(value) {
  if (value == null || Number.isNaN(value)) return null;
  const abs = Math.abs(value);
  const maximumFractionDigits = abs >= 1 ? 6 : 10;
  return value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits
  });
}

function formatTokenAmount(value) {
  if (value == null || Number.isNaN(value)) return null;
  const sign = value < 0 ? "-" : "";
  const absValue = Math.abs(value);
  const truncated = Math.trunc(absValue * 1000) / 1000;
  const hasMoreDecimals = Math.abs(absValue - truncated) > 1e-9;
  const formatted = truncated.toLocaleString(undefined, {
    minimumFractionDigits: truncated % 1 === 0 ? 0 : Math.min(3, (truncated.toString().split(".")[1] || "").length),
    maximumFractionDigits: 3
  });
  return `${sign}${formatted}${hasMoreDecimals ? "…" : ""}`;
}

function withEllipsis(value) {
  if (!value) return value;
  return value.length > 18 ? `${value.slice(0, 18)}…` : value;
}

function sanitizeDecimalInput(value) {
  if (typeof value !== "string") return "";
  const cleaned = value.replace(/[^\d.]/g, "");
  if (cleaned === "") return "";
  const firstDotIndex = cleaned.indexOf(".");
  if (firstDotIndex === -1) {
    return cleaned;
  }
  const beforeDot = cleaned.slice(0, firstDotIndex);
  const afterDot = cleaned.slice(firstDotIndex + 1).replace(/\./g, "");
  if (beforeDot === "") {
    return afterDot ? `0.${afterDot}` : "0.";
  }
  return `${beforeDot}.${afterDot}`;
}

function normalizeWalletBalance(balance) {
  if (balance == null) return null;
  const asString = String(balance).trim();
  if (!asString) return null;
  try {
    if (/^0x[0-9a-f]+$/i.test(asString) || /^\d+$/.test(asString)) {
      return Number.parseFloat(formatEther(BigInt(asString)));
    }
    const parsed = Number.parseFloat(asString);
    return Number.isFinite(parsed) ? parsed : null;
  } catch (error) {
    console.error("Failed to normalise wallet balance", error);
    return null;
  }
}

export default function SwapPage() {
  const location = useLocation();
  const { primaryWallet, setShowAuthFlow } = useDynamicContext();
  const [hasManualDisconnect, setHasManualDisconnect] = useState(false);

  const handleConnectWallet = useCallback(() => {
    setHasManualDisconnect(false);
    setShowAuthFlow(true);
  }, [setShowAuthFlow]);

  const handleSwap = useCallback(() => {
    // Swap flow handled elsewhere once integrated with routing/services
  }, []);

  // core UI states
  const [tab, setTab] = useState("swap");
  const [fromAmount, setFromAmount] = useState("");
  const [toAmount, setToAmount] = useState("");
  const [fromToken, setFromToken] = useState(null);
  const [toToken, setToToken] = useState(null);
  const [selectingField, setSelectingField] = useState(null); // "from" | "to" | null
  const [tokenSearch, setTokenSearch] = useState("");
  const [prices, setPrices] = useState({});
  const [priceError, setPriceError] = useState(null);
  const [isToAmountManual, setIsToAmountManual] = useState(false);
  const [walletBalance, setWalletBalance] = useState(null);
  const [isFetchingBalance, setIsFetchingBalance] = useState(false);
  const [balanceError, setBalanceError] = useState(null);
  const [showRoutes, setShowRoutes] = useState(false);
  const [isMobileRoutesOpen, setIsMobileRoutesOpen] = useState(false);

  const ROUTE_OPTIONS = useMemo(
    () => [
      {
        id: "recommended",
        title: "Recommended",
        label: "Recommended",
        fee: "$0.62",
        duration: "80:00",
        steps: 1,
        fromSymbol: "BTC",
        via: "Thorchain Streaming",
        toAmount: "102.412101BNB",
        toUsd: "~$95415.3069211728",
        change: "(-0.12%)",
        changeClass: "text-emerald-500",
        extraFee: "$0.16",
        extraDuration: "01:15",
        extraSteps: 1,
        badgeClass: "bg-[#e9f0ff] text-[#1d56ff]",
        tag: "Smart Routing"
      },
      {
        id: "fastest",
        title: "Fastest",
        label: "Fastest",
        fee: "$0.16",
        duration: "01:15",
        steps: 1,
        fromSymbol: "BTC",
        via: "NearIntent",
        toAmount: "102.395153BNB",
        toUsd: "~$95399.5167017837",
        change: "(-0.13%)",
        changeClass: "text-emerald-500",
        extraFee: "$0.13",
        extraDuration: "06:00",
        extraSteps: 1,
        badgeClass: "bg-emerald-50 text-emerald-600"
      },
      {
        id: "centralized",
        title: "Centralized",
        label: "Lowest Fee",
        fee: "$0.13",
        duration: "06:00",
        steps: 1,
        fromSymbol: "BTC",
        via: "Centralized",
        toAmount: "102.360000BNB",
        toUsd: "~$95380.51670178",
        change: "(-0.14%)",
        changeClass: "text-amber-600",
        extraFee: "$0.10",
        extraDuration: "12:00",
        extraSteps: 1,
        badgeClass: "bg-amber-50 text-amber-600"
      }
    ],
    []
  );

  const recommendedRoute = ROUTE_OPTIONS[0];

  // settings modal state & controls
  const [openSettings, setOpenSettings] = useState(false);
  const [slippage, setSlippage] = useState("1%"); // "0.5%", "1%", "3%", "custom"
  const [customSlippage, setCustomSlippage] = useState("");
  const [infiniteApproval, setInfiniteApproval] = useState(false);

  // history modal state & controls
  const [openHistory, setOpenHistory] = useState(false);
  const [historyTab, setHistoryTab] = useState("all"); // "all", "swap", "refuel"
  const [historySearch, setHistorySearch] = useState("");

  // close modals on Escape
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") {
        if (openSettings) setOpenSettings(false);
        if (openHistory) setOpenHistory(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openSettings, openHistory]);

  // helper for selecting slippage
  function selectSlippage(value) {
    setSlippage(value);
    if (value !== "custom") setCustomSlippage("");
  }

  const filteredTokens = useMemo(() => {
    const query = tokenSearch.trim().toLowerCase();
    if (!query) return TOKEN_OPTIONS;
    return TOKEN_OPTIONS.filter((token) =>
      token.symbol.toLowerCase().includes(query) || token.name.toLowerCase().includes(query)
    );
  }, [tokenSearch]);

  function openTokenSelector(field) {
    setSelectingField(field);
    setTokenSearch("");
  }

  useEffect(() => {
    const parsedCache = (() => {
      if (typeof window === "undefined") return null;
      try {
        const cachedPrices = window.localStorage.getItem(PRICE_CACHE_KEY);
        if (!cachedPrices) return null;
        const parsed = JSON.parse(cachedPrices);
        return parsed && typeof parsed === "object" ? parsed : null;
      } catch {
        try {
          window.localStorage.removeItem(PRICE_CACHE_KEY);
        } catch {
          // ignore
        }
        return null;
      }
    })();

    if (parsedCache) {
      setPrices(parsedCache);
      setPriceError(null);
      return;
    }

    async function fetchPrices() {
      try {
        setPriceError(null);
        const ids = TOKEN_OPTIONS.map((token) => token.coingeckoId).filter(Boolean);
        if (ids.length === 0) return;
        const response = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${ids.join(",")}&vs_currencies=usd`
        );
        if (!response.ok) {
          throw new Error(`Failed to fetch prices (${response.status})`);
        }
        const data = await response.json();
        const mappedPrices = Object.fromEntries(
          Object.entries(data).map(([id, info]) => [id, info.usd ?? null])
        );
        setPrices(mappedPrices);
        if (typeof window !== "undefined") {
          try {
            window.localStorage.setItem(PRICE_CACHE_KEY, JSON.stringify(mappedPrices));
          } catch {
            // ignore write errors
          }
        }
      } catch (err) {
        setPriceError(err instanceof Error ? err.message : "Failed to fetch prices");
      }
    }

    fetchPrices();
  }, []);

  useEffect(() => {
    let ignore = false;

    async function fetchWalletBalance() {
      if (!primaryWallet?.getBalance || hasManualDisconnect) {
        setWalletBalance(null);
        setIsFetchingBalance(false);
        setBalanceError(null);
        return;
      }

      setIsFetchingBalance(true);
      setBalanceError(null);
      try {
        const balanceValue = await primaryWallet.getBalance();
        if (ignore) return;
        const normalised = normalizeWalletBalance(balanceValue);
        setWalletBalance(normalised);
      } catch (error) {
        if (ignore) return;
        setWalletBalance(null);
        setBalanceError(error instanceof Error ? error.message : "Unable to fetch balance");
      } finally {
        if (!ignore) {
          setIsFetchingBalance(false);
        }
      }
    }

    if (primaryWallet && !hasManualDisconnect) {
      fetchWalletBalance();
    } else {
      setWalletBalance(null);
      setIsFetchingBalance(false);
      setBalanceError(null);
    }

    return () => {
      ignore = true;
    };
  }, [primaryWallet, hasManualDisconnect]);

  const fromTokenPrice = fromToken?.coingeckoId ? prices[fromToken.coingeckoId] : null;
  const toTokenPrice = toToken?.coingeckoId ? prices[toToken.coingeckoId] : null;
  const parsedFromAmount = fromAmount ? parseFloat(fromAmount) : null;
  const hasValidFromAmount = parsedFromAmount != null && Number.isFinite(parsedFromAmount) && parsedFromAmount > 0;
  const fromAmountValue = hasValidFromAmount && fromTokenPrice ? parsedFromAmount * fromTokenPrice : null;
  const toAmountValue = toTokenPrice && fromAmountValue ? fromAmountValue / toTokenPrice : null;
  const parsedToAmount = toAmount ? parseFloat(toAmount) : null;
  const hasValidToAmount = parsedToAmount != null && Number.isFinite(parsedToAmount) && parsedToAmount > 0;
  const toAmountUsdValue = toTokenPrice && hasValidToAmount ? parsedToAmount * toTokenPrice : null;
  const displayToAmount = toAmountValue != null && !Number.isNaN(toAmountValue) ? toAmountValue : hasValidToAmount ? parsedToAmount : null;
  const helperVisible = Boolean(fromToken && toToken && fromAmountValue && !Number.isNaN(fromAmountValue));
  const formattedFromUsd = fromAmountValue != null ? formatUsd(fromAmountValue) : null;
  const formattedToUsd = toAmountUsdValue != null ? formatUsd(toAmountUsdValue) : null;
  const displayFromAmount = hasValidFromAmount ? formatTokenAmount(parsedFromAmount) : null;
  const walletBalanceNumber = typeof walletBalance === "number" && Number.isFinite(walletBalance) ? walletBalance : null;
  const formattedWalletBalance = useMemo(() => {
    if (walletBalanceNumber == null) return null;
    return walletBalanceNumber.toLocaleString(undefined, { maximumFractionDigits: 6 });
  }, [walletBalanceNumber]);
  const exceedsBalance = walletBalanceNumber != null && parsedFromAmount != null && parsedFromAmount > walletBalanceNumber;
  const isWalletConnected = Boolean(primaryWallet) && !hasManualDisconnect;
  const isSwapDisabled = !hasValidFromAmount || exceedsBalance;

  useEffect(() => {
    setShowRoutes(hasValidFromAmount);
  }, [hasValidFromAmount]);

  useEffect(() => {
    if (!primaryWallet) {
      setHasManualDisconnect(false);
    }
  }, [primaryWallet]);

  useEffect(() => {
    if (helperVisible && toAmountValue != null && !isToAmountManual) {
      setToAmount(toAmountValue.toFixed(6));
    } else if (!helperVisible && !isToAmountManual && toAmount !== "") {
      setToAmount("");
    }
  }, [helperVisible, isToAmountManual, toAmountValue, toAmount]);

  function handleFromAmountChange(value) {
    const sanitized = sanitizeDecimalInput(value);
    setFromAmount(sanitized);
    setIsToAmountManual(false);
  }

  function handleToAmountChange(value) {
    const sanitized = sanitizeDecimalInput(value);
    setToAmount(sanitized);
    setIsToAmountManual(true);
  }

  function handleTokenSelect(token) {
    if (selectingField === "from") {
      setFromToken(token);
    } else if (selectingField === "to") {
      setToToken(token);
    }
    setSelectingField(null);
    setIsToAmountManual(false);
  }

  function handleSwapFields() {
    setFromToken(toToken);
    setToToken(fromToken);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
    setIsToAmountManual(false);
  }

  return (
    <div className="min-h-screen bg-[#080814] text-white pt-32">
      {/* TABS */}
      <div className="w-full">
        <div className="container mx-auto px-4">
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-white/10 rounded-full p-1 gap-2 border border-white/10">
              <button
                onClick={() => setTab("swap")}
                className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                  tab === "swap" ? "bg-primary shadow-md text-white" : "text-white/60 hover:text-white"
                }`}
              >
                <AiOutlineSwap className="w-5 h-5" />
                <span>Swap</span>
              </button>

              <button
                onClick={() => setTab("refuel")}
                className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                  tab === "refuel" ? "bg-primary shadow-md text-white" : "text-white/60 hover:text-white"
                }`}
              >
                <MdOutlineLocalGasStation className="w-5 h-5" />
                <span>Refuel</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <main className="container mx-auto w-full px-4 sm:px-6 pt-5 md:pt-6 pb-28 md:pb-12">
        <div className={`flex w-full flex-col gap-6 lg:flex-row lg:gap-4 ${showRoutes ? "lg:items-start" : "lg:items-center"}`}>
          <div className={`transition-all duration-300 w-full lg:max-w-md lg:flex-none ${selectingField ? "min-h-[400px] sm:min-h-[520px]" : ""} ${showRoutes ? "lg:mr-6" : "lg:mx-auto"}`}>
            <div
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
              style={{ boxShadow: "0 18px 40px rgba(0,0,0,0.3)" }}
            >
              {!selectingField && (
                <div className="px-6 py-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg md:text-xl font-extrabold text-white">{tab === "swap" ? "Swap" : "Refuel"}</h3>
                      <div className="flex items-center gap-2 text-white/60">
                      {/* settings opens modal */}
                      <button
                        onClick={() => setOpenSettings(true)}
                        className="p-2 rounded-md hover:bg-white/10 transition-colors"
                        aria-label="open settings"
                      >
                        <FiSettings className="w-5 h-5 text-white" />
                      </button>

                      <button
                        onClick={() => setOpenHistory(true)}
                        className="p-2 rounded-md hover:bg-white/10 transition-colors"
                        aria-label="open history"
                      >
                        <FiFileText className="w-5 h-5 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className={selectingField ? "h-full p-4 sm:p-5" : "p-4 sm:p-5 space-y-4"}>
                {selectingField ? (
                  <TokenSelector
                    context={selectingField}
                    onBack={() => setSelectingField(null)}
                    onSelect={handleTokenSelect}
                    tokens={filteredTokens}
                    allTokens={TOKEN_OPTIONS}
                    selectedToken={selectingField === "from" ? fromToken : toToken}
                    searchTerm={tokenSearch}
                    onSearch={setTokenSearch}
                  />
                ) : (
                  <>
                    {/* FROM/TO group with overlapping swap icon */}
                    <div className="relative">
                      <div className="flex flex-col gap-[5%]">
                        <div className="bg-white/5 border border-white/10 rounded-xl p-3 sm:p-4 min-h-[100px] sm:min-h-[150px]">
                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 h-full">
                            <div className="w-full sm:w-auto flex-1">
                              <div className="text-xs text-white/60 mb-2">From</div>
                              <button
                                type="button"
                                onClick={() => openTokenSelector("from")}
                                className="w-full sm:w-auto flex items-center gap-3 rounded-lg px-2 py-1.5 text-left transition hover:bg-white/10"
                              >
                                <TokenAvatar
                                  token={fromToken}
                                  fallbackIcon={<MdOutlineCompareArrows className="w-5 h-5 text-white/40" />}
                                  showChainBadge
                                />
                                <div className="flex-1 min-w-0">
                                  <div className="text-sm sm:text-base font-semibold text-white truncate">
                                    {fromToken ? fromToken.symbol : "Select Token"}
                                  </div>
                                  <div className="text-xs text-white/60 truncate">
                                    {fromToken ? fromToken.chain : "Select Chain"}
                                  </div>
                                </div>
                              </button>
                            </div>
                            <div className="w-full sm:w-auto text-left sm:text-right self-end sm:self-auto">
                              {isWalletConnected && (
                                <div className="mb-1 flex items-center justify-between sm:justify-end gap-1 text-[11px] sm:text-xs text-white/60 mb-2">
                                  <span className="sm:hidden">Balance:</span>
                                  <div className="flex items-center gap-1">
                                    <span className="hidden sm:inline">Balance: </span>
                                    <span>{isFetchingBalance ? "…" : formattedWalletBalance ?? "--"}</span>
                                    {walletBalanceNumber != null && (
                                      <button
                                        type="button"
                                        onClick={() => setFromAmount(walletBalanceNumber.toString())}
                                        className="rounded-full border border-white/20 px-2 py-0.5 text-[10px] font-medium text-white/80 hover:border-primary hover:text-primary"
                                      >
                                        Max
                                      </button>
                                    )}
                                  </div>
                                </div>
                              )}
                              <input
                                type="text"
                                inputMode="decimal"
                                value={fromAmount}
                                onChange={(e) => handleFromAmountChange(e.target.value)}
                                placeholder="0"
                                className="w-full sm:w-28 text-left sm:text-right text-base sm:text-lg font-semibold bg-transparent outline-none text-white"
                              />
                              <div className="text-xs text-white/60 text-left sm:text-right mt-1">
                                <div className={`truncate ${formattedFromUsd ? "text-white/80" : "text-white/40"}`}>
                                  {formattedFromUsd ? `~$${withEllipsis(formattedFromUsd)}` : "0.00"}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-xl p-3 sm:p-4 min-h-[100px] sm:min-h-[150px]">
                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 h-full">
                            <div className="w-full sm:w-auto flex-1">
                              <div className="text-xs text-white/60 mb-2">To</div>
                              <button
                                type="button"
                                onClick={() => openTokenSelector("to")}
                                className="w-full sm:w-auto flex items-center gap-3 rounded-lg px-2 py-1.5 text-left transition hover:bg-white/10"
                              >
                                <TokenAvatar
                                  token={toToken}
                                  fallbackIcon={<MdOutlineCompareArrows className="w-5 h-5 text-white/40" />}
                                  showChainBadge
                                />
                                <div className="flex-1 min-w-0">
                                  <div className="text-sm sm:text-base font-semibold text-white truncate">
                                    {toToken ? toToken.symbol : "Select Token"}
                                  </div>
                                  <div className="text-xs text-white/60 truncate">
                                    {toToken ? toToken.chain : "Select Chain"}
                                  </div>
                                </div>
                              </button>
                            </div>

                            <div className="w-full sm:w-auto text-left sm:text-right self-end sm:self-auto">
                              <input
                                type="text"
                                inputMode="decimal"
                                value={toAmount}
                                onChange={(e) => handleToAmountChange(e.target.value)}
                                placeholder="0"
                                className="w-full sm:w-28 text-left sm:text-right text-base sm:text-lg font-semibold bg-transparent outline-none text-white"
                              />
                              <div className="text-xs text-white/60 text-left sm:text-right mt-1">
                                <div className={`truncate ${formattedToUsd ? "text-white/80" : "text-white/40"}`}>
                                  {formattedToUsd ? `~$${withEllipsis(formattedToUsd)}` : "0.00"}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Overlapping swap icon centered between the two boxes */}
                      <button
                        type="button"
                        aria-label="swap"
                        onClick={handleSwapFields}
                        className="absolute left-1/2 top-1/2 z-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full shadow-md flex items-center justify-center w-6 h-6 p-1 sm:w-8 sm:h-8 sm:p-1.5 hover:bg-primary/20"
                        style={{ transform: "translate(-50%, -50%)" }}
                      >
                        <AiOutlineSwap className="w-3 h-3 text-white rotate-90 sm:w-3.5 sm:h-3.5" />
                      </button>

                    </div>

                    {showRoutes && recommendedRoute && (
                      <div className="mt-3 sm:hidden rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-white/80">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-[#1d56ff]">{recommendedRoute.label}</span>
                          <button
                            type="button"
                            className="text-[11px] font-medium text-[#1d56ff] underline-offset-2 hover:underline"
                            onClick={() => setIsMobileRoutesOpen(true)}
                          >
                            See All Routes
                          </button>
                        </div>
                        <div className="mt-3 flex items-center gap-3 text-sm text-white/80">
                          <span className="inline-flex items-center gap-1 text-base font-semibold text-white">
                            <img src={ethereumIcon} alt="fee" className="h-4 w-4" />
                            {recommendedRoute.fee}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/60">
                            <MdOutlineLocalGasStation className="h-3.5 w-3.5" />
                            {recommendedRoute.duration}
                          </span>
                          <span className="flex items-center gap-1 text-[11px] text-white/60">
                            <AiOutlineSwap className="h-3.5 w-3.5" />
                            {recommendedRoute.steps}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center gap-2 text-[13px] text-white/60">
                          <span className="inline-flex items-center gap-1 font-semibold text-white">
                            <img src={bitcoinIcon} alt="from" className="h-4 w-4" />
                            {recommendedRoute.fromSymbol}
                          </span>
                          <AiOutlineSwap className="h-3.5 w-3.5 text-primary" />
                          <span className="inline-flex items-center gap-1 truncate">
                            <img src={bnbIcon} alt="via" className="h-4 w-4" />
                            {recommendedRoute.via}
                          </span>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-[13px] text-white/60">
                          <span className="inline-flex items-center gap-1 font-semibold text-white">
                            <img src={bnbIcon} alt="token" className="h-4 w-4" />
                            {recommendedRoute.toAmount}
                          </span>
                          <span>{recommendedRoute.toUsd}</span>
                          <span className={recommendedRoute.changeClass}>{recommendedRoute.change}</span>
                        </div>
                      </div>
                    )}

                    {/* HELPER ROW */}
                    {helperVisible && (
                      <div
                        className="flex flex-col gap-3 text-xs text-white/60 overflow-hidden"
                        role="status"
                        aria-label="swap helper row"
                      >
                        <div className="flex items-center gap-2">
                          <div className="flex-shrink-0 whitespace-nowrap text-white/60">
                            Slippage: {slippage}
                          </div>
                          <div className="flex items-center gap-1 flex-1 min-w-0">
                            <span className="truncate text-left text-white/60 text-[13px]">
                              {displayFromAmount ? `${displayFromAmount} ${fromToken?.symbol ?? ""}` : ""}
                            </span>
                            <AiOutlineSwap className="flex-none w-4 h-4 text-primary mx-1" />
                            <span className="truncate text-right text-white/60 text-[13px]">
                              {displayToAmount != null ? `${formatTokenAmount(displayToAmount)} ${toToken?.symbol ?? ""}` : ""}
                              {formattedFromUsd ? ` ~$${withEllipsis(formattedFromUsd)}` : ""}
                            </span>
                          </div>
                        </div>
                        {showRoutes && (
                          <div className="hidden gap-3 rounded-xl border border-white/10 bg-white/5 p-3 text-[13px] text-white/80 sm:flex">
                            <div className="flex flex-1 flex-col gap-2">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold text-[#1d56ff]">Recommended</span>
                                <button
                                  type="button"
                                  className="text-xs font-medium text-[#1d56ff] hover:underline"
                                  onClick={() => setShowRoutes(true)}
                                >
                                  See All Routes
                                </button>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="inline-flex items-center gap-1 text-sm font-semibold text-white">
                                  <img src={ethereumIcon} alt="fee" className="h-4 w-4" />
                                  $0.62
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/60">
                                  <MdOutlineLocalGasStation className="h-3.5 w-3.5" />
                                  80:00
                                </span>
                                <span className="flex items-center gap-1 text-xs text-white/60">
                                  <AiOutlineSwap className="h-4 w-4" />
                                  1
                                </span>
                              </div>
                              <div className="flex items-center justify-between text-sm text-white/80">
                                <span>1 BTC = 102.4360035 BNB</span>
                                <span className="text-xs text-white/60">($95,272)</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                    {priceError && (
                      <div className="text-xs text-red-500" role="alert">
                        Failed to load prices: {priceError}
                      </div>
                    )}

                    {/* CTA */}
                    <div>
                      <button
                        type="button"
                        onClick={isWalletConnected ? handleSwap : handleConnectWallet}
                        disabled={isWalletConnected ? isSwapDisabled : false}
                        className="w-full py-3 rounded-full bg-primary text-white font-semibold text-lg shadow-lg transition-transform transform hover:scale-[1.02] hover:bg-primary/80 disabled:scale-100 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {isWalletConnected ? "Swap" : "Connect Wallet"}
                      </button>
                      {isWalletConnected && exceedsBalance && (
                        <div className="mt-2 text-sm text-red-500" role="alert">
                          Entered amount exceeds available balance.
                        </div>
                      )}
                      {isWalletConnected && balanceError && !isFetchingBalance && (
                        <div className="mt-2 text-xs text-amber-600" role="alert">
                          {balanceError}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* helper/notes under card */}
            <div className="mt-4 text-center text-xs text-white/60">
              crypgo aggregates DEXs, bridges and cross-chain protocols to provide the best price and route.
            </div>
          </div>

          {showRoutes && (
            <aside className="hidden w-full lg:block lg:w-[56%]">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl overflow-hidden" style={{ boxShadow: "0 18px 40px rgba(0,0,0,0.3)" }}>
                <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                  <h3 className="text-lg md:text-xl font-extrabold text-white">Routes</h3>
                  <button className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-sm text-white/60 bg-white/5 hover:bg-white/10">
                    Smart Routing
                    <FiChevronDown className="h-4 w-4" />
                  </button>
                </div>
                <div className="space-y-4 p-6">
                  {ROUTE_OPTIONS.map((route, index) => (
                    <div
                      key={route.id}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-sm"
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1 text-base font-semibold text-white">
                          <img src={ethereumIcon} alt="fee" className="h-4 w-4" />
                          {route.fee}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/60">
                          <MdOutlineLocalGasStation className="h-3.5 w-3.5" />
                          {route.duration}
                        </span>
                        <span className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/60">
                          <AiOutlineSwap className="h-4 w-4" />
                          {route.steps}
                        </span>
                        {route.tag && (
                          <span className="ml-auto rounded-full px-3 py-1 text-xs font-semibold text-primary bg-primary/20">
                            {route.tag}
                          </span>
                        )}
                        {!route.tag && index === 1 && (
                          <span className="ml-auto rounded-full px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-400">
                            {route.label}
                          </span>
                        )}
                        {!route.tag && index === 2 && (
                          <span className="ml-auto rounded-full px-3 py-1 text-xs font-semibold bg-amber-500/20 text-amber-400">
                            {route.label}
                          </span>
                        )}
                      </div>
                      <div className="mt-4 flex flex-col gap-2 text-sm text-white/80">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 font-semibold text-white">
                            <img src={bitcoinIcon} alt="from" className="h-4 w-4" />
                            {route.fromSymbol}
                          </span>
                          <AiOutlineSwap className="h-4 w-4 text-primary" />
                          <span className="inline-flex items-center gap-1">
                            <img src={bnbIcon} alt="via" className="h-4 w-4" />
                            {route.via}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-sm text-white/60">
                          <span className="inline-flex items-center gap-1 font-semibold text-white">
                            <img src={bnbIcon} alt="to" className="h-4 w-4" />
                            {route.toAmount}
                          </span>
                          <span>{route.toUsd}</span>
                          <span className={route.changeClass}>{route.change}</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-white/60">
                          <span className="inline-flex items-center gap-1">
                            <img src={ethereumIcon} alt="extra fee" className="h-3.5 w-3.5" />
                            {route.extraFee}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MdOutlineLocalGasStation className="h-3.5 w-3.5" />
                            {route.extraDuration}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <AiOutlineSwap className="h-3.5 w-3.5" />
                            {route.extraSteps}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          )}
        </div>
      </main>

      {/* MOBILE BOTTOM NAV */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-[#080814]/95 backdrop-blur-sm shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between px-2 py-3 text-[10px] sm:text-[11px] font-medium text-white/60">
          <Link
            to="/swap"
            className={`flex flex-col items-center gap-1 flex-1 transition ${location.pathname === '/swap' ? 'text-primary' : 'text-white/60'}`}
          >
            <AiOutlineSwap className="w-5 h-5" />
            <span>Swap</span>
          </Link>

          <Link
            to="/leaderboard"
            className={`flex flex-col items-center gap-1 flex-1 transition ${location.pathname === '/leaderboard' ? 'text-primary' : 'text-white/60'}`}
          >
            <MdOutlineLeaderboard className="w-5 h-5" />
            <span>Leaderboard</span>
          </Link>

          <Link
            to="/affiliate"
            className={`flex flex-col items-center gap-1 flex-1 transition ${location.pathname === '/affiliate' ? 'text-primary' : 'text-white/60'}`}
          >
            <RiMoneyDollarCircleLine className="w-5 h-5" />
            <span>Affiliate</span>
          </Link>

          <Link
            to="/profile"
            className={`flex flex-col items-center gap-1 flex-1 transition ${location.pathname === '/profile' ? 'text-primary' : 'text-white/60'}`}
          >
            <FiUser className="w-5 h-5" />
            <span>Profile</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpenSettings(true)}
            className="flex flex-col items-center gap-1 flex-1 text-white/60"
          >
            <FiSettings className="w-5 h-5" />
            <span>Settings</span>
          </button>
        </div>
      </nav>

      {/* SETTINGS MODAL */}
      {openSettings && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          aria-modal="true"
          role="dialog"
          aria-label="settings modal"
        >
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black/35"
            onClick={() => setOpenSettings(false)}
          />

          {/* panel */}
          <div className="relative z-10 w-[85%] max-w-sm bg-[#080814] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* header */}
            <div className="flex items-center gap-4 px-5 py-4 flex-shrink-0 border-b border-white/10">
              <button
                onClick={() => setOpenSettings(false)}
                className="p-2 rounded-md hover:bg-white/10"
                aria-label="back"
              >
                <FiChevronLeft className="w-5 h-5 text-white" />
              </button>
              <h2 className="flex-1 text-center text-lg font-bold text-white">Settings</h2>
              <div className="w-8" /> {/* placeholder to keep title centered */}
            </div>

            <div className="px-5 py-5 space-y-5 overflow-y-auto flex-1">
              {/* Slippage section */}
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-white">Slippage tolerance per swap</span>
                    {/* small info icon */}
                    <div className="text-xs text-white/60">i</div>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-3 flex-wrap">
                  {["0.5%", "1%", "3%"].map((val) => (
                    <button
                      key={val}
                      onClick={() => selectSlippage(val)}
                      className={`px-3 py-2 rounded-md border ${
                        slippage === val ? "bg-primary/20 border-primary text-primary" : "bg-white/5 border-white/10 text-white/60"
                      }`}
                    >
                      {val}
                    </button>
                  ))}

                  {/* custom */}
                  <div className={`flex items-center border rounded-md ${slippage === "custom" ? "border-primary bg-primary/10" : "border-white/10 bg-white/5"}`}>
                    <button
                      onClick={() => selectSlippage("custom")}
                      className={`px-3 py-2 ${slippage === "custom" ? "text-primary" : "text-white/60"}`}
                    >
                      Custom
                    </button>

                    {/* custom input */}
                    <input
                      type="number"
                      min="0"
                      step="0.1"
                      value={customSlippage}
                      onChange={(e) => {
                        setCustomSlippage(e.target.value);
                        setSlippage("custom");
                      }}
                      placeholder="0.0"
                      className="w-20 px-2 py-2 bg-transparent outline-none text-sm text-white"
                    />
                    <span className="px-2 text-sm text-white/60">%</span>
                  </div>
                </div>
              </div>

              {/* List rows */}
              <div className="space-y-2">
                <SettingRow title="Bridges" value="29 / 29" />
                <SettingRow title="Exchanges" value="49 / 49" />
                <SettingRow title="Custom Tokens" value="0" />
              </div>

              {/* Infinite approval row */}
              <div className="flex items-center justify-between pt-4">
                <div>
                  <div className="font-medium text-white">Infinite approval</div>
                  <div className="text-xs text-white/60">Allow token approvals to never expire</div>
                </div>

                <button
                  onClick={() => setInfiniteApproval((s) => !s)}
                  className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full transition-colors focus:outline-none ${infiniteApproval ? "bg-primary" : "bg-white/20"}`}
                  aria-pressed={infiniteApproval}
                  aria-label="toggle infinite approval"
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${infiniteApproval ? "translate-x-5" : "translate-x-0"}`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HISTORY MODAL */}
      {openHistory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          aria-modal="true"
          role="dialog"
          aria-label="history modal"
        >
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black/35"
            onClick={() => setOpenHistory(false)}
          />

          {/* panel */}
          <div className="relative z-10 w-[85%] max-w-sm bg-[#080814] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* header */}
            <div className="flex items-center gap-4 px-5 py-4 flex-shrink-0 border-b border-white/10">
              <button
                onClick={() => setOpenHistory(false)}
                className="p-2 rounded-md hover:bg-white/10"
                aria-label="back"
              >
                <FiChevronLeft className="w-5 h-5 text-white" />
              </button>
              <h2 className="flex-1 text-center text-lg font-bold text-white">History</h2>
              <button
                onClick={() => {
                  // clear history logic here
                }}
                className="text-sm text-white/60 hover:text-white font-medium"
              >
                Clear
              </button>
            </div>

            {/* tabs */}
            <div className="flex flex-shrink-0 border-b border-white/10">
              {["All", "Swap", "Refuel"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setHistoryTab(tab.toLowerCase())}
                  className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                    historyTab === tab.toLowerCase()
                      ? "text-primary border-b-2 border-primary"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* search bar */}
            <div className="px-5 py-3 flex-shrink-0">
              <input
                type="text"
                placeholder="Search transactions..."
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-white/10 bg-white/5 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white/10"
              />
            </div>

            {/* content - scrollable */}
            <div className="px-5 py-8 overflow-y-auto flex-1">
              <div className="text-center">
                <div className="text-sm text-white/60 mb-2">No transactions</div>
                <div className="text-xs text-white/40">
                  Your transaction history is stored locally and will appear here after you start a swap
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {isMobileRoutesOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/35" onClick={() => setIsMobileRoutesOpen(false)} />
          <div className="relative z-10 w-[90%] max-w-md bg-[#080814] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <h2 className="text-lg font-bold text-white">Select Route</h2>
              <button
                type="button"
                onClick={() => setIsMobileRoutesOpen(false)}
                className="rounded-full p-2 hover:bg-white/10"
              >
                <FiX className="h-5 w-5 text-white" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto p-5 space-y-4">
              {ROUTE_OPTIONS.map((route) => (
                <button
                  key={route.id}
                  type="button"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-left shadow-sm hover:bg-white/10 transition"
                  onClick={() => {
                    setIsMobileRoutesOpen(false);
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base font-semibold text-white">{route.title}</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${route.badgeClass}`}>
                      {route.label}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-white/80">
                    <span className="inline-flex items-center gap-1">
                      <img src={ethereumIcon} alt="fee" className="h-4 w-4" />
                      {route.fee}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MdOutlineLocalGasStation className="h-3.5 w-3.5" />
                      {route.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <AiOutlineSwap className="h-4 w-4" />
                      {route.steps}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-col gap-1 text-sm text-white/60">
                    <span className="inline-flex items-center gap-1 font-semibold text-white">
                      <img src={bnbIcon} alt="token" className="h-4 w-4" />
                      {route.toAmount}
                    </span>
                    <span>{route.toUsd}</span>
                    <span className={route.changeClass}>{route.change}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TokenSelector({
  context,
  onBack,
  onSelect,
  tokens,
  allTokens,
  selectedToken,
  searchTerm,
  onSearch
}) {
  const title = context === "from" ? "Swap Source" : "Swap Destination";
  const featured = allTokens.slice(0, 6);
  const remaining = Math.max(allTokens.length - featured.length, 0);
  const isAllActive = searchTerm.trim() === "";

  return (
    <div className="flex flex-col gap-4 px-4 sm:px-6 py-4 sm:py-6 h-[400px] sm:h-[460px] md:h-[520px] max-h-[75vh]">
      <div className="flex items-center gap-3 flex-shrink-0">
        <button
          type="button"
          onClick={onBack}
          className="p-2 rounded-full hover:bg-white/10 transition"
          aria-label="Back"
        >
          <FiChevronLeft className="w-5 h-5 text-white" />
        </button>
        <h3 className="flex-1 text-center text-base sm:text-lg font-semibold text-white">{title}</h3>
        <div className="w-9" />
      </div>

      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 flex-shrink-0">
        <button
          type="button"
          onClick={() => onSearch("")}
          className={`rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium transition ${
            isAllActive
              ? "bg-primary/20 text-primary border border-primary/30"
              : "bg-white/5 border border-white/10 text-white/60 hover:text-primary hover:border-primary/30"
          }`}
        >
          All
        </button>

        {featured.map((token) => (
          <button
            key={`${token.symbol}-${token.chain}`}
            type="button"
            onClick={() => onSelect(token)}
            className="transition-transform hover:scale-105 focus:outline-none"
            aria-label={token.name}
          >
            <TokenAvatar
              token={token}
              size="sm"
              active={selectedToken?.symbol === token.symbol && selectedToken?.chain === token.chain}
            />
          </button>
        ))}

        {remaining > 0 && (
          <button
            type="button"
            disabled
            className="rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-primary bg-white/5 border border-white/10"
          >
            More+{remaining}
          </button>
        )}
      </div>

      <div className="relative">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search Token"
          className="w-full rounded-full border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white/10"
        />
      </div>

      <div className="flex-1 overflow-hidden rounded-2xl border border-white/10 bg-white/5 min-h-0">
        <div className="px-3 sm:px-4 pt-3 sm:pt-4 pb-2 text-xs font-semibold uppercase tracking-wide text-white/60">Select Token</div>
        <div className="h-full overflow-y-auto divide-y divide-white/10 pr-1 pb-8">
          {tokens.length === 0 ? (
            <div className="py-6 text-center text-sm text-white/60">No tokens match your search.</div>
          ) : (
            tokens.map((token) => (
              <button
                key={`${token.symbol}-${token.chain}`}
                onClick={() => onSelect(token)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition hover:bg-white/10 last:mb-3 ${
                  selectedToken?.symbol === token.symbol && selectedToken?.chain === token.chain ? "bg-white/10" : ""
                }`}
              >
                <TokenAvatar
                  token={token}
                  active={selectedToken?.symbol === token.symbol && selectedToken?.chain === token.chain}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-white">{token.symbol}</span>
                    <span className="text-xs text-white/60">{token.chain}</span>
                  </div>
                  <div className="text-xs text-white/60 truncate">{token.name}</div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function TokenAvatar({ token, fallbackIcon, size = "md", active = false, showChainBadge = false }) {
  const sizeConfig = {
    xs: { circle: "w-8 h-8", text: "text-xs" },
    sm: { circle: "w-9 h-9", text: "text-xs" },
    md: { circle: "w-10 h-10", text: "text-sm" },
    lg: { circle: "w-12 h-12", text: "text-base" }
  };

  const { circle, text } = sizeConfig[size] ?? sizeConfig.md;
  const ring = active ? "ring-2 ring-primary ring-offset-2 ring-offset-[#080814]" : "";
  const baseClasses = `${circle} rounded-full border border-white/20 bg-white/10 flex items-center justify-center relative ${ring}`;

  const chainIcon = token?.chain ? CHAIN_ICON_MAP[token.chain] : null;
  const renderChainBadge = showChainBadge
    ? (
        <div className="absolute -bottom-1 -right-1 rounded-full border border-white/20 bg-white/10 p-[2px] shadow-sm">
          {chainIcon ? (
            <div className="h-4 w-4 rounded-full bg-white/10 flex items-center justify-center">
              <img src={chainIcon} alt={`${token?.chain ?? ""} chain icon`} className="h-full w-full rounded-full object-contain" />
            </div>
          ) : (
            <div className="h-4 w-4 rounded-full border border-white/20 bg-white/10" />
          )}
        </div>
      )
    : null;

  if (!token) {
    return (
      <div className={`${baseClasses} text-white/40`}>
        {fallbackIcon}
        {renderChainBadge}
      </div>
    );
  }

  if (token.icon) {
    return (
      <div className={baseClasses}>
        <img src={token.icon} alt={`${token.name} icon`} className="h-2/3 w-2/3 object-contain" />
        {renderChainBadge}
      </div>
    );
  }

  return (
    <div className={`${baseClasses} text-white font-semibold`}>
      <span className={text}>{token.symbol.slice(0, 2)}</span>
      {renderChainBadge}
    </div>
  );
}

/* small presentational component for rows inside settings */
function SettingRow({ title, value }) {
  return (
    <button className="w-full flex items-center justify-between rounded-md px-4 py-3 bg-white/5 border border-white/10 hover:bg-white/10 transition">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-white">{title}</span>
      </div>
      <div className="flex items-center gap-2 text-sm text-white/60">
        <span>{value}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-white/40">
          <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </button>
  );
}
