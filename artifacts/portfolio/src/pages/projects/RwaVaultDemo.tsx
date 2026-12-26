import { useState } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Coins,
  FileCheck2,
  Landmark,
  Lock,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

type VaultKey = "treasury" | "credit" | "gold";

interface VaultAllocation {
  id: VaultKey;
  label: string;
  ticker: string;
  apy: string;
  tvl: string;
  maturity: string;
  custodian: string;
  minAllocation: string;
  liquidity: string;
  backingRatio: string;
  summary: string;
  instruments: {
    name: string;
    cusip: string;
    weight: string;
    yield: string;
    duration: string;
  }[];
  attestations: string[];
}

const VAULTS: Record<VaultKey, VaultAllocation> = {
  treasury: {
    id: "treasury",
    label: "US Treasury Bills",
    ticker: "USTB-V1",
    apy: "5.18%",
    tvl: "$142.6M",
    maturity: "28–91 Days",
    custodian: "BNY Mellon Institutional Custody",
    minAllocation: "$100,000",
    liquidity: "T+0 Same-Day USDC",
    backingRatio: "100.4%",
    summary:
      "Short-duration U.S. sovereign obligations held in bankruptcy-remote segregated accounts, tokenized 1:1 with daily NAV oracle attestations.",
    instruments: [
      {
        name: "US Treasury Bill 08/26",
        cusip: "912797KL0",
        weight: "46.0%",
        yield: "5.22%",
        duration: "42 Days",
      },
      {
        name: "US Treasury Bill 09/26",
        cusip: "912797KM8",
        weight: "34.5%",
        yield: "5.16%",
        duration: "71 Days",
      },
      {
        name: "Overnight Tri-Party Repo",
        cusip: "REPO-ON-01",
        weight: "19.5%",
        yield: "5.11%",
        duration: "1 Day",
      },
    ],
    attestations: [
      "Daily Proof-of-Reserve via Chainlink Institutional",
      "Monthly SOC 2 Type II & GAAP NAV Audit",
      "ERC-3643 Permissioned Transfer Compliance",
    ],
  },
  credit: {
    id: "credit",
    label: "Private Credit",
    ticker: "PCRD-V2",
    apy: "9.45%",
    tvl: "$68.4M",
    maturity: "6–18 Months",
    custodian: "Anchorage Digital Bank",
    minAllocation: "$250,000",
    liquidity: "Monthly Redemption Window",
    backingRatio: "118.0%",
    summary:
      "Senior-secured, asset-backed corporate facilities underwritten with institutional covenants and over-collateralized real-world receivables.",
    instruments: [
      {
        name: "Senior Secured Trade Finance Pool",
        cusip: "PC-TF-204",
        weight: "42.0%",
        yield: "9.80%",
        duration: "9 Months",
      },
      {
        name: "Investment-Grade Equipment Lease",
        cusip: "PC-EQ-118",
        weight: "33.0%",
        yield: "9.15%",
        duration: "14 Months",
      },
      {
        name: "Short-Term Liquidity Buffer (USTB)",
        cusip: "912797KL0",
        weight: "25.0%",
        yield: "5.20%",
        duration: "30 Days",
      },
    ],
    attestations: [
      "Independent Credit Rating & Covenant Monitoring",
      "First-Lien UCC-1 Perfected Security Interest",
      "Quarterly Big-4 Valuation & Impairment Review",
    ],
  },
  gold: {
    id: "gold",
    label: "Gold-Backed",
    ticker: "XAU-V1",
    apy: "2.15%",
    tvl: "$54.2M",
    maturity: "Perpetual",
    custodian: "Brink's Zurich & London Vaults",
    minAllocation: "$50,000",
    liquidity: "T+1 Physical or USDC",
    backingRatio: "100.0%",
    summary:
      "Allocated LBMA Good Delivery physical bullion bars stored in Swiss high-security vaults, paired with conservative institutional gold-lease yield.",
    instruments: [
      {
        name: "LBMA 400oz Allocated Bullion",
        cusip: "XAU-ZRH-01",
        weight: "72.0%",
        yield: "1.40%",
        duration: "Allocated",
      },
      {
        name: "Bullion Lease Facility (Tier-1)",
        cusip: "XAU-LSE-09",
        weight: "28.0%",
        yield: "4.08%",
        duration: "90 Days",
      },
    ],
    attestations: [
      "Serial-Numbered Bar List Published Daily",
      "Bi-Annual Physical Weight & Assay Inspection",
      "Full Lloyd's of London All-Risk Specie Insurance",
    ],
  },
};

