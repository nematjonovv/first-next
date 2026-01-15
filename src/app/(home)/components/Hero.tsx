function Hero() {
  return (
    <div className="min-h-screen w-full bg-[url(/images/hero_bg.png)] bg-cover bg-center flex items-center justify-center px-6 py-16">
      <div className="flex flex-col items-center space-y-6 rounded-3xl bg-black/50 px-10 py-12 text-center backdrop-blur-md ring-1 ring-white/10">
        <h1 className="text-5xl font-semibold uppercase tracking-[0.15em] text-white md:text-7xl lg:text-8xl">
          Hero section
        </h1>
        <button className="rounded-full border border-white/20 bg-white/10 px-8 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white transition-colors hover:bg-white/20">
          button
        </button>
      </div>
    </div>
  );
}

export default Hero;
