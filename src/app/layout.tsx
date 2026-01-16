import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/app/globals.css";
import { cn } from "@/lib/utils";

// -----------------------------------------------------------------------------
// 1. CONFIGURATION (Edit this section for each new project)
// -----------------------------------------------------------------------------
const projectConfig = {
  name: "Devonique Starter", // Client Company Name
  domain: "https://your-client-domain.com", // Client Domain
  description: "A premium Next.js application built by Devonique Studio.",
  themeColor: "#ffffff", // Primary theme color for browser bars
  authors: [{ name: "Devonique Studio", url: "https://devoniquestudio.com" }],
};

// -----------------------------------------------------------------------------
// 2. FONT SETUP (Standard Inter font, easy to swap)
// -----------------------------------------------------------------------------
const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

// -----------------------------------------------------------------------------
// 3. GENERIC METADATA
// -----------------------------------------------------------------------------
export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(projectConfig.domain),
    title: {
      default: projectConfig.name,
      template: `%s | ${projectConfig.name}`, // "Page Name | Client Name"
    },
    description: projectConfig.description,
    keywords: ["Next.js", "React", "Tailwind CSS", projectConfig.name],
    authors: projectConfig.authors,
    creator: "Devonique Studio",
    icons: {
      icon: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    },
    openGraph: {
      title: projectConfig.name,
      description: projectConfig.description,
      url: projectConfig.domain,
      siteName: projectConfig.name,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: projectConfig.name,
      description: projectConfig.description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

// -----------------------------------------------------------------------------
// 4. ROOT LAYOUT
// -----------------------------------------------------------------------------
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          fontSans.variable
        )}
      >
        {/* If you are using ShadCN Dark Mode (next-themes), 
           uncomment the ThemeProvider below:
        */}
        {/* <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          > */}
            {children}
        {/* </ThemeProvider> */}
      </body>
    </html>
  );
}