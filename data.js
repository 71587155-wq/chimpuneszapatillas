// Catálogo de Productos - Chimpunes Zapatillas
// Bagua Grande - Amazonas | Tel: 955485818

const STORE_CONFIG = {
  name: "Chimpunes Zapatillas",
  slogan: "chimpunes zapatillas para hombres y mujeres, con entrega de rapidez y la mejor calidad de zapatillas",
  whatsapp: "955485818",
  whatsappFull: "51955485818",
  address: "Jr. Chachapoyas N° 597, Bagua Grande - Amazonas",
  city: "Bagua Grande, Amazonas - Perú",
  currency: "S/",
  schedule: "Lunes a Sábado: 8:00 AM - 8:00 PM | Domingos: 9:00 AM - 2:00 PM"
};

const PRODUCTS = [
  {
    id: "chimpun-01",
    name: "Chimpunes Pro Mercurial FG (Pasto Natural)",
    category: "chimpunes",
    gender: "hombres",
    price: 189.00,
    originalPrice: 230.00,
    badge: "MÁS VENDIDO",
    rating: 4.9,
    reviews: 42,
    sizes: [38, 39, 40, 41, 42, 43],
    image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80",
    description: "Chimpunes de alto rendimiento diseñados para máxima velocidad y tracción en campo de césped natural. Capellada sintética ultra ligera con microtextura para un control preciso del balón.",
    specs: {
      suela: "Tacos cónicos y de cuchilla FG (Firm Ground)",
      material: "Sintético reforzado transpirable",
      peso: "210g aprox",
      uso: "Fútbol 11 / Campo de césped natural"
    }
  },
  {
    id: "chimpun-02",
    name: "Chimpunes Turf Phantom GT (Pasto Sintético)",
    category: "chimpunes",
    gender: "unisex",
    price: 165.00,
    originalPrice: 199.00,
    badge: "NUEVO",
    rating: 4.8,
    reviews: 29,
    sizes: [37, 38, 39, 40, 41, 42],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    description: "Chimpunes con suela de goma multi-taco especial para gras sintético y losas deportivas. Ofrece un agarre superior y absorción de impacto en las articulaciones.",
    specs: {
      suela: "Goma TF (Turf) multidireccional",
      material: "Knit elástico con recubrimiento protector",
      peso: "230g aprox",
      uso: "Futbol 7 / Gras sintético"
    }
  },
  {
    id: "chimpun-03",
    name: "Chimpunes Superfly Elite Pink (Mujer & Unisex)",
    category: "chimpunes",
    gender: "mujeres",
    price: 179.00,
    originalPrice: 215.00,
    badge: "EXCLUSIVO",
    rating: 5.0,
    reviews: 18,
    sizes: [36, 37, 38, 39, 40],
    image: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80",
    description: "Modelo ergonómico adaptado para fútbol femenino y unisex. Ajuste con tobillera alta Dynamic Fit para mayor estabilidad y prevención de torceduras en giros rápidos.",
    specs: {
      suela: "Híbrida FG/AG para pasto y césped artificial",
      material: "Textil Flyknit con protección lateral",
      peso: "195g",
      uso: "Alto Rendimiento / Competencia"
    }
  },
  {
    id: "running-01",
    name: "Zapatillas Running Ultra Boost Pro",
    category: "running",
    gender: "hombres",
    price: 159.00,
    originalPrice: 195.00,
    badge: "OFERTA",
    rating: 4.9,
    reviews: 56,
    sizes: [39, 40, 41, 42, 43, 44],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    description: "Zapatillas deportivas con tecnología de amortiguación reactiva en la entresuela. Reducen la fatiga muscular durante largas jornadas de entrenamiento y trote.",
    specs: {
      suela: "Goma antideslizante con tracción activa",
      material: "Malla textil transpirable 3D",
      plantilla: "OrthoLite acolchada",
      uso: "Running, Gimnasio, Atletismo"
    }
  },
  {
    id: "running-02",
    name: "Zapatillas Deportivas Fit-Lady Rose",
    category: "running",
    gender: "mujeres",
    price: 145.00,
    originalPrice: 180.00,
    badge: "RECOMENDADO",
    rating: 4.9,
    reviews: 33,
    sizes: [36, 37, 38, 39, 40],
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    description: "Diseñadas especialmente para la anatomía femenina. Ultra livianas, con máxima flexibilidad y estilo elegante. Ideales para running, aeróbicos y caminatas.",
    specs: {
      suela: "EVA Ultra-light con inserts de goma",
      material: "Malla respirable con refuerzos sintéticos",
      plantilla: "Memory Foam adaptación anatómica",
      uso: "Entrenamiento, Fitness, Uso diario"
    }
  },
  {
    id: "urban-01",
    name: "Zapatillas Urbanas Street Legend White Gold",
    category: "urbanas",
    gender: "unisex",
    price: 139.00,
    originalPrice: 170.00,
    badge: "TENDENCIA",
    rating: 4.7,
    reviews: 45,
    sizes: [37, 38, 39, 40, 41, 42, 43],
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
    description: "Zapatillas de vestir estilo urbano casual en tono blanco limpio con acentos metálicos. Máxima versatilidad para combinar con jeans, ropa deportiva o casual.",
    specs: {
      suela: "Copa de goma vulcanizada duradera",
      material: "Cuero sintético de alta resistencia facil de limpiar",
      plantilla: "Acolchada para confort todo el día",
      uso: "Uso diario, Casual, Salidas"
    }
  },
  {
    id: "chimpun-04",
    name: "Chimpunes Predator Control TF (Pasto Sintético)",
    category: "chimpunes",
    gender: "hombres",
    price: 175.00,
    originalPrice: 210.00,
    badge: "NUEVO",
    rating: 4.8,
    reviews: 21,
    sizes: [39, 40, 41, 42, 43],
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
    description: "Chimpunes equipados con zonas de fricción engomadas Demonskin para darle mayor efecto y curva a tus disparos. Suela optimizada para arranques explosivos.",
    specs: {
      suela: "Goma TF de alta densidad para grass sintético",
      material: "Sintético con microesferas de agarre",
      peso: "225g",
      uso: "Fútbol sintético / Fulbito"
    }
  },
  {
    id: "running-03",
    name: "Zapatillas Trail Runner Waterproof (Montaña/Pista)",
    category: "running",
    gender: "hombres",
    price: 169.00,
    originalPrice: 205.00,
    badge: "RESISTENTE",
    rating: 4.9,
    reviews: 37,
    sizes: [39, 40, 41, 42, 43, 44],
    image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80",
    description: "Zapatillas todoterreno con suela tipo taco agresivo y membrana resistente al agua. Ideales para el clima de Amazonas y terrenos mixtos de tierra y asfalto.",
    specs: {
      suela: "Tacos de tracción antideslizante multi-superficie",
      material: "Malla repelente al agua con puntera reforzada",
      plantilla: "Anti-impacto en talón",
      uso: "Outdoor, Trail, Treking, Caminatas"
    }
  }
];
