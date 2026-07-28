import { useState } from "react";
import { FadeIn } from "../components/animations/FadeIn";
import {
  StaggerContainer,
  StaggerItem,
} from "../components/animations/Stagger";
import {
  Sparkles,
  Maximize2,
  X,
  ShieldCheck,
  Camera,
  Layers,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const galleryItems = [
  {
    id: 1,
    title: "Tactical Guard Assembly & Drill",
    category: "Guard Drills",
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1200&auto=format&fit=crop",
    caption: "Morning briefing and inspection protocols for security personnel prior to site deployment.",
  },
  {
    id: 2,
    title: "VIP Convoy & Escort Protocol",
    category: "VIP Security",
    image: "https://images.unsplash.com/photo-1508847154043-be5407fcaa5a?q=80&w=1200&auto=format&fit=crop",
    caption: "Executive bodyguards conducting high-security escort maneuvers for corporate leadership.",
  },
  {
    id: 3,
    title: "Command Center & CCTV Oversight",
    category: "Command Center",
    image: "https://images.unsplash.com/photo-1551808525-51a94da548ce?q=80&w=1200&auto=format&fit=crop",
    caption: "24/7 central surveillance monitoring feeds and real-time site access control logging.",
  },
  {
    id: 4,
    title: "Facility Sanitation & Housekeeping",
    category: "Facility Ops",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop",
    caption: "Commercial facility management staff performing ISO-compliant maintenance audits.",
  },
  {
    id: 5,
    title: "Fire Safety & Emergency Training",
    category: "Guard Drills",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop",
    caption: "On-site simulated emergency response training and fire extinguisher protocols.",
  },
  {
    id: 6,
    title: "Access Control & Gate Audit",
    category: "Guard Drills",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1200&auto=format&fit=crop",
    caption: "Static guards inspecting visitor ID badges and vehicle logs at enterprise gates.",
  },
];

const categories = ["All", "Guard Drills", "VIP Security", "Facility Ops", "Command Center"];

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-28 pb-20 min-h-screen relative overflow-hidden bg-zinc-950">
      {/* Background Decorative Blur Accents */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-indigo-600/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[400px] h-[300px] bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="container max-w-7xl mx-auto px-4 relative z-10">

        {/* HERO HEADER */}
        <FadeIn direction="up" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Media & Field Operations</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
            Field Operations &{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">
              Training Gallery
            </span>
          </h1>

          <p className="text-zinc-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
            Take a look inside our daily operations, tactical guard drills, executive escort missions, and facility management deployments.
          </p>
        </FadeIn>

        {/* CATEGORY FILTER TABS */}
        <FadeIn direction="up" className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-semibold transition-all ${activeCategory === cat
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/25"
                  : "bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
                }`}
            >
              {cat}
            </button>
          ))}
        </FadeIn>

        {/* GALLERY GRID */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory} 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
          >
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className="group relative rounded-3xl overflow-hidden bg-zinc-900/50 border border-zinc-800/80 hover:border-indigo-500/50 transition-all duration-300 shadow-xl cursor-pointer"
              >
                {/* Image Container */}
                <div className="h-64 sm:h-72 w-full overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Category Pill Tag */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-zinc-950/80 backdrop-blur-md border border-zinc-800 text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                    {item.category}
                  </span>

                  {/* Expand Overlay Icon */}
                  <div className="absolute top-4 right-4 h-9 w-9 rounded-xl bg-zinc-950/80 backdrop-blur-md border border-zinc-800 flex items-center justify-center text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                {/* Content Banner */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* LIGHTBOX MODAL */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/90 backdrop-blur-md">
            <div className="relative max-w-4xl w-full bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
              {/* Modal Header */}
              <div className="p-4 sm:p-6 flex items-center justify-between border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <Camera className="w-5 h-5 text-indigo-400" />
                  <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                    {selectedImage.category}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="p-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Image */}
              <div className="max-h-[60vh] w-full overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="max-h-[60vh] w-full object-contain"
                />
              </div>

              {/* Modal Footer Description */}
              <div className="p-6 bg-zinc-900/90 space-y-2">
                <h3 className="text-xl font-bold text-white">
                  {selectedImage.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {selectedImage.caption}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}