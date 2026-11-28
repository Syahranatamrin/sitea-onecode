import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "sitea",
  description: "Menu sitea. Satu kode di meja, satu halaman.",
  icons: {
    icon: "/brand/sitea-logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={sans.className}>
      <body className="bg-white text-zinc-950 antialiased">{children}</body>
    </html>
  );
}
