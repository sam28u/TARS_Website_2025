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
  title: "TARS IIIT-BBSR",
  description:
    "TARS IIIT-BBSR - The Autonomous and Robotic Society of IIIT, BBSR",
  icons: {
    icon: "/logo(lit).svg",      // Path relative to frontend/public/
    shortcut: "/logo(lit).svg",
    apple: "/logo(lit).svg",     // Optional: use a .png here if you want iOS home screen support
  },
};

export const viewport = {
  themeColor: "#1E0E43",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${kodeMono.variable} ${orbitron.variable} ${merienda.variable} font-sans`}
    >
      <body className="bg-black text-white bg-custom-dark-gradient-tars">
        <main>{children}</main>
      </body>
    </html>
  );
}