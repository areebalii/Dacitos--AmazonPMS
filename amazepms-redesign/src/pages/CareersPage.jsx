export function CareersPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container max-w-5xl mx-auto px-4 text-center">
        <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-medium text-indigo-400">
          Join Our Team
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
          Careers at AMAZE PMSPL
        </h1>
        <p className="text-zinc-400 mt-4 text-base max-w-2xl mx-auto">
          Looking for a career in security, facility management, or operations? Apply to join our growing workforce today.
        </p>

        <div className="mt-12 max-w-lg mx-auto bg-zinc-900/60 border border-zinc-800 p-8 rounded-2xl text-left space-y-4">
          <div>
            <label className="text-xs text-zinc-400">Full Name</label>
            <input type="text" placeholder="John Doe" className="w-full mt-1 px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-indigo-500" />
          </div>
          <div>
            <label className="text-xs text-zinc-400">Position Applied For</label>
            <select className="w-full mt-1 px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-indigo-500">
              <option>Security Officer / Guard</option>
              <option>Facility Supervisor</option>
              <option>Recruitment Coordinator</option>
            </select>
          </div>
          <button className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold text-xs hover:bg-indigo-500 transition-colors">
            Submit Application
          </button>
        </div>
      </div>
    </div>
  );
}