"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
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

interface MenuItem {
  id: string
  category_id: string
  name: string
  description: string | null
  price: number
  available: boolean
  display_order: number
}

interface Category {
  id: string
  name: string
  slug: string
}

function SortableMenuItem({
  item,
  categoryName,
  onEdit,
  onDelete,
  isDragDisabled,
}: {
  item: MenuItem
  categoryName: string
  onEdit: (item: MenuItem) => void
  onDelete: (id: string) => void
  isDragDisabled?: boolean
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id,
    disabled: isDragDisabled,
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
        {!isDragDisabled && (
          <button
            className="touch-manipulation cursor-grab active:cursor-grabbing p-2 hover:bg-muted rounded"
            {...attributes}
            {...listeners}
          >
            <GripVertical className="h-5 w-5 text-muted-foreground" />
          </button>
        )}
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="font-medium">{item.name}</p>
            {!item.available && <span className="text-xs bg-muted px-2 py-1 rounded">No disponible</span>}
          </div>
          <p className="text-sm text-muted-foreground">{item.description}</p>
          <p className="text-sm text-muted-foreground mt-1">
            {categoryName} • ${item.price.toLocaleString("es-AR")}
          </p>
        </div>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" size="icon" onClick={() => onEdit(item)}>
          <Pencil className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" onClick={() => onDelete(item.id)}>
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

export function MenuItemsManager() {
  const [items, setItems] = useState<MenuItem[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [formData, setFormData] = useState({
    category_id: "",
    name: "",
    description: "",
    price: 0,
    available: true,
    display_order: 0,
  })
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
    const init = async () => {
      await loadCategories()
      await loadItems()
    }
    init()
  }, [])

  useEffect(() => {
    if (categories.length > 0 && !isLoading) {
      loadItems()
    }
  }, [selectedCategory])

  const loadCategories = async () => {
    const { data, error } = await supabase.from("categories").select("*").order("display_order")

    if (!error && data) {
      setCategories(data)
    }
  }

  const loadItems = async () => {
    setIsLoading(true)
    let query = supabase.from("menu_items").select("*").order("display_order")

    if (selectedCategory !== "all") {
      query = query.eq("category_id", selectedCategory)
    }

    const { data, error } = await query

    if (!error && data) {
      setItems(data)
    }
    setIsLoading(false)
  }

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const oldIndex = items.findIndex((item) => item.id === active.id)
      const newIndex = items.findIndex((item) => item.id === over.id)

      const draggedItem = items[oldIndex]
      const targetItem = items[newIndex]

      if (draggedItem.category_id !== targetItem.category_id) {
        toast({
          title: "No permitido",
          description: "Solo puedes reordenar productos dentro de la misma categoría.",
          variant: "destructive",
        })
        return
      }

      const newItems = arrayMove(items, oldIndex, newIndex)
      setItems(newItems)

      const categoryItems = newItems.filter((item) => item.category_id === draggedItem.category_id)
      const updates = categoryItems.map((item, index) => ({
        id: item.id,
        display_order: index,
      }))

      for (const update of updates) {
        await supabase.from("menu_items").update({ display_order: update.display_order }).eq("id", update.id)
      }

      mutate("/api/menu")
      mutate("/api/categories")

      toast({
        title: "✓ Orden actualizado",
        description: "El nuevo orden ya está visible en el menú público.",
      })
    }
  }

  const handleOpenDialog = async (item?: MenuItem) => {
    if (item) {
      setEditingItem(item)
      setFormData({
        category_id: item.category_id,
        name: item.name,
        description: item.description || "",
        price: item.price,
        available: item.available,
        display_order: item.display_order,
      })
    } else {
      setEditingItem(null)
      setFormData({
        category_id: categories[0]?.id || "",
        name: "",
        description: "",
        price: 0,
        available: true,
        display_order: 0,
      })
    }
    setIsDialogOpen(true)
  }

  const handleSave = async () => {
    setIsSaving(true)
    const isEditing = !!editingItem

    if (isEditing) {
      const { error } = await supabase.from("menu_items").update(formData).eq("id", editingItem.id)

      if (!error) {
        await loadItems()
        mutate("/api/menu")
        mutate("/api/categories")
        setIsDialogOpen(false)
        toast({
          title: "✓ Producto actualizado",
          description: "Los cambios ya están visibles en el menú público.",
        })
      } else {
        toast({
          title: "Error",
          description: "No se pudo actualizar el producto.",
          variant: "destructive",
        })
      }
    } else {
      const { data: existingItems } = await supabase
        .from("menu_items")
        .select("id, display_order")
        .eq("category_id", formData.category_id)
        .order("display_order")

      if (existingItems) {
        for (const item of existingItems) {
          await supabase
            .from("menu_items")
            .update({ display_order: item.display_order + 1 })
            .eq("id", item.id)
        }
      }

      const { error } = await supabase.from("menu_items").insert([formData])

      if (!error) {
        await loadItems()
        mutate("/api/menu")
        mutate("/api/categories")
        setIsDialogOpen(false)
        toast({
          title: "✓ Producto creado",
          description: "El nuevo producto ya está disponible al inicio de la categoría.",
        })
      } else {
        toast({
          title: "Error",
          description: "No se pudo crear el producto.",
          variant: "destructive",
        })
      }
    }
    setIsSaving(false)
  }

  const handleDelete = async (id: string) => {
    if (confirm("¿Estás seguro de eliminar este producto?")) {
      const { error } = await supabase.from("menu_items").delete().eq("id", id)

      if (!error) {
        await loadItems()
        mutate("/api/menu")
        mutate("/api/categories")
        toast({
          title: "Producto eliminado",
          description: "El producto ha sido eliminado del menú.",
        })
      } else {
        toast({
          title: "Error",
          description: "No se pudo eliminar el producto.",
          variant: "destructive",
        })
      }
    }
  }

  const getCategoryName = (categoryId: string) => {
    return categories.find((c) => c.id === categoryId)?.name || "Sin categoría"
  }

  const isDragDisabled = selectedCategory === "all"

  if (isLoading) {
    return <div className="text-center py-8">Cargando productos...</div>
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle>Productos del Menú</CardTitle>
              <CardDescription>
                {isDragDisabled
                  ? "Selecciona una categoría específica para reordenar productos"
                  : "Arrastra para reordenar productos dentro de esta categoría"}
              </CardDescription>
            </div>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Producto
            </Button>
          </div>
          <div className="mt-4">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Filtrar por categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las categorías</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          {isDragDisabled ? (
            <div className="space-y-2">
              {items.map((item) => (
                <SortableMenuItem
                  key={item.id}
                  item={item}
                  categoryName={getCategoryName(item.category_id)}
                  onEdit={handleOpenDialog}
                  onDelete={handleDelete}
                  isDragDisabled={true}
                />
              ))}
            </div>
          ) : (
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-2">
                  {items.map((item) => (
                    <SortableMenuItem
                      key={item.id}
                      item={item}
                      categoryName={getCategoryName(item.category_id)}
                      onEdit={handleOpenDialog}
                      onDelete={handleDelete}
                      isDragDisabled={false}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingItem ? "Editar Producto" : "Nuevo Producto"}</DialogTitle>
            <DialogDescription>
              {editingItem ? "Modifica los datos del producto" : "Agrega un nuevo producto al menú"}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="category">Categoría</Label>
              <Select
                value={formData.category_id}
                onValueChange={(value) => setFormData({ ...formData, category_id: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona una categoría" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="name">Nombre</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Descripción</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="price">Precio (ARS)</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: Number.parseFloat(e.target.value) })}
                />
              </div>
              <div className="flex items-center space-x-2 pt-8">
                <Switch
                  id="available"
                  checked={formData.available}
                  onCheckedChange={(checked) => setFormData({ ...formData, available: checked })}
                />
                <Label htmlFor="available">Disponible</Label>
              </div>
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
