import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AnimalProvider } from "../context/AnimalContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "PawCare AI",
  description: "AI-Based Animal Activity and Health Monitoring System",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AnimalProvider>{children}</AnimalProvider>
      </body>
    </html>
  );
}