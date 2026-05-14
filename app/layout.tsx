import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "毛茸日记宠物洗护",
  description:
    "毛茸日记宠物洗护店，提供猫狗洗澡、造型、SPA、除结护理与幼宠适应洗护。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
