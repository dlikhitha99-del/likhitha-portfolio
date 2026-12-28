
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Likhitha Durusoju | AI Engineer",
  description:
    "Personal website of Likhitha Durusoju — AI Engineer and Software Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
