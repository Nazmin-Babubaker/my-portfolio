import type { Metadata } from "next";
import { Silkscreen } from "next/font/google";
import "./globals.css";

const silkscreen = Silkscreen({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-silkscreen",
  display: "swap",
});

const SITE_URL = "https://nzabbkr.vercel.app";
const SITE_TITLE = "Nazmin | Backend Developer Portfolio";
const SITE_DESCRIPTION =
  "Backend developer specializing in Node.js, APIs, AI projects, and hackathon builds.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/heart.png",
    apple: "/heart.png",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/`,
    siteName: "Nazmin Portfolio",
    type: "website",
    images: [
      {
        url: "/cover.png",
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/cover.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Nazmin Babu Baker",
      alternateName: "Nazmin",
      url: `${SITE_URL}/`,
      email: "mailto:nazminbabubaker@gmail.com",
      jobTitle: "Backend Developer",
      description:
        "Computer Science student with a strong interest in backend development, system design, APIs, authentication, databases, and network communication.",
      sameAs: [
        "https://github.com/Nazmin-Babubaker",
        "https://linkedin.com/in/Nazmin-Babu-Baker",
        "https://instagram.com/nzabbkr",
      ],
      knowsAbout: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "Java",
        "Python",
        "C",
        "SQL",
        "PostgreSQL",
        "MongoDB",
        "Linux",
        "Bash",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_TITLE,
      url: `${SITE_URL}/`,
      description: SITE_DESCRIPTION,
      author: {
        "@id": `${SITE_URL}/#person`,
      },
    },
  ],
};

/** Root layout configuring fonts, theme bootstrap, SEO metadata, and JSON-LD. */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={silkscreen.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark');}}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
