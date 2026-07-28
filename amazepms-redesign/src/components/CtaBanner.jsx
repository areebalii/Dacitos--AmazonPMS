import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export function CtaBanner() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-gradient-to-r from-indigo-950 via-zinc-900 to-purple-950 border border-indigo-500/30 p-10 md:p-16 text-center overflow-hidden shadow-2xl"
        >
          {/* Subtle Glow Spheres */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-medium mb-6 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-indigo-300" /> Ready to upgrade your operations?
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Transform your hotel operations today.
            </h2>

            <p className="mt-4 text-zinc-300 text-sm md:text-base leading-relaxed">
              Join thousands of hoteliers automated by AmazePMS. Setup takes less than 15 minutes with zero hardware required.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/demo"
                className="px-8 py-4 rounded-full font-bold text-sm text-zinc-950 bg-white hover:bg-zinc-100 transition-all shadow-xl flex items-center gap-2 group"
              >
                Book Your Personal Demo
                <ArrowRight className="w-4 h-4 text-zinc-950 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}