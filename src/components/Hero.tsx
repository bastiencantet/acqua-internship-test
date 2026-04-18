export function Hero() {
  return (
    <section className="relative mx-auto flex max-w-5xl flex-col items-center px-6 pt-28 pb-28 text-center">
      <span className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-1 text-xs tracking-widest text-white/60 uppercase">
        v1.0 — macOS 13+
      </span>

      <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
        Pilotez les LED
        <br />
        de votre Mac mini
      </h1>

      <p className="mt-6 max-w-lg text-lg text-white/55">
        Une app macOS simple. Allumer, éteindre, régler la luminosité
        et lancer quelques effets — sans quitter votre bureau.
      </p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <a
          href="#download"
          className="rounded-full bg-white px-7 py-3 font-medium text-black transition hover:bg-white/90"
        >
          Télécharger pour Mac
        </a>
        <a
          href="#features"
          className="rounded-full border border-white/15 px-7 py-3 font-medium text-white/85 transition hover:bg-white/[0.04]"
        >
          Découvrir l'app
        </a>
      </div>

      <p className="mt-4 text-xs text-white/35">
        Gratuit · Apple Silicon · 8.4 Mo
      </p>
    </section>
  );
}
