-- Insert categories (comidas primero, luego bebidas)
INSERT INTO public.categories (name, slug, display_order) VALUES
  ('Picadas', 'picadas', 1),
  ('Tragos', 'tragos', 2),
  ('Cervezas', 'cervezas', 3),
  ('Vinos', 'vinos', 4),
  ('Destilados', 'destilados', 5),
  ('Sin Alcohol', 'sin-alcohol', 6)
ON CONFLICT (slug) DO NOTHING;

-- Get category IDs for reference
DO $$
DECLARE
  cat_picadas UUID;
  cat_tragos UUID;
  cat_cervezas UUID;
  cat_vinos UUID;
  cat_destilados UUID;
  cat_sin_alcohol UUID;
BEGIN
  SELECT id INTO cat_picadas FROM public.categories WHERE slug = 'picadas';
  SELECT id INTO cat_tragos FROM public.categories WHERE slug = 'tragos';
  SELECT id INTO cat_cervezas FROM public.categories WHERE slug = 'cervezas';
  SELECT id INTO cat_vinos FROM public.categories WHERE slug = 'vinos';
  SELECT id INTO cat_destilados FROM public.categories WHERE slug = 'destilados';
  SELECT id INTO cat_sin_alcohol FROM public.categories WHERE slug = 'sin-alcohol';

  -- Insert menu items for Picadas
  INSERT INTO public.menu_items (category_id, name, description, price, display_order) VALUES
    (cat_picadas, 'Tabla de Fiambres', 'Jamón crudo, salame, bondiola, quesos', 8500.00, 1),
    (cat_picadas, 'Picada Clásica', 'Salame, queso, aceitunas, maní', 6500.00, 2),
    (cat_picadas, 'Empanadas de Carne', 'Carne cortada a cuchillo', 1200.00, 3),
    (cat_picadas, 'Empanadas de Jamón y Queso', 'Jamón cocido y queso', 1100.00, 4),
    (cat_picadas, 'Rabas', 'Con limón y alioli', 7500.00, 5),
    (cat_picadas, 'Papas Fritas', 'Porción grande', 3500.00, 6);

  -- Insert menu items for Tragos
  INSERT INTO public.menu_items (category_id, name, description, price, display_order) VALUES
    (cat_tragos, 'Fernet con Coca', 'Fernet Branca con Coca-Cola', 3500.00, 1),
    (cat_tragos, 'Gancia con Limón', 'Gancia Americano con limón', 3200.00, 2),
    (cat_tragos, 'Campari con Naranja', 'Campari con jugo de naranja', 3800.00, 3),
    (cat_tragos, 'Gin Tonic', 'Gin con agua tónica y limón', 4200.00, 4),
    (cat_tragos, 'Mojito', 'Ron, menta, limón y soda', 4500.00, 5),
    (cat_tragos, 'Caipirinha', 'Cachaça, limón y azúcar', 4300.00, 6),
    (cat_tragos, 'Daiquiri', 'Ron blanco, limón y azúcar', 4400.00, 7),
    (cat_tragos, 'Aperol Spritz', 'Aperol, prosecco y soda', 4800.00, 8);

  -- Insert menu items for Cervezas
  INSERT INTO public.menu_items (category_id, name, description, price, display_order) VALUES
    (cat_cervezas, 'Quilmes Clásica', 'Pinta 473ml', 2500.00, 1),
    (cat_cervezas, 'Quilmes Stout', 'Pinta 473ml', 2800.00, 2),
    (cat_cervezas, 'Patagonia Bohemian Pilsener', 'Pinta 473ml', 3200.00, 3),
    (cat_cervezas, 'Patagonia Amber Lager', 'Pinta 473ml', 3200.00, 4),
    (cat_cervezas, 'Stella Artois', 'Pinta 473ml', 3000.00, 5),
    (cat_cervezas, 'Corona', 'Botella 355ml', 3500.00, 6),
    (cat_cervezas, 'Heineken', 'Pinta 473ml', 3200.00, 7),
    (cat_cervezas, 'Imperial IPA', 'Pinta 473ml', 3500.00, 8);

  -- Insert menu items for Vinos
  INSERT INTO public.menu_items (category_id, name, description, price, display_order) VALUES
    (cat_vinos, 'Malbec Copa', 'Vino tinto argentino', 2800.00, 1),
    (cat_vinos, 'Malbec Botella', 'Vino tinto argentino 750ml', 12000.00, 2),
    (cat_vinos, 'Cabernet Sauvignon Copa', 'Vino tinto', 2800.00, 3),
    (cat_vinos, 'Cabernet Sauvignon Botella', 'Vino tinto 750ml', 12000.00, 4),
    (cat_vinos, 'Torrontés Copa', 'Vino blanco argentino', 2600.00, 5),
    (cat_vinos, 'Torrontés Botella', 'Vino blanco argentino 750ml', 11000.00, 6),
    (cat_vinos, 'Chardonnay Copa', 'Vino blanco', 2600.00, 7),
    (cat_vinos, 'Chardonnay Botella', 'Vino blanco 750ml', 11000.00, 8);

  -- Insert menu items for Destilados
  INSERT INTO public.menu_items (category_id, name, description, price, display_order) VALUES
    (cat_destilados, 'Fernet Branca', 'Medida 50ml', 2200.00, 1),
    (cat_destilados, 'Gancia Americano', 'Medida 50ml', 2000.00, 2),
    (cat_destilados, 'Campari', 'Medida 50ml', 2300.00, 3),
    (cat_destilados, 'Gin Beefeater', 'Medida 50ml', 2500.00, 4),
    (cat_destilados, 'Ron Havana Club', 'Medida 50ml', 2400.00, 5),
    (cat_destilados, 'Vodka Smirnoff', 'Medida 50ml', 2300.00, 6),
    (cat_destilados, 'Whisky Johnnie Walker Red', 'Medida 50ml', 3000.00, 7),
    (cat_destilados, 'Whisky Jack Daniels', 'Medida 50ml', 3500.00, 8);

  -- Insert menu items for Sin Alcohol
  INSERT INTO public.menu_items (category_id, name, description, price, display_order) VALUES
    (cat_sin_alcohol, 'Coca-Cola', 'Lata 354ml', 1500.00, 1),
    (cat_sin_alcohol, 'Coca-Cola Zero', 'Lata 354ml', 1500.00, 2),
    (cat_sin_alcohol, 'Sprite', 'Lata 354ml', 1500.00, 3),
    (cat_sin_alcohol, 'Fanta', 'Lata 354ml', 1500.00, 4),
    (cat_sin_alcohol, 'Agua Mineral', 'Botella 500ml', 1200.00, 5),
    (cat_sin_alcohol, 'Agua con Gas', 'Botella 500ml', 1200.00, 6),
    (cat_sin_alcohol, 'Jugo de Naranja', 'Exprimido natural', 2000.00, 7),
    (cat_sin_alcohol, 'Limonada', 'Casera', 1800.00, 8);
END $$;
