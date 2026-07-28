import { useState } from "react";
import { FadeIn } from "../components/animations/FadeIn";
import {
  StaggerContainer,
  StaggerItem,
} from "../components/animations/Stagger";
import {
  Briefcase,
  GraduationCap,
  Send,
  CheckCircle2,
  MapPin,
  Clock,
  Upload,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const jobOpenings = [
  {
    id: "sec-01",
    title: "Senior Security Supervisor",
    category: "Security",
    location: "Corporate HQ / On-Site",
    type: "Full-Time",
    experience: "3+ Years",
    description:
      "Oversee day-to-day security operations, audit guard posts, handle emergency responses, and interface directly with corporate clients.",
    requirements: [
      "Ex-military or police background preferred",
      "Valid security supervisor certification",
      "Strong leadership and physical fitness standards",
    ],
  },
  {
    id: "fac-01",
    title: "Facility Management Executive",
    category: "Facility",
    location: "Commercial Complex",
    type: "Full-Time",
    experience: "2+ Years",
    description:
      "Manage site housekeeping, mechanical maintenance schedules, vendor contracts, and facility safety compliance audits.",
    requirements: [
      "Degree or Diploma in Facility Management / Hospitality",
      "Proficiency in operational logging and shift management",
      "Excellent client communication skills",
    ],
  },
  {
    id: "rec-01",
    title: "Talent Acquisition Coordinator",
    category: "Management",
    location: "Head Office",
    type: "Full-Time",
    experience: "1-3 Years",
    description:
      "Drive field recruitment drives, manage candidate background checks, statutory compliance documentation, and deployment onboarding.",
    requirements: [
      "Experience in high-volume manpower recruitment",
      "Knowledge of local labor laws and compliance",
      "Strong negotiation and interpersonal skills",
    ],
  },
];

const benefits = [
  {
    icon: CheckCircle2,
    title: "Competitive Compensation",
    desc: "Guaranteed on-time disbursements, statutory PF/ESI benefits, and performance bonuses.",
    color: "text-indigo-400",
  },
  {
    icon: TrendingUp,
    title: "Clear Career Growth",
    desc: "Structured advancement pathways from field personnel up to regional operations management.",
    color: "text-purple-400",
  },
  {
    icon: GraduationCap,
    title: "Certified Training Programs",
    desc: "Continuous tactical, emergency response, and soft skills training programs at no cost.",
    color: "text-emerald-400",
  },
];

export function CareersPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openJobId, setOpenJobId] = useState(null);
  const [appliedRole, setAppliedRole] = useState("Senior Security Supervisor");
  const [submitted, setSubmitted] = useState(false);

  const categories = ["All", "Security", "Facility", "Management"];

  const filteredJobs =
    selectedCategory === "All"
      ? jobOpenings
      : jobOpenings.filter((job) => job.category === selectedCategory);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-28 pb-20 min-h-screen relative overflow-hidden bg-zinc-950">
      {/* Background Decorative Blur Blobs */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-indigo-600/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[300px] bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-4 relative z-10">

        {/* HEADER SECTION */}
        <FadeIn direction="up" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Careers At AMAZE PMSPL</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Build a Impactful Career in{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">
              Security & Operations
            </span>
          </h1>

          <p className="text-zinc-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
            Join a disciplined workforce committed to excellence. We offer competitive pay, continuous training, and long-term professional growth.
          </p>
        </FadeIn>

        {/* BENEFITS STAGGER GRID */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <StaggerItem
                key={i}
                className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800/80 backdrop-blur-xl hover:border-zinc-700 transition-all duration-300 shadow-xl"
              >
                <div className="h-12 w-12 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center mb-5">
                  <Icon className={`w-6 h-6 ${b.color}`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{b.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {b.desc}
                </p>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* OPEN POSITIONS SECTION */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Current Openings
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Explore available roles across our divisions.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-zinc-900 border border-zinc-800 self-start">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${selectedCategory === cat
                      ? "bg-indigo-600 text-white shadow-md"
                      : "text-zinc-400 hover:text-white"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Job Accordion List */}
          <div className="space-y-4">
            {filteredJobs.map((job) => {
              const isOpen = openJobId === job.id;
              return (
                <div
                  key={job.id}
                  className="rounded-2xl bg-zinc-900/40 border border-zinc-800/80 overflow-hidden transition-all duration-300 hover:border-zinc-700"
                >
                  {/* Job Header Bar */}
                  <div
                    onClick={() => setOpenJobId(isOpen ? null : job.id)}
                    className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer select-none"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                          {job.category}
                        </span>
                        <span className="text-xs text-zinc-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {job.type}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-white">{job.title}</h3>
                      <div className="flex items-center gap-4 text-xs text-zinc-400 pt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-zinc-500" /> {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-3.5 h-3.5 text-zinc-500" />{" "}
                          {job.experience}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setAppliedRole(job.title);
                          document
                            .getElementById("application-form")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="px-4 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white text-xs font-bold transition-all border border-indigo-500/30"
                      >
                        Apply Now
                      </button>
                      <ChevronDown
                        className={`w-5 h-5 text-zinc-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                          }`}
                      />
                    </div>
                  </div>

                  {/* Smooth Accordion Height Animation */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-zinc-800/60 bg-zinc-950/40 space-y-4">
                          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                            {job.description}
                          </p>
                          <div>
                            <h4 className="text-xs font-bold text-zinc-200 uppercase tracking-wider mb-2">
                              Candidate Requirements:
                            </h4>
                            <ul className="space-y-1.5">
                              {job.requirements.map((req, idx) => (
                                <li
                                  key={idx}
                                  className="text-xs text-zinc-400 flex items-center gap-2"
                                >
                                  <ShieldCheck className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                                  <span>{req}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* APPLICATION FORM */}
        <FadeIn
          delay={0.1}
          className="max-w-2xl mx-auto"
        >
          <div
            id="application-form"
            className="p-8 sm:p-10 rounded-3xl bg-zinc-900/60 border border-zinc-800 backdrop-blur-xl shadow-2xl space-y-6"
          >
            <div>
              <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                Direct Application
              </span>
              <h2 className="text-2xl font-black text-white mt-1">
                Submit Your Resume
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Fill out your details below and our recruitment team will reach out within 48 hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h3 className="text-lg font-bold text-white">
                  Application Received!
                </h3>
                <p className="text-xs text-zinc-300">
                  Thank you for applying. Our talent acquisition coordinator will review your profile shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-300">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. John Doe"
                      className="w-full mt-1.5 px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-300">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+92 300 1234567"
                      className="w-full mt-1.5 px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-300">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="john@example.com"
                      className="w-full mt-1.5 px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-300">
                      Target Position
                    </label>
                    <select
                      value={appliedRole}
                      onChange={(e) => setAppliedRole(e.target.value)}
                      className="w-full mt-1.5 px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    >
                      <option>Senior Security Supervisor</option>
                      <option>Security Guard / Officer</option>
                      <option>Facility Management Executive</option>
                      <option>Talent Acquisition Coordinator</option>
                      <option>General Operations</option>
                    </select>
                  </div>
                </div>

                {/* File Upload UI */}
                <div>
                  <label className="text-xs font-semibold text-zinc-300">
                    Upload Resume / CV (PDF or DOCX)
                  </label>
                  <label className="mt-1.5 border-2 border-dashed border-zinc-800 hover:border-indigo-500/50 rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer bg-zinc-950/50 transition-colors">
                    <Upload className="w-6 h-6 text-zinc-400 mb-1" />
                    <span className="text-xs text-zinc-300 font-medium">
                      Click to upload or drag & drop
                    </span>
                    <span className="text-[10px] text-zinc-500 mt-0.5">
                      Max file size: 5MB
                    </span>
                    <input type="file" accept=".pdf,.doc,.docx" className="hidden" />
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 group"
                >
                  <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  <span>Submit Application</span>
                </button>
              </form>
            )}
          </div>
        </FadeIn>

      </div>
    </div>
  );
}