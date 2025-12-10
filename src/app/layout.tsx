import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pengi, For Bianca",
  description: "From James To Bianca",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href='/assets/pengi.png' />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
