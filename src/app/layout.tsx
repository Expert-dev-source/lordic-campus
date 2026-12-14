import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { CloudSyncProvider } from "@/lib/cloud-sync";
import Shell from "@/components/Shell";
import CampusWidgets from "@/components/CampusWidgets";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

const DESCRIPTION = "Lordic Campus is a free software engineering learning platform for students: guided lessons from 100 to 500 level, browser coding practice, projects and a student community.";
export const metadata: Metadata = {
  metadataBase: new URL("https://lordic-campus.vercel.app"),
  title: { default: "Lordic Campus · Software engineering learning platform", template: "%s · Lordic Campus" },
  description: DESCRIPTION,
  applicationName: "Lordic Campus",
  openGraph: {
    type: "website",
    siteName: "Lordic Campus",
    title: "Lordic Campus · Learn engineering by building real software",
    description: DESCRIPTION,
    url: "https://lordic-campus.vercel.app",
    images: [{ url: "/favicon.svg", alt: "Lordic Campus logo" }],
  },
  twitter: {
    card: "summary",
    images: ["/favicon.svg"],
    title: "Lordic Campus · Learn engineering by building real software",
    description: DESCRIPTION,
  },
  appleWebApp: { capable: true, title: "Lordic Campus", statusBarStyle: "default" },
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#111827" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:p-2">Skip to content</a>
        <StoreProvider>
          <CloudSyncProvider><Shell>{children}</Shell><CampusWidgets/></CloudSyncProvider>
        </StoreProvider>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
