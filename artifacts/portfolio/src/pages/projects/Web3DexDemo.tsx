import React, { useState, useMemo } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  Activity,
  Layers,
  CheckCircle2,
  SlidersHorizontal,
} from "lucide-react";

type MarketSymbol = "ETH-PERP" | "BTC-PERP" | "SOL-PERP";
type OrderSide = "long" | "short";
type OrderType = "market" | "limit";
type BookTab = "orderbook" | "trades";

interface MarketData {
  symbol: MarketSymbol;
  base: string;
  markPrice: number;
  indexPrice: number;
  change24h: number;
  volume24h: string;
  openInterest: string;
  fundingRate: string;
  maxLeverage: number;
  asks: { price: number; size: number; total: number }[];
  bids: { price: number; size: number; total: number }[];
  trades: { id: string; price: number; size: number; side: OrderSide; time: string }[];
}

const MARKETS: Record<MarketSymbol, MarketData> = {
  "ETH-PERP": {
    symbol: "ETH-PERP",
    base: "ETH",
    markPrice: 3428.45,
    indexPrice: 3427.9,
    change24h: 2.41,
    volume24h: "$1,428.6M",
    openInterest: "$412.8M",
    fundingRate: "+0.0112%",
    maxLeverage: 20,
    asks: [
      { price: 3431.2, size: 18.4, total: 63.2 },
      { price: 3430.5, size: 12.1, total: 44.8 },
      { price: 3429.8, size: 15.6, total: 32.7 },
      { price: 3429.1, size: 9.8, total: 17.1 },
      { price: 3428.7, size: 7.3, total: 7.3 },
    ],
    bids: [
      { price: 3428.2, size: 8.9, total: 8.9 },
      { price: 3427.6, size: 14.2, total: 23.1 },
      { price: 3426.9, size: 19.5, total: 42.6 },
      { price: 3426.1, size: 11.4, total: 54.0 },
      { price: 3425.4, size: 22.8, total: 76.8 },
    ],
    trades: [
      { id: "t1", price: 3428.45, size: 2.4, side: "long", time: "14:22:09" },
      { id: "t2", price: 3428.2, size: 0.85, side: "short", time: "14:22:04" },
      { id: "t3", price: 3428.7, size: 5.1, side: "long", time: "14:21:58" },
      { id: "t4", price: 3427.9, size: 1.75, side: "short", time: "14:21:49" },
      { id: "t5", price: 3428.1, size: 3.2, side: "long", time: "14:21:41" },
      { id: "t6", price: 3427.6, size: 6.0, side: "short", time: "14:21:33" },
    ],
  },
  "BTC-PERP": {
    symbol: "BTC-PERP",
    base: "BTC",
    markPrice: 96420.0,
    indexPrice: 96408.5,
    change24h: 1.84,
    volume24h: "$2,894.1M",
    openInterest: "$890.4M",
    fundingRate: "+0.0098%",
    maxLeverage: 20,
    asks: [
      { price: 96445.0, size: 1.85, total: 5.95 },
      { price: 96438.0, size: 1.2, total: 4.1 },
      { price: 96432.0, size: 1.45, total: 2.9 },
      { price: 96426.0, size: 0.85, total: 1.45 },
      { price: 96422.0, size: 0.6, total: 0.6 },
    ],
    bids: [
      { price: 96418.0, size: 0.75, total: 0.75 },
      { price: 96412.0, size: 1.3, total: 2.05 },
      { price: 96405.0, size: 1.9, total: 3.95 },
      { price: 96398.0, size: 1.15, total: 5.1 },
      { price: 96390.0, size: 2.4, total: 7.5 },
    ],
    trades: [
      { id: "b1", price: 96420.0, size: 0.42, side: "long", time: "14:22:11" },
      { id: "b2", price: 96418.0, size: 0.18, side: "short", time: "14:22:07" },
      { id: "b3", price: 96422.0, size: 0.95, side: "long", time: "14:21:55" },
      { id: "b4", price: 96415.0, size: 0.31, side: "short", time: "14:21:44" },
      { id: "b5", price: 96419.0, size: 0.64, side: "long", time: "14:21:38" },
      { id: "b6", price: 96412.0, size: 1.1, side: "short", time: "14:21:29" },
    ],
  },
  "SOL-PERP": {
    symbol: "SOL-PERP",
    base: "SOL",
    markPrice: 184.62,
    indexPrice: 184.55,
    change24h: -0.92,
    volume24h: "$614.3M",
    openInterest: "$178.2M",
    fundingRate: "+0.0045%",
    maxLeverage: 20,
    asks: [
      { price: 184.88, size: 142.0, total: 498.0 },
      { price: 184.8, size: 110.0, total: 356.0 },
      { price: 184.74, size: 96.0, total: 246.0 },
      { price: 184.68, size: 85.0, total: 150.0 },
      { price: 184.64, size: 65.0, total: 65.0 },
    ],
    bids: [
      { price: 184.6, size: 74.0, total: 74.0 },
      { price: 184.54, size: 108.0, total: 182.0 },
      { price: 184.48, size: 135.0, total: 317.0 },
      { price: 184.4, size: 92.0, total: 409.0 },
      { price: 184.32, size: 164.0, total: 573.0 },
    ],
    trades: [
      { id: "s1", price: 184.62, size: 24.5, side: "short", time: "14:22:10" },
      { id: "s2", price: 184.64, size: 12.0, side: "long", time: "14:22:02" },
      { id: "s3", price: 184.58, size: 41.2, side: "short", time: "14:21:51" },
      { id: "s4", price: 184.6, size: 18.0, side: "long", time: "14:21:46" },
      { id: "s5", price: 184.55, size: 33.4, side: "short", time: "14:21:35" },
      { id: "s6", price: 184.62, size: 15.8, side: "long", time: "14:21:24" },
    ],
  },
};

