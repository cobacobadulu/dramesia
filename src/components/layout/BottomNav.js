"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Search, Heart, User } from "lucide-react"

const navItems = [
  { href: "/", label: "Untukmu", icon: Home },
  { href: "/temukan", label: "Temukan", icon: Search },
  { href: "/favorit", label: "Favorit", icon: Heart },
  { href: "/profil", label: "Profil", icon: User },
]

export default function BottomNav() {
  const pathname = usePathname()

  // Sembunyikan BottomNav di halaman watch
  if (pathname.startsWith("/watch")) return null

  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md">
      <div className="glass rounded-full px-2 py-2 flex items-center justify-around shadow-2xl">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-full transition-colors"
            >
              <Icon
                size={22}
                strokeWidth={active ? 2.5 : 2}
                className={active ? "text-white" : "text-muted"}
              />
              <span
                className={`text-[10px] font-medium ${
                  active ? "text-white" : "text-muted"
                }`}
              >
                {item.label}
              </span>

              {active && (
                <span className="absolute -bottom-0.5 w-1.5 h-1.5 rounded-full accent-gradient" />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