export default function RwaVaultDemo() {
  const [activeVault, setActiveVault] = useState<VaultKey>("treasury");
  const current = VAULTS[activeVault];

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#0D0F17]"
      style={{ fontFamily: "'Instrument Sans', sans-serif" }}
    >
      {/* Top Editorial Bar */}
      <header className="border-b border-[#0D0F17]/10 bg-[#FFFFFF]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0D0F17]/70 transition-colors hover:text-[#0D0F17]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Recent Projects
          </Link>
          <div className="flex items-center gap-3 text-xs font-medium tracking-wide text-[#0D0F17]/60 uppercase">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              Mainnet Settlement Active
            </span>
            <span className="hidden sm:inline text-[#0D0F17]/25">|</span>
            <span className="hidden sm:inline">ERC-3643 Institutional</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        {/* Hero Section */}
        <section className="mb-12 grid gap-8 border-b border-[#0D0F17]/10 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#0D0F17]/55 uppercase">
              Institutional Real-World Asset Protocol
            </p>
            <h1
              className="text-4xl font-semibold tracking-tight text-[#0D0F17] sm:text-5xl"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Sovereign &amp; Real-World Asset Treasury Vault
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#0D0F17]/70">
              On-chain liquidity infrastructure for qualified institutions.
              Access tokenized U.S. Treasury Bills, senior-secured private
              credit, and allocated physical bullion with daily Proof-of-Reserve
              attestations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-4">
            <div className="rounded-lg border border-[#0D0F17]/10 bg-[#F7F7F7] p-4">
              <p className="text-xs font-medium text-[#0D0F17]/55 uppercase">
                Total Value Locked
              </p>
              <p
                className="mt-1 text-2xl font-semibold text-[#0D0F17]"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                $265.2M
              </p>
            </div>
            <div className="rounded-lg border border-[#0D0F17]/10 bg-[#F7F7F7] p-4">
              <p className="text-xs font-medium text-[#0D0F17]/55 uppercase">
                Blended Net APY
              </p>
              <p
                className="mt-1 text-2xl font-semibold text-[#0D0F17]"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                5.68%
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Vault Allocation Tabs */}
        <section aria-label="Vault Allocations">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex rounded-lg border border-[#0D0F17]/12 bg-[#F7F7F7] p-1">
              {(["treasury", "credit", "gold"] as VaultKey[]).map((key) => {
                const item = VAULTS[key];
                const isActive = activeVault === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveVault(key)}
                    className={`rounded-md px-4 py-2 text-sm font-medium transition-all ${
                      isActive
                        ? "bg-[#0D0F17] text-[#FFFFFF] shadow-sm"
                        : "text-[#0D0F17]/70 hover:text-[#0D0F17]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-[#0D0F17]/60">
              <Lock className="h-3.5 w-3.5" />
              <span>Qualified Purchaser &amp; KYB Verified</span>
            </div>
          </div>

          {/* Active Vault Overview Card */}
          <div className="rounded-xl border border-[#0D0F17]/12 bg-[#F7F7F7] p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-6 border-b border-[#0D0F17]/10 pb-6">
              <div className="max-w-2xl">
                <div className="mb-2 flex items-center gap-2.5">
                  <span className="rounded border border-[#0D0F17]/15 bg-[#FFFFFF] px-2.5 py-0.5 text-xs font-semibold tracking-wider text-[#0D0F17]">
                    {current.ticker}
                  </span>
                  <span className="text-xs font-medium text-[#0D0F17]/55">
                    Custodian: {current.custodian}
                  </span>
                </div>
                <h2
                  className="text-2xl font-semibold text-[#0D0F17] sm:text-3xl"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  {current.label}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#0D0F17]/70">
                  {current.summary}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0D0F17] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
                >
                  Allocate Capital
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Key Vault Metrics */}
            <div className="my-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              <div className="rounded-lg border border-[#0D0F17]/10 bg-[#FFFFFF] p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#0D0F17]/55">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Net APY
                </div>
                <p className="mt-1.5 text-xl font-semibold text-[#0D0F17]">
                  {current.apy}
                </p>
              </div>

              <div className="rounded-lg border border-[#0D0F17]/10 bg-[#FFFFFF] p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#0D0F17]/55">
                  <Landmark className="h-3.5 w-3.5" />
                  Vault TVL
                </div>
                <p className="mt-1.5 text-xl font-semibold text-[#0D0F17]">
                  {current.tvl}
                </p>
              </div>

              <div className="rounded-lg border border-[#0D0F17]/10 bg-[#FFFFFF] p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#0D0F17]/55">
                  <Building2 className="h-3.5 w-3.5" />
                  Maturity
                </div>
                <p className="mt-1.5 text-base font-semibold text-[#0D0F17]">
                  {current.maturity}
                </p>
              </div>

              <div className="rounded-lg border border-[#0D0F17]/10 bg-[#FFFFFF] p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#0D0F17]/55">
                  <Coins className="h-3.5 w-3.5" />
                  Min. Ticket
                </div>
                <p className="mt-1.5 text-base font-semibold text-[#0D0F17]">
                  {current.minAllocation}
                </p>
              </div>

              <div className="rounded-lg border border-[#0D0F17]/10 bg-[#FFFFFF] p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#0D0F17]/55">
                  <FileCheck2 className="h-3.5 w-3.5" />
                  Settlement
                </div>
                <p className="mt-1.5 text-base font-semibold text-[#0D0F17]">
                  {current.liquidity}
                </p>
              </div>

              <div className="rounded-lg border border-[#0D0F17]/10 bg-[#FFFFFF] p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#0D0F17]/55">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Backing Ratio
                </div>
                <p className="mt-1.5 text-base font-semibold text-[#0D0F17]">
                  {current.backingRatio}
                </p>
              </div>
            </div>

            {/* Underlying Instruments Table & Attestations */}
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="overflow-hidden rounded-lg border border-[#0D0F17]/10 bg-[#FFFFFF] lg:col-span-8">
                <div className="border-b border-[#0D0F17]/10 px-5 py-3.5">
                  <h3 className="text-sm font-semibold text-[#0D0F17]">
                    Underlying Portfolio Composition
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#0D0F17]/10 bg-[#F7F7F7]/60 text-xs text-[#0D0F17]/60 uppercase">
                      <tr>
                        <th className="px-5 py-3 font-medium">Instrument</th>
                        <th className="px-5 py-3 font-medium">Identifier</th>
                        <th className="px-5 py-3 font-medium">Weight</th>
                        <th className="px-5 py-3 font-medium">Yield</th>
                        <th className="px-5 py-3 font-medium">Duration</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0D0F17]/10">
                      {current.instruments.map((inst) => (
                        <tr key={inst.cusip} className="hover:bg-[#F7F7F7]/40">
                          <td className="px-5 py-3.5 font-medium text-[#0D0F17]">
                            {inst.name}
                          </td>
                          <td className="px-5 py-3.5 font-mono text-xs text-[#0D0F17]/65">
                            {inst.cusip}
                          </td>
                          <td className="px-5 py-3.5 text-[#0D0F17]">
                            {inst.weight}
                          </td>
                          <td className="px-5 py-3.5 font-medium text-[#0D0F17]">
                            {inst.yield}
                          </td>
                          <td className="px-5 py-3.5 text-[#0D0F17]/70">
                            {inst.duration}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-lg border border-[#0D0F17]/10 bg-[#FFFFFF] p-5 lg:col-span-4">
                <h3 className="text-sm font-semibold text-[#0D0F17]">
                  Compliance &amp; Custody Attestations
                </h3>
                <ul className="mt-4 space-y-3">
                  {current.attestations.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#0D0F17]/75"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D0F17]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
