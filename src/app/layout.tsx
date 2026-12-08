import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Anderson | Developer",
  description:
    "Anderson Cardoso is a frontend engineer in Austin, TX. Explore his projects built with React, Next.js, and Three.js.",
  icons: "/header-icon.svg",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
