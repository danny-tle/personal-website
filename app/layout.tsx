import type { Metadata } from "next";
import { Radio_Canada } from "next/font/google";
import "./globals.css";
import Snow from "@/components/Rain";
import SiteHeader from "@/components/SiteHeader";

const radio = Radio_Canada({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Danny's Portfolio",
  description: "Danny's Personal Portfolio",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${radio.className} min-h-screen`}>
        <Snow />
        <div className="column">
          {/* The header lives in the layout so the nav pill can glide between pages */}
          <SiteHeader />
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
