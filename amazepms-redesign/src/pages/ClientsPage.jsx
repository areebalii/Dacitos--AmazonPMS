import { useState } from "react";
import { FadeIn } from "../components/animations/FadeIn";
import {
  StaggerContainer,
  StaggerItem,
} from "../components/animations/Stagger";
import {
  Building2,
  Factory,
  GraduationCap,
  ShoppingBag,
  Home,
  ShieldCheck,
  Star,
  Quote,
  ArrowRight,
  Sparkles,
  Award,
  CheckCircle2,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const clientSectors = [
  {
    icon: Building2,
    title: "Corporate IT Parks & Towers",
    count: "45+ Facilities",
    description: "Multi-tenant office complexes requiring high-level access control, visitor management systems, and 24/7 security monitoring.",
    badge: "Enterprise",
    accent: "text-indigo-400",
  },
  {
    icon: Factory,
    title: "Industrial & Logistics Hubs",
    count: "30+ Hubs",
    description: "Perimeter security, inventory loss prevention, heavy vehicle clearance logs, and strict safety protocol enforcement.",
    badge: "Industrial",
    accent: "text-purple-400",
  },
  {
    icon: ShoppingBag,
    title: "Retail Outlets & Malls",
    count: "80+ Stores",
    description: "Customer service security officers, crowd management during peak retail hours, and emergency response teams.",
    badge: "Commercial",
    accent: "text-emerald-400",
  },
  {
    icon: Home,
    title: "Residential Townships",
    count: "25+ Communities",
    description: "Gated entry point security, mobile night patrols, visitor verification apps integration, and facility housekeeping.",
    badge: "Residential",
    accent: "text-amber-400",
  },
  {
    icon: GraduationCap,
    title: "Educational Campuses",
    count: "15+ Institutions",
    description: "Student safety management, campus traffic regulation, incident prevention, and access management.",
    badge: "Institutional",
    accent: "text-cyan-400",
  },
  {
    icon: ShieldCheck,
    title: "Healthcare Facilities",
    count: "20+ Hospitals",
    description: "Discreet security officers, critical zone restrictions, emergency ward management, and sanitation support.",
    badge: "Healthcare",
    accent: "text-rose-400",
  },
];

const clientMetrics = [
  { value: "99.8%", label: "Client Satisfaction" },
  { value: "100%", label: "Statutory Compliance" },
  { value: "15 Min", label: "Max Emergency Response" },
  { value: "5+ Yrs", label: "Avg Client Relationship" },
];

const testimonials = [
  {
    quote: "AMAZE PMSPL transformed our site operations. Their guard discipline and response time during emergency audits are truly commendable.",
    author: "Operations Director",
    company: "Leading Tech Park Infrastructure",
  },
  {
    quote: "Finding fully compliant, police-verified security and housekeeping teams used to be a major headache. AMAZE made deployment seamless.",
    author: "Head of Facilities",
    company: "National Logistics & Warehousing Hub",
  },
];

export function ClientsPage() {
  return (
    <div className="pt-28 pb-20 min-h-screen relative overflow-hidden bg-zinc-950">
      {/* Background Glow Accents */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-indigo-600/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[400px] h-[300px] bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="container max-w-7xl mx-auto px-4 relative z-10">

        {/* HERO HEADER */}
        <FadeIn direction="up" className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Trusted Operational Partners</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
            Protecting Premier{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">
              Enterprise Brands
            </span>
          </h1>

          <p className="text-zinc-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
            We proudly protect, staff, and manage facilities for leading commercial hubs, IT parks, industrial complexes, and corporate enterprises across the region.
          </p>
        </FadeIn>

        {/* METRICS HIGHLIGHT BAR */}
        <FadeIn direction="up" className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 sm:p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-xl mb-24 shadow-2xl">
          {clientMetrics.map((metric, i) => (
            <div key={i} className="text-center p-2 sm:p-4">
              <div className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight font-mono">
                {metric.value}
              </div>
              <div className="text-xs sm:text-sm text-zinc-400 font-medium mt-1">
                {metric.label}
              </div>
            </div>
          ))}
        </FadeIn>

        {/* CLIENT SECTORS GRID */}
        <div className="mb-24">
          <FadeIn direction="up" className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-semibold text-purple-400">
              Sectors We Serve
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
              Tailored Sector Expertise
            </h2>
            <p className="text-zinc-400 text-sm mt-2">
              Customized Standard Operating Procedures (SOPs) engineered for specific site ecosystems.
            </p>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clientSectors.map((sector, idx) => {
              const Icon = sector.icon;
              return (
                <StaggerItem
                  key={idx}
                  className="group relative p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700/80 transition-all duration-300 shadow-xl backdrop-blur-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="h-12 w-12 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Icon className={`w-6 h-6 ${sector.accent}`} />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-zinc-950 border border-zinc-800 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                        {sector.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2">
                      {sector.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                      {sector.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-800/60 flex items-center justify-between text-xs font-semibold">
                    <span className="text-indigo-400 font-mono">{sector.count}</span>
                    <span className="text-zinc-500 group-hover:text-zinc-300 transition-colors flex items-center gap-1">
                      Full Management <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    </span>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* TESTIMONIALS SECTION */}
        <div className="mb-24">
          <FadeIn direction="up" className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400">
              Client Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
              What Operational Leaders Say
            </h2>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, idx) => (
              <StaggerItem
                key={idx}
                className="p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-xl relative flex flex-col justify-between"
              >
                <Quote className="w-10 h-10 text-indigo-500/20 mb-4" />
                <p className="text-zinc-300 text-sm leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>
                <div>
                  <h4 className="text-white font-bold text-sm">{t.author}</h4>
                  <p className="text-xs text-zinc-500 mt-0.5">{t.company}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* CALL TO ACTION BANNER */}
        <FadeIn direction="up" className="relative rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-indigo-900/50 via-zinc-900 to-purple-900/50 border border-indigo-500/30 overflow-hidden text-center shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Ready To Become Our Next Success Story?
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base">
              Schedule a comprehensive site risk assessment with our regional security director today.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <NavLink
                to="/contact"
                className="px-6 py-3.5 rounded-full font-bold text-xs text-white bg-indigo-600 hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2 group"
              >
                <span>Partner With Us</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </NavLink>
              <NavLink
                to="/services"
                className="px-6 py-3.5 rounded-full font-bold text-xs text-zinc-300 bg-zinc-900 border border-zinc-700 hover:text-white hover:bg-zinc-800 transition-all"
              >
                Explore Offerings
              </NavLink>
            </div>
          </div>
        </FadeIn>

      </div>
    </div>
  );
}