import { brand } from "../config/brand";
import { fontDisplay, fontMono, fontSans } from "../styles/fonts";
import "./globals.css";
import "katex/dist/katex.min.css";
import { AuthProvider } from "../contexts/AuthContext";
import Script from "next/script";

export const metadata = {
  title: brand.name,
  description: brand.description,
  keywords: "AI, learning, programming, Node.js, Python, assistant",
  authors: [{ name: brand.name }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable} bg-background font-sans text-foreground antialiased`}
      >
        <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" />
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
