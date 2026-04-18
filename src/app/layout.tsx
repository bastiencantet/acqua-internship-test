import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LuxMini — Contrôlez les LED de votre Mac mini",
  description:
    "LuxMini est l'app macOS pour allumer, éteindre et piloter les effets lumineux de votre Mac mini en un clic.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
