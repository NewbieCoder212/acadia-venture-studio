import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.acadiaventurestudio.ca"),
  title: "Acadia Venture Studio — Building Ventures for Atlantic Canada",
  description:
    "New Brunswick-based venture studio building purpose-driven products for Atlantic Canadian businesses. Parent company of Acadia CleanIQ.",
  openGraph: {
    title: "Acadia Venture Studio",
    description:
      "Building ventures that solve real problems for Atlantic Canadian businesses.",
    url: "https://www.acadiaventurestudio.ca",
    siteName: "Acadia Venture Studio",
    locale: "en_CA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
