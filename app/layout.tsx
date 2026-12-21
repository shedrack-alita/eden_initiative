import "./global.css";
import { Header } from "./shell";
import { Footer } from "./footer";
import { origin, preview } from "./seo";
import { name } from "./content";
export const metadata = {
  metadataBase: new URL(origin),
  robots: preview ? { index: false, follow: false } : undefined,
  title: { default: name, template: "%s | EDEN" },
  description:
    "An African think tank working on sustainable energy, climate action and a just transition through research, education and policy advocacy.",
  icons: { icon: "/assets/favicon.svg" },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <link
          rel="preload"
          href="/assets/Montserrat_700Bold.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
      </head>
      {/* Grammarly can add attributes to the body before React hydrates. */}
      <body suppressHydrationWarning>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
