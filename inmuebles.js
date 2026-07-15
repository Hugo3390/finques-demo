// ═══════════════════════════════════════════════════════════════
// INMUEBLES.JS — Stock del cliente. Un objeto por inmueble.
// Campos:
//   id        referencia única (sale en los leads)
//   op        "venta" | "alquiler"
//   tipo      "piso" | "casa" | "local" | "terreno"
//   titulo    texto por idioma {ca, es, en} (si falta un idioma se usa otro)
//   desc      descripción por idioma
//   precio    € totales (venta) o €/mes (alquiler)
//   municipio nombre EXACTO como en mercado.js para la comparativa de mercado
//   zona      barrio o zona (texto libre)
//   m2, hab, banos, planta
//   extras    {terraza, balcon, parking, ascensor, piscina, jardin, trastero, amueblado, obra_nueva}
//   cee       certificado energético "A"–"G" (opcional)
//   fotos     array de URLs o rutas img/ (la primera es la portada)
//   destacado true → sale primero
//   estado    "disponible" | "reservado" | "vendido" | "alquilado"
//   lat, lng  opcional, para el mapa de la ficha
// ═══════════════════════════════════════════════════════════════
const INMUEBLES = [
  {
    id: "FD-001", op: "venta", tipo: "piso",
    titulo: { ca: "Pis amb terrassa a primera línia", es: "Piso con terraza en primera línea", en: "Seafront apartment with terrace" },
    desc: {
      ca: "Pis lluminós de 3 habitacions amb terrassa de 18 m² i vistes al mar. Cuina reformada, ascensor i plaça de pàrquing inclosa.",
      es: "Piso luminoso de 3 habitaciones con terraza de 18 m² y vistas al mar. Cocina reformada, ascensor y plaza de parking incluida.",
      en: "Bright 3-bedroom apartment with an 18 m² terrace and sea views. Renovated kitchen, lift and parking space included."
    },
    precio: 235000, municipio: "Cunit", zona: "Passeig Marítim",
    m2: 92, hab: 3, banos: 2, planta: 3,
    extras: { terraza: true, parking: true, ascensor: true, piscina: false, jardin: false, trastero: true, amueblado: false, obra_nueva: false, balcon: false },
    cee: "D", fotos: ["https://picsum.photos/seed/fd001/800/520", "https://picsum.photos/seed/fd001b/800/520", "https://picsum.photos/seed/fd001c/800/520"],
    destacado: true, estado: "disponible", lat: 41.1965, lng: 1.6405
  },
  {
    id: "FD-002", op: "venta", tipo: "piso",
    titulo: { ca: "Pis cèntric per estrenar", es: "Piso céntrico a estrenar", en: "Brand-new central apartment" },
    desc: {
      ca: "Obra nova al centre de Cunit. 2 habitacions, acabats d'alta qualitat, ascensor i traster.",
      es: "Obra nueva en el centro de Cunit. 2 habitaciones, acabados de alta calidad, ascensor y trastero.",
      en: "New build in Cunit town centre. 2 bedrooms, high-quality finishes, lift and storage room."
    },
    precio: 189000, municipio: "Cunit", zona: "Centre",
    m2: 68, hab: 2, banos: 1, planta: 2,
    extras: { terraza: false, balcon: true, parking: false, ascensor: true, piscina: false, jardin: false, trastero: true, amueblado: false, obra_nueva: true },
    cee: "B", fotos: ["https://picsum.photos/seed/fd002/800/520", "https://picsum.photos/seed/fd002b/800/520"],
    destacado: true, estado: "disponible", lat: 41.1978, lng: 1.6352
  },
  {
    id: "FD-003", op: "venta", tipo: "casa",
    titulo: { ca: "Casa amb piscina i jardí", es: "Casa con piscina y jardín", en: "House with pool and garden" },
    desc: {
      ca: "Casa unifamiliar de 4 habitacions amb piscina privada, jardí de 200 m² i garatge per a 2 cotxes.",
      es: "Casa unifamiliar de 4 habitaciones con piscina privada, jardín de 200 m² y garaje para 2 coches.",
      en: "Detached 4-bedroom house with private pool, 200 m² garden and 2-car garage."
    },
    precio: 379000, municipio: "Calafell", zona: "Segur de Calafell",
    m2: 165, hab: 4, banos: 3, planta: 0,
    extras: { terraza: true, balcon: false, parking: true, ascensor: false, piscina: true, jardin: true, trastero: true, amueblado: false, obra_nueva: false },
    cee: "E", fotos: ["https://picsum.photos/seed/fd003/800/520", "https://picsum.photos/seed/fd003b/800/520", "https://picsum.photos/seed/fd003c/800/520"],
    destacado: true, estado: "disponible", lat: 41.1902, lng: 1.6120
  },
  {
    id: "FD-004", op: "venta", tipo: "piso",
    titulo: { ca: "Oportunitat: pis per reformar", es: "Oportunidad: piso para reformar", en: "Opportunity: apartment to renovate" },
    desc: {
      ca: "Pis de 3 habitacions per actualitzar al teu gust. Molt bona orientació i preu per sota de mercat.",
      es: "Piso de 3 habitaciones para actualizar a tu gusto. Muy buena orientación y precio por debajo de mercado.",
      en: "3-bedroom apartment ready for your own renovation. Great orientation, priced below market."
    },
    precio: 119000, municipio: "El Vendrell", zona: "Centre",
    m2: 84, hab: 3, banos: 1, planta: 1,
    extras: { terraza: false, balcon: true, parking: false, ascensor: false, piscina: false, jardin: false, trastero: false, amueblado: false, obra_nueva: false },
    cee: "F", fotos: ["https://picsum.photos/seed/fd004/800/520"],
    destacado: false, estado: "disponible", lat: 41.2201, lng: 1.5348
  },
  {
    id: "FD-005", op: "venta", tipo: "piso",
    titulo: { ca: "Àtic amb vistes al mar", es: "Ático con vistas al mar", en: "Penthouse with sea views" },
    desc: {
      ca: "Àtic dúplex amb terrassa de 35 m², vistes panoràmiques, pàrquing i piscina comunitària.",
      es: "Ático dúplex con terraza de 35 m², vistas panorámicas, parking y piscina comunitaria.",
      en: "Duplex penthouse with a 35 m² terrace, panoramic views, parking and communal pool."
    },
    precio: 320000, municipio: "Calafell", zona: "Platja",
    m2: 110, hab: 3, banos: 2, planta: 4,
    extras: { terraza: true, balcon: false, parking: true, ascensor: true, piscina: true, jardin: false, trastero: false, amueblado: false, obra_nueva: false },
    cee: "C", fotos: ["https://picsum.photos/seed/fd005/800/520", "https://picsum.photos/seed/fd005b/800/520"],
    destacado: false, estado: "reservado", lat: 41.1898, lng: 1.5712
  },
  {
    id: "FD-006", op: "venta", tipo: "casa",
    titulo: { ca: "Xalet amb vinya a l'Arboç", es: "Chalet con viña en L'Arboç", en: "Villa with vineyard in L'Arboç" },
    desc: {
      ca: "Casa de poble reformada amb terreny de 600 m². Ideal per a qui busca tranquil·litat a 15 min de la platja.",
      es: "Casa de pueblo reformada con terreno de 600 m². Ideal para quien busca tranquilidad a 15 min de la playa.",
      en: "Renovated village house with 600 m² of land. Perfect for a quiet life 15 min from the beach."
    },
    precio: 198000, municipio: "L'Arboç", zona: "Nucli antic",
    m2: 140, hab: 4, banos: 2, planta: 0,
    extras: { terraza: true, balcon: false, parking: true, ascensor: false, piscina: false, jardin: true, trastero: true, amueblado: false, obra_nueva: false },
    cee: "E", fotos: ["https://picsum.photos/seed/fd006/800/520"],
    destacado: false, estado: "disponible", lat: 41.2748, lng: 1.6052
  },
  {
    id: "FD-007", op: "venta", tipo: "local",
    titulo: { ca: "Local comercial al passeig", es: "Local comercial en el paseo", en: "Commercial unit on the promenade" },
    desc: {
      ca: "Local de 95 m² amb sortida de fums i gran aparador al passeig marítim. Apte per a restauració.",
      es: "Local de 95 m² con salida de humos y gran escaparate en el paseo marítimo. Apto para restauración.",
      en: "95 m² unit with smoke outlet and large shopfront on the seafront promenade. Suitable for restaurants."
    },
    precio: 145000, municipio: "Cunit", zona: "Passeig Marítim",
    m2: 95, hab: 0, banos: 1, planta: 0,
    extras: { terraza: true, balcon: false, parking: false, ascensor: false, piscina: false, jardin: false, trastero: false, amueblado: false, obra_nueva: false },
    cee: "", fotos: ["https://picsum.photos/seed/fd007/800/520"],
    destacado: false, estado: "disponible", lat: 41.1958, lng: 1.6440
  },
  {
    id: "FD-008", op: "venta", tipo: "terreno",
    titulo: { ca: "Parcel·la urbana amb vistes", es: "Parcela urbana con vistas", en: "Urban plot with views" },
    desc: {
      ca: "Parcel·la de 420 m² edificable a Bellvei. Tots els serveis a peu de parcel·la.",
      es: "Parcela de 420 m² edificable en Bellvei. Todos los servicios a pie de parcela.",
      en: "420 m² building plot in Bellvei. All utilities at the boundary."
    },
    precio: 78000, municipio: "Bellvei", zona: "Urbanització",
    m2: 420, hab: 0, banos: 0, planta: 0,
    extras: { terraza: false, balcon: false, parking: false, ascensor: false, piscina: false, jardin: false, trastero: false, amueblado: false, obra_nueva: false },
    cee: "", fotos: ["https://picsum.photos/seed/fd008/800/520"],
    destacado: false, estado: "disponible", lat: 41.2032, lng: 1.5822
  },
  {
    id: "FD-009", op: "venta", tipo: "piso",
    titulo: { ca: "Pis familiar amb pàrquing", es: "Piso familiar con parking", en: "Family apartment with parking" },
    desc: {
      ca: "Ampli pis de 4 habitacions al costat de les escoles. Pàrquing i traster inclosos.",
      es: "Amplio piso de 4 habitaciones junto a los colegios. Parking y trastero incluidos.",
      en: "Spacious 4-bedroom apartment next to the schools. Parking and storage included."
    },
    precio: 210000, municipio: "El Vendrell", zona: "Zona escolar",
    m2: 105, hab: 4, banos: 2, planta: 2,
    extras: { terraza: false, balcon: true, parking: true, ascensor: true, piscina: false, jardin: false, trastero: true, amueblado: false, obra_nueva: false },
    cee: "D", fotos: ["https://picsum.photos/seed/fd009/800/520"],
    destacado: false, estado: "vendido", lat: 41.2188, lng: 1.5330
  },
  // ── ALQUILER ──
  {
    id: "FD-101", op: "alquiler", tipo: "piso",
    titulo: { ca: "Pis moblat al centre", es: "Piso amueblado en el centro", en: "Furnished central apartment" },
    desc: {
      ca: "Pis de 2 habitacions totalment moblat i equipat. Entrada immediata.",
      es: "Piso de 2 habitaciones totalmente amueblado y equipado. Entrada inmediata.",
      en: "Fully furnished and equipped 2-bedroom apartment. Available now."
    },
    precio: 850, municipio: "Cunit", zona: "Centre",
    m2: 70, hab: 2, banos: 1, planta: 1,
    extras: { terraza: false, balcon: true, parking: false, ascensor: true, piscina: false, jardin: false, trastero: false, amueblado: true, obra_nueva: false },
    cee: "D", fotos: ["https://picsum.photos/seed/fd101/800/520", "https://picsum.photos/seed/fd101b/800/520"],
    destacado: true, estado: "disponible", lat: 41.1972, lng: 1.6360
  },
  {
    id: "FD-102", op: "alquiler", tipo: "piso",
    titulo: { ca: "Estudi a 2 minuts de la platja", es: "Estudio a 2 minutos de la playa", en: "Studio 2 minutes from the beach" },
    desc: {
      ca: "Estudi reformat, ideal per a una persona o parella. Subministraments individuals.",
      es: "Estudio reformado, ideal para una persona o pareja. Suministros individuales.",
      en: "Renovated studio, ideal for one person or a couple. Individual utility meters."
    },
    precio: 640, municipio: "Calafell", zona: "Platja",
    m2: 42, hab: 1, banos: 1, planta: 0,
    extras: { terraza: false, balcon: false, parking: false, ascensor: false, piscina: false, jardin: false, trastero: false, amueblado: true, obra_nueva: false },
    cee: "E", fotos: ["https://picsum.photos/seed/fd102/800/520"],
    destacado: false, estado: "disponible", lat: 41.1890, lng: 1.5695
  },
  {
    id: "FD-103", op: "alquiler", tipo: "casa",
    titulo: { ca: "Casa amb jardí per a famílies", es: "Casa con jardín para familias", en: "Family house with garden" },
    desc: {
      ca: "Casa de 3 habitacions amb jardí privat i pàrquing. Zona tranquil·la i ben comunicada.",
      es: "Casa de 3 habitaciones con jardín privado y parking. Zona tranquila y bien comunicada.",
      en: "3-bedroom house with private garden and parking. Quiet, well-connected area."
    },
    precio: 1250, municipio: "El Vendrell", zona: "Coma-ruga",
    m2: 130, hab: 3, banos: 2, planta: 0,
    extras: { terraza: true, balcon: false, parking: true, ascensor: false, piscina: false, jardin: true, trastero: true, amueblado: false, obra_nueva: false },
    cee: "D", fotos: ["https://picsum.photos/seed/fd103/800/520", "https://picsum.photos/seed/fd103b/800/520"],
    destacado: false, estado: "disponible", lat: 41.1955, lng: 1.5185
  },
  {
    id: "FD-104", op: "alquiler", tipo: "piso",
    titulo: { ca: "Pis amb piscina comunitària", es: "Piso con piscina comunitaria", en: "Apartment with communal pool" },
    desc: {
      ca: "Pis de 3 habitacions en urbanització amb piscina i zona infantil. Pàrquing inclòs.",
      es: "Piso de 3 habitaciones en urbanización con piscina y zona infantil. Parking incluido.",
      en: "3-bedroom apartment in a complex with pool and playground. Parking included."
    },
    precio: 980, municipio: "Cunit", zona: "Els Rosers",
    m2: 88, hab: 3, banos: 2, planta: 2,
    extras: { terraza: true, balcon: false, parking: true, ascensor: true, piscina: true, jardin: false, trastero: false, amueblado: false, obra_nueva: false },
    cee: "C", fotos: ["https://picsum.photos/seed/fd104/800/520"],
    destacado: false, estado: "disponible", lat: 41.1990, lng: 1.6290
  },
  {
    id: "FD-105", op: "alquiler", tipo: "local",
    titulo: { ca: "Despatx/local al centre del Vendrell", es: "Despacho/local en el centro de El Vendrell", en: "Office/unit in central El Vendrell" },
    desc: {
      ca: "Local de 60 m² a peu de carrer, ideal per a oficina o comerç de proximitat.",
      es: "Local de 60 m² a pie de calle, ideal para oficina o comercio de proximidad.",
      en: "60 m² street-level unit, ideal for an office or local shop."
    },
    precio: 590, municipio: "El Vendrell", zona: "Centre",
    m2: 60, hab: 0, banos: 1, planta: 0,
    extras: { terraza: false, balcon: false, parking: false, ascensor: false, piscina: false, jardin: false, trastero: false, amueblado: false, obra_nueva: false },
    cee: "", fotos: ["https://picsum.photos/seed/fd105/800/520"],
    destacado: false, estado: "alquilado", lat: 41.2196, lng: 1.5342
  }
];
