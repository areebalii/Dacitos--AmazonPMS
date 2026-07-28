import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Starter",
    description: "Ideal for boutique hotels, B&Bs, and individual properties up to 15 rooms.",
    monthlyPrice: 49,
    annualPrice: 39,
    features: [
      "Up to 15 rooms / units",
      "Central Reservation Calendar",
      "2 OTA Channel Syncs",
      "Contactless Mobile Guest Check-In",
      "Basic Financial Analytics",
      "Email Support",
    ],
    highlighted: false,
    cta: "Start Free Trial",
  },
  {
    name: "Growth Professional",
    description: "Designed for scaling hotels & multi-unit properties requiring yield automation.",
    monthlyPrice: 119,
    annualPrice: 95,
    features: [
      "Up to 50 rooms / units",
      "Unlimited OTA Channel Connections",
      "AI Dynamic Pricing & Rate Rules",
      "Direct Booking Engine & Payment Gateway",
      "Automated Housekeeping & Staff Portal",
      "RevPAR & Revenue Analytics Reports",
      "24/7 Priority Support",
    ],
    highlighted: true,
    tag: "Most Popular",
    cta: "Start 14-Day Free Trial",
  },
  {
    name: "Enterprise",
    description: "Custom solutions for hotel chains, luxury resorts, and high-volume operations.",
    monthlyPrice: 249,
    annualPrice: 199,
    features: [
      "Unlimited Rooms & Properties",
      "Custom API & POS System Integrations",
      "Dedicated Account Manager",
      "Custom Staff Permissions & Audits",
      "Multi-Currency & Regional Tax Engine",
      "SLA Guarantees & Custom Training",
    ],
    highlighted: false,
    cta: "Contact Enterprise Sales",
  },
];

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[300px] bg-purple-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-medium text-violet-400 mb-4">
            <Zap className="w-3.5 h-3.5" /> Transparent Pricing
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Flexible plans for properties of any size.
          </h2>
          <p className="mt-4 text-zinc-400 text-base md:text-lg">
            No hidden setup fees. Switch or cancel your subscription anytime.
          </p>

          {/* Billing Switcher Toggle */}
          <div className="mt-8 inline-flex items-center gap-3 p-1.5 rounded-full bg-zinc-900 border border-zinc-800">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${!isAnnual
                  ? "bg-zinc-800 text-white shadow-sm"
                  : "text-zinc-400 hover:text-white"
                }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${isAnnual
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                  : "text-zinc-400 hover:text-white"
                }`}
            >
              <span>Annual Billing</span>
              <span className="bg-emerald-400/20 text-emerald-300 text-[10px] px-2 py-0.5 rounded-full font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => {
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative rounded-2xl p-8 flex flex-col justify-between backdrop-blur-xl transition-all duration-300 ${plan.highlighted
                    ? "bg-gradient-to-b from-zinc-900/90 via-zinc-900/60 to-zinc-950 border-2 border-indigo-500/80 shadow-2xl shadow-indigo-500/10 scale-105"
                    : "bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700"
                  }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-[11px] font-bold text-white shadow-md flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> {plan.tag}
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                    {plan.description}
                  </p>

                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-extrabold text-white font-mono">
                      ${price}
                    </span>
                    <span className="text-xs text-zinc-500 font-medium">
                      / month per property
                    </span>
                  </div>

                  <div className="space-y-3 pt-6 border-t border-zinc-800/80 mb-8">
                    {plan.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  to="/demo"
                  className={`w-full py-3 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all ${plan.highlighted
                      ? "bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-lg shadow-indigo-500/25"
                      : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white"
                    }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}