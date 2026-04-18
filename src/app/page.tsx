import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Preview } from "@/components/Preview";
import { Download } from "@/components/Download";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <Hero />
      <Features />
      <Preview />
      <Download />
      <Footer />
    </main>
  );
}
