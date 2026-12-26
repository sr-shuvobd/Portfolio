import localFont from "next/font/local";
import { MotionSettings } from "@/components/Motion";
import "./globals.css";
import "./motion.css";

const inter = localFont({
  src: "../assets/fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
});
const jersey = localFont({
  src: "../assets/fonts/jersey-10-latin-400-normal.woff2",
  variable: "--font-game",
  adjustFontFallback: false,
});

export const metadata = {
  title: "MD Shohanur Rahman | MERN Stack Developer",
  description: "Portfolio of MD Shohanur Rahman, a passionate MERN Stack Developer building modern, responsive, and scalable web applications.",
  keywords: ["MERN Stack", "Developer", "Portfolio", "MD Shohanur Rahman", "React", "Next.js", "Node.js"],
};

import { Toaster } from "react-hot-toast";

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top" className={`${inter.className} ${jersey.variable} bg-[#020617] text-slate-50 antialiased`}>
        <Toaster position="bottom-right" toastOptions={{ 
          style: { 
            background: '#0f172a', 
            color: '#f8fafc',
            border: '1px solid rgba(34,211,238,0.28)',
          } 
        }} />
        <MotionSettings>{children}</MotionSettings>
      </body>
    </html>
  );
}
