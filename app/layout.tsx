
import "leaflet/dist/leaflet.css";
import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "TrailNotes",
  description: "Find a hiking trail.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="topbar">
          <span className="brand">TrailNotes</span>
          <nav className="links">
            <Link href="/">Trails</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
