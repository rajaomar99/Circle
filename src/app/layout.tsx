import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Navbar from "@/components/Navbar";
import { Toaster } from "react-hot-toast";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Circle",
  description: "Stay updated within your circle using circle!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
          <div className="min-h-screen relative bg-[radial-gradient(circle_at_top,rgba(186,230,253,0.65),transparent_60%),radial-gradient(circle_at_20%_20%,rgba(254,205,211,0.55),transparent_55%)]">
            <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[320px]" />

              <Navbar />
              <main className="py-10">
                <div className="mx-auto max-w-6xl px-4">
                  {children}
                </div>
              </main>

            </div>
          <Toaster />
        </body>
      </html>
    </ClerkProvider>
  );
}
