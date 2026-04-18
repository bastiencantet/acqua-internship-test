export function Download() {
  return (
    <section
      id="download"
      className="relative mx-auto max-w-4xl px-6 py-24 text-center"
    >
      <div className="pointer-events-none absolute inset-x-10 top-10 h-40 glow-orb" />
      <h2 className="relative z-10 text-4xl font-semibold md:text-5xl">
        Téléchargez LuxMini.
      </h2>
      <p className="relative z-10 mt-4 text-white/60">
        Gratuit. Universal binary. Signé par Apple Developer ID.
      </p>

      <div className="relative z-10 mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href="#"
          className="group flex items-center gap-3 rounded-full bg-white px-8 py-4 font-medium text-black transition hover:bg-white/90"
        >
          <AppleIcon />
          <span>Télécharger pour macOS</span>
        </a>
        <a
          href="#"
          className="rounded-full border border-white/15 px-8 py-4 font-medium text-white/90 transition hover:bg-white/5"
        >
          Voir sur GitHub
        </a>
      </div>

      <p className="relative z-10 mt-5 text-xs text-white/40">
        macOS 13 Ventura ou ultérieur · Apple Silicon & Intel
      </p>
    </section>
  );
}

function AppleIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M16.37 1.43c.09 1-.28 1.98-.87 2.68-.6.72-1.6 1.28-2.57 1.2-.1-.98.37-2 .93-2.66.62-.72 1.67-1.24 2.51-1.22zM20.5 17.33c-.48 1.1-.71 1.6-1.33 2.58-.87 1.37-2.1 3.08-3.63 3.1-1.36.01-1.71-.88-3.56-.87-1.85.01-2.24.89-3.6.87-1.53-.02-2.7-1.58-3.57-2.95C2.33 16.5 2 10.97 4.97 8.09c1.03-1.02 2.48-1.66 3.9-1.66 1.43 0 2.34.78 3.55.78 1.16 0 1.88-.79 3.56-.79 1.27 0 2.61.69 3.57 1.87-3.14 1.72-2.63 6.2 1.05 9.04z" />
    </svg>
  );
}
