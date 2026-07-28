import { FadeIn } from "../components/animations/FadeIn";
import {
  StaggerContainer,
  StaggerItem,
} from "../components/animations/Stagger";
import {
  Shield,
  Building2,
  UserCheck,
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Cpu,
  ClipboardCheck,
  UserPlus,
  Headphones,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const services = [
  {
    icon: Shield,
    title: "Security Guard Services",
    description:
      "Armed & unarmed trained guards, static physical security, command center monitoring, and 24/7 mobile patrol response units.",
    features: [
      "Rigorous background verification",
      "Tactical & physical fitness certified",
      "On-site shift logs & supervisory audits",
    ],
    accent: "from-indigo-500/20 to-indigo-500/0",
    iconColor: "text-indigo-400",
    badge: "Most Requested",
  },
  {
    icon: Building2,
    title: "Integrated Facility Management",
    description:
      "Comprehensive facility operations, commercial housekeeping, technical maintenance, and environmental hygiene management.",
    features: [
      "Corporate & commercial maintenance",
      "ISO-compliant hygiene protocols",
      "Customized SLA-backed operations",
    ],
    accent: "from-purple-500/20 to-purple-500/0",
    iconColor: "text-purple-400",
  },
  {
    icon: UserCheck,
    title: "Manpower & Recruitment",
    description:
      "End-to-end talent sourcing, permanent staffing, temporary contract labor, and specialized administrative support hiring.",
    features: [
      "High-volume recruitment pipeline",
      "Complete labor compliance & PF/ESI",
      "Pre-vetted skill evaluations",
    ],
    accent: "from-emerald-500/20 to-emerald-500/0",
    iconColor: "text-emerald-400",
  },
  {
    icon: ShieldAlert,
    title: "Event & VIP Protection",
    description:
      "Bouncer deployment, executive bodyguards, VIP escorting, venue threat assessments, and crowd management for major events.",
    features: [
      "Discreet executive protection",
      "Crowd control & access management",
      "Rapid threat mitigation drills",
    ],
    accent: "from-amber-500/20 to-amber-500/0",
    iconColor: "text-amber-400",
  },
];

const processSteps = [
  {
    icon: ClipboardCheck,
    step: "01",
    title: "Site Audit & Assessment",
    desc: "We perform a thorough risk & requirement analysis of your property or operational site.",
  },
  {
    icon: UserPlus,
    title: "Tailored Deployment",
    step: "02",
    desc: "Vetted personnel with site-specific training are deployed with custom SOPs.",
  },
  {
    icon: Headphones,
    step: "03",
    title: "24/7 Oversight & Support",
    desc: "Our central command monitors shift compliance, field logs, and emergency escalations.",
  },
];

export function ServicesPage() {
  return (
    <div className="pt-28 pb-20 min-h-screen relative overflow-hidden bg-zinc-950">
      {/* Background Decorative Blur Accents */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-indigo-600/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[400px] h-[300px] bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="container max-w-7xl mx-auto px-4 relative z-10">

        {/* HEADER SECTION */}
        <FadeIn direction="up" className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Operational Solutions</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
            Tailored Solutions For{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">
              Security & Operations
            </span>
          </h1>

          <p className="text-zinc-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
            Engineered to safeguard assets, maintain compliance, and optimize workforce deployment for corporate, commercial, and industrial facilities.
          </p>
        </FadeIn>

        {/* SERVICES GRID WITH REUSABLE STAGGER */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <StaggerItem
                key={svc.title}
                className="group relative p-8 sm:p-10 rounded-3xl bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700/80 transition-all duration-300 shadow-xl overflow-hidden flex flex-col justify-between"
              >
                {/* Subtle Hover Gradient Glow */}
                <div
                  className={`absolute inset-0 bg-gradient-to-b ${svc.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="h-14 w-14 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform duration-300">
                      <Icon className={`w-7 h-7 ${svc.iconColor}`} />
                    </div>

                    {svc.badge && (
                      <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                        {svc.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
                    {svc.title}
                  </h3>

                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    {svc.description}
                  </p>

                  {/* Bullet Checklist */}
                  <ul className="space-y-2.5 mb-8 border-t border-zinc-800/60 pt-6">
                    {svc.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2.5 text-xs text-zinc-300 font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <NavLink
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-bold text-zinc-300 group-hover:text-white transition-colors"
                  >
                    <span>Request Custom Quote</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </NavLink>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* HOW WE OPERATE / PROCESS SECTION */}
        <div className="mb-24">
          <FadeIn direction="up" className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-semibold text-purple-400">
              Operational Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
              How We Deliver Excellence
            </h2>
            <p className="text-zinc-400 text-sm mt-2">
              A structured 3-step execution methodology ensuring complete client control and safety compliance.
            </p>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {processSteps.map((p, idx) => {
              const Icon = p.icon;
              return (
                <StaggerItem
                  key={idx}
                  className="p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-xl relative"
                >
                  <span className="absolute top-6 right-6 font-mono font-black text-3xl text-zinc-800 select-none">
                    {p.step}
                  </span>
                  <div className="h-12 w-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {p.desc}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* CALL TO ACTION BANNER */}
        <FadeIn direction="up" className="relative rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-indigo-900/50 via-zinc-900 to-purple-900/50 border border-indigo-500/30 overflow-hidden text-center shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Need A Customized Manpower or Guard Plan?
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base">
              Speak with our regional operational managers to draft a tailored security deployment plan for your site.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <NavLink
                to="/contact"
                className="px-6 py-3.5 rounded-full font-bold text-xs text-white bg-indigo-600 hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2 group"
              >
                <span>Get Immediate Proposal</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </NavLink>
            </div>
          </div>
        </FadeIn>

      </div>
    </div>
  );
}