import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`w-full max-w-6xl transition-all duration-300 rounded-full px-6 py-3 flex items-center justify-between border ${scrolled
            ? "bg-zinc-950/70 backdrop-blur-xl border-zinc-800/80 shadow-2xl shadow-indigo-500/5"
            : "bg-transparent border-transparent"
          }`}
      >
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/30">
            A
          </div>
          <span className="font-bold tracking-tight text-lg text-white">
            Amaze<span className="text-indigo-400">PMS</span>
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8 text-sm text-zinc-400 font-medium">
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? "text-white" : "hover:text-white transition-colors"}>
              Home
            </NavLink>
          </li>
          <li>
            <a href="/#features" className="hover:text-white transition-colors">
              Features
            </a>
          </li>
          <li>
            <a href="/#pricing" className="hover:text-white transition-colors">
              Pricing
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-4">
          <Link
            to="/demo"
            className="group relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white bg-zinc-900 border border-zinc-700/80 hover:border-indigo-500/50 transition-all duration-300 overflow-hidden shadow-sm"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 flex items-center gap-1.5">
              Book Demo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </Link>
        </div>
      </motion.nav>
    </header>
  );
}