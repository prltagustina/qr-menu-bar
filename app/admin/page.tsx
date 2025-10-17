import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { AdminHeader } from "@/components/admin/admin-header"
import { CategoriesManager } from "@/components/admin/categories-manager"
import { MenuItemsManager } from "@/components/admin/menu-items-manager"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  return (
    <div className="min-h-screen bg-background pb-safe">
      <AdminHeader userEmail={user.email || ""} />
      <main className="container mx-auto p-4 md:p-6">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold">Panel de Administración</h1>
          <p className="text-sm md:text-base text-muted-foreground">Gestiona el menú de tu bar</p>
        </div>

        <Tabs defaultValue="categories" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 h-11">
            <TabsTrigger value="categories" className="text-sm md:text-base">
              Categorías
            </TabsTrigger>
            <TabsTrigger value="items" className="text-sm md:text-base">
              Productos
            </TabsTrigger>
          </TabsList>
          <TabsContent value="categories" className="mt-6">
            <CategoriesManager />
          </TabsContent>
          <TabsContent value="items" className="mt-6">
            <MenuItemsManager />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
