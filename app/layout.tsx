import React from "react";
import { Footer, Layout, Navbar, ThemeSwitch } from "nextra-theme-blog";
import { Banner, Head, Search } from "nextra/components";
import { getPageMap } from "nextra/page-map";
import FloatingNavbar from "../components/Navbar";
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css'
import "nextra-theme-blog/style.css";

export const metadata = {
  title: "Netanel - Software Engineer",
  description: "Personal blog and portfolio of Netanel, a software engineer building AI agents",
};

export default async function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>
        <FloatingNavbar />
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
