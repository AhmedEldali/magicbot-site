import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: "/icon.png" },
  title: "Magic Bot Information Technology Consultancy | Magicbot",
  description:
    "IT consultancy in Abu Dhabi. We help UAE businesses and service centers handle customer requests with AI on the messaging channels their customers use.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="stylesheet" href="/fonts/cairo.css" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
