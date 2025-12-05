import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Abstract AI Financial Suite",
  description: "Automated, intelligent financial tools for passive income on Abstract Testnet",
  keywords: ["Abstract", "AGW", "AI Trading", "DeSci", "Blockchain", "Passive Income"],
  authors: [{ name: "Abstract AI Financial Suite" }],
  openGraph: {
    title: "Abstract AI Financial Suite",
    description: "Automated, intelligent financial tools for passive income on Abstract Testnet",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
