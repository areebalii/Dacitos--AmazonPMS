import { motion } from "framer-motion";
import { Shield, Building2, UserCheck, Wrench, ShieldAlert } from "lucide-react";

const services = [
  {
    icon: Shield,
    title: "Security Guard Services",
    description: "Armed & unarmed trained guards, static security personnel, and mobile patrol units.",
  },
  {
    icon: Building2,
    title: "Facility Management",
    description: "Comprehensive property maintenance, housekeeping, and corporate office operations support.",
  },
  {
    icon: UserCheck,
    title: "Manpower & Recruitment",
    description: "End-to-end recruitment solutions, permanent staffing, and temporary contract labor.",
  },
  {
    icon: ShieldAlert,
    title: "Event & VIP Security",
    description: "Bouncer deployment, VIP escorting, bodyguards, and crowds control for major events.",
  },
];

export function ServicesPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container max-w-6xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-medium text-indigo-400">
            What We Do
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
            Our Core Services
          </h1>
          <p className="text-zinc-400 mt-4 text-base md:text-lg">
            Tailored security, staffing, and facility management solutions engineered for efficiency and peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-all"
              >
                <div className="h-12 w-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-zinc-400 text-sm">{svc.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}