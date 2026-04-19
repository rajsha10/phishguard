import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PhisGuard",
  description: "Created by Raj",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body>{children}</body>
    </html>
  );
}
