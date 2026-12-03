import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kushagra Bhardwaj | Developer & AI/ML Engineer",
  description: "Personal portfolio of Kushagra Bhardwaj – Developer and AI/ML Engineer building intelligent systems and software.",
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

