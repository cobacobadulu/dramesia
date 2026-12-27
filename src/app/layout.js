import "./globals.css"
import SmoothScroll from "@/components/layout/SmoothScroll"
import Header from "@/components/layout/Header"
import BottomNav from "@/components/layout/BottomNav"

export const metadata = {
  title: "Dramesia — Drama Pendek, Mini Series & Short",
  description: "Tonton drama pendek, mini series, dan short drama favoritmu di Dramesia.",
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#070a12",
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <SmoothScroll>
          <Header />
          <main className="min-h-screen pb-28">
            {children}
          </main>
          <BottomNav />
        </SmoothScroll>
      </body>
    </html>
  )
}
