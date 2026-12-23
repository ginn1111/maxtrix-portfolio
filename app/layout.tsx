import { AppLayout } from "@/app/shared";
import TargetCursor from "@/components/ui/target-cursor";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GIN — AI-assistant Fullstack Developer",
  description:
    "Pham (Gin) Van Thuan: fullstack developer focused on software engineering with AI tools and AI agents in the daily workflow. Open for freelance work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" data-theme="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <AppLayout>{children}</AppLayout>
        <TargetCursor
          targetSelector="a[href], button:enabled, summary, [role='button'], [role='tab'], .cursor-target"
          cursorColor="var(--accent)"
          cursorColorOnTarget="var(--accent-2)"
          blendMode="normal"
          matchRadius={false}
          thickness={2}
        />
      </body>
    </html>
  );
}
