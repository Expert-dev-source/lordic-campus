import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { CloudSyncProvider } from "@/lib/cloud-sync";
import Shell from "@/components/Shell";
import CampusWidgets from "@/components/CampusWidgets";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

export const metadata: Metadata = {
  title: { default: "Lordic Campus", template: "%s · Lordic Campus" },
  description: "Lordic Campus: a personal interactive university for Software Engineering. Learn, practise, examine and build.",
  applicationName: "Lordic Campus",
  appleWebApp: { capable: true, title: "Lordic", statusBarStyle: "default" },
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
