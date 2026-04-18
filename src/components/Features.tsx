const features = [
  {
    title: "Allumer / Éteindre",
    description:
      "Un clic depuis la barre de menus pour allumer ou couper les LED, où que vous soyez dans macOS.",
    accent: "from-fuchsia-500/30 to-fuchsia-500/0",
    icon: PowerIcon,
  },
  {
    title: "Luminosité",
    description:
      "Un slider fluide de 0 à 100 %. Parfait pour adapter l'ambiance selon l'heure de la journée.",
    accent: "from-violet-500/30 to-violet-500/0",
    icon: SunIcon,
  },
  {
    title: "Effets lumineux",
    description:
      "Pulse, vague, arc-en-ciel, couleur fixe. Choisissez une vibe et laissez LuxMini faire le reste.",
    accent: "from-cyan-500/30 to-cyan-500/0",
    icon: SparkIcon,
  },
];

export function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 text-center">
        <h2 className="text-3xl font-semibold md:text-4xl">
          Tout ce qu'il faut. Rien de trop.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-white/60">
          LuxMini fait trois choses, et les fait bien.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-white/20"
          >
            <div
              className={`pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-gradient-to-br ${f.accent} blur-2xl`}
            />
            <f.icon />
            <h3 className="mt-5 text-xl font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              {f.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function PowerIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-fuchsia-300"
    >
      <path d="M12 3v9" />
      <path d="M7.5 6.5a7 7 0 1 0 9 0" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-violet-300"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-cyan-300"
    >
      <path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
    </svg>
  );
}
