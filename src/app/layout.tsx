import type { Metadata } from "next";
import { Anybody, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Anybody({ variable: "--font-display", subsets: ["latin"], axes: ["wdth"] });
const body = Instrument_Sans({ variable: "--font-body", subsets: ["latin"] });

const title = "Shubh Mehta, engineering manager";
const description =
  "Engineering manager in Bengaluru, running three worker-safety teams at Itron. An AI drew his glove and it has too many fingers.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.shubhmehta.com"),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "Shubh Mehta", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
