import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ModelDex — AI Model Trading Cards (GPT-1 to 2026 Frontier)",
  description:
    "Interactive collectible trading card vault of iconic AI models from GPT-1 (2018) to late-2026 frontier releases. Compare Artificial Analysis scores, context windows, parameters, modalities, and card tiers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col selection:bg-amber-400/30 selection:text-amber-100">
        {children}
      </body>
    </html>
  );
}
