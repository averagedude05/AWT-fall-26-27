import type { Metadata } from "next";
import "./globals.css";
import "./style.css"; 
export const metadata: Metadata = {
  title: "FST Portal | AIUB",
  description: "Faculty of Science & Technology academic workspace",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}