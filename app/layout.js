import "./globals.css";
import { Space_Grotesk, Inter, Fira_Code } from "next/font/google";
import { Toaster } from "react-hot-toast";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  weight: ["400", "500"],
});

export const metadata = {
  title: "Zaid Ahmad Khan | Full Stack Laravel Developer",
  description:
    "Hire Zaid Ahmad Khan — a passionate Full Stack Laravel Developer with 2+ years of experience building scalable, responsive, and modern web applications for businesses worldwide.",
  keywords:
    "Zaid Ahmad Khan, Laravel Developer, Full Stack Developer, PHP Developer, React Developer, Web Developer India, Freelance Developer, API Development, E-commerce Developer",
  authors: [{ name: "Zaid Ahmad Khan", url: "https://zaidahmadkhan.dev" }],
  creator: "Zaid Ahmad Khan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zaidahmadkhan.dev",
    siteName: "Zaid Ahmad Khan Portfolio",
    title: "Zaid Ahmad Khan | Full Stack Laravel Developer",
    description:
      "Building scalable, responsive, and modern web applications for businesses worldwide.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zaid Ahmad Khan - Full Stack Laravel Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zaid Ahmad Khan | Full Stack Laravel Developer",
    description:
      "Building scalable, responsive, and modern web applications for businesses worldwide.",
    images: ["/og-image.png"],
    creator: "@zaidahmadkhan",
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://zaidahmadkhan.dev" />
        <meta name="theme-color" content="#0B1120" />
        {/* Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Zaid Ahmad Khan",
              jobTitle: "Full Stack Laravel Developer",
              email: "zaidrasheed1998@gmail.com",
              telephone: "+917827236609",
              url: "https://zaidahmadkhan.dev",
              sameAs: [
                "https://github.com/zaidahmadkhan",
                "https://linkedin.com/in/zaidahmadkhan",
              ],
              knowsAbout: [
                "Laravel",
                "PHP",
                "React.js",
                "Next.js",
                "REST API",
                "MySQL",
                "Tailwind CSS",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${firaCode.variable} antialiased`}
      >
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "rgba(15, 23, 42, 0.95)",
              color: "#E2E8F0",
              border: "1px solid rgba(124, 58, 237, 0.3)",
              backdropFilter: "blur(20px)",
              fontFamily: "var(--font-inter)",
            },
          }}
        />
      </body>
    </html>
  );
}
