import { motion } from "framer-motion";
import {
  Calendar,
  Globe,
  Zap,
  BarChart3,
  ShieldCheck,
  KeyRound,
  Sparkles
} from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Central Reservation Engine",
    description: "Manage bookings, room allocations, and house cleaning status in a real-time drag-and-drop calendar matrix.",
    span: "md:col-span-2",
    accent: "from-indigo-500/20 via-purple-500/10 to-transparent",
    tag: "Core PMS",
  },
  {
    icon: Globe,
    title: "Zero-Overbooking Channel Manager",
    description: "Instant 2-way synchronization across Booking.com, Airbnb, Agoda, and Expedia.",
    span: "md:col-span-1",
    accent: "from-blue-500/20 via-indigo-500/10 to-transparent",
    tag: "Real-time Sync",
  },
  {
    icon: Zap,
    title: "AI Dynamic Pricing",
    description: "Automatically tweak room rates based on local city events, seasonal spikes, and regional demand.",
    span: "md:col-span-1",
    accent: "from-amber-500/20 via-orange-500/10 to-transparent",
    tag: "Yield Optimization",
  },
  {
    icon: BarChart3,
    title: "Financial & RevPAR Analytics",
    description: "Automated executive dashboards for ADR, Occupancy %, and direct booking attribution.",
    span: "md:col-span-2",
    accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
    tag: "Live Reporting",
  },
  {
    icon: KeyRound,
    title: "Contactless Mobile Check-In",
    description: "Allow guests to submit IDs, pay security deposits, and unlock digital keycards directly from their smartphones.",
    span: "md:col-span-3",
    accent: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
    tag: "Guest Experience",
  },
];

export function BentoFeatures() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background glow strip */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-medium text-indigo-400 mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" /> High-Performance Architecture
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold text-white tracking-tight"
          >
            Everything needed to run modern properties.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-zinc-400 text-base md:text-lg"
          >
            Replace fragmented software with a unified, high-speed hospitality operating system.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group relative rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-8 backdrop-blur-md hover:border-zinc-700 transition-all duration-300 overflow-hidden flex flex-col justify-between ${item.span}`}
              >
                {/* Subtle Hover Gradient Spotlight */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="h-12 w-12 rounded-xl bg-zinc-800/90 border border-zinc-700/60 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:border-indigo-500/50 transition-all duration-300 shadow-md">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 bg-zinc-800/50 border border-zinc-700/40 px-2.5 py-1 rounded-full">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Subtle Bottom Accent Indicator */}
                <div className="mt-8 pt-4 border-t border-zinc-800/60 flex items-center justify-between text-xs text-zinc-500">
                  <span>Automated Workflow</span>
                  <span className="group-hover:translate-x-1 transition-transform text-indigo-400">→</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}