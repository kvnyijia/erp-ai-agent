import type { Metadata } from "next";

import { Sidebar } from "@/components/Sidebar";
import { StoreProvider } from "@/store/provider";

import "./globals.css";

export const metadata: Metadata = {
  title: "Atlas ERP",
  description: "ERP MVP with AI-assisted chat"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <div className="app-shell">
            <Sidebar />
            <main className="main-shell">{children}</main>
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}

