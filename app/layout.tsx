import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dinosurance - Dinosaur Insurance Protection",
  description: "Protect your home, car, and body from dinosaur-related damages with Dinosurance. Comprehensive insurance coverage for the Mesozoic era and beyond.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
