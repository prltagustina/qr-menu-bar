"use client"

import { RefreshCw, Search, Share2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

interface MenuHeaderProps {
  onSearch: (query: string) => void
  searchQuery: string
  onRefresh?: () => void
  isRefreshing?: boolean
}

export function MenuHeader({ onSearch, searchQuery, onRefresh, isRefreshing }: MenuHeaderProps) {
  const { toast } = useToast()

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Bar Menu",
          text: "Mirá la carta digital del bar",
          url: window.location.href,
        })
        // Haptic feedback
        if (navigator.vibrate) {
          navigator.vibrate(50)
        }
      } catch (err) {
        // User cancelled share
        if ((err as Error).name !== "AbortError") {
          console.error("Error sharing:", err)
        }
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href)
        toast({
          title: "Link copiado",
          description: "El link del menú se copió al portapapeles",
        })
      } catch (err) {
        console.error("Error copying:", err)
      }
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
      <div className="container max-w-2xl mx-auto px-4 py-4">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-balance">Bar Menu</h1>
              <p className="text-sm text-muted-foreground">Carta digital</p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleShare}
                className="shrink-0 h-10 w-10 active:scale-95 transition-transform"
              >
                <Share2 className="h-5 w-5" />
              </Button>
              {onRefresh && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onRefresh}
                  disabled={isRefreshing}
                  className="shrink-0 h-10 w-10 active:scale-95 transition-transform"
                >
                  <RefreshCw className={`h-5 w-5 ${isRefreshing ? "animate-spin" : ""}`} />
                </Button>
              )}
            </div>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              type="search"
              placeholder="Buscar bebidas o comida..."
              className="pl-9 h-11 text-base"
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>
        </div>
      </div>
    </header>
  )
}
