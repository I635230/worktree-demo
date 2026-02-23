import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Worktree Demo App",
  description: "git worktree + Docker Compose デモ用アプリケーション",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
