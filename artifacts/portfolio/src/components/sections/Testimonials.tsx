import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    rank: "1",
    name: "Sarah Jenkins",
    role: "Founder, TechStart",
    badge: "Most Viewed Review",
    rating: "5.0",
    quote: "The MVP they built for us wasn't just functional, it was beautiful. They understood our vision instantly and executed it with surgical precision. A true partner.",
  },
  {
    rank: "2",
    name: "David Chen",
    role: "Marketing Director",
    badge: "Verified Client",
    rating: "5.0",
    quote: "Their social media strategies and design systems completely transformed our online presence. The graphic design work is top-tier, and the analytics prove it.",
  },
  {
    rank: "3",
    name: "Elena Rodriguez",
    role: "Freelance Designer",
    badge: "Mentorship Graduate",
    rating: "5.0",
    quote: "The career advising sessions gave me the exact roadmap I needed. I went from struggling to find clients to being booked out for months.",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-[#141414] relative border-t border-neutral-800" id="testimonials">
      <div className="container px-4 md:px-8 mx-auto">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-neutral-800">
          <div>
            <span className="text-[#E50914] text-xs font-extrabold uppercase tracking-widest">
              Top Ranked
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Top 10 in Client Impact & Reviews
            </h2>
          </div>
          <span className="text-xs text-neutral-400 hidden sm:inline-block">
            100% Client Satisfaction Score
          </span>
        </div>

        {/* Netflix Top 10 Styled Cards with Giant Number Typography */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative flex items-center bg-[#181818] rounded-md p-6 border border-neutral-800 hover:border-neutral-600 transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Giant Netflix Top 10 Number */}
              <div className="text-7xl sm:text-8xl font-black text-neutral-800 group-hover:text-[#E50914]/20 transition-colors select-none w-20 flex-shrink-0 leading-none">
                {r.rank}
              </div>

              {/* Review Content */}
              <div className="flex flex-col justify-between flex-grow pl-2">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex text-[#E50914]">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] bg-neutral-800 text-neutral-300 font-bold px-2 py-0.5 rounded">
                    {r.badge}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed italic mb-4">
                  "{r.quote}"
                </p>

                <div className="pt-2 border-t border-neutral-800/80">
                  <h4 className="font-bold text-white text-sm group-hover:text-[#E50914] transition-colors">
                    {r.name}
                  </h4>
                  <p className="text-xs text-neutral-400">{r.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
