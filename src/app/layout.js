import "./globals.css"

export const metadata = {
  title: "Dramesia — Drama Pendek, Mini Series & Short",
  description: "Tonton drama pendek, mini series, dan short drama favoritmu di Dramesia.",
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <main className="min-h-screen pb-24">
          {children}
        </main>
      </body>
    </html>
  )
}
