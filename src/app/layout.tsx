import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Inter_Tight } from "next/font/google";



export const metadata: Metadata = {
  title: 'Khalid Trade X (KTX) - Automated Forex Trading System',
  description: 'Unlock advanced forex trading with Khalid Trade X (KTX), an AI-powered automated system leveraging Smart Money concepts for optimal execution and real-time control.',
  keywords: ["forex trading, algorithmic trading, MT5, automated bot, smart money concepts, KTX, trading system, fintech, AI trading, mobile trading, PWA"],
  openGraph: {
    "title": "Khalid Trade X (KTX) - Automated Forex Trading System",
    "description": "Unlock advanced forex trading with Khalid Trade X (KTX), an AI-powered automated system leveraging Smart Money concepts for optimal execution and real-time control.",
    "url": "https://www.khalidtradex.com",
    "siteName": "Khalid Trade X",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design-smartphone_23-2150165982.jpg",
        "alt": "KTX Mobile Trading Dashboard"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Khalid Trade X (KTX) - Automated Forex Trading System",
    "description": "Unlock advanced forex trading with Khalid Trade X (KTX), an AI-powered automated system leveraging Smart Money concepts for optimal execution and real-time control.",
    "images": [
      "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design-smartphone_23-2150165982.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${interTight.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
