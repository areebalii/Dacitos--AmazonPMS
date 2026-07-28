export function GalleryPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container max-w-5xl mx-auto px-4 text-center">
        <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-medium text-indigo-400">
          Media & Field Ops
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
          Field Operations Gallery
        </h1>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="h-48 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-600 text-sm">
              Training & Guard Drills Photo #{item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}