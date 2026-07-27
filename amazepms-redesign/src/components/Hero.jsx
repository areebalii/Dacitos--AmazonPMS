import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Play, ShieldCheck, TrendingUp, Users, Bed } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-36 pb-20 md:pt-48 md:pb-32 overflow-hidden flex flex-col items-center justify-center">
      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-4 relative z-10 text-center">
        {/* Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 text-xs font-medium text-zinc-300 mb-6 backdrop-blur-md"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Next-Gen Hospitality Operations Platform</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.1]"
        >
          Automate operations. <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400">
            Elevate guest experiences.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-base md:text-xl text-zinc-400 max-w-2xl mx-auto font-normal leading-relaxed"
        >
          The unified Property Management System designed for modern hotels, resorts, and vacation rentals. Real-time channel manager, revenue automation, and seamless check-ins.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#demo"
            className="px-6 py-3.5 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2 group"
          >
            Start Free Trial
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <button className="px-6 py-3.5 rounded-full font-semibold text-sm text-zinc-300 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 hover:text-white transition-all flex items-center gap-2">
            <Play className="w-4 h-4 fill-current text-indigo-400" />
            Watch 2-Min Demo
          </button>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 flex items-center justify-center gap-6 text-xs text-zinc-500"
        >
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> No credit card required</span>
          <span>•</span>
          <span>Instant 14-day setup</span>
        </motion.div>

        {/* Interactive Dashboard Card Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-14 relative mx-auto max-w-5xl rounded-2xl border border-zinc-800 bg-zinc-900/60 p-2 md:p-4 backdrop-blur-xl shadow-2xl shadow-indigo-500/10"
        >
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-950 p-4 md:p-6 overflow-hidden">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-xs text-zinc-500 font-mono">dashboard.amazepms.com</span>
              <div className="text-xs px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-400 font-medium">Live Analytics</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2 text-left">
              <div className="p-4 rounded-lg bg-zinc-900/80 border border-zinc-800">
                <div className="flex justify-between items-center text-xs text-zinc-400 mb-1">
                  <span>Occupancy Rate</span>
                  <Bed className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="text-2xl font-bold text-white">94.2%</div>
                <span className="text-xs text-emerald-400 font-medium">↑ +8.4% vs last month</span>
              </div>
              <div className="p-4 rounded-lg bg-zinc-900/80 border border-zinc-800">
                <div className="flex justify-between items-center text-xs text-zinc-400 mb-1">
                  <span>Monthly Revenue</span>
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-bold text-white">$142,850</div>
                <span className="text-xs text-emerald-400 font-medium">↑ +14.1% revenue boost</span>
              </div>
              <div className="p-4 rounded-lg bg-zinc-900/80 border border-zinc-800">
                <div className="flex justify-between items-center text-xs text-zinc-400 mb-1">
                  <span>Active Guests</span>
                  <Users className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-2xl font-bold text-white">318</div>
                <span className="text-xs text-zinc-400">across 4 properties</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}