import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pradomade.com"),
  title: {
    default: "Pradomade",
    template: "%s · Pradomade",
  },
  description: "Creative programs for libraries, organizations, and private events, plus personalized ornaments and gifts by Prado.",
  openGraph: {
    title: "Pradomade",
    description: "Creative programs for libraries, organizations, and private events, plus personalized ornaments and gifts by Prado.",
    url: "https://pradomade.com",
    siteName: "Pradomade",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1731,
        height: 909,
        alt: "Pradomade — Ideas become clearer when you can explore them.",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
