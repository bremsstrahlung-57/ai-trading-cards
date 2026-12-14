import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: "/modeldex.png" },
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
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const theme = localStorage.getItem("modeldex-theme");
            if (theme === "dark" || (!theme && matchMedia("(prefers-color-scheme: dark)").matches)) {
              document.documentElement.dataset.theme = "dark";
            }
          } catch {}
        ` }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
