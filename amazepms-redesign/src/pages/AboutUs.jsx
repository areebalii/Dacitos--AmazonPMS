import { motion } from "framer-motion";
import { ShieldCheck, Award, Users, CheckCircle2 } from "lucide-react";

export function AboutUs() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-medium text-indigo-400">
            Who We Are
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
            About AMAZE PMSPL
          </h1>
          <p className="text-zinc-400 mt-4 text-base md:text-lg">
            Amaze Property Management & Security Private Limited (PMSPL) delivers trusted security solutions, manpower recruitment, and facility management services across commercial and corporate sectors.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800">
            <ShieldCheck className="w-10 h-10 text-indigo-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Licensed Security</h3>
            <p className="text-sm text-zinc-400">
              Rigourously trained, background-verified security guards and supervisors for round-the-clock protection.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800">
            <Award className="w-10 h-10 text-purple-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Quality First</h3>
            <p className="text-sm text-zinc-400">
              ISO-certified operational standards, strict compliance procedures, and dedicated site monitoring.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800">
            <Users className="w-10 h-10 text-emerald-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Skilled Workforce</h3>
            <p className="text-sm text-zinc-400">
              Extensive recruitment pipeline connecting qualified professionals with top-tier corporate clients.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}