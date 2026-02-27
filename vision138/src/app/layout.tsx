import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/layout/ClientLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "비전138 원격학원 | 프리미엄 입시 시스템",
  description: "고등 내신과 수능을 동시에 잡는 프리미엄 입시 전문 원격 학원입니다.",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning className="[scrollbar-gutter:stable;]">
      <body suppressHydrationWarning className={`${inter.className} antialiased bg-slate-50 text-slate-900`}>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
