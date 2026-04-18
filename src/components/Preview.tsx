const effects = ["Pulse", "Vague", "Statique", "Respiration"];

export function Preview() {
  return (
    <section className="relative mx-auto max-w-5xl px-6 py-20">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-10">
        <div className="relative grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-center">
          <div className="rounded-xl border border-white/10 bg-black/60 p-6">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-white/15" />
              <span className="h-3 w-3 rounded-full bg-white/15" />
              <span className="h-3 w-3 rounded-full bg-white/15" />
              <span className="ml-3 text-xs text-white/40">LuxMini</span>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/35">
                  État
                </p>
                <p className="mt-1 text-2xl font-semibold">LED allumées</p>
              </div>
              <div className="relative h-7 w-12 rounded-full bg-white/80">
                <div className="absolute top-0.5 right-0.5 h-6 w-6 rounded-full bg-black" />
              </div>
            </div>

            <div className="mt-7">
              <div className="flex items-center justify-between text-sm text-white/55">
                <span>Luminosité</span>
                <span className="text-white">72%</span>
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-white/10">
                <div className="h-full w-[72%] rounded-full bg-white/80" />
              </div>
            </div>

            <div className="mt-7">
              <p className="text-sm text-white/55">Effet</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {effects.map((e, i) => (
                  <button
                    key={e}
                    className={`rounded-lg border px-3 py-2 text-left text-sm transition ${
                      i === 0
                        ? "border-white/25 bg-white/10 text-white"
                        : "border-white/10 bg-transparent text-white/70 hover:bg-white/[0.04]"
                    }`}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-3xl font-semibold leading-tight">
              Un mini dashboard.
              <br />
              <span className="text-white/50">Dans votre barre de menus.</span>
            </h3>
            <p className="text-white/55">
              LuxMini vit en permanence à côté de votre horloge. Ouvrir,
              régler, fermer — quelques secondes, pas plus.
            </p>
            <ul className="mt-2 space-y-2 text-sm text-white/65">
              <li>— Raccourcis clavier personnalisables</li>
              <li>— Sauvegarde automatique du dernier réglage</li>
              <li>— Synchro avec le mode sombre de macOS</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
