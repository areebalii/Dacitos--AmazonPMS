import { FadeIn } from "../components/animations/FadeIn";
import {
  StaggerContainer,
  StaggerItem,
} from "../components/animations/Stagger";
import {
  UserCheck,
  SearchCheck,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Building2,
  Users,
  ShieldCheck,
  FileCheck,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const recruitmentSteps = [
  {
    step: "01",
    icon: SearchCheck,
    title: "Sourcing & Screening",
    description:
      "Rigorous pre-screening, background verification, criminal history checks, and medical fitness assessments before candidates enter our talent pool.",
    highlights: ["Identity & Police Verification", "Physical & Medical Audits"],
  },
  {
    step: "02",
    icon: GraduationCap,
    title: "Specialized Training",
    description:
      "Role-specific training covering tactical response, soft skills, corporate etiquette, and facility management protocols.",
    highlights: ["SOP & Compliance Training", "Emergency Drills"],
  },
  {
    step: "03",
    icon: Briefcase,
    title: "Site Deployment",
    description:
      "Seamless integration with client operations, backed by dedicated field supervisors and 24/7 central command monitoring.",
    highlights: ["On-Site Orientation", "Real-Time Shift Tracking"],
  },
];

const staffingSolutions = [
  {
    icon: ShieldCheck,
    title: "Security Operations Staffing",
    desc: "Deployment of armed & unarmed security guards, chief security officers, static guards, and event bouncers.",
    accent: "text-indigo-400",
  },
  {
    icon: Building2,
    title: "Facility & Admin Personnel",
    desc: "Housekeeping staff, front desk executives, technical maintenance engineers, and operational coordinators.",
    accent: "text-purple-400",
  },
  {
    icon: Users,
    title: "Contract & Bulk Manpower",
    desc: "Scalable temporary or permanent workforce models tailored for industrial complexes, warehouses, and corporate parks.",
    accent: "text-emerald-400",
  },
];

const complianceMetrics = [
  "100% Police Verified Personnel",
  "Statutory PF & ESI Compliance",
  "Zero-Delay Payroll Management",
  "Dedicated On-Site Field Audits",
];

export function RecruitmentsPage() {
  return (
    <div className="pt-28 pb-20 min-h-screen relative overflow-hidden bg-zinc-950">
      {/* Background Glow Accents */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-indigo-600/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-10 w-[400px] h-[300px] bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="container max-w-7xl mx-auto px-4 relative z-10">

        {/* HERO HEADER */}
        <FadeIn direction="up" className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>End-to-End Staffing & Recruitment</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
            Connecting Top Talent With{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">
              Corporate Standards
            </span>
          </h1>

          <p className="text-zinc-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
            We bridge the gap between skilled job seekers and corporate requirements through screened selection, strict compliance, and site-ready deployment.
          </p>
        </FadeIn>

        {/* STAFFING CATEGORIES */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {staffingSolutions.map((sol, idx) => {
            const Icon = sol.icon;
            return (
              <StaggerItem
                key={idx}
                className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800/80 backdrop-blur-xl hover:border-zinc-700/80 transition-all duration-300 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="h-12 w-12 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center mb-6">
                    <Icon className={`w-6 h-6 ${sol.accent}`} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{sol.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {sol.desc}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* RECRUITMENT PIPELINE PROCESS */}
        <div className="mb-24">
          <FadeIn direction="up" className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-semibold text-purple-400">
              The AMAZE Standard
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
              Our 3-Stage Selection Pipeline
            </h2>
            <p className="text-zinc-400 text-sm mt-2">
              Every candidate deployed on-site passes through our comprehensive vetting methodology.
            </p>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recruitmentSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <StaggerItem
                  key={idx}
                  className="group relative p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 hover:border-indigo-500/40 transition-all duration-300 shadow-xl backdrop-blur-xl overflow-hidden flex flex-col justify-between"
                >
                  <span className="absolute top-6 right-6 font-mono font-black text-4xl text-zinc-800/80 group-hover:text-indigo-500/20 transition-colors select-none">
                    {step.step}
                  </span>

                  <div>
                    <div className="h-14 w-14 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center mb-6 text-indigo-400 shadow-inner group-hover:scale-105 transition-transform">
                      <Icon className="w-7 h-7" />
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                      {step.description}
                    </p>
                  </div>

                  <div className="border-t border-zinc-800/60 pt-4 space-y-2">
                    {step.highlights.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-xs text-zinc-300 font-medium"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* STATUTORY COMPLIANCE BAR */}
        <div className="mb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-10 rounded-3xl bg-zinc-900/30 border border-zinc-800/80 backdrop-blur-xl">
          <FadeIn direction="right" className="lg:col-span-5 space-y-4">
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400">
              100% Legal & Statutory Vetting
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Zero Liability. Complete Peace of Mind.
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              We handle all statutory requirements, labor law procedures, background checks, and payroll management so your internal teams can focus purely on operations.
            </p>
          </FadeIn>

          <FadeIn direction="left" className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {complianceMetrics.map((metric, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800/60"
              >
                <FileCheck className="w-5 h-5 text-indigo-400 shrink-0" />
                <span className="text-xs font-bold text-zinc-200">
                  {metric}
                </span>
              </div>
            ))}
          </FadeIn>
        </div>

        {/* CALL TO ACTION BANNER */}
        <FadeIn direction="up" className="relative rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-indigo-900/50 via-zinc-900 to-purple-900/50 border border-indigo-500/30 overflow-hidden text-center shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Looking To Fulfill Bulk Staffing Requirements?
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base">
              Connect with our recruitment officers today to discuss candidate profiles and custom manpower contracts.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <NavLink
                to="/contact"
                className="px-6 py-3.5 rounded-full font-bold text-xs text-white bg-indigo-600 hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2 group"
              >
                <span>Hire Manpower Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </NavLink>
              <NavLink
                to="/careers"
                className="px-6 py-3.5 rounded-full font-bold text-xs text-zinc-300 bg-zinc-900 border border-zinc-700 hover:text-white hover:bg-zinc-800 transition-all"
              >
                Apply As Candidate
              </NavLink>
            </div>
          </div>
        </FadeIn>

      </div>
    </div>
  );
}