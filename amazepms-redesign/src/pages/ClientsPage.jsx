export function ClientsPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container max-w-5xl mx-auto px-4 text-center">
        <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-medium text-indigo-400">
          Trusted Partners
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
          Our Valued Clients
        </h1>
        <p className="text-zinc-400 mt-4 text-base max-w-2xl mx-auto">
          We proudly protect and manage facilities for leading commercial hubs, IT parks, and corporate enterprises.
        </p>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-6">
          {["Corporate IT Park", "Commercial Plaza", "Industrial Complex", "Residential Township", "Educational Institute", "Retail Chain"].map((client, idx) => (
            <div key={idx} className="p-8 bg-zinc-900/40 border border-zinc-800 rounded-2xl font-semibold text-zinc-300">
              {client}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}