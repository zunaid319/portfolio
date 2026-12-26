import { useState } from "react";
import { ArrowUpRight, Copy, Check, Linkedin } from "lucide-react";
import { SiX, SiWhatsapp, SiGithub } from "react-icons/si";
import profileImg from "../../assets/footer-portrait.png";
import signatureImg from "../../assets/signature.png";

const marqueePhrases = [
  "Coffee",
  "Flow State",
  "Learning Every Day",
  "Exploring AI",
  "Staying Curious",
  "Deep Research",
];

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("zunaid319@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loop = [...marqueePhrases, ...marqueePhrases, ...marqueePhrases];

  return (
    <footer className="relative bg-white overflow-hidden">
      {/* Overlapping B&W Cutout Portrait anchored to bottom-left of screen */}
      <img
        src={profileImg}
        alt="Zunaid Islam"
        className="hidden lg:block absolute left-0 bottom-0 w-[520px] xl:w-[660px] h-auto object-contain grayscale pointer-events-none select-none z-20"
      />
      {/* Text Marquee Strip */}
      <div className="relative w-full bg-[#F7F7F7] border-y border-[#E6E6E6] py-5 overflow-hidden mb-10">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#F7F7F7] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#F7F7F7] to-transparent z-10" />
        <div className="flex w-max items-center gap-8 animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused]">
          {loop.map((phrase, idx) => (
            <span
              key={`${phrase}-${idx}`}
              className="text-[20px] sm:text-[26px] text-[#0D0F17] whitespace-nowrap flex items-center gap-8"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              <span>{phrase}</span>
              <span className="text-[#666666]">·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="px-4 sm:px-8 pb-10 pt-2">
        <div className="relative max-w-7xl mx-auto bg-[#0D0F17] text-white rounded-[32px] sm:rounded-[44px] py-16 sm:py-24 px-8 sm:px-16">

          <div className="flex flex-col items-center text-center">
            <h2
              className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] mb-3"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Good ideas. Bad ideas. All welcome.
            </h2>
            <p
              className="text-sm sm:text-base text-white/60 mb-8"
              style={{ fontFamily: "'Instrument Sans', sans-serif" }}
            >
              Send them all. We&apos;ll shape it together.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 mb-7">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0D0F17] text-sm font-medium hover:scale-105 active:scale-95 transition-transform"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? "Email Copied" : "Copy Email"}</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-3 mb-10">
              {[
                { label: "X", href: "https://x.com/IslamZunaid", icon: SiX },
                { label: "WhatsApp", href: "https://wa.me/8801754456783", icon: SiWhatsapp },
                { label: "GitHub", href: "https://github.com", icon: SiGithub },
                { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-[#0D0F17] transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

            {/* Handwritten Signature */}
            <img
              src={signatureImg}
              alt="Zunaid Islam signature"
              className="w-44 sm:w-52 h-auto object-contain mb-6 select-none pointer-events-none"
            />

            <p className="text-xs text-white/50">
              Made with curiosity, care &amp; coffee. &nbsp;·&nbsp; © 2026 Zunaid Islam. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
