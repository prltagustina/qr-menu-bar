"use client"

import type { MenuItem } from "@/lib/menu-data"
import { Badge } from "@/components/ui/badge"

interface MenuItemCardProps {
  item: MenuItem
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  return (
    <div className="flex items-start justify-between gap-4 py-4 px-4 hover:bg-accent/50 active:bg-accent/70 transition-colors rounded-lg min-h-[72px]">
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-base leading-tight mb-1 text-balance">{item.name}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-2 text-pretty">{item.description}</p>
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs px-2 py-0.5">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
      <div className="flex-shrink-0 pl-2">
        <span className="text-lg font-bold text-primary whitespace-nowrap">${item.price.toLocaleString("es-AR")}</span>
      </div>
    </div>
  )
}
