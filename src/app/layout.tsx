import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "투자성향별 ISA ETF 투자 시뮬레이터",
  description:
    "투자성향 또는 직접 구성한 ETF 포트폴리오로 ISA 적립식 투자 결과를 시뮬레이션하는 교육용 도구입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
