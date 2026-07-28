export function StrengthPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container max-w-5xl mx-auto px-4 text-center">
        <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-medium text-indigo-400">
          Our Foundation
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
          Our Strengths & Capacity
        </h1>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
            <div className="text-3xl md:text-4xl font-extrabold text-indigo-400 font-mono">1000+</div>
            <p className="text-xs text-zinc-400 mt-2">Depoyed Security Guards</p>
          </div>
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
            <div className="text-3xl md:text-4xl font-extrabold text-purple-400 font-mono">50+</div>
            <p className="text-xs text-zinc-400 mt-2">Corporate Clients</p>
          </div>
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
            <div className="text-3xl md:text-4xl font-extrabold text-emerald-400 font-mono">24/7</div>
            <p className="text-xs text-zinc-400 mt-2">Control Room Support</p>
          </div>
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
            <div className="text-3xl md:text-4xl font-extrabold text-pink-400 font-mono">100%</div>
            <p className="text-xs text-zinc-400 mt-2">Compliance Rating</p>
          </div>
        </div>
      </div>
    </div>
  );
}