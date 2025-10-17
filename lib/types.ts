// Database types matching Supabase schema
export interface Category {
  id: string
  name: string
  slug: string
  display_order: number
  created_at: string
  updated_at: string
}

export interface MenuItem {
  id: string
  category_id: string
  name: string
  description: string | null
  price: number
  available: boolean
  display_order: number
  created_at: string
  updated_at: string
}

// Frontend types
export interface MenuCategory {
  id: string
  name: string
  slug: string
}

export interface MenuItemDisplay {
  id: string
  name: string
  description: string | null
  price: number
  category_id: string
}
