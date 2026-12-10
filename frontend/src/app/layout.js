import "./globals.css";
import { Kode_Mono, Orbitron, Merienda } from "next/font/google";

const kodeMono = Kode_Mono({
  subsets: ["latin"],
  variable: "--font-kode-mono",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const merienda = Merienda({
  subsets: ["latin"],
  variable: "--font-merienda",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://tars-iiitbbsr.vercel.app"),
  title: {
    default: "TARS IIIT-BBSR | The Automation and Robotics Society",
    template: "%s | TARS IIIT-BBSR",
  },
  description:
    "Official website of TARS (The Automation and Robotics Society) at IIIT Bhubaneswar. Explore robotics projects, AI research, workshops, events, and our student team.",
  keywords: [
    "TARS IIIT Bhubaneswar",
    "TARS IIIT-BBSR",
    "Robotics Society IIIT Bhubaneswar",
    "Automation and Robotics IIIT BBSR",
    "IIIT Bhubaneswar technical societies",
    "Robotics and AI projects Odisha",
  ],
  authors: [{ name: "TARS IIIT-BBSR" }],
  icons: {
    icon: "/logo(lit).svg",
    shortcut: "/logo(lit).svg",
    apple: "/logo(lit).svg",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "TARS IIIT-BBSR | The Automation and Robotics Society",
    description:
      "Explore robotics builds, AI projects, events, and the team behind TARS at IIIT Bhubaneswar.",
    url: "https://tars-iiitbbsr.vercel.app",
    siteName: "TARS IIIT-BBSR",
    images: [
      {
        url: "/logo(lit).svg",
        width: 1200,
        height: 630,
        alt: "TARS IIIT-BBSR Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TARS IIIT-BBSR | The Automation and Robotics Society",
    description:
      "Official portal of The Automation and Robotics Society, IIIT Bhubaneswar.",
    images: ["/logo(lit).svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#1E0E43",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "TARS - The Automation and Robotics Society, IIIT Bhubaneswar",
  alternateName: "TARS IIIT-BBSR",
  url: "https://tars-iiitbbsr.vercel.app",
  logo: "https://tars-iiitbbsr.vercel.app/logo(lit).svg",
  parentOrganization: {
    "@type": "CollegeOrUniversity",
    name: "International Institute of Information Technology, Bhubaneswar",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${kodeMono.variable} ${orbitron.variable} ${merienda.variable} font-sans`}
    >
      <body className="bg-black text-white bg-custom-dark-gradient-tars">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <main>{children}</main>
      </body>
    </html>
  );
}
