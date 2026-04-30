import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ViewportReveal } from "./components/viewport-reveal";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jeon:log | 전:록 랜딩 페이지",
  description: "기록을 연결해 개인과 팀의 흐름을 만드는 Jeon:log 랜딩 페이지",
  icons: {
    icon: [
      { url: "/favicon-light.png", media: "(prefers-color-scheme: light)" },
      { url: "/favicon-dark.svg", media: "(prefers-color-scheme: dark)" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='ko'
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className='min-h-full flex flex-col'>
        <ViewportReveal />
        {children}
      </body>
    </html>
  );
}
