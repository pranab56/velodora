import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Derek Cat - Event Planning App",
  description: "Plan events without the stress.",
};

import { ReduxProvider } from "../redux/ReduxProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        <ReduxProvider>
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}
