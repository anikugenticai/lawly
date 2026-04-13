import type { Metadata } from "next";
import "./globals.css";
import { RoleProvider } from "@/lib/roleContext";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Lawly — Clone Contract Engine",
  description: "Clone Contract Engine prototype",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full flex">
        <RoleProvider>
          <Sidebar />
          <main className="flex-1 overflow-auto bg-gray-50">{children}</main>
        </RoleProvider>
      </body>
    </html>
  );
}
