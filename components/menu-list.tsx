"use client"

import { useEffect, useRef, useCallback } from "react"
import type { MenuItem } from "@/lib/menu-data"
import { MenuItemCard } from "./menu-item-card"
import { Loader2 } from "lucide-react"

interface MenuListProps {
  items: MenuItem[]
  isLoading: boolean
  hasMore: boolean
  onLoadMore: () => void
}

export function MenuList({ items, isLoading, hasMore, onLoadMore }: MenuListProps) {
  const observerTarget = useRef<HTMLDivElement>(null)

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [target] = entries
      if (target.isIntersecting && hasMore && !isLoading) {
        // Haptic feedback when loading more
        if (navigator.vibrate) {
          navigator.vibrate(20)
        }
        onLoadMore()
      }
    },
    [hasMore, isLoading, onLoadMore],
  )

  useEffect(() => {
    const element = observerTarget.current
    if (!element) return

    const observer = new IntersectionObserver(handleObserver, {
      threshold: 0.1,
      rootMargin: "200px", // Increased for smoother mobile loading
    })

    observer.observe(element)

    return () => observer.disconnect()
  }, [handleObserver])

  if (items.length === 0 && !isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4">
        <p className="text-muted-foreground text-center">No se encontraron resultados</p>
      </div>
    )
  }

  return (
    <div className="container max-w-2xl mx-auto px-4 pb-8 touch-scroll">
      <div className="divide-y divide-border">
        {items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>

      {/* Infinite scroll trigger */}
      <div ref={observerTarget} className="flex justify-center py-4 min-h-[60px]">
        {isLoading && (
          <div className="flex items-center gap-2">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Cargando...</span>
          </div>
        )}
      </div>
    </div>
  )
}
