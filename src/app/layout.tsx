import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "NK UCT | 반도체 전문 자동소화 시스템",
    template: "%s | NK UCT",
  },
  description:
    "NK UCT는 일본 Hatsuta의 FM 인증 자동소화 기술과 NKT의 25년 반도체 방재 노하우를 결합한 반도체·디스플레이 특화 방재 전문기업입니다. 삼성·LG·SK Hynix·BOE 300+ FAB 납품.",
  keywords: [
    "반도체 소화",
    "자동소화설비",
    "CABINEX",
    "FM Approved",
    "KFI 인정",
    "Hatsuta",
    "반도체 방재",
    "클린룸 소화",
    "NK UCT",
    "엔케이UCT",
  ],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://nkuct.co.kr",
    siteName: "NK UCT",
    title: "NK UCT | 반도체 전문 자동소화 시스템",
    description:
      "FM 인증 자동소화 시스템 — 삼성·LG·BOE 300+ FAB 납품. 반도체 생산라인의 화재를 0.3초 만에 감지합니다.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-nk-white text-nk-gray-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
