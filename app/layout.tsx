import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EAmee Web Studio",
  description: "Web Design & Development",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="site-header">

          <div className="header-left">
            EAmee Web Studio
          </div>

          {/* Center / Right Logo */}
          <div className="logo-container">
            <img src="./baba.png" alt="BabaLogo" height={100} width={100}/>
          </div>


          <nav className="header-right hidden md:flex gap-4 mt-5">
            <button className="text-white text-sm hover:underline">About Us</button>
            <button className="text-white text-sm hover:underline">Services</button>
            <button className="text-white text-sm hover:underline">Contact</button>  
          </nav>
          
        </header>
        <nav className="md:hidden flex flex-col gap-2 px-4 py-3 bg-[#03045e] text-white">
          <button>About Us</button>
          <button>Services</button>
          <button>Contact</button>
        </nav>

        {children}
        <Analytics />
        <footer className="site-footer">
          <div className="footer-content">
            <p>📞 Phone: +91 70102 39825</p>
            <p>✉️ Email: sivcanopi@gmail.com</p>
          </div>
        </footer>

      </body>
    </html>
  );
}
