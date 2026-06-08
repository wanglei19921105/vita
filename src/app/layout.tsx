import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "王磊｜前端/全栈工程师｜AI 工程化实践",
  description:
    "王磊的个人独立网站，展示前端架构、全栈交付、AI 工程化、跨端开发、团队建设和重点项目经历。",
  keywords: ["王磊", "前端工程师", "全栈工程师", "AI 工程化", "前端架构", "Vue", "React"],
  openGraph: {
    title: "王磊｜前端/全栈工程师｜AI 工程化实践",
    description:
      "10 年以上前端与架构经验，聚焦 AI 工程化、前端工程体系、跨端产品和从 0 到 1 业务系统建设。",
    type: "website",
    locale: "zh_CN",
    images: [
      {
        url: "/images/ai-engineering-hero.png",
        width: 1536,
        height: 864,
        alt: "AI 工程化主题视觉",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#0e2f35",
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
