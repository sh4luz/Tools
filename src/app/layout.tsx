import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ToolLayout from "@/components/ToolLayout";
import SplashScreen from "@/components/SplashScreen";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sh4lu-z-tools.vercel.app"),
  title: {
    default: "sh4lu-z Tools — Modern Online Tools Hub",
    template: "%s | sh4lu-z Tools",
  },
  description:
    "Modern, fast, and free online tools for PDF, images, video, and more. 100% private, no signup required.",
  keywords: [
    "sh4lu-z tools", "free online tools", "pdf tools", "image tools", "video tools",
    "merge pdf", "compress pdf", "compress image", "convert video", "modern web tools"
  ],
  authors: [{ name: "sh4lu-z", url: "https://sh4lu-z-tools.vercel.app/" }],
  creator: "sh4lu-z",
  publisher: "sh4lu-z",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: {
    google: "rXv-rd_LMH0JWGlnHnej3s-Bj51iBWelykoaGMLhma8",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sh4lu-z-tools.vercel.app/",
    siteName: "sh4lu-z Tools",
    title: "sh4lu-z Tools — Modern Online Tools Hub",
    description:
      "Modern, fast, and free online tools for PDF, images, video, and more.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "sh4lu-z Tools" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "sh4lu-z Tools — Modern Online Tools Hub",
    description:
      "Modern, fast, and free online tools for PDF, images, video, and more.",
    images: ["/og-image.png"],
    creator: "@sh4luz",
  },
  alternates: {
    canonical: "https://sh4lu-z-tools.vercel.app/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('freetools-theme');if(t==='dark')document.documentElement.setAttribute('data-theme','dark')}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://sh4lu-z-tools.vercel.app/#organization",
                  name: "sh4lu-z Tools",
                  url: "https://sh4lu-z-tools.vercel.app/",
                  logo: { "@type": "ImageObject", url: "https://sh4lu-z-tools.vercel.app/sh4luz-logo.png" },
                  contactPoint: { "@type": "ContactPoint", telephone: "", email: "", url: "https://sh4lu-z.vercel.app/contact/", contactType: "customer support" },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://sh4lu-z-tools.vercel.app/#website",
                  url: "https://sh4lu-z-tools.vercel.app/",
                  name: "sh4lu-z Tools",
                  description: "Modern, fast, and free online tools for PDF, images, video, and more.",
                  publisher: { "@id": "https://sh4lu-z-tools.vercel.app/#organization" },
                  potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: "https://sh4lu-z-tools.vercel.app/?q={search_term_string}" }, "query-input": "required name=search_term_string" },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full antialiased bg-slate-50 dark:bg-[#06060a] dark:bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] dark:from-indigo-900/20 dark:via-[#06060a] dark:to-[#06060a] text-slate-900 dark:text-slate-100">
        <SplashScreen />
        <ToolLayout>{children}</ToolLayout>
      </body>
    </html>
  );
}
