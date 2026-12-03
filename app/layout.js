import { DM_Sans, Italiana } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import "./globals.css";

const display = Italiana({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata = {
  title: { default: "JAX Healing Retreat | Uluwatu, Bali", template: "%s | JAX Healing Retreat" },
  description: "A trauma-informed healing sanctuary in Uluwatu, Bali. Transformational retreats, Kundalini activation, facilitator training and a fully supported venue for retreat hosts.",
  icons: { icon: "/images/jax-logo.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
