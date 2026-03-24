import type { Metadata } from "next";
import "@canary-ui/components/styles.css";
import "./globals.css";
import AgentationToolbar from "../components/AgentationToolbar";

export const metadata: Metadata = {
  title: "Canary Agents - Settings",
  description: "AI Agents settings page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full">
        {children}
        <AgentationToolbar />
      </body>
    </html>
  );
}
