import { Geist, Geist_Mono, DM_Mono, IBM_Plex_Mono, Crimson_Pro } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { UserProvider } from "@/contexts/UserContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const dmMono = DM_Mono({
  weight: ['400', '500'],
  subsets: ["latin"],
  variable: "--font-dm-mono",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ['400', '500', '600'],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
});

const crimsonPro = Crimson_Pro({
  weight: ['500', '700'],
  style: ['normal', 'italic'],
  subsets: ["latin"],
  variable: "--font-crimson-pro",
});

export const metadata = {
  title: "Morpheo - AI Photobooth",
  description: "Transform your photos with AI-powered creative filters",
  themeColor: '#242424', // Dark background color for Safari UI chrome
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
    shortcut: '/favicon.ico',
  },
  openGraph: {
    title: "Morpheo - AI Photobooth",
    description: "Transform your photos with AI-powered creative filters",
    url: 'https://morpheo.xyz',
    siteName: 'Morpheo',
    images: [
      {
        url: 'https://morpheo.xyz/logo.svg',
        width: 1200,
        height: 630,
        alt: 'Morpheo Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Morpheo - AI Photobooth",
    description: "Transform your photos with AI-powered creative filters",
    images: ['https://morpheo.xyz/logo.svg'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${dmMono.variable} ${ibmPlexMono.variable} ${crimsonPro.variable} antialiased`}
      >
        <UserProvider>
          {children}
        </UserProvider>
        <Analytics />
      </body>
    </html>
  );
}
