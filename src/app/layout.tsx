import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Avinash Goru | Full-Stack Web Developer & Designer",
    template: "%s | Avinash Goru"
  },
  description: "Portfolio of Avinash Goru, a Full-Stack Web Developer and B.Tech CSE student specializing in React, Node.js, Express, and Tailwind CSS. Founder of Grid Aura.",
  keywords: [
    "Avinash Goru",
    "Goru Avinash",
    "Grid Aura",
    "Full-Stack Web Developer",
    "MERN Stack Developer",
    "React.js Developer",
    "Software Engineer Intern",
    "B.Tech CSE Portfolio",
    "Next.js Portfolio",
    "Web Designer Hyderabad",
    "Web Developer Hyderabad"
  ],
  authors: [{ name: "Avinash Goru", url: "https://github.com/avinash675" }],
  creator: "Avinash Goru",
  metadataBase: new URL("https://avinashgoru.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Avinash Goru | Full-Stack Web Developer & Designer",
    description: "Portfolio of Avinash Goru, a Full-Stack Web Developer and B.Tech CSE student specializing in React, Node.js, Express, and Tailwind CSS.",
    url: "https://avinashgoru.vercel.app",
    siteName: "Avinash Goru Portfolio",
    images: [
      {
        url: "/profile.jpg",
        width: 800,
        height: 800,
        alt: "Avinash Goru Profile Picture",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avinash Goru | Full-Stack Web Developer & Designer",
    description: "Portfolio of Avinash Goru, a Full-Stack Web Developer and B.Tech CSE student specializing in React, Node.js, Express, and Tailwind CSS.",
    images: ["/profile.jpg"],
    creator: "@avinashgoru",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased selection:bg-muted/30 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
