export function RecruitmentsPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container max-w-5xl mx-auto px-4 text-center">
        <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-medium text-indigo-400">
          Staffing Solutions
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
          Recruitment & Staffing
        </h1>
        <p className="text-zinc-400 mt-4 text-base max-w-2xl mx-auto">
          We bridge the gap between skilled job seekers and corporate requirements through screened selection and background verification.
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
            <h3 className="font-bold text-white text-lg">1. Screening</h3>
            <p className="text-xs text-zinc-400 mt-2">Rigorous background checks and skill evaluations for all candidates.</p>
          </div>
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
            <h3 className="font-bold text-white text-lg">2. Training</h3>
            <p className="text-xs text-zinc-400 mt-2">Comprehensive onboarding and specialized security / facility protocols.</p>
          </div>
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
            <h3 className="font-bold text-white text-lg">3. Deployment</h3>
            <p className="text-xs text-zinc-400 mt-2">Seamless integration with client sites and ongoing site supervisions.</p>
          </div>
        </div>
      </div>
    </div>
  );
}