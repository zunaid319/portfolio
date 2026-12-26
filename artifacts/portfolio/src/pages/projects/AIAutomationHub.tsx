import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Play, CheckCircle2, Clock, Cpu, Webhook, FileText } from "lucide-react";

const workflows = [
  {
    id: "client-brief",
    name: "Client Brief → Spec & Estimate",
    trigger: "Webhook · Typeform",
    model: "Claude 3.7 Sonnet",
    latency: "1.4s",
    status: "Active",
    steps: [
      { label: "Ingest Brief", detail: "Parse scope, budget & timeline", icon: Webhook },
      { label: "Model Routing", detail: "Generate technical architecture", icon: Cpu },
      { label: "Deliverable", detail: "Export Notion spec & Slack alert", icon: FileText },
    ],
  },
  {
    id: "seo-digest",
    name: "Competitor Changelog Monitor",
    trigger: "Cron · Daily 09:00",
    model: "Gemini 2.5 Pro",
    latency: "2.1s",
    status: "Active",
    steps: [
      { label: "Fetch Updates", detail: "Scrape release notes & RSS feeds", icon: Webhook },
      { label: "Summarize Diff", detail: "Extract pricing & feature changes", icon: Cpu },
      { label: "Team Digest", detail: "Post structured summary to Slack", icon: FileText },
    ],
  },
];

export default function AIAutomationHub() {
  const [selectedId, setSelectedId] = useState(workflows[0].id);
  const [lastRun, setLastRun] = useState<string | null>(null);

  const active = workflows.find((w) => w.id === selectedId) || workflows[0];

  const handleSimulateRun = () => {
    setLastRun(`Completed "${active.name}" in ${active.latency} · 200 OK`);
  };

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
            <span className="inline-block px-3 py-1 rounded-full bg-[#EEF6FF] text-[#1D4ED8] text-xs font-medium mb-3">
              AI-Assisted Product · Interactive Demo
            </span>
            <h1
              className="text-3xl sm:text-5xl font-bold tracking-[-0.03em]"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              AI Workflow &amp; Automation Hub
            </h1>
          </div>

          <button
            onClick={handleSimulateRun}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D0F17] text-white text-sm font-medium hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            <Play className="w-4 h-4" />
            Run Pipeline
          </button>
        </div>

        {lastRun && (
          <div className="mb-6 px-4 py-3 rounded-[14px] bg-[#ECFDF5] text-[#047857] text-sm font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{lastRun}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Workflow Selector */}
          <div className="md:col-span-4 space-y-3">
            {workflows.map((wf) => {
              const isSelected = wf.id === active.id;
              return (
                <button
                  key={wf.id}
                  onClick={() => {
                    setSelectedId(wf.id);
                    setLastRun(null);
                  }}
                  className={`w-full text-left p-5 rounded-[20px] transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#0D0F17] text-white"
                      : "bg-[#F7F7F7] text-[#0D0F17] hover:bg-[#EFEFEF]"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-2 opacity-70">
                    <span>{wf.trigger}</span>
                    <span>{wf.latency}</span>
                  </div>
                  <p className="font-semibold text-sm">{wf.name}</p>
                </button>
              );
            })}
          </div>

          {/* Pipeline Inspector */}
          <div className="md:col-span-8 bg-[#F7F7F7] rounded-[24px] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-[#E6E6E6]">
              <div>
                <h2
                  className="text-xl font-semibold text-[#0D0F17]"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  {active.name}
                </h2>
                <p className="text-xs text-[#666666] mt-0.5">
                  Model: {active.model} · Avg Latency: {active.latency}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#047857] text-xs font-medium">
                <Clock className="w-3.5 h-3.5" />
                {active.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {active.steps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={step.label} className="bg-white rounded-[16px] p-5">
                    <div className="flex items-center justify-between mb-3">
                      <Icon className="w-4 h-4 text-[#0D0F17]" />
                      <span className="text-[11px] font-medium text-[#666666]">0{idx + 1}</span>
                    </div>
                    <h3 className="font-semibold text-sm text-[#0D0F17] mb-1">{step.label}</h3>
                    <p className="text-xs text-[#666666] leading-relaxed">{step.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
