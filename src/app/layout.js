import "../index.css";

export const metadata = {
  title: "MadaPass",
  description: "Build a strong password while discovering Madagascar.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icons/icon-192.png", apple: "/icons/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "MadaPass", statusBarStyle: "default" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1f6b4a",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-sand">{children}</body>
    </html>
  );
}
