import type { Metadata } from "next";
import { Inter, Sora, Outfit } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FeedbackFloatingWidget } from "@/components/FeedbackFloatingWidget";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "AJS Talents — Recrutement & Offres d'Emploi en Algérie",
  description:
    "Trouvez votre prochain emploi ou recrutez des profils qualifiés partout en Algérie sur AJS Talents, la plateforme dédiée au recrutement et aux carrières.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${inter.variable} ${sora.variable} ${outfit.variable}`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&family=Cairo:wght@400;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning className="bg-[#f9fafb] text-[#0f172a] font-inter antialiased selection:bg-[#2196c8]/20 selection:text-[#0f172a] min-h-screen flex flex-col">
        <AuthProvider>
          <LanguageProvider>
            <Navbar />
            <main className="flex-grow flex flex-col">{children}</main>
            <Footer />
            <FeedbackFloatingWidget />
            <Analytics />
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
