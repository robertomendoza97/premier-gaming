import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import { AppProvider } from "@/context/app.context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Premier gaming page",
  description: "A simple gaming page"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <AppProvider>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col justify-between min-h-screen `}
        >
          <header className="w-full flex justify-center items-center p-4">
            <hr className="grow border-white" />
            <div className="relative w-[150px] h-[50px]">
              <Image
                priority
                src="/logo.png"
                alt="logo"
                fill
                className="object-contain"
                sizes="150x50"
              />
            </div>
            <hr className="grow border-white" />
          </header>
          {children}
          <footer className="w-full p-4 text-white">
            <ul className="flex justify-center gap-4">
              <li>About us</li>
              <li>Contact</li>
              <li>FAQ</li>
            </ul>
          </footer>
        </body>
      </AppProvider>
    </html>
  );
}
