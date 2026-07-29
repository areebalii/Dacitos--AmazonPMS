import { useState } from "react";
import { FadeIn } from "../components/animations/FadeIn";
import {
  StaggerContainer,
  StaggerItem,
} from "../components/animations/Stagger";
import {
  ShieldCheck,
  Users,
  Building2,
  Clock,
  Award,
  Radio,
  FileCheck2,
  Sparkles,
  Zap,
  TrendingUp,
  UserCheck,
  MapPin,
  CheckCircle2,
} from "lucide-react";

const keyMetrics = [
  {
    value: "1,200+",
    label: "Active Field Personnel",
    subtext: "Police-verified & medically certified",
    color: "from-indigo-500 to-indigo-400",
    accent: "text-indigo-400",
  },
  {
    value: "65+",
    label: "Enterprise Facilities",
    subtext: "Commercial, IT Parks & Industrial",
    color: "from-purple-500 to-purple-400",
    accent: "text-purple-400",
  },
  {
    value: "24/7/365",
    label: "Command Center Ops",
    subtext: "Real-time dispatch & monitoring",
    color: "from-emerald-500 to-emerald-400",
    accent: "text-emerald-400",
  },
  {
    value: "100%",
    label: "Statutory Compliance",
    subtext: "PF, ESI, & Minimum Wage aligned",
    color: "from-amber-500 to-amber-400",
    accent: "text-amber-400",
  },
];

const pillars = [
  {
    icon: ShieldCheck,
    title: "Vetted & Trained Personnel",
    description:
      "Rigorous background checks, police verification, and intensive physical and tactical SOP training prior to site deployment.",
    tags: ["Police Verified", "Fire Safety Trained", "First Aid Certified"],
  },
  {
    icon: Radio,
    title: "Centralized Command Center",
    description:
      "State-of-the-art 24/7 monitoring hub coordinating field supervisors, emergency quick-response teams (QRT), and shift logs.",
    tags: ["24/7 Monitoring", "QRT Support", "GPS Fleet Logs"],
  },
  {
    icon: FileCheck2,
    title: "Zero-Liability Legal Compliance",
    description:
      "100% adherence to labor laws, PF/ESI contributions, statutory audits, and comprehensive site risk insurance.",
    tags: ["PF & ESI Compliant", "ISO Standardized", "Audit Ready"],
  },
  {
    icon: TrendingUp,
    title: "Rapid Deployment & Scalability",
    description:
      "Ability to deploy trained security and facility manpower on short notice for large-scale industrial or corporate sites.",
    tags: ["Quick Onboarding", "Backup Units", "Multi-City Presence"],
  },
];

const capacityBreakdown = [
  { category: "Manned Guarding Division", count: "850+ Guards", ratio: "70%" },
  { category: "Facility & Housekeeping Operations", count: "250+ Staff", ratio: "20%" },
  { category: "Quick Response & Escort Units", count: "100+ Officers", ratio: "10%" },
];

export function StrengthPage() {
  return (
    <div className="pt-28 pb-20 min-h-screen relative overflow-hidden bg-zinc-950">
      {/* Background Decorative Glow Accents */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-indigo-600/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[400px] h-[300px] bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="container max-w-7xl mx-auto px-4 relative z-10">

        {/* HERO HEADER */}
        <FadeIn direction="up" className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Institutional Capacity</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
            Our Operational{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">
              Strengths & Capacity
            </span>
          </h1>

          <p className="text-zinc-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
            Driven by disciplined manpower, rigorous compliance frameworks, and 24/7 central dispatch systems engineered to protect large-scale enterprise assets.
          </p>
        </FadeIn>

        {/* METRICS SHOWCASE GRID */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {keyMetrics.map((metric, idx) => (
            <StaggerItem key={idx}>
              <div className="p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-xl hover:border-zinc-700/80 transition-all shadow-xl h-full flex flex-col justify-between group">
                <div>
                  <div
                    className={`text-4xl sm:text-5xl font-black tracking-tight font-mono bg-gradient-to-r ${metric.color} bg-clip-text text-transparent mb-2 group-hover:scale-105 transition-transform origin-left`}
                  >
                    {metric.value}
                  </div>
                  <h3 className="text-base font-bold text-white mb-1">
                    {metric.label}
                  </h3>
                </div>
                <p className="text-xs text-zinc-500 mt-3 border-t border-zinc-800/60 pt-3">
                  {metric.subtext}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CORE OPERATIONAL PILLARS */}
        <div className="mb-24">
          <FadeIn direction="up" className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-semibold text-purple-400">
              Core Pillars
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
              Built On Infrastructure & Trust
            </h2>
            <p className="text-zinc-400 text-sm mt-2">
              Why leading IT parks, factories, and commercial hubs rely on our operational capacity.
            </p>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={idx}>
                  <div className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800/80 backdrop-blur-xl hover:border-indigo-500/40 transition-all duration-300 shadow-xl h-full flex flex-col justify-between">
                    <div>
                      <div className="h-12 w-12 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center mb-6 text-indigo-400">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-800/60">
                      {pillar.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-3 py-1 rounded-xl bg-zinc-950 border border-zinc-800 text-[11px] font-medium text-zinc-300 flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* WORKFORCE DISTRIBUTION BANNER */}
        <FadeIn direction="up" className="p-8 sm:p-12 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-xl">
          <div className="max-w-3xl mb-10">
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400">
              Workforce Allocation
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3">
              Deployment Strength Breakdown
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Structured division of specialized field force readiness across operational domains.
            </p>
          </div>

          <div className="space-y-6">
            {capacityBreakdown.map((item, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-xs sm:text-sm font-bold">
                  <span className="text-white">{item.category}</span>
                  <span className="text-indigo-400 font-mono">{item.count}</span>
                </div>
                <div className="w-full h-3 rounded-full bg-zinc-950 border border-zinc-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-1000"
                    style={{ width: item.ratio }}
                  />
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

      </div>
    </div>
  );
}