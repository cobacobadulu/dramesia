"use client"

import { useEffect, useState } from "react"
import { Send } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { getUser } from "@/lib/auth"

export default function CommentSection({ dramaId }) {
  const [comments, setComments] = useState([])
  const [text, setText] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!dramaId) return
    const load = async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from("comments")
        .select("id, content, created_at, profiles(full_name)")
        .eq("drama_id", dramaId)
        .order("created_at", { ascending: false })

      if (data) {
        setComments(
          data.map((c) => ({
            id: c.id,
            user: c.profiles?.full_name || "Pengguna",
            text: c.content,
          }))
        )
      }
    }
    load()
  }, [dramaId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!text.trim() || !dramaId) return

    setLoading(true)
    try {
      const user = await getUser()
      if (!user) {
        alert("Kamu harus login dulu untuk berkomentar.")
        return
      }

      const supabase = createClient()
      const { data, error } = await supabase
        .from("comments")
        .insert({
          user_id: user.id,
          drama_id: dramaId,
          content: text.trim(),
        })
        .select("id, content, created_at, profiles(full_name)")
        .single()

      if (!error && data) {
        setComments((prev) => [
          {
            id: data.id,
            user: data.profiles?.full_name || user.user_metadata?.full_name || "Pengguna",
            text: data.content,
          },
          ...prev,
        ])
        setText("")
      }
    } finally {
      setLoading(false)
    }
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
          disabled={loading}
          className="w-9 h-9 rounded-xl accent-gradient flex items-center justify-center text-white disabled:opacity-60"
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
