"use client"

import { useRef, useEffect } from "react"
import type { MenuCategory } from "@/lib/menu-data"
import { cn } from "@/lib/utils"

interface CategoryTabsProps {
  categories: MenuCategory[]
  activeCategory: string | null
  onCategoryChange: (categoryId: string) => void
}

export function CategoryTabs({ categories, activeCategory, onCategoryChange }: CategoryTabsProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const activeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (activeButtonRef.current && scrollRef.current) {
      const button = activeButtonRef.current
      const container = scrollRef.current
      const buttonLeft = button.offsetLeft
      const buttonWidth = button.offsetWidth
      const containerWidth = container.offsetWidth
      const scrollLeft = buttonLeft - containerWidth / 2 + buttonWidth / 2

      container.scrollTo({
        left: scrollLeft,
        behavior: "smooth",
      })
    }
  }, [activeCategory])

  const handleCategoryClick = (categoryId: string) => {
    if (navigator.vibrate) {
      navigator.vibrate(30)
    }
    onCategoryChange(categoryId)
  }

  return (
    <div className="sticky top-[121px] z-40 bg-background border-b border-border">
      <div className="container max-w-2xl mx-auto px-4">
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto py-3 scrollbar-hide snap-x snap-mandatory scroll-smooth"
          style={{
            WebkitOverflowScrolling: "touch",
          }}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              ref={activeCategory === category.id ? activeButtonRef : null}
              onClick={() => handleCategoryClick(category.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all snap-start",
                "min-h-[44px] active:scale-95", // Minimum touch target
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80 active:bg-secondary/70",
              )}
            >
              <span className="text-base">{category.icon}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
