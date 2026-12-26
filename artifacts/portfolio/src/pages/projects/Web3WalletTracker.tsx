import { Link } from "wouter";
import { ArrowLeft, Layers, ShieldCheck, Activity } from "lucide-react";

export default function Web3WalletTracker() {
  return (
    <div className="min-h-screen bg-white text-[#0D0F17] px-4 sm:px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#666666] hover:text-[#0D0F17] mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Featured Work
        </Link>

        <div className="bg-[#F7F7F7] rounded-[28px] p-8 sm:p-12 mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F0FE] text-[#6D28D9] text-xs font-medium mb-4">
            <Layers className="w-3.5 h-3.5" />
            Web3 &amp; Multi-Chain · Demo
          </span>
          <h1
            className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] mb-4"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Multi-Chain Portfolio &amp; Wallet Tracker
          </h1>
          <p className="text-[16px] text-[#666666] leading-relaxed mb-8">
            Real-time on-chain analytics dashboard tracking wallet balances, token swaps, and smart contract interactions across Ethereum, Polygon, and Solana.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Activity, label: "Live On-Chain Feed", desc: "Real-time RPC & indexer data synchronization" },
              { icon: ShieldCheck, label: "Non-Custodial", desc: "Read-only wallet connection with zero key exposure" },
              { icon: Layers, label: "Multi-Chain Support", desc: "Ethereum, Polygon, BNB Chain, and Solana" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="bg-white rounded-[16px] p-5">
                  <Icon className="w-5 h-5 text-[#0D0F17] mb-3" />
                  <h3 className="font-semibold text-sm mb-1">{item.label}</h3>
                  <p className="text-xs text-[#666666]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
