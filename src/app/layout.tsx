import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

export const metadata: Metadata = {
  title: "Elevate HR Admin Dashboard",
  description: "An admin dashboard for HR management, employee tracking, and analytics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans text-slate-900">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
