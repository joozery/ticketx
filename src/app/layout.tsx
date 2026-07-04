import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-sans-thai",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TicketX - ซื้อบัตรคอนเสิร์ต กีฬา และกิจกรรมออนไลน์",
  description: "แพลตฟอร์มจำหน่ายบัตรออนไลน์ที่ดีที่สุด คอนเสิร์ต กีฬา ท่องเที่ยว และกิจกรรมสำหรับทุกคน",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={notoSansThai.variable}>
      <body className="bg-white text-gray-900 antialiased font-[family-name:var(--font-noto-sans-thai)]">
        {children}
      </body>
    </html>
  );
}
