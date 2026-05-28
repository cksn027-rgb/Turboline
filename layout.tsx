import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Turboline | Premium Oto Yedek Parça",
  description: "BMW, Audi, Mercedes, Skoda ve Porsche için premium oto yedek parça mağazası."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
