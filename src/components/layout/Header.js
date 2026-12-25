import Link from "next/link"

export default function Header() {
  return (
    <header className="sticky top-0 z-40 glass border-b border-line">
      <div className="px-4 py-3 flex items-center justify-between max-w-md mx-auto">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-lg font-extrabold tracking-tight">
            Drama
            <span className="accent-gradient bg-clip-text text-transparent">
              sia
            </span>
          </span>
        </Link>

        <span className="text-[10px] font-medium text-muted px-2 py-1 rounded-full border border-line">
          Beta
        </span>
      </div>
    </header>
  )
}
