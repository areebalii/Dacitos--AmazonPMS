import { useState } from "react";
import { FadeIn } from "../components/animations/FadeIn";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Building2,
  Users,
  MessageSquare,
  HelpCircle,
  ChevronDown,
} from "lucide-react";

const contactDetails = [
  {
    icon: Phone,
    title: "Direct Operations Line",
    detail: "+91 (800) 555-0199",
    subtext: "Mon-Sat: 8:00 AM - 8:00 PM",
    action: "tel:+918005550199",
    color: "text-indigo-400",
  },
  {
    icon: Mail,
    title: "Corporate Inquiries",
    detail: "info@amazepmspl.com",
    subtext: "24/7 Command Center Support",
    action: "mailto:info@amazepmspl.com",
    color: "text-purple-400",
  },
  {
    icon: MapPin,
    title: "Headquarters",
    detail: "AMAZE PMSPL Towers, Suite 402",
    subtext: "Corporate Business Park, Sector 62",
    action: "#map",
    color: "text-emerald-400",
  },
  {
    icon: Clock,
    title: "Emergency Response",
    detail: "24/7 Dispatch Unit",
    subtext: "Immediate site deployment support",
    action: "#emergency",
    color: "text-rose-400",
  },
];

const serviceOptions = [
  "Security Guarding",
  "Facility Management",
  "Bulk Staffing / Recruitment",
  "VIP / Event Security",
  "Site Security Audit",
];

const faqs = [
  {
    q: "How fast can security guards be deployed to our site?",
    a: "Standard site deployments typically take 24–48 hours following a site survey. Emergency backup units can be dispatched within hours.",
  },
  {
    q: "Are all AMAZE personnel police-verified?",
    a: "Yes. 100% of our security officers and facility personnel undergo police background verification, physical medical fitness audits, and role-specific SOP training.",
  },
  {
    q: "Do you handle legal labor and statutory compliance?",
    a: "Absolutely. We strictly manage statutory compliance, PF/ESI contributions, minimum wage regulations, and site insurance coverage.",
  },
];

export function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "Security Guarding",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Process form submission logic
    setIsSubmitted(true);
  };

  return (
    <div className="pt-28 pb-20 min-h-screen relative overflow-hidden bg-zinc-950">
      {/* Background Glow Accents */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-indigo-600/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[400px] h-[300px] bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="container max-w-7xl mx-auto px-4 relative z-10">

        {/* HERO HEADER */}
        <FadeIn direction="up" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>24/7 Operational Support</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
            Let’s Discuss Your{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">
              Security & Staffing
            </span>
          </h1>

          <p className="text-zinc-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
            Need a site audit, bulk manpower deployment, or corporate facility management proposal? Reach out to our team today.
          </p>
        </FadeIn>

        {/* QUICK CONTACT INFO CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {contactDetails.map((item, idx) => {
            const Icon = item.icon;
            return (
              <FadeIn direction="up" key={idx}>
                <a
                  href={item.action}
                  className="group block p-6 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/80 transition-all duration-300 backdrop-blur-xl h-full"
                >
                  <div className="h-10 w-10 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <Icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm font-bold text-white tracking-tight group-hover:text-indigo-300 transition-colors">
                    {item.detail}
                  </p>
                  <p className="text-[11px] text-zinc-500 mt-1">{item.subtext}</p>
                </a>
              </FadeIn>
            );
          })}
        </div>

        {/* MAIN CONTACT FORM & DETAILS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-24">

          {/* LEFT: FORM BOX */}
          <FadeIn direction="right" className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-zinc-900/50 border border-zinc-800/80 backdrop-blur-xl shadow-2xl relative">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-indigo-400" />
                  Request A Proposal
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Fill out the form below and our operations manager will respond within 24 hours.
                </p>
              </div>

              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="h-16 w-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Inquiry Received!</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto">
                    Thank you for contacting AMAZE PMSPL. Our regional supervisor will review your requirements and get in touch shortly.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-zinc-800 text-xs font-bold text-zinc-300 hover:text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* SERVICE SELECTOR */}
                  <div>
                    <label className="text-xs font-bold text-zinc-300 block mb-2">
                      Select Requirement Service
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {serviceOptions.map((srv) => (
                        <button
                          type="button"
                          key={srv}
                          onClick={() => setFormData({ ...formData, service: srv })}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${formData.service === srv
                              ? "bg-indigo-600 text-white border border-indigo-500"
                              : "bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200"
                            }`}
                        >
                          {srv}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* TWO COLUMN INPUTS */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-zinc-400 block mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-zinc-400 block mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-zinc-400 block mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-zinc-400 block mb-1.5">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        placeholder="Company Name"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* TEXTAREA */}
                  <div>
                    <label className="text-xs font-bold text-zinc-400 block mb-1.5">
                      Specific Requirements & Location Details *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Describe your property type, required headcount, shift schedules, or specific needs..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                    />
                  </div>

                  {/* SUBMIT BUTTON */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 group"
                  >
                    <span>Submit Proposal Request</span>
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </FadeIn>

          {/* RIGHT: WHY WORK WITH US & FAQS */}
          <FadeIn direction="left" className="lg:col-span-5 space-y-8">
            {/* VALUE PROPOSITION BOX */}
            <div className="p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-xl space-y-6">
              <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-400" />
                Why Clients Choose AMAZE
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">24/7 Command Support</h4>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Direct connection to central dispatchers for immediate site support.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Custom SLA Agreements</h4>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Clear operational protocols backed by formal service level commitments.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Zero Labor Liability</h4>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Full management of PF, ESI, statutory compliance, and payroll.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* FREQUENTLY ASKED QUESTIONS */}
            <div className="p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-xl">
              <h3 className="text-xl font-bold text-white tracking-tight mb-6 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-purple-400" />
                Frequently Asked
              </h3>
              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-zinc-950/60 border border-zinc-800/60 overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full p-4 text-left flex items-center justify-between text-xs font-bold text-zinc-200 hover:text-white transition-colors"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-zinc-400 transition-transform ${openFaq === idx ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                    {openFaq === idx && (
                      <div className="px-4 pb-4 text-xs text-zinc-400 leading-relaxed border-t border-zinc-800/40 pt-2">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

        </div>

      </div>
    </div>
  );
}