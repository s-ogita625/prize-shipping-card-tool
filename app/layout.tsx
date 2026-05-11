import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "プライズ送付状メーカー 🎁",
  description:
    "イベントのプライズ発送用に、A4を4分割で印刷できる可愛い送付状を作成するツールです。AIが文章を自動生成し、印刷/PDF保存が可能です。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;500;700;800&family=Kosugi+Maru&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-rounded bg-candy-cream text-candy-navy antialiased">
        {children}
      </body>
    </html>
  );
}
