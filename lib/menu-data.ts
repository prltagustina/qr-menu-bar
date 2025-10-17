// Mock data structure for the bar menu
export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  available: boolean
  tags?: string[]
}

export interface MenuCategory {
  id: string
  name: string
  icon: string
  order: number
}

// Categories definition
export const MENU_CATEGORIES: MenuCategory[] = [
  { id: "snacks", name: "Picadas", icon: "🍟", order: 1 },
  { id: "cocktails", name: "Tragos", icon: "🍸", order: 2 },
  { id: "beers", name: "Cervezas", icon: "🍺", order: 3 },
  { id: "wines", name: "Vinos", icon: "🍷", order: 4 },
  { id: "spirits", name: "Destilados", icon: "🥃", order: 5 },
  { id: "soft-drinks", name: "Sin Alcohol", icon: "🥤", order: 6 },
]

// Mock menu items (in production, this would come from a database)
export const MENU_ITEMS: MenuItem[] = [
  // Cocktails / Tragos
  {
    id: "1",
    name: "Fernet con Coca",
    description: "Fernet Branca con Coca-Cola y hielo",
    price: 3500,
    category: "cocktails",
    available: true,
    tags: ["clásico", "argentino"],
  },
  {
    id: "2",
    name: "Gancia con Limón",
    description: "Gancia Americano con limón y hielo",
    price: 3000,
    category: "cocktails",
    available: true,
    tags: ["clásico", "refrescante"],
  },
  {
    id: "3",
    name: "Campari con Naranja",
    description: "Campari con jugo de naranja",
    price: 3200,
    category: "cocktails",
    available: true,
    tags: ["amargo", "cítrico"],
  },
  {
    id: "4",
    name: "Mojito",
    description: "Ron, menta, lima, azúcar y soda",
    price: 4500,
    category: "cocktails",
    available: true,
    tags: ["refrescante"],
  },
  {
    id: "5",
    name: "Caipirinha",
    description: "Cachaça, lima, azúcar y hielo",
    price: 4200,
    category: "cocktails",
    available: true,
    tags: ["brasilero", "cítrico"],
  },
  {
    id: "6",
    name: "Daiquiri",
    description: "Ron blanco, lima y jarabe",
    price: 4000,
    category: "cocktails",
    available: true,
    tags: ["clásico"],
  },
  {
    id: "7",
    name: "Gin Tonic",
    description: "Gin con tónica y limón",
    price: 4800,
    category: "cocktails",
    available: true,
    tags: ["clásico"],
  },
  {
    id: "8",
    name: "Aperol Spritz",
    description: "Aperol, espumante y soda",
    price: 4500,
    category: "cocktails",
    available: true,
    tags: ["italiano", "refrescante"],
  },
  {
    id: "9",
    name: "Negroni",
    description: "Gin, Campari y vermut rojo",
    price: 5000,
    category: "cocktails",
    available: true,
    tags: ["amargo", "fuerte"],
  },
  {
    id: "10",
    name: "Margarita",
    description: "Tequila, triple sec, lima y sal",
    price: 4800,
    category: "cocktails",
    available: true,
    tags: ["mexicano"],
  },

  // Beers / Cervezas
  {
    id: "11",
    name: "Quilmes Clásica",
    description: "Cerveza rubia argentina, 4.9% ABV",
    price: 2000,
    category: "beers",
    available: true,
    tags: ["nacional"],
  },
  {
    id: "12",
    name: "Brahma",
    description: "Cerveza rubia, 4.8% ABV",
    price: 1800,
    category: "beers",
    available: true,
    tags: ["nacional"],
  },
  {
    id: "13",
    name: "Stella Artois",
    description: "Cerveza rubia premium, 5% ABV",
    price: 2500,
    category: "beers",
    available: true,
    tags: ["premium"],
  },
  {
    id: "14",
    name: "Patagonia Bohemian Pilsener",
    description: "Cerveza artesanal argentina, 5% ABV",
    price: 3000,
    category: "beers",
    available: true,
    tags: ["artesanal", "nacional"],
  },
  {
    id: "15",
    name: "Patagonia Amber Lager",
    description: "Cerveza roja artesanal, 5.2% ABV",
    price: 3000,
    category: "beers",
    available: true,
    tags: ["artesanal", "nacional"],
  },
  {
    id: "16",
    name: "Andes Origen",
    description: "Cerveza rubia argentina, 5% ABV",
    price: 2200,
    category: "beers",
    available: true,
    tags: ["nacional"],
  },
  {
    id: "17",
    name: "Imperial",
    description: "Cerveza rubia argentina, 4.8% ABV",
    price: 1900,
    category: "beers",
    available: true,
    tags: ["nacional"],
  },
  {
    id: "18",
    name: "Heineken",
    description: "Cerveza rubia importada, 5% ABV",
    price: 2800,
    category: "beers",
    available: true,
    tags: ["importada"],
  },
  {
    id: "19",
    name: "Corona",
    description: "Cerveza rubia mexicana, 4.5% ABV",
    price: 3200,
    category: "beers",
    available: true,
    tags: ["importada"],
  },
  {
    id: "20",
    name: "Schneider",
    description: "Cerveza rubia argentina, 5% ABV",
    price: 2000,
    category: "beers",
    available: true,
    tags: ["nacional"],
  },

  // Wines / Vinos
  {
    id: "21",
    name: "Malbec Mendoza",
    description: "Vino tinto Malbec, copa",
    price: 2500,
    category: "wines",
    available: true,
    tags: ["tinto", "mendoza"],
  },
  {
    id: "22",
    name: "Cabernet Sauvignon",
    description: "Vino tinto, copa",
    price: 2300,
    category: "wines",
    available: true,
    tags: ["tinto"],
  },
  {
    id: "23",
    name: "Torrontés",
    description: "Vino blanco aromático, copa",
    price: 2200,
    category: "wines",
    available: true,
    tags: ["blanco", "salta"],
  },
  {
    id: "24",
    name: "Chardonnay",
    description: "Vino blanco, copa",
    price: 2400,
    category: "wines",
    available: true,
    tags: ["blanco"],
  },
  {
    id: "25",
    name: "Espumante Extra Brut",
    description: "Espumante argentino, copa",
    price: 2800,
    category: "wines",
    available: true,
    tags: ["espumante"],
  },
  {
    id: "26",
    name: "Malbec Reserva - Botella",
    description: "Vino tinto Malbec reserva, botella 750ml",
    price: 12000,
    category: "wines",
    available: true,
    tags: ["tinto", "botella"],
  },

  // Spirits / Destilados
  {
    id: "27",
    name: "Fernet Branca",
    description: "Fernet solo, medida",
    price: 2000,
    category: "spirits",
    available: true,
    tags: ["fernet"],
  },
  {
    id: "28",
    name: "Gancia Americano",
    description: "Aperitivo italiano, medida",
    price: 1800,
    category: "spirits",
    available: true,
    tags: ["aperitivo"],
  },
  {
    id: "29",
    name: "Hesperidina",
    description: "Aperitivo de naranjas amargas, medida",
    price: 1700,
    category: "spirits",
    available: true,
    tags: ["aperitivo", "argentino"],
  },
  {
    id: "30",
    name: "Gin Nacional",
    description: "Gin argentino, medida",
    price: 2500,
    category: "spirits",
    available: true,
    tags: ["gin"],
  },
  {
    id: "31",
    name: "Ron Havana Club",
    description: "Ron cubano, medida",
    price: 2200,
    category: "spirits",
    available: true,
    tags: ["ron"],
  },
  {
    id: "32",
    name: "Vodka Smirnoff",
    description: "Vodka, medida",
    price: 2000,
    category: "spirits",
    available: true,
    tags: ["vodka"],
  },
  {
    id: "33",
    name: "Whisky Johnnie Walker Red",
    description: "Whisky escocés, medida",
    price: 3000,
    category: "spirits",
    available: true,
    tags: ["whisky"],
  },
  {
    id: "34",
    name: "Tequila José Cuervo",
    description: "Tequila mexicano, medida",
    price: 2800,
    category: "spirits",
    available: true,
    tags: ["tequila"],
  },

  // Soft Drinks / Sin Alcohol
  {
    id: "35",
    name: "Coca-Cola",
    description: "Gaseosa 500ml",
    price: 1500,
    category: "soft-drinks",
    available: true,
  },
  {
    id: "36",
    name: "Sprite",
    description: "Gaseosa lima-limón 500ml",
    price: 1500,
    category: "soft-drinks",
    available: true,
  },
  {
    id: "37",
    name: "Fanta",
    description: "Gaseosa de naranja 500ml",
    price: 1500,
    category: "soft-drinks",
    available: true,
  },
  {
    id: "38",
    name: "Agua Mineral",
    description: "Agua mineral sin gas 500ml",
    price: 1200,
    category: "soft-drinks",
    available: true,
  },
  {
    id: "39",
    name: "Agua con Gas",
    description: "Agua mineral con gas 500ml",
    price: 1200,
    category: "soft-drinks",
    available: true,
  },
  {
    id: "40",
    name: "Jugo de Naranja Exprimido",
    description: "Jugo natural recién exprimido",
    price: 2500,
    category: "soft-drinks",
    available: true,
    tags: ["natural"],
  },
  {
    id: "41",
    name: "Limonada",
    description: "Limonada casera con menta",
    price: 2000,
    category: "soft-drinks",
    available: true,
    tags: ["natural"],
  },
  {
    id: "42",
    name: "Café Espresso",
    description: "Café espresso",
    price: 1800,
    category: "soft-drinks",
    available: true,
  },
  {
    id: "43",
    name: "Café Cortado",
    description: "Café cortado con leche",
    price: 1900,
    category: "soft-drinks",
    available: true,
  },

  // Snacks / Picadas
  {
    id: "44",
    name: "Picada Clásica",
    description: "Salame, queso, aceitunas y pan",
    price: 8000,
    category: "snacks",
    available: true,
    tags: ["para compartir"],
  },
  {
    id: "45",
    name: "Picada Premium",
    description: "Jamón crudo, quesos finos, aceitunas, frutos secos",
    price: 12000,
    category: "snacks",
    available: true,
    tags: ["premium", "para compartir"],
  },
  {
    id: "46",
    name: "Papas Fritas",
    description: "Papas fritas caseras con provenzal",
    price: 3500,
    category: "snacks",
    available: true,
  },
  {
    id: "47",
    name: "Rabas",
    description: "Rabas de calamar con limón",
    price: 6500,
    category: "snacks",
    available: true,
  },
  {
    id: "48",
    name: "Empanadas",
    description: "3 empanadas de carne, jamón y queso o pollo",
    price: 4000,
    category: "snacks",
    available: true,
    tags: ["argentino"],
  },
  {
    id: "49",
    name: "Nachos con Cheddar",
    description: "Nachos con salsa cheddar y guacamole",
    price: 5500,
    category: "snacks",
    available: true,
  },
  {
    id: "50",
    name: "Maní Salado",
    description: "Maní tostado y salado",
    price: 1500,
    category: "snacks",
    available: true,
  },
  {
    id: "51",
    name: "Aceitunas",
    description: "Aceitunas verdes y negras",
    price: 2000,
    category: "snacks",
    available: true,
  },
  {
    id: "52",
    name: "Tabla de Quesos",
    description: "Selección de quesos argentinos",
    price: 9000,
    category: "snacks",
    available: true,
    tags: ["premium"],
  },
  {
    id: "53",
    name: "Bondiola a la Cerveza",
    description: "Bondiola braseada con cerveza negra",
    price: 7500,
    category: "snacks",
    available: true,
  },
]

// Utility function to get items by category with pagination
export function getMenuItemsByCategory(
  category: string,
  page = 1,
  pageSize = 20,
): { items: MenuItem[]; total: number; hasMore: boolean } {
  const filtered = MENU_ITEMS.filter((item) => item.category === category && item.available)
  const total = filtered.length
  const start = (page - 1) * pageSize
  const end = start + pageSize
  const items = filtered.slice(start, end)

  return {
    items,
    total,
    hasMore: end < total,
  }
}

// Search function with pagination
export function searchMenuItems(
  query: string,
  page = 1,
  pageSize = 20,
): { items: MenuItem[]; total: number; hasMore: boolean } {
  const lowerQuery = query.toLowerCase()
  const filtered = MENU_ITEMS.filter(
    (item) =>
      item.available &&
      (item.name.toLowerCase().includes(lowerQuery) ||
        item.description.toLowerCase().includes(lowerQuery) ||
        item.tags?.some((tag) => tag.toLowerCase().includes(lowerQuery))),
  )

  const total = filtered.length
  const start = (page - 1) * pageSize
  const end = start + pageSize
  const items = filtered.slice(start, end)

  return {
    items,
    total,
    hasMore: end < total,
  }
}
