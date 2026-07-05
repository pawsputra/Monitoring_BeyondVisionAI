import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/context/AppContext";

export const metadata: Metadata = {
  title: "Beyond Vision AI — GRED | PRIME",
  description: "IoT Safety Monitoring Dashboard by GRED | PRIME",
};

// Script ini dijalankan SEBELUM render untuk mencegah flash saat dark mode
const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('bva_theme');
    var preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    var theme = stored || preferred;
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch(e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        {/* Inject theme sebelum paint — mencegah flash light→dark */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-slate-50 dark:bg-[#0F172A] text-slate-900 dark:text-slate-100">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
