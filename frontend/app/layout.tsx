import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://initial-portfolio-gamma.vercel.app"
  ),

  title: "Ajin Babu | AI Business Solutions & Analytics",

  description:
    "Explore Ajin Babu's projects in business analytics, process intelligence, applied AI and digital transformation. Based in Berlin, Germany.",

  applicationName: "Ajin Babu Portfolio",

  authors: [
    {
      name: "Ajin Babu",
    },
  ],

  creator: "Ajin Babu",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Ajin Babu | AI Business Solutions & Analytics",

    description:
      "Exploring business problems through data, process intelligence, applied AI and digital transformation.",

    siteName: "Ajin Babu Portfolio",

    type: "website",
  },

  twitter: {
    card: "summary",

    title: "Ajin Babu | AI Business Solutions & Analytics",

    description:
      "Business analytics, process intelligence, applied AI and digital transformation.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <>{children}</>;
}