export default function Web3DexDemo() {
  const [selectedMarket, setSelectedMarket] = useState<MarketSymbol>("ETH-PERP");
  const [side, setSide] = useState<OrderSide>("long");
  const [orderType, setOrderType] = useState<OrderType>("market");
  const [bookTab, setBookTab] = useState<BookTab>("orderbook");
  const [sizeInput, setSizeInput] = useState<string>("2.5");
  const [limitPrice, setLimitPrice] = useState<string>("");
  const [leverage, setLeverage] = useState<number>(5);
  const [submittedOrder, setSubmittedOrder] = useState<string | null>(null);

  const market = MARKETS[selectedMarket];

  const parsedSize = useMemo(() => {
    const val = parseFloat(sizeInput);
    return Number.isFinite(val) && val > 0 ? val : 0;
  }, [sizeInput]);

  const effectivePrice = useMemo(() => {
    if (orderType === "limit") {
      const lp = parseFloat(limitPrice);
      if (Number.isFinite(lp) && lp > 0) return lp;
    }
    return market.markPrice;
  }, [orderType, limitPrice, market.markPrice]);

  const notionalValue = parsedSize * effectivePrice;
  const requiredMargin = leverage > 0 ? notionalValue / leverage : 0;
  const estFee = notionalValue * 0.0005;
  const liqPrice =
    side === "long"
      ? effectivePrice * (1 - 0.9 / leverage)
      : effectivePrice * (1 + 0.9 / leverage);

  const maxAskTotal = market.asks[0]?.total || 1;
  const maxBidTotal = market.bids[market.bids.length - 1]?.total || 1;
  const spread = (market.asks[market.asks.length - 1].price - market.bids[0].price).toFixed(2);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (parsedSize <= 0) return;
    setSubmittedOrder(
      `${side.toUpperCase()} ${parsedSize} ${market.base} @ ${
        orderType === "market" ? "Market" : `$${effectivePrice.toLocaleString()}`
      } (${leverage}x)`
    );
    setTimeout(() => setSubmittedOrder(null), 4000);
  };

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#0D0F17]"
      style={{ fontFamily: "'Instrument Sans', sans-serif" }}
    >
      {/* Top Navigation */}
      <header className="border-b border-[#E5E7EB] bg-[#FFFFFF]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-6">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0D0F17]/70 transition-colors hover:text-[#0D0F17]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Recent Projects
            </Link>
            <span className="h-4 w-px bg-[#E5E7EB]" />
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-[#0D0F17] text-xs font-semibold text-[#FFFFFF]">
                A
              </span>
              <span
                className="text-base font-semibold tracking-tight"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Aegis Perps
              </span>
              <span className="rounded bg-[#F7F7F7] px-2 py-0.5 text-[11px] font-medium text-[#0D0F17]/70 border border-[#E5E7EB]">
                Arbitrum One
              </span>
            </div>
          </div>

          <div className="hidden items-center gap-4 sm:flex">
            <div className="flex items-center gap-1.5 text-xs text-[#0D0F17]/70">
              <ShieldCheck className="h-4 w-4 text-[#0D0F17]" />
              <span>Non-Custodial</span>
            </div>
            <div className="rounded-md border border-[#E5E7EB] bg-[#F7F7F7] px-3 py-1.5 text-xs font-medium tabular-nums">
              0x71C...9A4E
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        {/* Editorial Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E5E7EB] pb-6 md:flex-row md:items-end">
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-widest text-[#0D0F17]/50">
              Institutional Perpetuals Venue
            </p>
            <h1
              className="text-3xl font-semibold tracking-tight text-[#0D0F17] sm:text-4xl"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Decentralized Orderbook &amp; Margin Engine
            </h1>
          </div>

          {/* Market Pair Selector */}
          <div className="flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#F7F7F7] p-1">
            {(Object.keys(MARKETS) as MarketSymbol[]).map((sym) => {
              const active = sym === selectedMarket;
              return (
                <button
                  key={sym}
                  type="button"
                  onClick={() => {
                    setSelectedMarket(sym);
                    setLimitPrice("");
                  }}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#0D0F17] text-[#FFFFFF]"
                      : "text-[#0D0F17]/70 hover:text-[#0D0F17]"
                  }`}
                >
                  {sym}
                </button>
              );
            })}
          </div>
        </div>

        {/* Market Ticker Strip */}
        <section className="mb-6 grid grid-cols-2 gap-4 rounded-xl border border-[#E5E7EB] bg-[#F7F7F7] p-4 sm:grid-cols-3 lg:grid-cols-6">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#0D0F17]/50">
              Mark Price
            </div>
            <div className="mt-1 text-lg font-semibold tabular-nums">
              ${market.markPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#0D0F17]/50">
              Index Price
            </div>
            <div className="mt-1 text-lg font-medium tabular-nums text-[#0D0F17]/80">
              ${market.indexPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#0D0F17]/50">
              24h Change
            </div>
            <div
              className={`mt-1 inline-flex items-center gap-1 text-lg font-semibold tabular-nums ${
                market.change24h >= 0 ? "text-emerald-700" : "text-rose-700"
              }`}
            >
              {market.change24h >= 0 ? (
                <ArrowUpRight className="h-4 w-4" />
              ) : (
                <ArrowDownRight className="h-4 w-4" />
              )}
              {market.change24h >= 0 ? "+" : ""}
              {market.change24h}%
            </div>
          </div>
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#0D0F17]/50">
              24h Volume
            </div>
            <div className="mt-1 text-lg font-medium tabular-nums">{market.volume24h}</div>
          </div>
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#0D0F17]/50">
              Open Interest
            </div>
            <div className="mt-1 text-lg font-medium tabular-nums">{market.openInterest}</div>
          </div>
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#0D0F17]/50">
              1h Funding
            </div>
            <div className="mt-1 text-lg font-medium tabular-nums text-[#0D0F17]/80">
              {market.fundingRate}
            </div>
          </div>
        </section>

        {/* Main Trading Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Order Book & Recent Trades */}
          <section className="rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-5 lg:col-span-7">
            <div className="mb-4 flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setBookTab("orderbook")}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    bookTab === "orderbook"
                      ? "bg-[#0D0F17] text-[#FFFFFF]"
                      : "bg-[#F7F7F7] text-[#0D0F17]/70 hover:text-[#0D0F17]"
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  Order Book
                </button>
                <button
                  type="button"
                  onClick={() => setBookTab("trades")}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    bookTab === "trades"
                      ? "bg-[#0D0F17] text-[#FFFFFF]"
                      : "bg-[#F7F7F7] text-[#0D0F17]/70 hover:text-[#0D0F17]"
                  }`}
                >
                  <Activity className="h-3.5 w-3.5" />
                  Recent Trades
                </button>
              </div>
              <span className="text-xs text-[#0D0F17]/50 tabular-nums">
                Spread: ${spread}
              </span>
            </div>

            {bookTab === "orderbook" ? (
              <div>
                <div className="mb-2 grid grid-cols-3 text-[11px] font-medium uppercase tracking-wider text-[#0D0F17]/50">
                  <span>Price (USD)</span>
                  <span className="text-right">Size ({market.base})</span>
                  <span className="text-right">Total ({market.base})</span>
                </div>

                {/* Asks */}
                <div className="space-y-1">
                  {market.asks.map((ask, idx) => {
                    const widthPct = Math.min(100, (ask.total / maxAskTotal) * 100);
                    return (
                      <div
                        key={`ask-${idx}`}
                        className="relative grid grid-cols-3 items-center rounded px-2 py-1 text-xs tabular-nums"
                      >
                        <div
                          className="pointer-events-none absolute inset-y-0 right-0 rounded bg-rose-500/10"
                          style={{ width: `${widthPct}%` }}
                        />
                        <span className="relative font-medium text-rose-700">
                          {ask.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                        <span className="relative text-right text-[#0D0F17]/80">
                          {ask.size.toFixed(2)}
                        </span>
                        <span className="relative text-right text-[#0D0F17]/60">
                          {ask.total.toFixed(2)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Mid Price Divider */}
                <div className="my-3 flex items-center justify-between rounded-md border border-[#E5E7EB] bg-[#F7F7F7] px-3 py-2 text-xs">
                  <span className="font-semibold tabular-nums text-[#0D0F17]">
                    ${market.markPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                  <span className="text-[#0D0F17]/60">Oracle Mark Price</span>
                </div>

                {/* Bids */}
                <div className="space-y-1">
                  {market.bids.map((bid, idx) => {
                    const widthPct = Math.min(100, (bid.total / maxBidTotal) * 100);
                    return (
                      <div
                        key={`bid-${idx}`}
                        className="relative grid grid-cols-3 items-center rounded px-2 py-1 text-xs tabular-nums"
                      >
                        <div
                          className="pointer-events-none absolute inset-y-0 right-0 rounded bg-emerald-500/10"
                          style={{ width: `${widthPct}%` }}
                        />
                        <span className="relative font-medium text-emerald-700">
                          {bid.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                        <span className="relative text-right text-[#0D0F17]/80">
                          {bid.size.toFixed(2)}
                        </span>
                        <span className="relative text-right text-[#0D0F17]/60">
                          {bid.total.toFixed(2)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-2 grid grid-cols-3 text-[11px] font-medium uppercase tracking-wider text-[#0D0F17]/50">
                  <span>Price (USD)</span>
                  <span className="text-right">Size ({market.base})</span>
                  <span className="text-right">Time</span>
                </div>
                <div className="space-y-1.5">
                  {market.trades.map((trade) => (
                    <div
                      key={trade.id}
                      className="grid grid-cols-3 items-center rounded px-2 py-1.5 text-xs tabular-nums odd:bg-[#F7F7F7]/60"
                    >
                      <span
                        className={`font-medium ${
                          trade.side === "long" ? "text-emerald-700" : "text-rose-700"
                        }`}
                      >
                        {trade.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </span>
                      <span className="text-right text-[#0D0F17]/80">
                        {trade.size.toFixed(2)}
                      </span>
                      <span className="text-right text-[#0D0F17]/50">{trade.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Right: Order Entry Ticket */}
          <section className="rounded-xl border border-[#E5E7EB] bg-[#F7F7F7] p-5 lg:col-span-5">
            <div className="mb-4 flex items-center justify-between">
              <h2
                className="text-base font-semibold tracking-tight"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Order Ticket
              </h2>
              <span className="inline-flex items-center gap-1 text-xs text-[#0D0F17]/60">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Cross Margin
              </span>
            </div>

            <form onSubmit={handlePlaceOrder} className="space-y-4">
              {/* Side Toggle */}
              <div className="grid grid-cols-2 gap-2 rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-1">
                <button
                  type="button"
                  onClick={() => setSide("long")}
                  className={`rounded-md py-2 text-xs font-semibold transition-colors ${
                    side === "long"
                      ? "bg-[#0D0F17] text-[#FFFFFF]"
                      : "text-[#0D0F17]/70 hover:text-[#0D0F17]"
                  }`}
                >
                  Long / Buy
                </button>
                <button
                  type="button"
                  onClick={() => setSide("short")}
                  className={`rounded-md py-2 text-xs font-semibold transition-colors ${
                    side === "short"
                      ? "bg-[#0D0F17] text-[#FFFFFF]"
                      : "text-[#0D0F17]/70 hover:text-[#0D0F17]"
                  }`}
                >
                  Short / Sell
                </button>
              </div>

              {/* Order Type */}
              <div className="flex gap-2">
                {(["market", "limit"] as OrderType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setOrderType(type)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                      orderType === type
                        ? "border-[#0D0F17] bg-[#FFFFFF] text-[#0D0F17]"
                        : "border-[#E5E7EB] bg-transparent text-[#0D0F17]/60 hover:text-[#0D0F17]"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {/* Limit Price (if limit) */}
              {orderType === "limit" && (
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#0D0F17]/70">
                    Limit Price (USD)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder={market.markPrice.toString()}
                    value={limitPrice}
                    onChange={(e) => setLimitPrice(e.target.value)}
                    className="w-full rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] px-3 py-2 text-sm tabular-nums text-[#0D0F17] outline-none focus:border-[#0D0F17]"
                  />
                </div>
              )}

              {/* Size Input */}
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <label className="font-medium text-[#0D0F17]/70">
                    Size ({market.base})
                  </label>
                  <span className="text-[#0D0F17]/50 tabular-nums">
                    Notional: ${notionalValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </span>
                </div>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={sizeInput}
                  onChange={(e) => setSizeInput(e.target.value)}
                  className="w-full rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] px-3 py-2 text-sm tabular-nums text-[#0D0F17] outline-none focus:border-[#0D0F17]"
                />
              </div>

              {/* Leverage Slider */}
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#0D0F17]/70">Leverage</span>
                  <span className="font-semibold tabular-nums">{leverage}x</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={market.maxLeverage}
                  value={leverage}
                  onChange={(e) => setLeverage(Number(e.target.value))}
                  className="w-full accent-[#0D0F17]"
                />
                <div className="mt-1 flex justify-between text-[10px] text-[#0D0F17]/40 tabular-nums">
                  <span>1x</span>
                  <span>5x</span>
                  <span>10x</span>
                  <span>15x</span>
                  <span>{market.maxLeverage}x</span>
                </div>
              </div>

              {/* Margin & Risk Summary */}
              <div className="space-y-2 rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#0D0F17]/60">Required Margin</span>
                  <span className="font-medium tabular-nums">
                    ${requiredMargin.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#0D0F17]/60">Est. Liquidation Price</span>
                  <span className="font-medium tabular-nums">
                    ${liqPrice.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#0D0F17]/60">Execution Fee (0.05%)</span>
                  <span className="font-medium tabular-nums">
                    ${estFee.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={parsedSize <= 0}
                className="w-full rounded-lg bg-[#0D0F17] py-2.5 text-sm font-semibold text-[#FFFFFF] transition-opacity hover:opacity-90 disabled:opacity-40"
              >
                {side === "long" ? "Place Long Order" : "Place Short Order"}
              </button>

              {submittedOrder && (
                <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Simulated order routed: {submittedOrder}</span>
                </div>
              )}
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
