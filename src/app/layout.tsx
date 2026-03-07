import type { Metadata } from "next";
import {
  ColorSchemeScript,
  MantineProvider,
  mantineHtmlProps,
} from "@mantine/core";
import { TabsNavBar } from "@components/TabsNavBar";
import styles from "@styles/shared.module.css";
import "./globals.css";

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
      <body>
        <MantineProvider>
          <TabsNavBar />
          <main className={styles.pageContent}>{children}</main>
        </MantineProvider>
      </body>
    </html>
  );
}
