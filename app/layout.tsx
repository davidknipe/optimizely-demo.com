import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Optimizely Demo Sites",
  description: "Internal directory of Optimizely demo sites",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
          backgroundColor: "#f5f5f5",
          color: "#1a1a1a",
        }}
      >
        {children}
      </body>
    </html>
  );
}
