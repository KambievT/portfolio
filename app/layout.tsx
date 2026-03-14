import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Timur — Full-Stack Developer",
  description: "Портфолио full-stack разработчика с проектами, стеком и контактами.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="antialiased">{children}</body>
    </html>
  );
}
