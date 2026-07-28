export function ContactUs() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container max-w-5xl mx-auto px-4 text-center">
        <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-medium text-indigo-400">
          Get In Touch
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
          Contact AMAZE PMSPL
        </h1>
        <p className="text-zinc-400 mt-4 text-base max-w-xl mx-auto">
          Have a query or need security deployment for your property? Send us a message and our team will get back within 24 hours.
        </p>

        <div className="mt-12 max-w-lg mx-auto bg-zinc-900/60 border border-zinc-800 p-8 rounded-2xl text-left space-y-4">
          <div>
            <label className="text-xs text-zinc-400">Your Name</label>
            <input type="text" placeholder="Name" className="w-full mt-1 px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-indigo-500" />
          </div>
          <div>
            <label className="text-xs text-zinc-400">Email Address</label>
            <input type="email" placeholder="name@company.com" className="w-full mt-1 px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-indigo-500" />
          </div>
          <div>
            <label className="text-xs text-zinc-400">Message / Requirement</label>
            <textarea rows={4} placeholder="Describe your security or facility requirement..." className="w-full mt-1 px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-indigo-500" />
          </div>
          <button className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold text-xs hover:bg-indigo-500 transition-colors">
            Send Inquiry
          </button>
        </div>
      </div>
    </div>
  );
}