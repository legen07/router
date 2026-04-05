import type { Metadata } from "next";
import "./globals.css";
import { RootLayoutClient } from "./layout-client";

export const metadata: Metadata = {
  title: "Router Manager - Modern Network Control",
  description:
    "Manage your router with a modern, minimalistic, and accessible interface",
  keywords:
    "router, network, wifi, settings, management, network administration",
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content="#f8fafc" />
      </head>
      <body className="bg-white dark:bg-slate-950 text-slate-950 dark:text-slate-50 transition-colors">
        <RootLayoutClient>{children}</RootLayoutClient>
      </body>
    </html>
  );
}
