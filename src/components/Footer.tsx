export function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/5 px-6 py-8 text-sm text-white/40 sm:flex-row">
      <p>© {new Date().getFullYear()} LuxMini. Tous droits réservés.</p>
      <div className="flex gap-5">
        <a href="#" className="hover:text-white/70">
          Confidentialité
        </a>
        <a href="#" className="hover:text-white/70">
          Support
        </a>
        <a href="#" className="hover:text-white/70">
          Changelog
        </a>
      </div>
    </footer>
  );
}
