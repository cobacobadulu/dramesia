"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function AnimatedTitle({ text = "", className = "" }) {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    const words = containerRef.current.querySelectorAll(".anim-word")

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            once: true,
          },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [text])

  const words = text.split(" ")

  return (
    <h2 ref={containerRef} className={className}>
      {words.map((word, index) => (
        <span
          key={index}
          className="anim-word inline-block mr-[0.25em]"
        >
          {word}
        </span>
      ))}
    </h2>
  )
}
