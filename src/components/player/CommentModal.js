"use client"

import { useEffect, useState } from "react"
import { X, Send, Pencil, Trash2 } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { getUser } from "@/lib/auth"
import ConfirmModal from "@/components/ui/ConfirmModal"
import EditCommentModal from "@/components/ui/EditCommentModal"
import LoginRequiredModal from "@/components/ui/LoginRequiredModal"

export default function CommentModal({ isOpen, onClose, dramaId, baseCount = 0, onCommentAdded }) {
  const [comments, setComments] = useState([])
  const [text, setText] = useState("")
  const [loading, setLoading] = useState(false)
  const [addedCount, setAddedCount] = useState(0)
  const [currentUserId, setCurrentUserId] = useState(null)
  const [editableIds, setEditableIds] = useState([])
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const [editTarget, setEditTarget] = useState(null)
  const [modalLoading, setModalLoading] = useState(false)
  const [toastMsg, setToastMsg] = useState("")
  const [loginModalOpen, setLoginModalOpen] = useState(false)

  useEffect(() => {
    if (!isOpen || !dramaId) return

    const load = async () => {
      const user = await getUser()
      setCurrentUserId(user?.id || null)

      const supabase = createClient()
      const { data } = await supabase
        .from("comments")
        .select("id, content, created_at, author_name, user_id")
        .eq("drama_id", dramaId)
        .order("created_at", { ascending: false })

      if (data) {
        setComments(
          data.map((c) => ({
            id: c.id,
            user: c.author_name || "Pengguna",
            text: c.content,
            userId: c.user_id,
          }))
        )
      }
    }
    load()
  }, [isOpen, dramaId])

  useEffect(() => {
    if (!toastMsg) return
    const t = setTimeout(() => setToastMsg(""), 2000)
    return () => clearTimeout(t)
  }, [toastMsg])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!text.trim() || !dramaId) return

    setLoading(true)
    try {
      const user = await getUser()
      if (!user) {
        setLoginModalOpen(true)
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
        .select("id, content, created_at, author_name, user_id")
        .single()

      if (!error && data) {
        setComments((prev) => [
          {
            id: data.id,
            user: data.author_name || authorName,
            text: data.content,
            userId: data.user_id,
          },
          ...prev,
        ])
        setAddedCount((c) => c + 1)
        onCommentAdded?.()
        setEditableIds((prev) => [...prev, data.id])
        setTimeout(() => {
          setEditableIds((prev) => prev.filter((id) => id !== data.id))
        }, 5000)
        setText("")
        setToastMsg("Komentar berhasil dikirim")
      }
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirmDeleteId) return
    setModalLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from("comments")
        .delete()
        .eq("id", confirmDeleteId)

      if (!error) {
        setComments((prev) => prev.filter((c) => c.id !== confirmDeleteId))
        setAddedCount((c) => Math.max(0, c - 1))
        setToastMsg("Komentar dihapus")
      }
    } finally {
      setModalLoading(false)
      setConfirmDeleteId(null)
    }
  }

  const handleEditSave = async (newText) => {
    if (!editTarget || !newText) return
    setModalLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from("comments")
        .update({ content: newText })
        .eq("id", editTarget.id)

      if (!error) {
        setComments((prev) =>
          prev.map((c) =>
            c.id === editTarget.id ? { ...c, text: newText } : c
          )
        )
        setToastMsg("Komentar diperbarui")
      }
    } finally {
      setModalLoading(false)
      setEditTarget(null)
    }
  }

  if (!isOpen) return null

  const totalCount = baseCount + addedCount

  return (
    <>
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
                {comments.map((c) => {
                  const isMine = currentUserId && c.userId === currentUserId
                  const canEdit = editableIds.includes(c.id)

                  return (
                    <div key={c.id} className="flex gap-2">
                      <div className="w-8 h-8 rounded-full bg-surface-2 border border-line flex items-center justify-center text-xs font-bold shrink-0">
                        {c.user?.charAt(0)?.toUpperCase() || "U"}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-semibold">{c.user}</p>
                          {isMine && (
                            <div className="flex items-center gap-1">
                              {canEdit && (
                                <button
                                  onClick={() => setEditTarget(c)}
                                  className="p-1 rounded-full text-gold"
                                >
                                  <Pencil size={12} />
                                </button>
                              )}
                              <button
                                onClick={() => setConfirmDeleteId(c.id)}
                                className="p-1 rounded-full text-red-400"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          )}
                        </div>
                        <p className="text-xs text-muted mt-0.5">{c.text}</p>
                      </div>
                    </div>
                  )
                })}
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

      {toastMsg && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[95] px-4 py-2 rounded-full glass text-xs text-white">
          {toastMsg}
        </div>
      )}

      <ConfirmModal
        isOpen={!!confirmDeleteId}
        title="Hapus Komentar"
        message="Yakin ingin menghapus komentar ini? Tindakan ini tidak bisa dibatalkan."
        confirmLabel="Hapus"
        danger
        loading={modalLoading}
        onConfirm={handleDelete}
        onCancel={() => setConfirmDeleteId(null)}
      />

      <EditCommentModal
        isOpen={!!editTarget}
        initialText={editTarget?.text || ""}
        loading={modalLoading}
        onSave={handleEditSave}
        onCancel={() => setEditTarget(null)}
      />

      <LoginRequiredModal
        isOpen={loginModalOpen}
        message="Kamu harus login dulu untuk berkomentar."
        onClose={() => setLoginModalOpen(false)}
      />
    </>
  )
}
