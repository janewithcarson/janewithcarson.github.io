import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "看山的人 · 星夜营救冒险 | For Jane",
  description: "嗨祝祝，带上你的耳机，和星黛露一起从《看山的人》中寻找线索，解救被玲娜贝儿带走的 K 吧！",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0a111f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased selection:bg-stella-400/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
