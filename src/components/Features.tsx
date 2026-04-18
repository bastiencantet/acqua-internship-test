const features = [
  {
    title: "Allumer / Éteindre",
    description:
      "Un clic depuis la barre de menus pour allumer ou couper les LED, où que vous soyez dans macOS.",
    icon: PowerIcon,
  },
  {
    title: "Luminosité",
    description:
      "Un slider fluide de 0 à 100 %. Parfait pour adapter l'ambiance selon l'heure de la journée.",
    icon: SunIcon,
  },
  {
    title: "Effets lumineux",
    description:
      "Pulse, vague, statique. Choisissez une vibe et laissez LuxMini faire le reste.",
    icon: SparkIcon,
  },
];

export function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-5xl px-6 py-24">
      <div className="mb-14 text-center">
        <h2 className="text-3xl font-semibold md:text-4xl">
          Tout ce qu'il faut. Rien de trop.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-white/55">
          LuxMini fait trois choses, et les fait bien.
        </p>
      </div>

      <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="bg-[#0a0a0a] p-7 transition hover:bg-white/[0.02]"
          >
            <f.icon />
            <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/55">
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
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-white/80"
    >
      <path d="M12 3v9" />
      <path d="M7.5 6.5a7 7 0 1 0 9 0" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-white/80"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-white/80"
    >
      <path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
    </svg>
  );
}
