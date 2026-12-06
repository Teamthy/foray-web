import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { Frame } from "@/components/Frame";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import "./globals.css";
import "./shell.css";
import "./components.css";
import "./templates.css";
import "./home.css";
import "./motion.css";

const display = localFont({ src: "./fonts/display.ttf", weight: "100 900", variable: "--font-loaded-display", display: "swap" });
const body = localFont({ src: "./fonts/body.ttf", variable: "--font-loaded-body", display: "swap" });
const mono = localFont({ src: "./fonts/mono.ttf", variable: "--font-loaded-mono", display: "swap" });

export const metadata: Metadata = { title: "FORAY (voice draft)", robots: { index: false, follow: false } };

const themeScript = `(function(){document.documentElement.dataset.theme='dark';try{var t=localStorage.getItem('foray-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark';}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en" data-theme="dark" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
    <body><a className="skip-link" href="#main">Skip to content</a><Frame variant="edges" /><Header />{children}<Footer /><Motion /></body>
  </html>;
}
