import type { Metadata } from "next";
import {
  ColorSchemeScript,
  MantineProvider,
  mantineHtmlProps,
} from "@mantine/core";
import { TabsNavBar } from "@/components/TabsNavBar";
import styles from "@/styles/shared.module.css";
import "./globals.css";
import localFont from "next/font/local";

const roboto = localFont({
  src: [
    { path: "../fonts/Roboto-Regular.ttf", weight: "400" },
    { path: "../fonts/Roboto-Bold.ttf", weight: "700" },
  ],
  variable: "--font-roboto",
});

const robotoWide = localFont({
  src: [
    { path: "../fonts/Roboto-RegularWide.ttf", weight: "400" },
    { path: "../fonts/Roboto-BoldWide.ttf", weight: "700" },
  ],
  variable: "--font-roboto-wide",
});

export const metadata: Metadata = {
  title: "Coffee Blog",
  description: "A blog about coffee",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
      </head>
      <body className={`${roboto.variable} ${robotoWide.variable}`}>
        <MantineProvider>
          <div className={styles.pageGrid}>
            <TabsNavBar />
            {children}
          </div>
        </MantineProvider>
      </body>
    </html>
  );
}
