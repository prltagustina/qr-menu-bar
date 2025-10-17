-- Limpiar productos duplicados, dejando solo uno por categoría
-- Este script mantiene el producto con el ID más bajo de cada categoría

-- Primero, identificar y eliminar duplicados de productos
WITH ranked_items AS (
  SELECT 
    id,
    category_id,
    ROW_NUMBER() OVER (PARTITION BY category_id ORDER BY id ASC) as rn
  FROM menu_items
)
DELETE FROM menu_items
WHERE id IN (
  SELECT id FROM ranked_items WHERE rn > 1
);

-- Resetear el display_order para que sea secuencial
WITH ordered_items AS (
  SELECT 
    id,
    category_id,
    ROW_NUMBER() OVER (PARTITION BY category_id ORDER BY display_order ASC, id ASC) - 1 as new_order
  FROM menu_items
)
UPDATE menu_items
SET display_order = ordered_items.new_order
FROM ordered_items
WHERE menu_items.id = ordered_items.id;

-- Verificar resultados
SELECT 
  c.name as categoria,
  COUNT(mi.id) as cantidad_productos
FROM categories c
LEFT JOIN menu_items mi ON c.id = mi.category_id
GROUP BY c.id, c.name
ORDER BY c.display_order;
