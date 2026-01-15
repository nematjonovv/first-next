function Section() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-900 px-6 py-16 text-slate-100">
      <div className="max-w-2xl text-center">
        <h1 className="text-3xl font-semibold uppercase tracking-[0.2em] text-white md:text-4xl">
          Section
        </h1>
        <p className="mt-4 text-base text-slate-300 md:text-lg">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Id,
          consequatur.
        </p>
        <button className="mt-8 rounded-full border border-white/15 bg-white/5 px-8 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white transition-colors hover:bg-white/10">
          button
        </button>
      </div>
    </div>
  );
}

export default Section;
