// Catálogo y Configuración de Productos - PLATANITOS SPORT
// Bagua Grande - Amazonas | Tel: 955485818

const STORE_CONFIG = {
  name: "PLATANITOS SPORT",
  slogan: "PLATANITOS SPORT calidad de zapatillas para hombres y homres y niños, con entrega rapidez, puntualidad y disponibilidad inmendiata",
  whatsapp: "955485818",
  whatsappFull: "51955485818",
  address: "Jr. Chachapoyas N° 567, Bagua Grande - Amazonas",
  city: "Bagua Grande, Amazonas - Perú",
  currency: "S/",
  schedule: "Lunes a Sábado: 8:00 AM - 8:30 PM | Domingos: 9:00 AM - 3:00 PM"
};

const PRODUCTS = [
  // --- SECCIÓN HOMBRES ---
  {
    id: "ps-men-01",
    name: "Zapatillas Platanitos Sport Air Max Pro (Hombre)",
    category: "running",
    audience: "hombres",
    price: 169.00,
    originalPrice: 210.00,
    badge: "MÁS VENDIDO",
    rating: 4.9,
    reviews: 48,
    sizes: [39, 40, 41, 42, 43, 44],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    description: "Zapatillas deportivas para hombre de alta calidad. Amortiguación neumática con cápsula de aire para máxima absorción de impacto durante carreras y deportes intensos.",
    specs: {
      suela: "Cámara de aire + Goma antideslizante",
      material: "Malla sintética transpirable ultraligera",
      plantilla: "Anatómica de alta densidad",
      uso: "Running, Gimnasio, Deporte activo"
    }
  },
  {
    id: "ps-men-02",
    name: "Chimpunes Platanitos Mercurial Turf (Hombre)",
    category: "chimpunes",
    audience: "hombres",
    price: 179.00,
    originalPrice: 220.00,
    badge: "NUEVO",
    rating: 4.8,
    reviews: 31,
    sizes: [38, 39, 40, 41, 42, 43],
    image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80",
    description: "Chimpunes de fútbol para césped sintético. Tacos bajos multidireccionales para agarre superior, aceleración rápida y protección del tobillo.",
    specs: {
      suela: "Goma TF (Turf) reforzada para grass sintético",
      material: "Sintético microtexturizado para toque fino",
      peso: "215g",
      uso: "Futbol 7 / Gras sintético"
    }
  },

  // --- SECCIÓN MUJERES ---
  {
    id: "ps-women-01",
    name: "Zapatillas Platanitos Sport Fit-Lady Rose (Mujer)",
    category: "running",
    audience: "mujeres",
    price: 149.00,
    originalPrice: 189.00,
    badge: "RECOMENDADO",
    rating: 5.0,
    reviews: 42,
    sizes: [36, 37, 38, 39, 40],
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    description: "Zapatillas deportivas femeninas ultra ligeras con diseño vanguardista. Perfectas para entrenamiento físico, trote matutino y caminatas diarias con máximo confort.",
    specs: {
      suela: "EVA Flex ergonómica super liviana",
      material: "Textil transpirable 3D respirable",
      plantilla: "Memory Foam con memoria de forma",
      uso: "Fitness, Aeróbicos, Caminatas"
    }
  },
  {
    id: "ps-women-02",
    name: "Zapatillas Urbanas Platanitos Glam White (Mujer)",
    category: "urbanas",
    audience: "mujeres",
    price: 139.00,
    originalPrice: 175.00,
    badge: "TENDENCIA",
    rating: 4.9,
    reviews: 37,
    sizes: [35, 36, 37, 38, 39],
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
    description: "Estilo urbano moderno de alta calidad. Combina elegancia y comodidad para outfits deportivos o casuales en cualquier ocasión.",
    specs: {
      suela: "Goma vulcanizada de alta durabilidad",
      material: "Sintético premium fácil de limpiar",
      plantilla: "Confort Plus acolchada",
      uso: "Uso diario, Moda urbana, Paseos"
    }
  },

  // --- SECCIÓN NIÑOS (KIDS / JUNIOR) ---
  {
    id: "ps-kids-01",
    name: "Zapatillas Platanitos Kids Speed Runner (Niños)",
    category: "ninos",
    audience: "ninos",
    price: 119.00,
    originalPrice: 145.00,
    badge: "OFERTA KIDS",
    rating: 4.9,
    reviews: 29,
    sizes: [28, 29, 30, 31, 32, 33, 34, 35],
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=800&q=80",
    description: "Zapatillas deportivas infantiles super resistentes con ajuste de pasador y pega-pega seguro. Protección reforzada en punta para juegos e inicial/colegio.",
    specs: {
      suela: "Goma anti-deslizante con protección frontal",
      material: "Malla reforzada lavable",
      ajuste: "Doble pega-pega de fácil sujeción",
      uso: "Colegio, Parque, Juegos, Deporte Infantil"
    }
  },
  {
    id: "ps-kids-02",
    name: "Chimpunes Platanitos Junior Star (Niños)",
    category: "chimpunes",
    audience: "ninos",
    price: 129.00,
    originalPrice: 155.00,
    badge: "NUEVO KIDS",
    rating: 5.0,
    reviews: 22,
    sizes: [30, 31, 32, 33, 34, 35],
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
    description: "Chimpunes de fútbol diseñados para niños apasionados por el deporte. Excelente agarre en canchas sintéticas y de gras natural para evitar caídas.",
    specs: {
      suela: "Tacos de goma suaves de alta tracción",
      material: "Sintético duradero con refuerzo lateral",
      peso: "170g ultraligero",
      uso: "Fútbol Infantil, Academia deportiva"
    }
  },

  // --- MÁS MODELOS DESTACADOS ---
  {
    id: "ps-unisex-01",
    name: "Zapatillas Platanitos Sport Black Edition (Unisex)",
    category: "urbanas",
    audience: "hombres",
    price: 155.00,
    originalPrice: 195.00,
    badge: "EXCLUSIVO",
    rating: 4.8,
    reviews: 50,
    sizes: [37, 38, 39, 40, 41, 42, 43],
    image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80",
    description: "Modelo deportivo all-black elegante y versátil. Construcción robusta, plantilla ergonómica y resistencia al desgaste diario.",
    specs: {
      suela: "Goma de tracción multi-terreno",
      material: "Sintético repelente al agua",
      plantilla: "Absorbente de impactos",
      uso: "Uso diario, Deporte, Outdoor"
    }
  },
  {
    id: "ps-kids-03",
    name: "Zapatillas Platanitos Kids Fashion Color (Niñas/Niños)",
    category: "ninos",
    audience: "ninos",
    price: 115.00,
    originalPrice: 140.00,
    badge: "DIVERTIMIENTO",
    rating: 4.9,
    reviews: 18,
    sizes: [28, 29, 30, 31, 32, 33, 34],
    image: "https://images.unsplash.com/photo-1507464098880-e367bc5d2c08?auto=format&fit=crop&w=800&q=80",
    description: "Zapatillas juveniles e infantiles súper coloridas, flexibles y cómodas para las aventuras diarias de los más pequeños.",
    specs: {
      suela: "EVA suave ultraligera",
      material: "Malla flexible de secado rápido",
      uso: "Juegos, Recreación, Uso diario"
    }
  }
];
