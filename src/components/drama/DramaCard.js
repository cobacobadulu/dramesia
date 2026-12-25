"use client"

import Link from "next/link"
import { motion } from "motion/react"

export default function DramaCard({ drama }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
    >
      <Link
        href={`/watch/${drama.id}`}
        className="group block relative rounded-2xl overflow-hidden bg-surface border border-line"
      >
        <div className="aspect-[3/4] w-full bg-surface-2 overflow-hidden">
          {drama.poster ? (
            <img
              src={drama.poster}
              alt={drama.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted text-xs">
              No Poster
            </div>
          )}
        </div>

        <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/90 to-transparent">
          <h3 className="text-xs font-semibold line-clamp-2">
            {drama.title}
          </h3>
          {drama.provider && (
            <span className="text-[10px] text-gold">
              {drama.provider}
            </span>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
