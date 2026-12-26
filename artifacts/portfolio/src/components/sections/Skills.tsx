import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Cpu, Palette, Layers, TrendingUp, CheckCircle2 } from "lucide-react";

interface SkillItem {
  name: string;
  type: "capability" | "tech" | "tool";
  important?: boolean;
}

interface Category {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  items: SkillItem[];
}

const categories: Category[] = [
  {
    id: "web3",
    name: "Blockchain & Web3",
    icon: Layers,
    items: [
      { name: "Prediction Market Platforms", type: "capability", important: true },
      { name: "Wallet Connectivity & Multi-Chain UX", type: "capability", important: true },
      { name: "Smart Contract Ecosystem Integration", type: "capability" },
      { name: "Ethereum", type: "tech" },
      { name: "Solidity", type: "tech" },
      { name: "Polygon", type: "tech" },
      { name: "Solana", type: "tech" },
      { name: "Ethers.js / Viem", type: "tool" },
      { name: "WalletConnect", type: "tool" },
      { name: "MetaMask", type: "tool" },
    ]
  },
  {
    id: "web-tech",
    name: "Web & Tech",
    icon: Terminal,
    items: [
      { name: "AI-Assisted Web Development", type: "capability", important: true },
      { name: "HTML & CSS", type: "tech" },
      { name: "Bootstrap", type: "tech" },
      { name: "WordPress & Elementor", type: "capability" },
      { name: "WooCommerce", type: "tech" },
      { name: "Shopify", type: "tech" },
      { name: "AI / No-Code / Low-Code MVP Development", type: "capability", important: true },
      { name: "Replit", type: "tool" },
      { name: "Antigravity", type: "tool" },
      { name: "Claude", type: "tool" },
      { name: "Gemini", type: "tool" },
      { name: "Firebase Studio", type: "tool" },
      { name: "Bolt", type: "tool" },
      { name: "Git & GitHub", type: "tool" },
      { name: "Deployment & Hosting", type: "capability" },
      { name: "Firebase & Database Development", type: "capability" },
      { name: "n8n Automation", type: "capability", important: true },
      { name: "Docker", type: "tool" }
    ]
  },
  {
    id: "ai",
    name: "AI",
    icon: Cpu,
    items: [
      { name: "ChatGPT", type: "tool" },
      { name: "Gemini", type: "tool" },
      { name: "Claude", type: "tool" },
      { name: "Ideogram", type: "tool" },
      { name: "Nano Banana", type: "tool" },
      { name: "Veo", type: "tool" },
      { name: "AI-Assisted Coding", type: "capability", important: true },
      { name: "AI Product Development", type: "capability", important: true },
      { name: "Prompt Engineering", type: "capability" },
      { name: "AI-Powered SaaS & MVP Development", type: "capability", important: true },
      { name: "AI-Assisted Content Creation", type: "capability" }
    ]
  },
  {
    id: "design",
    name: "Graphic Design",
    icon: Palette,
    items: [
      { name: "Brand & Visual Identity", type: "capability", important: true },
      { name: "Website Design", type: "capability", important: true },
      { name: "Motion Graphics", type: "capability" },
    ]
  },
  {
    id: "ux-product",
    name: "UX & Product",
    icon: Layers,
    items: [
      { name: "User Experience (UX)", type: "capability", important: true },
      { name: "User Flows", type: "capability" },
      { name: "Information Architecture", type: "capability" },
      { name: "Wireframing", type: "capability" },
      { name: "Prototyping", type: "capability" },
      { name: "Interface Design", type: "capability" },
      { name: "Responsive Design", type: "capability" },
      { name: "Design Systems", type: "capability" },
      { name: "SaaS Product Design", type: "capability", important: true },
      { name: "MVP Product Development", type: "capability", important: true },
      { name: "UX-Focused AI App Development", type: "capability", important: true }
    ]
  },
  {
    id: "marketing",
    name: "Digital Marketing & E-com",
    icon: TrendingUp,
    items: [
      { name: "Digital Marketing", type: "capability", important: true },
      { name: "Social Media Marketing", type: "capability" },
      { name: "Content Creation", type: "capability" },
      { name: "E-commerce Development", type: "capability", important: true },
      { name: "Shopify", type: "tech" },
      { name: "WooCommerce", type: "tech" },
      { name: "Product & Brand Positioning", type: "capability", important: true },
      { name: "Facebook Marketing", type: "capability" },
      { name: "Instagram Marketing", type: "capability" },
      { name: "Pinterest Marketing", type: "capability" },
      { name: "Digital Products", type: "capability" },
      { name: "Print-on-Demand", type: "capability" }
    ]
  }
];

