-- Limpiar datos existentes
TRUNCATE TABLE public.menu_items CASCADE;
TRUNCATE TABLE public.categories CASCADE;

-- Insertar categorías (comidas primero, luego bebidas)
INSERT INTO public.categories (name, slug, display_order) VALUES
  ('Picadas', 'picadas', 0),
  ('Tragos', 'tragos', 1),
  ('Cervezas', 'cervezas', 2),
  ('Vinos', 'vinos', 3),
  ('Destilados', 'destilados', 4),
  ('Sin Alcohol', 'sin-alcohol', 5);

-- Insertar UN producto por categoría
INSERT INTO public.menu_items (category_id, name, description, price, display_order)
SELECT 
  c.id,
  CASE c.slug
    WHEN 'picadas' THEN 'Tabla de Fiambres'
    WHEN 'tragos' THEN 'Fernet con Coca'
    WHEN 'cervezas' THEN 'Quilmes Clásica'
    WHEN 'vinos' THEN 'Malbec Copa'
    WHEN 'destilados' THEN 'Fernet Branca'
    WHEN 'sin-alcohol' THEN 'Coca-Cola'
  END,
  CASE c.slug
    WHEN 'picadas' THEN 'Jamón crudo, salame, bondiola, quesos'
    WHEN 'tragos' THEN 'Fernet Branca con Coca-Cola'
    WHEN 'cervezas' THEN 'Pinta 473ml'
    WHEN 'vinos' THEN 'Vino tinto argentino'
    WHEN 'destilados' THEN 'Medida 50ml'
    WHEN 'sin-alcohol' THEN 'Lata 354ml'
  END,
  CASE c.slug
    WHEN 'picadas' THEN 8500.00
    WHEN 'tragos' THEN 3500.00
    WHEN 'cervezas' THEN 2500.00
    WHEN 'vinos' THEN 2800.00
    WHEN 'destilados' THEN 2200.00
    WHEN 'sin-alcohol' THEN 1500.00
  END,
  0
FROM public.categories c;

-- Verificar resultados
SELECT 
  c.name as categoria,
  COUNT(m.id) as cantidad_productos
FROM public.categories c
LEFT JOIN public.menu_items m ON m.category_id = c.id
GROUP BY c.name, c.display_order
ORDER BY c.display_order;
