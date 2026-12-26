import { useState, useEffect } from "react";
import { Mail, Calendar, ArrowUpRight, Send, CheckCircle2 } from "lucide-react";
import { SiWhatsapp, SiX } from "react-icons/si";

const serviceOptions = ["Web3 Design & Development", "Full Stack", "Content & Strategy"];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState<string>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("service") || serviceOptions[0];
  });

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail) setSelectedService(detail);
    };
    window.addEventListener("select-service", handler);
    return () => window.removeEventListener("select-service", handler);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-24 bg-[#F7F7F7] px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p
            className="text-sm font-medium text-[#666666] mb-2"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            Get In Touch
          </p>
          <h2
            className="text-[32px] sm:text-[44px] md:text-[52px] font-bold text-[#0D0F17] leading-[1.05] tracking-[-0.035em]"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Direct Contact
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Direct Channels & Meeting */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-[24px] p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-full bg-[#F7F7F7] flex items-center justify-center text-[#0D0F17]">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs text-[#666666]">Email</p>
                  <a
                    href="mailto:zunaid319@gmail.com"
                    className="text-[15px] font-semibold text-[#0D0F17] hover:underline"
                  >
                    zunaid319@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[24px] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#ECFDF5] flex items-center justify-center text-[#047857]">
                  <SiWhatsapp className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs text-[#666666]">WhatsApp</p>
                  <a
                    href="https://wa.me/8801754456783"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[15px] font-semibold text-[#0D0F17] hover:underline"
                  >
                    Message on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[24px] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#F7F7F7] flex items-center justify-center text-[#0D0F17]">
                  <SiX className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs text-[#666666]">X (Twitter)</p>
                  <a
                    href="https://x.com/IslamZunaid"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[15px] font-semibold text-[#0D0F17] hover:underline"
                  >
                    @IslamZunaid
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[24px] p-6 sm:p-8">
              <h3
                className="text-[18px] font-semibold text-[#0D0F17] mb-2"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Book a Free Meeting
              </h3>
              <p className="text-sm text-[#666666] mb-5 leading-relaxed">
                Have a product idea, Web3 project, or design system in mind? Let&apos;s jump on a quick 15-minute call.
              </p>
              <a
                href="mailto:zunaid319@gmail.com?subject=Free%20Discovery%20Call"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D0F17] text-white text-sm font-medium hover:scale-105 active:scale-95 transition-transform"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule Call</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Clean Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-[24px] p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#666666] mb-2">Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-[14px] bg-[#F7F7F7] text-[#0D0F17] text-sm outline-none focus:ring-2 focus:ring-[#0D0F17]/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#666666] mb-2">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-[14px] bg-[#F7F7F7] text-[#0D0F17] text-sm outline-none focus:ring-2 focus:ring-[#0D0F17]/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#666666] mb-2">Service</label>
                <div className="flex flex-wrap gap-2">
                  {serviceOptions.map((opt) => (
                    <button
                      type="button"
                      key={opt}
                      onClick={() => setSelectedService(opt)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        selectedService === opt
                          ? "bg-[#0D0F17] text-white"
                          : "bg-[#F7F7F7] text-[#666666] hover:text-[#0D0F17]"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#666666] mb-2">Message</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-[14px] bg-[#F7F7F7] text-[#0D0F17] text-sm outline-none focus:ring-2 focus:ring-[#0D0F17]/20 resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0D0F17] text-white text-sm font-medium hover:scale-105 active:scale-95 transition-transform cursor-pointer"
              >
                {submitted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Message Sent</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
