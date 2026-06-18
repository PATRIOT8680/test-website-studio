import { RefObject } from "react";

export const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, ref: RefObject<Record<string, HTMLElement | null>>, key: string) => {
  const card = ref.current?.[key]
  if (!card) return

  const rect = card.getBoundingClientRect()

  const x = (e.clientX - rect.left) / rect.width - 0.5
  const y = (e.clientY - rect.top) / rect.height - 0.5

  const MAX_TILT = 8

  const rotateX = -y * MAX_TILT
  const rotateY = x * MAX_TILT

  card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03) translateY(-0.5rem)`
}

export const handleMouseLeave = (key: string, ref: RefObject<Record<string, HTMLElement | null>>) => {
  const card = ref.current?.[key]
  if (!card) return
  card.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
}