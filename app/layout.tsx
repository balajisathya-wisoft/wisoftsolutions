import "./globals.css";
import type { Metadata } from "next/types";
import localFont from "next/font/local";

import Navbar from "@/components/layout/Navbar/Navbar";
import { Provider } from "@/components/config/provider";
import Footer from "@/components/layout/NewFooter/Footer";

import { gotham } from "@/lib/fonts";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import TopLoader from "@/components/common/TopLoader/TopLoader";
import FloatingButtons from "@/components/FloatingButtons/FloatingButtons";
import ZohoSalesIQ from "@/components/ZohoScriptLoader/ZohoScriptLoader";
import AttributionPrimer from "@/components/AttributionPrimer/AttributionPrimer";
import Script from "next/script";


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/images/favicon/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/images/favicon/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="google-site-verification" content="qd1H1YYc94KsBEpw9Nr3q4qL2rph8XY_q5Jmgcb0uJI" />
        {/* Google Analytics (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-ZKK43QHZJ4"
          strategy="afterInteractive"
        />

        <Script
          id="ga-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-ZKK43QHZJ4');
    `,
          }}
        />
        {/* Google Tag Manager Script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-NJNV387D');
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning className={`${gotham.className} overflow-x-hidden`}>
        <AttributionPrimer />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NJNV387D"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        <SmoothScrollProvider>
          <Provider attribute="class" defaultTheme="system" enableSystem>
            <TopLoader />
            <Navbar />
            <main className="bg-[#0B0B17] text-zinc-700 dark:bg-black dark:text-zinc-400 ">
              {children}
            </main>
            <Footer />
          </Provider>
        </SmoothScrollProvider>
        <FloatingButtons />
        <ZohoSalesIQ />
      </body>
    </html>
  );
}
