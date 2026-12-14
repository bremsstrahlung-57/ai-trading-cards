import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { description, indexable, siteUrl, title } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  applicationName: "ModelDex",
  icons: { icon: "/modeldex.png", apple: "/modeldex.png" },
  alternates: { canonical: "/" },
  robots: { index: indexable, follow: indexable },
  openGraph: { title, description, siteName: "ModelDex", type: "website", url: "/" },
  twitter: { card: "summary_large_image", title, description },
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
        <Analytics />
      </body>
    </html>
  );
}
