import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Sarah Jenkins",
    role: "Founder, TechStart",
    badge: "Verified Client",
    quote:
      "The MVP he built for us wasn't just functional, it was beautiful. He understood our vision instantly and executed it with surgical precision. A true partner.",
  },
  {
    name: "David Chen",
    role: "Marketing Director",
    badge: "Verified Client",
    quote:
      "His social media strategies and design systems completely transformed our online presence. The graphic design work is top-tier, and the analytics prove it.",
  },
  {
    name: "Elena Rodriguez",
    role: "Freelance Designer",
    badge: "Mentorship Graduate",
    quote:
      "His career advising sessions gave me the exact roadmap I needed. I went from struggling to find clients to being booked out for months.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#F7F7F7] px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p
            className="text-sm font-medium text-[#666666] mb-2"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            Client Impact
          </p>
          <h2
            className="text-[32px] sm:text-[44px] md:text-[52px] font-bold text-[#0D0F17] leading-[1.05] tracking-[-0.035em] mb-3"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Reviews &amp; Feedback
          </h2>
          <p
            className="text-[15px] text-[#666666]"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            100% Client Satisfaction Score
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white rounded-[24px] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-1 text-[#0D0F17]">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#0D0F17]" />
                    ))}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#F7F7F7] text-[#666666] text-xs font-medium">
                    {r.badge}
                  </span>
                </div>

                <p
                  className="text-[15px] text-[#0D0F17] leading-[160%] mb-6"
                  style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                >
                  &ldquo;{r.quote}&rdquo;
                </p>
              </div>

              <div>
                <p
                  className="font-semibold text-[#0D0F17] text-[15px]"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  {r.name}
                </p>
                <p
                  className="text-xs text-[#666666]"
                  style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                >
                  {r.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
