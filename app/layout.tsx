import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "STANDEX - Japan Career & Education Consultant",
  description: "Japanese language courses, JLPT preparation, and visa consultancy for Japan",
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
