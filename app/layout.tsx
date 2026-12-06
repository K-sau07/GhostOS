import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/next";
import { profile } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const TITLE = "Saurabh Kashyap · Software Engineer";
const DESCRIPTION =
  "Saurabh Kashyap is a software engineer in Boston. I build software, and the tools " +
  "that help people understand it, like repo-sensei, a search engine for your whole codebase.";

export const metadata: Metadata = {
  // Unfurlers (LinkedIn, Slack, iMessage) need absolute image URLs.
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: profile.name,
    type: "profile",
    images: [{ url: "/og.png?v=2", width: 1200, height: 630, alt: "Saurabh Kashyap, software engineer in Boston" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png?v=2"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1117" },
  ],
};

// Person tells Google who the site is about; WebSite gives results the site name.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: profile.name,
  url: SITE_URL,
  image: `${SITE_URL}/avatar.webp`,
  description: DESCRIPTION,
  jobTitle: "Software Engineer",
  knowsAbout: ["Java", "Spring Boot", "Python", "React", "AWS", "System design", "Large language models"],
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Boston", addressRegion: "MA", addressCountry: "US" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Northeastern University" },
  sameAs: [profile.linkedin, profile.github, "https://leetcode.com/u/CodeBreaker0708/", "https://reposensei.com"],
};
const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: profile.name,
  url: SITE_URL,
  author: { "@id": `${SITE_URL}/#person` },
};

/* Runs before first paint. `js` lets CSS hold animations until they're on
   screen; `data-booted` skips the boot screen after the first visit. */
const early =
  "document.documentElement.classList.add('js');" +
  "try{if(sessionStorage.getItem('booted'))document.documentElement.dataset.booted='1';" +
  "else sessionStorage.setItem('booted','1')}catch(e){}";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* the intro's picture is the first thing anyone sees; fetch it before anything else */}
        <link rel="preload" as="image" href="/avatar.webp" type="image/webp" fetchPriority="high" />
        <script dangerouslySetInnerHTML={{ __html: early }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([person, website]) }}
        />
      </head>
      <body>
        <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        {/* unique visitors, in the Vercel dashboard under Analytics; no cookies */}
        <Analytics />
      </body>
    </html>
  );
}