const pipelineSteps = [
  { label: "Idea", desc: "Conceptualization & Validation" },
  { label: "UX", desc: "Flows & Information Arch" },
  { label: "Design", desc: "Visuals & Identity" },
  { label: "AI", desc: "Prompting & SaaS Logic" },
  { label: "Development", desc: "No-Code & Vibe Coding" },
  { label: "Launch", desc: "Deployment & Setup" },
  { label: "Marketing", desc: "Ad Campaigns & Traffic" }
];

export function Skills() {
  const [activeTab, setActiveTab] = useState("web-tech");

  const activeCategory = categories.find((c) => c.id === activeTab) || categories[0];

  const groupedItems = useMemo(() => {
    const capabilities = activeCategory.items.filter((item) => item.type === "capability");
    const technologies = activeCategory.items.filter((item) => item.type === "tech");
    const tools = activeCategory.items.filter((item) => item.type === "tool");
    return { capabilities, technologies, tools };
  }, [activeCategory]);

  return (
    <section className="py-24 bg-white px-4 sm:px-6" id="skills">
      <div className="mx-auto max-w-6xl">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p
            className="text-sm font-medium text-[#666666] mb-2"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            Capabilities
          </p>
          <h2
            className="text-[32px] sm:text-[44px] md:text-[52px] font-bold text-[#0D0F17] leading-[1.05] tracking-[-0.035em] mb-3"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Tools &amp; Capabilities
          </h2>
          <p
            className="text-[15px] text-[#666666]"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            The disciplines, technologies, and AI copilots I use to take products from idea to launch.
          </p>
        </div>

        {/* Category Pill Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#0D0F17] text-white"
                    : "bg-[#F7F7F7] text-[#666666] hover:text-[#0D0F17]"
                }`}
                style={{ fontFamily: "'Instrument Sans', sans-serif" }}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="bg-[#F7F7F7] rounded-[24px] p-6 sm:p-10"
          >
            <div className="grid md:grid-cols-2 gap-8">
              {groupedItems.capabilities.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xs font-semibold text-[#666666] uppercase tracking-wider">
                    Capabilities &amp; Strategies
                  </h3>
                  <ul className="space-y-2.5">
                    {groupedItems.capabilities.map((item) => (
                      <li
                        key={item.name}
                        className="bg-white text-[#0D0F17] font-medium flex items-center gap-3 px-4 py-3 rounded-[14px] text-sm"
                      >
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-[#0D0F17]" />
                        <span>{item.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {(groupedItems.technologies.length > 0 || groupedItems.tools.length > 0) && (
                <div className="space-y-6">
                  {groupedItems.technologies.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-xs font-semibold text-[#666666] uppercase tracking-wider">
                        Technologies
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {groupedItems.technologies.map((item) => (
                          <span
                            key={item.name}
                            className="bg-white text-[#0D0F17] font-medium px-3.5 py-1.5 rounded-full text-xs"
                          >
                            {item.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {groupedItems.tools.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-xs font-semibold text-[#666666] uppercase tracking-wider">
                        Tools &amp; Copilots
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {groupedItems.tools.map((item) => (
                          <span
                            key={item.name}
                            className="bg-white text-[#0D0F17] font-medium px-3.5 py-1.5 rounded-full text-xs"
                          >
                            {item.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
