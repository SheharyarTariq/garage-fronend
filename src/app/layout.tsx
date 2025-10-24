import "../styles/globals.css";
import Script from "next/script";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import {getLocale, getMessages } from "next-intl/server";
import { ClientProvider } from "@/lib/utils/providers/client-provider";
import ToasterProvider from "@/lib/utils/providers/toaster-provider";

export const metadata: Metadata = {
  title: "MI Taller",
  description: " MI Taller helps users find and review nearby garages, ensuring they get quality vehicle services with confidence. Search by service type and read customer feedback before you visit.",
  icons: {
    icon: "/assets/icon.svg", 
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className='font-Urbanist bg-OffWhite'>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ToasterProvider/>
          <ClientProvider>
            {children}
            <Script
              id="crisp-chat"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.$crisp = [];
                  window.CRISP_WEBSITE_ID = "6b68d3bf-0f1f-4bad-a8b8-63bda32b7d6e";
                  (function() {
                    var d = document;
                    var s = d.createElement("script");
                    s.src = "https://client.crisp.chat/l.js";
                    s.async = 1;
                    d.getElementsByTagName("head")[0].appendChild(s);
                  })();
                `,
              }}
            />
          </ClientProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
