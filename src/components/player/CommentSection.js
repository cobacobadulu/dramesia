"use client"

import { useState } from "react"
import { Send } from "lucide-react"

export default function CommentSection({ comments = [] }) {
  const [text, setText] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    // nanti dihubungkan ke Supabase / API komentar
    console.log("Kirim komentar:", text)
    setText("")
  }

  return (
    <div className="px-4 py-4 border-t border-line">
      <h3 className="text-sm font-bold mb-3">
        Komentar ({comments.length})
      </h3>

      <form onSubmit={handleSubmit} className="flex items-center gap-2 mb-4">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tulis komentar..."
          className="flex-1 bg-surface-2 border border-line rounded-xl px-3 py-2 text-xs outline-none focus:border-white/30"
        />
        <button
          type="submit"
          className="w-9 h-9 rounded-xl accent-gradient flex items-center justify-center text-white"
        >
          <Send size={15} />
        </button>
      </form>

      {comments.length === 0 ? (
        <p className="text-xs text-muted text-center py-6">
          Belum ada komentar. Jadilah yang pertama!
        </p>
      ) : (
        <div className="space-y-3">
          {comments.map((c) => (
            <div key={c.id} className="flex gap-2">
              <div className="w-8 h-8 rounded-full bg-surface-2 border border-line flex items-center justify-center text-xs font-bold">
                {c.user?.charAt(0)?.toUpperCase() || "U"}
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold">{c.user || "Pengguna"}</p>
                <p className="text-xs text-muted mt-0.5">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
