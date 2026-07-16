import type { Metadata } from "next";

import { PageTransition } from "../components/common/PageTransition";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { ThemeProvider } from "../components/theme/ThemeProvider";

import "../styles/globals.css";
import { JSX } from "react/jsx-runtime";

export const metadata: Metadata = {
  title: "Crypto Dashboard",
  description: "A premium real-time cryptocurrency market dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <ThemeProvider>
          <Header />
          <PageTransition>
            <main>{children}</main>
          </PageTransition>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
