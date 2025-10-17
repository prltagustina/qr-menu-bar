"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { RefreshCw } from "lucide-react"

interface PullToRefreshProps {
  onRefresh: () => Promise<void> | void
  children: React.ReactNode
}

export function PullToRefresh({ onRefresh, children }: PullToRefreshProps) {
  const [pullDistance, setPullDistance] = useState(0)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isPulling, setIsPulling] = useState(false)
  const startY = useRef(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const PULL_THRESHOLD = 80
  const MAX_PULL = 120

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let touchStartY = 0

    const handleTouchStart = (e: TouchEvent) => {
      // Only trigger if at top of page
      if (window.scrollY === 0) {
        touchStartY = e.touches[0].clientY
        startY.current = touchStartY
        setIsPulling(true)
      }
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (!isPulling || window.scrollY > 0) return

      const touchY = e.touches[0].clientY
      const distance = touchY - startY.current

      if (distance > 0) {
        // Prevent default scroll behavior
        e.preventDefault()
        // Apply resistance to pull
        const resistedDistance = Math.min(distance * 0.5, MAX_PULL)
        setPullDistance(resistedDistance)
      }
    }

    const handleTouchEnd = async () => {
      if (pullDistance >= PULL_THRESHOLD && !isRefreshing) {
        setIsRefreshing(true)
        // Haptic feedback if available
        if (navigator.vibrate) {
          navigator.vibrate(50)
        }
        await onRefresh()
        setIsRefreshing(false)
      }
      setIsPulling(false)
      setPullDistance(0)
    }

    container.addEventListener("touchstart", handleTouchStart, { passive: true })
    container.addEventListener("touchmove", handleTouchMove, { passive: false })
    container.addEventListener("touchend", handleTouchEnd)

    return () => {
      container.removeEventListener("touchstart", handleTouchStart)
      container.removeEventListener("touchmove", handleTouchMove)
      container.removeEventListener("touchend", handleTouchEnd)
    }
  }, [isPulling, pullDistance, isRefreshing, onRefresh])

  const pullProgress = Math.min(pullDistance / PULL_THRESHOLD, 1)
  const showIndicator = pullDistance > 0 || isRefreshing

  return (
    <div ref={containerRef} className="relative">
      {/* Pull indicator */}
      {showIndicator && (
        <div
          className="absolute top-0 left-0 right-0 flex items-center justify-center transition-all duration-200 z-50"
          style={{
            transform: `translateY(${isRefreshing ? "60px" : `${pullDistance}px`})`,
            opacity: pullProgress,
          }}
        >
          <div className="bg-background/95 backdrop-blur rounded-full p-3 shadow-lg border border-border">
            <RefreshCw
              className={`h-5 w-5 text-primary ${isRefreshing ? "animate-spin" : ""}`}
              style={{
                transform: `rotate(${pullProgress * 360}deg)`,
              }}
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div
        style={{
          transform: `translateY(${isRefreshing ? "60px" : `${pullDistance}px`})`,
          transition: isPulling ? "none" : "transform 0.3s ease-out",
        }}
      >
        {children}
      </div>
    </div>
  )
}
