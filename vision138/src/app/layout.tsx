import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import SiteFooter from "@/components/layout/SiteFooter";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "비전138 원격학원 | 프리미엄 입시 시스템",
  description: "고등 내신과 수능을 동시에 잡는 프리미엄 입시 전문 원격 학원입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="[scrollbar-gutter:stable;]">
      <body className={`${inter.className} antialiased bg-slate-50 text-slate-900`}>
        <Header />
        <main className="min-h-screen pt-16">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
