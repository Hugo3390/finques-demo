// ═══════════════════════════════════════════════════════════════
// CONFIG.JS — ÚNICO archivo de marca por cliente.
// Alta de una inmobiliaria nueva = editar este archivo + inmuebles.js.
// NO tocar index.html.
// ═══════════════════════════════════════════════════════════════
const CONFIG = {

  marca: {
    nombre: "Finques Demo",
    // Eslogan corto que sale en la portada, por idioma
    tagline: {
      ca: "Troba el teu habitatge al Baix Penedès",
      es: "Encuentra tu vivienda en el Baix Penedès",
      en: "Find your home in Baix Penedès"
    },
    logo: "",                    // ej: "img/logo.png" — si está vacío se genera un monograma
    colorPrimario: "#0e7490",    // color principal de la marca
    colorAcento: "#f59e0b"       // color de acento (botones destacados, precios)
  },

  contacto: {
    telefono: "623 38 85 20",
    whatsapp: "34623388520",     // solo dígitos con prefijo país, para wa.me
    email: "info@finquesdemo.cat",
    direccion: "Av. de la Platja 12, Cunit",
    horario: "Dl–Dv 9:30–13:30 · 16:30–19:30"
  },

  idiomas: {
    activos: ["ca", "es", "en"],
    porDefecto: "ca"
  },

  modulos: {
    asesoria: true,              // parte 2: asesoría de viabilidad económica
    comparativaMercado: true,    // "este piso está un X% por debajo del mercado de la zona"
    mapa: true                   // mapa en la ficha (solo inmuebles con lat/lng)
  },

  leads: {
    // Endpoint de Formspree/Web3Forms del cliente. Si está vacío, el formulario
    // abre el correo del usuario (mailto:) con el mensaje ya redactado.
    endpoint: "",
    emailDestino: "info@finquesdemo.cat"
  },

  finanzas: {
    tipoInteres: 0.029,          // tipo hipotecario orientativo anual
    aniosHipoteca: 30,           // plazo por defecto
    entradaMin: 0.20,            // entrada mínima habitual (20%)
    gastosCompra: 0.12,          // ITP ~10% + notaría/registro ~2% (Catalunya)
    esfuerzoOk: 0.35,            // esfuerzo mensual recomendado
    esfuerzoMax: 0.40            // esfuerzo mensual máximo
  },

  legal: {
    empresa: "Finques Demo S.L.",
    privacidad: {
      ca: "Les teves dades només s'utilitzen per respondre la teva consulta. No es comparteixen amb tercers.",
      es: "Tus datos solo se usan para responder tu consulta. No se comparten con terceros.",
      en: "Your data is only used to answer your enquiry. It is never shared with third parties."
    }
  },

  poweredBy: true                // muestra "Powered by Assessoria d'Habitatge" en el pie
};
