import "./globals.scss";
import { Inter, Noto_Sans_KR, Anton } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const notoKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-kr",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-anton",
  display: "swap",
});

export const metadata = {
  title: "웹 개발자 포트폴리오 | 하희정",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko" className={`${inter.variable} ${notoKr.variable} ${anton.variable}`}>
      <body>{children}</body>
    </html>
  );
}
