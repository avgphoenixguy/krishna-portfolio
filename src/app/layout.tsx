import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Krishna Lahoti | Finance, Data & Technology",
  description:
    "The portfolio of Krishna Lahoti, exploring the intersection of finance, data analytics, risk research and technology.",
  openGraph: {
    title: "Krishna Lahoti | Finance, Data & Technology",
    description:
      "Financial thinking. Data-led research. Practical technology.",
    type: "website",
  },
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
