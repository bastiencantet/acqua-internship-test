export function Hero() {
  return (
    <section className="relative mx-auto flex max-w-6xl flex-col items-center px-6 pt-24 pb-28 text-center">
      <div className="pointer-events-none absolute -top-10 left-1/2 h-[520px] w-[520px] -translate-x-1/2 glow-orb" />
      <div className="pointer-events-none absolute top-20 left-10 h-64 w-64 glow-orb pink" />
      <div className="pointer-events-none absolute top-40 right-10 h-64 w-64 glow-orb cyan" />

      <span className="relative z-10 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs tracking-widest text-white/70 uppercase">
        v1.0 — macOS 13+
      </span>

      <h1 className="relative z-10 mt-6 text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
        Pilotez les LED
        <br />
        de votre{" "}
        <span className="bg-gradient-to-r from-fuchsia-400 via-violet-400 to-cyan-300 bg-clip-text text-transparent">
          Mac mini
        </span>
      </h1>

      <p className="relative z-10 mt-6 max-w-xl text-lg text-white/70">
        Une app macOS simple. Allumer, éteindre, régler la luminosité
        et lancer des effets lumineux — sans quitter votre bureau.
      </p>

      <div className="relative z-10 mt-10 flex flex-col gap-3 sm:flex-row">
        <a
          href="#download"
          className="rounded-full bg-white px-7 py-3 font-medium text-black transition hover:bg-white/90"
        >
          Télécharger pour Mac
        </a>
        <a
          href="#features"
          className="rounded-full border border-white/15 px-7 py-3 font-medium text-white/90 transition hover:bg-white/5"
        >
          Découvrir les effets
        </a>
      </div>

      <p className="relative z-10 mt-4 text-xs text-white/40">
        Gratuit · Apple Silicon · 8.4 Mo
      </p>
    </section>
  );
}
