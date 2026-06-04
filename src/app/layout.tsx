import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "기업 AI/AX 교육 강사 매칭",
  description:
    "우리 회사에 맞는 AI/AX 교육 강사를 찾으세요. 검증된 강사 풀에서 매칭해 드립니다.",
  openGraph: {
    title: "기업 AI/AX 교육 강사 매칭",
    description:
      "우리 회사에 맞는 AI/AX 교육 강사를 찾으세요. 검증된 강사 풀에서 매칭해 드립니다.",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
