import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DOCX 文件上传与预览",
  description: "支持 DOCX 文件上传和实时预览的 Next.js 应用",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
