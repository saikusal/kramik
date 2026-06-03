import type { Metadata } from "next";
import "./globals.css";

const title = "Kramik — Broadcast-grade AI for live censorship & multilingual subtitles";
const description =
  "Kramik is a real-time AI platform for live broadcast censorship and multilingual subtitle automation. Whisper + Llama Guard + visual classifiers, self-hosted on your own GPU. Built for broadcasters in Southeast Asia.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://kramik.ai"),
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
