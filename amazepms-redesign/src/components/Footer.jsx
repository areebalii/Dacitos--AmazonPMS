import { Link } from "react-router-dom";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

const footerLinks = {
  company: [
    { name: "About Us", to: "/#about" },
    { name: "Our Strength", to: "/#strength" },
    { name: "Our Clients", to: "/#clients" },
    { name: "Gallery", to: "/#gallery" },
  ],
  services: [
    { name: "Security Services", to: "/#services" },
    { name: "Facility Management", to: "/#services" },
    { name: "Recruitments & Staffing", to: "/#recruitments" },
    { name: "Corporate Services", to: "/#services" },
  ],
  engagement: [
    { name: "Careers", to: "/#careers" },
    { name: "Contact Us", to: "/#contact" },
    { name: "Request Proposal", to: "/#contact" },
  ],
};

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/80 pt-16 pb-12 text-zinc-400 relative overflow-hidden">
      <div className="container max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 pb-12 border-b border-zinc-800/60">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" onClick={scrollToTop} className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="font-extrabold tracking-tight text-lg text-white">
                AMAZE <span className="text-indigo-400">PMSPL</span>
              </span>
            </Link>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              Amaze Property Management & Security Private Limited (PMSPL) provides security guards, recruitment services, and facility management solutions for corporate offices, commercial complexes, and private venues.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2.5 text-xs">
              {footerLinks.company.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="hover:text-white transition-colors">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2.5 text-xs">
              {footerLinks.services.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="hover:text-white transition-colors">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Connect</h4>
            <ul className="space-y-2.5 text-xs">
              {footerLinks.engagement.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="hover:text-white transition-colors">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>
            © {new Date().getFullYear()} Amaze Property Management & Security Services Pvt. Ltd.
          </div>
          <button
            onClick={scrollToTop}
            className="hover:text-white transition-colors flex items-center gap-1 group"
          >
            Back to top
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}