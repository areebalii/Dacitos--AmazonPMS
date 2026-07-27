import { motion } from "framer-motion";
import { Sparkles, Calendar, CheckCircle } from "lucide-react";

export function Demo() {
  return (
    <div className="pt-36 pb-20 container max-w-4xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-medium text-indigo-400 mb-4">
          <Sparkles className="w-3.5 h-3.5" /> Book a Personalized Walkthrough
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white">
          See AmazePMS in Action
        </h1>
        <p className="mt-4 text-zinc-400 text-base md:text-lg">
          Schedule a 15-minute live demo customized to your property type and room count.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start bg-zinc-900/50 border border-zinc-800 p-6 md:p-8 rounded-2xl backdrop-blur-xl">
        {/* Value props column */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white">What you'll discover:</h2>
          <ul className="space-y-4 text-sm text-zinc-300">
            {[
              "Real-time Channel Manager sync (zero overbookings)",
              "Automated dynamic pricing rules for max revenue",
              "1-click guest check-in & contactless guest portal",
              "Custom financial reporting & revenue analytics",
            ].map((point, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Form column */}
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4 bg-zinc-950 p-6 rounded-xl border border-zinc-800">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Full Name</label>
            <input
              type="text"
              placeholder="Alex Morgan"
              className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Work Email</label>
            <input
              type="email"
              placeholder="alex@resort.com"
              className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Property Type</label>
            <select className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm text-zinc-300 focus:outline-none focus:border-indigo-500 transition-colors">
              <option>Boutique Hotel</option>
              <option>Resort / Hotel Chain</option>
              <option>Vacation Rentals / Airbnb</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-lg font-semibold text-sm text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 transition-all shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            Schedule Demo
          </button>
        </form>
      </div>
    </div>
  );
}