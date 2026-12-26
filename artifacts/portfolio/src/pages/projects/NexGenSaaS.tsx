import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, TrendingUp, Users, DollarSign, Activity } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const metricsData = {
  "7D": [
    { name: "Mon", Users: 800, Revenue: 2100 },
    { name: "Tue", Users: 950, Revenue: 2400 },
    { name: "Wed", Users: 900, Revenue: 2200 },
    { name: "Thu", Users: 1100, Revenue: 2800 },
    { name: "Fri", Users: 1200, Revenue: 3100 },
    { name: "Sat", Users: 1050, Revenue: 2700 },
    { name: "Sun", Users: 1150, Revenue: 3000 },
  ],
  "30D": [
    { name: "Week 1", Users: 3200, Revenue: 9500 },
    { name: "Week 2", Users: 4100, Revenue: 11200 },
    { name: "Week 3", Users: 3800, Revenue: 10800 },
    { name: "Week 4", Users: 5200, Revenue: 14800 },
  ],
  "90D": [
    { name: "Month 1", Users: 14000, Revenue: 38000 },
    { name: "Month 2", Users: 18500, Revenue: 51000 },
    { name: "Month 3", Users: 23000, Revenue: 67000 },
  ],
};

const transactions = [
  { id: "TX-1001", client: "Acme Corp", status: "Paid", amount: "$1,200", date: "Aug 08, 2026" },
  { id: "TX-1002", client: "Delta LLC", status: "Paid", amount: "$850", date: "Aug 07, 2026" },
  { id: "TX-1003", client: "Vortex Inc", status: "Pending", amount: "$2,100", date: "Aug 06, 2026" },
  { id: "TX-1004", client: "Sphere Agency", status: "Paid", amount: "$150", date: "Aug 05, 2026" },
];

export default function NexGenSaaS() {
  const [range, setRange] = useState<"7D" | "30D" | "90D">("30D");

  return (
    <div className="min-h-screen bg-white text-[#0D0F17] px-4 sm:px-6 py-16">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#666666] hover:text-[#0D0F17] mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Recent Projects
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#F7F7F7] text-[#0D0F17] text-xs font-medium mb-3">
              B2B Analytics Platform
            </span>
            <h1
              className="text-3xl sm:text-5xl font-bold tracking-[-0.03em]"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              NexGen SaaS Studio
            </h1>
          </div>
          <div className="flex items-center gap-1 bg-[#F7F7F7] p-1 rounded-full">
            {(["7D", "30D", "90D"] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  range === r ? "bg-[#0D0F17] text-white" : "text-[#666666] hover:text-[#0D0F17]"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: "Monthly Recurring Revenue", value: "$46,300", icon: DollarSign },
            { label: "Active Workspaces", value: "1,420", icon: Users },
            { label: "Net Retention", value: "108.4%", icon: TrendingUp },
          ].map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div key={kpi.label} className="bg-[#F7F7F7] rounded-[20px] p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-[#666666]">{kpi.label}</span>
                  <Icon className="w-4 h-4 text-[#0D0F17]" />
                </div>
                <p
                  className="text-2xl font-bold text-[#0D0F17]"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  {kpi.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Chart */}
        <div className="bg-[#F7F7F7] rounded-[24px] p-6 sm:p-8 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <Activity className="w-4 h-4 text-[#0D0F17]" />
            <h2 className="text-base font-semibold">Revenue &amp; User Growth ({range})</h2>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metricsData[range]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E6E6E6" />
                <XAxis dataKey="name" stroke="#666666" fontSize={12} />
                <YAxis stroke="#666666" fontSize={12} />
                <Tooltip />
                <Area type="monotone" dataKey="Revenue" stroke="#0D0F17" fill="#0D0F17" fillOpacity={0.08} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Invoices */}
        <div className="bg-[#F7F7F7] rounded-[24px] p-6 sm:p-8">
          <h2 className="text-base font-semibold mb-4">Recent Billing Activity</h2>
          <div className="divide-y divide-[#E6E6E6]">
            {transactions.map((tx) => (
              <div key={tx.id} className="py-3 flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-[#0D0F17]">{tx.client}</p>
                  <p className="text-xs text-[#666666]">{tx.id} · {tx.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-[#0D0F17]">{tx.amount}</p>
                  <span className="text-xs text-[#666666]">{tx.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
