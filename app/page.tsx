"use client";

import { useState, useEffect, useCallback } from "react";
import useSWR from "swr";
import { MenuHeader } from "@/components/menu-header";
import { CategoryTabs } from "@/components/category-tabs";
import { MenuList } from "@/components/menu-list";
import { useMenu } from "@/hooks/use-menu";
import { PWAInstallPrompt } from "@/components/pwa-install-prompt";
import { PWARegister } from "@/components/pwa-register";
import { PullToRefresh } from "@/components/pull-to-refresh";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

// Tipo local (lo que viene del endpoint)
interface RawMenuCategory {
  id: string;
  name: string;
  slug: string;
}

// --- IMPORT CORREGIDO: usar el alias "@/lib/..." en lugar de "lib/..." ---
import type { MenuCategory as MenuCategoryType } from "@/lib/menu-data";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const {
    data: categories = [],
    error: categoriesError,
    mutate: mutateCategories,
  } = useSWR<RawMenuCategory[]>("/api/categories", fetcher, {
    revalidateOnFocus: true,
    dedupingInterval: 5000,
  });

  useEffect(() => {
    if (categoriesError) {
      console.error("Categories error:", categoriesError);
    }
  }, [categoriesError]);

  // --- mapear categories y asegurar icon + order para satisfacer el tipo esperado ---
  const categoriesWithDefaults: MenuCategoryType[] = (categories ?? []).map(
    (c: any) => ({
      ...c,
      // valores por defecto si no vienen de la API
      icon: (c as any).icon ?? "",
      order: typeof (c as any).order === "number" ? (c as any).order : 0,
    })
  );

  // Set initial category when categories load (usar categoriesWithDefaults)
  useEffect(() => {
    if (categoriesWithDefaults.length > 0 && !activeCategory) {
      setActiveCategory(categoriesWithDefaults[0].id);
    }
  }, [categoriesWithDefaults, activeCategory]);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      if (searchQuery) {
        setActiveCategory(null); // Clear category when searching
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Use custom hook for menu data
  const {
    items,
    isLoading,
    error: menuError,
    hasMore,
    loadMore,
    refresh,
  } = useMenu(debouncedSearch ? null : activeCategory, debouncedSearch);

  useEffect(() => {
    if (menuError) {
      console.error("Menu error:", menuError);
    }
  }, [menuError]);

  const handleCategoryChange = useCallback((categoryId: string) => {
    setActiveCategory(categoryId);
    setSearchQuery(""); // Clear search when changing category
  }, []);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleRefresh = useCallback(async () => {
    await Promise.all([mutateCategories(), refresh()]);
  }, [mutateCategories, refresh]);

  if (categoriesError) {
    return (
      <div className="min-h-screen bg-background p-4">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Error al cargar las categorías. Por favor, verifica tu conexión a la
            base de datos.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  if (!isLoading && categoriesWithDefaults.length === 0) {
    return (
      <div className="min-h-screen bg-background p-4">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            No hay categorías disponibles. Por favor, agrega categorías desde el
            panel de administración.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <PullToRefresh onRefresh={handleRefresh}>
      <div className="min-h-screen bg-background">
        <PWARegister />
        <PWAInstallPrompt />

        <MenuHeader
          onSearch={handleSearch}
          searchQuery={searchQuery}
          onRefresh={handleRefresh}
          isRefreshing={isLoading}
        />

        {!debouncedSearch && (
          <CategoryTabs
            categories={categoriesWithDefaults}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
          />
        )}

        <main className="pt-6 pb-safe">
          {menuError && (
            <div className="px-4 mb-4">
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Error al cargar los productos del menú.
                </AlertDescription>
              </Alert>
            </div>
          )}

          <MenuList
            items={items}
            isLoading={isLoading}
            hasMore={hasMore}
            onLoadMore={loadMore}
          />
        </main>
      </div>
    </PullToRefresh>
  );
}
