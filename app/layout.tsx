import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Email Course Engagement Optimizer",
  description: "Optimize email course open and completion rates with AI-powered insights."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7643d477-5fae-4b25-b6a4-d230097e5e7e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
