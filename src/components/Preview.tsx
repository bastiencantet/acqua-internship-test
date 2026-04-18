const effects = [
  { name: "Pulse", color: "bg-fuchsia-400" },
  { name: "Vague", color: "bg-violet-400" },
  { name: "Arc-en-ciel", color: "bg-gradient-to-r from-red-400 via-yellow-300 to-cyan-400" },
  { name: "Statique", color: "bg-cyan-300" },
];

export function Preview() {
  return (
    <section className="relative mx-auto max-w-5xl px-6 py-20">
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 shadow-2xl shadow-violet-900/30 md:p-10">
        <div className="pointer-events-none absolute inset-0 animate-hue">
          <div className="absolute -top-20 left-1/3 h-72 w-72 glow-orb" />
          <div className="absolute bottom-0 right-10 h-72 w-72 glow-orb pink" />
        </div>

        <div className="relative grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-center">
          <div className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
              <span className="h-3 w-3 rounded-full bg-green-400/80" />
              <span className="ml-3 text-xs text-white/50">LuxMini</span>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/40">
                  État
                </p>
                <p className="mt-1 text-2xl font-semibold">LED allumées</p>
              </div>
              <div className="relative h-7 w-12 rounded-full bg-fuchsia-400/90">
                <div className="absolute top-0.5 right-0.5 h-6 w-6 rounded-full bg-white shadow" />
              </div>
            </div>

            <div className="mt-7">
              <div className="flex items-center justify-between text-sm text-white/60">
                <span>Luminosité</span>
                <span className="text-white">72%</span>
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-white/10">
                <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-fuchsia-400 to-cyan-300" />
              </div>
            </div>

            <div className="mt-7">
              <p className="text-sm text-white/60">Effet</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {effects.map((e, i) => (
                  <button
                    key={e.name}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm transition ${
                      i === 0
                        ? "border-white/30 bg-white/10"
                        : "border-white/10 bg-white/[0.03] hover:bg-white/5"
                    }`}
                  >
                    <span className={`h-3 w-3 rounded-full ${e.color}`} />
                    {e.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-3xl font-semibold leading-tight">
              Un mini dashboard.
              <br />
              <span className="text-white/60">Dans votre barre de menus.</span>
            </h3>
            <p className="text-white/60">
              LuxMini vit en permanence à côté de votre horloge. Ouvrir,
              régler, fermer — quelques secondes, pas plus.
            </p>
            <ul className="mt-2 space-y-2 text-sm text-white/70">
              <li>• Raccourcis clavier personnalisables</li>
              <li>• Sauvegarde automatique du dernier réglage</li>
              <li>• Synchro avec le mode sombre de macOS</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
