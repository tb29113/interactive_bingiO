import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "iO Standup Bingo",
  description: "A multiplayer bingo game for Monday standups."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
