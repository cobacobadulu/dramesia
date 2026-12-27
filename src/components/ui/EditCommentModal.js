"use client"

import { useEffect, useState } from "react"
import { Pencil } from "lucide-react"

export default function EditCommentModal({
  isOpen,
  initialText = "",
  loading = false,
  onSave,
  onCancel,
}) {
  const [text, setText] = useState(initialText)

  useEffect(() => {
    if (isOpen) setText(initialText)
  }, [isOpen, initialText])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-3xl bg-surface border border-line p-5"
      >
        <div className="flex items-center gap-3 mb-3">
          <span className="w-10 h-10 rounded-full bg-gold/15 text-gold flex items-center justify-center">
            <Pencil size={16} />
          </span>
          <h3 className="text-sm font-bold">Edit Komentar</h3>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          placeholder="Tulis komentar..."
          className="w-full bg-surface-2 border border-line rounded-xl px-3 py-2.5 text-xs outline-none focus:border-white/30 resize-none"
        />

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            onClick={onCancel}
            disabled={loading}
            className="py-2.5 rounded-xl text-xs font-bold border border-line text-muted disabled:opacity-60"
          >
            Batal
          </button>
          <button
            onClick={() => onSave?.(text.trim())}
            disabled={loading || !text.trim()}
            className="py-2.5 rounded-xl text-xs font-bold text-white accent-gradient disabled:opacity-60"
          >
            {loading ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </div>
    </div>
  )
}
