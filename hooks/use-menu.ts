"use client"

import { useState, useCallback, useEffect } from "react"
import useSWR from "swr"
import type { MenuItem } from "@/lib/menu-data"

interface MenuResponse {
  items: MenuItem[]
  pagination: {
    page: number
    pageSize: number
    total: number
    hasMore: boolean
    totalPages: number
  }
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useMenu(category: string | null, searchQuery: string) {
  const [allItems, setAllItems] = useState<MenuItem[]>([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  // Build API URL
  const getUrl = useCallback(() => {
    if (!category && !searchQuery) return null

    const params = new URLSearchParams()
    if (searchQuery) {
      params.set("search", searchQuery)
    } else if (category) {
      params.set("category", category)
    }
    params.set("page", page.toString())
    params.set("pageSize", "20")

    return `/api/menu?${params.toString()}`
  }, [category, searchQuery, page])

  const url = getUrl()

  const { data, error, isLoading, mutate } = useSWR<MenuResponse>(url, fetcher, {
    revalidateOnFocus: true, // Revalidate when user returns to tab
    dedupingInterval: 5000, // Reduced to 5 seconds for faster updates
  })

  // Reset when category or search changes
  useEffect(() => {
    setAllItems([])
    setPage(1)
    setHasMore(true)
  }, [category, searchQuery])

  // Append new items when data changes
  useEffect(() => {
    if (data?.items) {
      setAllItems((prev) => {
        // Avoid duplicates
        const newItems = data.items.filter((item) => !prev.some((p) => p.id === item.id))
        return page === 1 ? data.items : [...prev, ...newItems]
      })
      setHasMore(data.pagination.hasMore)
    }
  }, [data, page])

  const loadMore = useCallback(() => {
    if (hasMore && !isLoading) {
      setPage((prev) => prev + 1)
    }
  }, [hasMore, isLoading])

  const refresh = useCallback(() => {
    setAllItems([])
    setPage(1)
    setHasMore(true)
    mutate()
  }, [mutate])

  return {
    items: allItems,
    isLoading,
    error,
    hasMore,
    loadMore,
    refresh, // Export refresh function
  }
}
