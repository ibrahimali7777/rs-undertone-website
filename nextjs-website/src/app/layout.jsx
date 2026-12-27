import "./globals.css";
import Footer from "@/components/layout/Footer";
import Navigation from "@/components/layout/Navigation";

export const metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  icons: { icon: "/images/sized/icon-96.webp", apple: "/images/icon.jpg" },
};

export const viewport = { themeColor: "#030a1f" };

/** Shared by every page: menu on top, call to action and footer at the bottom. */
export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        {/* The fonts every page starts with */}
        <link rel="preload" href="/fonts/hanken-grotesk-500.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/hanken-grotesk-400.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body className="overflow-x-clip">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
