import { useState } from "react";
import { FadeIn } from "../components/animations/FadeIn";
import {
  StaggerContainer,
  StaggerItem,
} from "../components/animations/Stagger";
import {
  ShieldCheck,
  Award,
  Users,
  CheckCircle2,
  Target,
  Eye,
  ArrowRight,
  Sparkles,
  Lock,
  ChevronRight,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const companyStats = [
  { value: "10+", label: "Years Experience" },
  { value: "1,200+", label: "Deployed Personnel" },
  { value: "99.8%", label: "Client Retention Rate" },
  { value: "24/7", label: "Command Center Support" },
];

const pillars = [
  {
    icon: ShieldCheck,
    title: "Licensed & Vetted Security",
    description:
      "Every security officer undergoes exhaustive background verification, physical fitness audits, and tactical threat response training before site deployment.",
    accentColor: "from-indigo-500/20 to-purple-500/0",
    iconColor: "text-indigo-400",
    borderColor: "group-hover:border-indigo-500/50",
  },
  {
    icon: Award,
    title: "ISO-Certified Quality",
    description:
      "We strictly adhere to ISO operational protocols, continuous supervisor audit logs, and compliance standards for corporate and industrial facilities.",
    accentColor: "from-purple-500/20 to-pink-500/0",
    iconColor: "text-purple-400",
    borderColor: "group-hover:border-purple-500/50",
  },
  {
    icon: Users,
    title: "End-To-End Manpower",
    description:
      "Our comprehensive talent pipelines source, train, and manage specialized administrative, facility, and security teams tailored to client requirements.",
    accentColor: "from-emerald-500/20 to-teal-500/0",
    iconColor: "text-emerald-400",
    borderColor: "group-hover:border-emerald-500/50",
  },
];

const coreValues = [
  "Strict Statutory & Labor Compliance",
  "Real-Time Mobile Patrol Monitoring",
  "Rapid Emergency Response Units",
  "Tailored Industry-Specific SOPs",
  "Zero-Tolerance Safety Protocols",
  "Transparent Performance Reporting",
];

export function AboutUs() {
  const [activeTab, setActiveTab] = useState("mission");

  return (
    <div className="pt-28 pb-20 min-h-screen relative overflow-hidden bg-zinc-950">
      {/* Background Decorative Gradient Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-2/3 right-10 w-[400px] h-[300px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container max-w-7xl mx-auto px-4 relative z-10">

        {/* HERO HEADER */}
        <FadeIn direction="up" className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Pioneering Security & Facility Excellence</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.1]">
            Protecting Assets. Elevating Standards.{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">
              AMAZE PMSPL
            </span>
          </h1>

          <p className="text-zinc-400 mt-6 text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Amaze Property Management & Security Private Limited delivers top-tier corporate security, specialized manpower recruitment, and integrated facility management solutions engineered for seamless business operation.
          </p>
        </FadeIn>

        {/* STATS HIGHLIGHT BAR */}
        <FadeIn direction="up" className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 sm:p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-xl mb-24 shadow-2xl">
          {companyStats.map((stat, i) => (
            <div key={i} className="text-center p-4">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight font-mono">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-zinc-400 font-medium mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </FadeIn>

        {/* CORE PILLARS / SERVICES EXCELLENCE */}
        <div className="mb-24">
          <FadeIn direction="up" className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Built On Integrity & Uncompromising Standards
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-xl mx-auto">
              Our core operational framework combines state-of-the-art security management with vetted human intelligence.
            </p>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem
                  key={idx}
                  className={`group relative p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800/80 hover:bg-zinc-900/90 ${pillar.borderColor} transition-all duration-300 shadow-xl overflow-hidden flex flex-col justify-between`}
                >
                  {/* Subtle Card Glow Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-b ${pillar.accentColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                  <div>
                    <div className="h-14 w-14 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300">
                      <Icon className={`w-7 h-7 ${pillar.iconColor}`} />
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                      {pillar.title}
                    </h3>

                    <p className="text-zinc-400 text-sm leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-zinc-800/60 flex items-center gap-2 text-xs font-semibold text-zinc-300 group-hover:text-white transition-colors">
                    <span>Learn More</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* MISSION / VISION TABS SECTION */}
        <div className="mb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <FadeIn direction="right" className="lg:col-span-6 space-y-6">
            <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-medium text-purple-400">
              Strategic Vision
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Driven By Purpose. Oriented Towards Security.
            </h2>

            <p className="text-zinc-400 text-base leading-relaxed">
              We empower corporate enterprises, industrial parks, and commercial spaces to operate with complete tranquility through risk mitigation, proactive surveillance, and trained manpower.
            </p>

            {/* Interactive Tab Controls */}
            <div className="flex gap-2 p-1.5 rounded-2xl bg-zinc-900 border border-zinc-800 max-w-md">
              <button
                onClick={() => setActiveTab("mission")}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all ${activeTab === "mission"
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-zinc-400 hover:text-white"
                  }`}
              >
                Our Mission
              </button>
              <button
                onClick={() => setActiveTab("vision")}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all ${activeTab === "vision"
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-zinc-400 hover:text-white"
                  }`}
              >
                Our Vision
              </button>
            </div>

            {/* Tab Content Box */}
            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 min-h-[140px] flex items-center">
              {activeTab === "mission" ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm">
                    <Target className="w-4 h-4" /> Mission Statement
                  </div>
                  <p className="text-zinc-300 text-sm leading-relaxed">
                    To set the benchmark in property management & protection services by integrating disciplined manpower, state-of-the-art monitoring systems, and proactive customer support.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
                    <Eye className="w-4 h-4" /> Strategic Vision
                  </div>
                  <p className="text-zinc-300 text-sm leading-relaxed">
                    To become the premier choice for corporate property security across the country, celebrated for zero-incident safety records, innovation, and ethical manpower recruitment.
                  </p>
                </div>
              )}
            </div>
          </FadeIn>

          {/* VALUES CHECKLIST GRID */}
          <FadeIn direction="left" className="lg:col-span-6 p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800 backdrop-blur-xl relative">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Lock className="w-5 h-5 text-indigo-400" /> Key Differentiators
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {coreValues.map((val, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-800/60"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs font-medium text-zinc-300 leading-snug">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* CALL TO ACTION BANNER */}
        <FadeIn direction="up" className="relative rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-indigo-900/50 via-zinc-900 to-purple-900/50 border border-indigo-500/30 overflow-hidden text-center shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Ready To Upgrade Your Site Security & Staffing?
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base">
              Get in touch with our security operations team today for a custom proposal tailored to your premises.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <NavLink
                to="/contact"
                className="px-6 py-3.5 rounded-full font-bold text-xs text-white bg-indigo-600 hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2 group"
              >
                <span>Request Detailed Quote</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </NavLink>
              <NavLink
                to="/services"
                className="px-6 py-3.5 rounded-full font-bold text-xs text-zinc-300 bg-zinc-900 border border-zinc-700 hover:text-white hover:bg-zinc-800 transition-all"
              >
                Explore Services
              </NavLink>
            </div>
          </div>
        </FadeIn>

      </div>
    </div>
  );
}