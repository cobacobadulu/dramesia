"use client"

import { useEffect, useState } from "react"
import { X, Send } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { getUser } from "@/lib/auth"

export default function CommentModal({ isOpen, onClose, dramaId, baseCount = 0 }) {
  const [comments, setComments] = useState([])
  const [text, setText] = useState("")
  const [loading, setLoading] = useState(false)
  const [addedCount, setAddedCount] = useState(0)

  useEffect(() => {
    if (!isOpen || !dramaId) return

    const load = async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from("comments")
        .select("id, content, created_at, author_name")
        .eq("drama_id", dramaId)
        .order("created_at", { ascending: false })

      if (data) {
        setComments(
          data.map((c) => ({
            id: c.id,
            user: c.author_name || "Pengguna",
            text: c.content,
          }))
        )
      }
    }
    load()
  }, [isOpen, dramaId])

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

      const authorName =
        user.user_metadata?.full_name ||
        user.user_metadata?.username ||
        user.email?.split("@")[0] ||
        "Pengguna"

      const supabase = createClient()
      const { data, error } = await supabase
        .from("comments")
        .insert({
          user_id: user.id,
          drama_id: dramaId,
          content: text.trim(),
          author_name: authorName,
        })
        .select("id, content, created_at, author_name")
        .single()

      if (!error && data) {
        setComments((prev) => [
          {
            id: data.id,
            user: data.author_name || authorName,
            text: data.content,
          },
          ...prev,
        ])
        setAddedCount((c) => c + 1)
        setText("")
      }
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  const totalCount = baseCount + addedCount

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[75vh] rounded-t-3xl bg-surface border-t border-line flex flex-col overflow-hidden"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-line shrink-0">
          <h3 className="text-sm font-bold">Komentar ({totalCount})</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full border border-line text-muted"
          >
            <X size={16} />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-4">
          {comments.length === 0 ? (
            <p className="text-xs text-muted text-center py-10">
              Belum ada komentar. Jadilah yang pertama!
            </p>
          ) : (
            <div className="space-y-4">
              {comments.map((c) => (
                <div key={c.id} className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-surface-2 border border-line flex items-center justify-center text-xs font-bold shrink-0">
                    {c.user?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold">{c.user}</p>
                    <p className="text-xs text-muted mt-0.5">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-3 border-t border-line flex items-center gap-2 shrink-0"
        >
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Tulis komentar..."
            className="flex-1 bg-surface-2 border border-line rounded-xl px-3 py-2.5 text-xs outline-none focus:border-white/30"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-10 h-10 rounded-xl accent-gradient flex items-center justify-center text-white disabled:opacity-60"
          >
            <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  )
}
