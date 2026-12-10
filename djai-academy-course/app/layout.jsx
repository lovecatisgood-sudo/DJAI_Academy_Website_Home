import "./globals.css";
import Script from "next/script";

const BASE_PATH = "/course";

export const metadata = {
  metadataBase: new URL("https://www.djai.academy"),
  title: "AI Masterclass ออฟไลน์: สร้างโปรดักต์และสอบถามรอบเรียนถัดไป | DJAI",
  description:
    "ประเมิน AI Masterclass ออฟไลน์หนึ่งวันในประเทศไทย ดูผลลัพธ์ ราคา สถานที่ และติดต่อเพื่อสอบถามรอบเรียนถัดไปสำหรับการสร้างโปรดักต์จริงด้วย AI",
  alternates: {
    canonical: `${BASE_PATH}/`,
    languages: {
      th: `${BASE_PATH}/`,
      en: `${BASE_PATH}/en/`,
      vi: `${BASE_PATH}/vi/`,
      "x-default": `${BASE_PATH}/`
    }
  },
  openGraph: {
    title: "AI Masterclass ออฟไลน์: สร้างโปรดักต์และสอบถามรอบเรียนถัดไป",
    description:
      "ดูว่า workshop ออฟไลน์เหมาะกับคุณหรือไม่ ตรวจสอบราคาและสถานที่ แล้วติดต่อเพื่อสอบถามรอบเรียนถัดไป",
    url: `${BASE_PATH}/`,
    siteName: "DJAI Academy",
    images: [`${BASE_PATH}/assets/DJAI-logo.webp`],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "DJAI Academy AI Masterclass",
    description: "Build websites, apps, automation, and digital products with AI.",
    images: [`${BASE_PATH}/assets/DJAI-logo.webp`]
  },
  icons: {
    icon: `${BASE_PATH}/assets/DJAI-logo.webp`
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>
        {children}
        <Script id="djai-analytics-consent" src="/analytics-consent.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
