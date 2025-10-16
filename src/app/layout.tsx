import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: 'RefurnMo - Give Furniture a Second Life',
  description: 'Affordable, sustainable, and convenient furniture resale platform.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-lato antialiased">
        <Script 
          src="https://cdn.lordicon.com/lordicon.js" 
          strategy="beforeInteractive"
        />
        {children}
      </body>
    </html>
  )
}
