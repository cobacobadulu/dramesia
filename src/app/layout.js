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

const THEME_SCRIPT = `
(function(){
  try {
    var raw = localStorage.getItem("dramesia_settings");
    var dark = true;
    if (raw) {
      var s = JSON.parse(raw);
      if (typeof s.darkMode === "boolean") dark = s.darkMode;
    }
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
`

export default function RootLayout({ children }) {
  return (
    <html lang="id" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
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
