import "./portfolio.css"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Wahyu Koco — Mobile Developer",
  description: "Android and cross-platform application projects by Wahyu Koco.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}
