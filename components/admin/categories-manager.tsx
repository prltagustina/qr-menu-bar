"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Pencil, Plus, Trash2, Loader2, GripVertical } from "lucide-react"
import { useEffect, useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { mutate } from "swr"
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"

interface Category {
  id: string
  name: string
  slug: string
  display_order: number
}

function SortableCategoryItem({
  category,
  onEdit,
  onDelete,
}: {
  category: Category
  onEdit: (category: Category) => void
  onDelete: (id: string) => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: category.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center justify-between p-4 border rounded-lg bg-background touch-none"
    >
      <div className="flex items-center gap-3 flex-1">
        <button
          className="touch-manipulation cursor-grab active:cursor-grabbing p-2 hover:bg-muted rounded"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-5 w-5 text-muted-foreground" />
        </button>
        <div>
          <p className="font-medium">{category.name}</p>
          <p className="text-sm text-muted-foreground">Slug: {category.slug}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" size="icon" onClick={() => onEdit(category)}>
          <Pencil className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" onClick={() => onDelete(category.id)}>
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

export function CategoriesManager() {
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [formData, setFormData] = useState({ name: "", slug: "", display_order: 0 })
  const supabase = createClient()
  const { toast } = useToast()
  const [isSaving, setIsSaving] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  useEffect(() => {
    loadCategories()
  }, [])

  const loadCategories = async () => {
    setIsLoading(true)
    const { data, error } = await supabase.from("categories").select("*").order("display_order")

    if (!error && data) {
      setCategories(data)
    }
    setIsLoading(false)
  }

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const oldIndex = categories.findIndex((cat) => cat.id === active.id)
      const newIndex = categories.findIndex((cat) => cat.id === over.id)

      const newCategories = arrayMove(categories, oldIndex, newIndex)
      setCategories(newCategories)

      // Update display_order in database
      const updates = newCategories.map((cat, index) => ({
        id: cat.id,
        display_order: index + 1,
      }))

      for (const update of updates) {
        await supabase.from("categories").update({ display_order: update.display_order }).eq("id", update.id)
      }

      mutate("/api/categories")
      mutate("/api/menu")

      toast({
        title: "✓ Orden actualizado",
        description: "El nuevo orden ya está visible en el menú público.",
      })
    }
  }

  const handleOpenDialog = (category?: Category) => {
    if (category) {
      setEditingCategory(category)
      setFormData({
        name: category.name,
        slug: category.slug,
        display_order: category.display_order,
      })
    } else {
      setEditingCategory(null)
      setFormData({ name: "", slug: "", display_order: 0 })
    }
    setIsDialogOpen(true)
  }

  const handleSave = async () => {
    setIsSaving(true)
    if (editingCategory) {
      // Update
      const { error } = await supabase.from("categories").update(formData).eq("id", editingCategory.id)

      if (!error) {
        await loadCategories()
        mutate("/api/categories")
        setIsDialogOpen(false)
        toast({
          title: "✓ Categoría actualizada",
          description: "Los cambios ya están visibles en el menú público.",
        })
      } else {
        toast({
          title: "Error",
          description: "No se pudo actualizar la categoría.",
          variant: "destructive",
        })
      }
    } else {
      const { data: existingCategories } = await supabase
        .from("categories")
        .select("id, display_order")
        .order("display_order")

      if (existingCategories) {
        // Increment display_order for all existing categories
        for (const cat of existingCategories) {
          await supabase
            .from("categories")
            .update({ display_order: cat.display_order + 1 })
            .eq("id", cat.id)
        }
      }

      const { error } = await supabase.from("categories").insert([formData])

      if (!error) {
        await loadCategories()
        mutate("/api/categories")
        setIsDialogOpen(false)
        toast({
          title: "✓ Categoría creada",
          description: "La nueva categoría ya está disponible al inicio del menú.",
        })
      } else {
        toast({
          title: "Error",
          description: "No se pudo crear la categoría.",
          variant: "destructive",
        })
      }
    }
    setIsSaving(false)
  }

  const handleDelete = async (id: string) => {
    if (confirm("¿Estás seguro de eliminar esta categoría? Se eliminarán todos sus productos.")) {
      const { error } = await supabase.from("categories").delete().eq("id", id)

      if (!error) {
        await loadCategories()
        mutate("/api/categories")
        mutate("/api/menu")
        toast({
          title: "Categoría eliminada",
          description: "La categoría y sus productos han sido eliminados.",
        })
      } else {
        toast({
          title: "Error",
          description: "No se pudo eliminar la categoría.",
          variant: "destructive",
        })
      }
    }
  }

  if (isLoading) {
    return <div className="text-center py-8">Cargando categorías...</div>
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Categorías</CardTitle>
              <CardDescription>Arrastra para reordenar las categorías del menú</CardDescription>
            </div>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="h-4 w-4 mr-2" />
              Nueva Categoría
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={categories.map((c) => c.id)} strategy={verticalListSortingStrategy}>
              <div className="space-y-2">
                {categories.map((category) => (
                  <SortableCategoryItem
                    key={category.id}
                    category={category}
                    onEdit={handleOpenDialog}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingCategory ? "Editar Categoría" : "Nueva Categoría"}</DialogTitle>
            <DialogDescription>
              {editingCategory ? "Modifica los datos de la categoría" : "Crea una nueva categoría para el menú"}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Nombre</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="slug">Slug (URL amigable)</Label>
              <Input
                id="slug"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isSaving}>
              Cancelar
            </Button>
            <Button onClick={handleSave} disabled={isSaving}>
              {isSaving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {isSaving ? "Guardando..." : "Guardar"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
