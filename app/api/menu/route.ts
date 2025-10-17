import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const category = searchParams.get("category")
  const search = searchParams.get("search")
  const page = Number.parseInt(searchParams.get("page") || "1")
  const pageSize = Number.parseInt(searchParams.get("pageSize") || "20")

  try {
    const supabase = await createClient()

    let query = supabase.from("menu_items").select("*", { count: "exact" }).eq("available", true)

    // Filter by category
    if (category) {
      query = query.eq("category_id", category)
    }

    // Search functionality
    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`)
    }

    // Pagination
    const from = (page - 1) * pageSize
    const to = from + pageSize - 1

    const { data: items, error, count } = await query.order("display_order").range(from, to)

    if (error) {
      console.error("[v0] Error fetching menu items:", error)
      return NextResponse.json({ error: "Failed to fetch menu items" }, { status: 500 })
    }

    const total = count || 0
    const hasMore = to < total - 1

    return NextResponse.json(
      {
        items: items || [],
        pagination: {
          page,
          pageSize,
          total,
          hasMore,
          totalPages: Math.ceil(total / pageSize),
        },
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
        },
      },
    )
  } catch (error) {
    console.error("[v0] Error in menu API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
