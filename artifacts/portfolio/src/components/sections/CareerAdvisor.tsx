import { motion } from "framer-motion";
import { Sparkles, Calendar, ArrowRight } from "lucide-react";

export function CareerAdvisor() {
  return (
    <section className="py-20 bg-gradient-to-b from-[#141414] via-[#1a0507] to-[#141414] relative overflow-hidden border-t border-neutral-800">
      {/* Red ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#E50914]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="container px-4 md:px-8 mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto bg-[#181818]/90 border border-neutral-800 rounded-xl p-8 sm:p-12 shadow-2xl backdrop-blur-md"
        >
          <div className="inline-flex items-center gap-2 bg-[#E50914]/20 border border-[#E50914]/40 px-3 py-1 rounded-full text-[#E50914] text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Special Feature · Mentorship
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white mb-4 leading-tight">
            Helping <span className="text-[#E50914]">500+</span> Students Launch Freelancing Careers.
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 mb-8 max-w-xl mx-auto leading-relaxed">
            Turn your passion into a sustainable remote business. Receive actionable feedback, portfolio reviews, and a proven strategy to land your first international client.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center justify-center gap-2 bg-[#E50914] hover:bg-red-700 text-white font-bold px-8 py-3.5 rounded-md text-sm sm:text-base transition-all duration-200 shadow-lg hover:scale-105 active:scale-95 w-full sm:w-auto"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Mentorship Session</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
