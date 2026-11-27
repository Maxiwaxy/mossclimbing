// =============================================================
//  MOSS CLIMBING — DATOS EDITABLES
//  Todo lo que dice null o "PENDIENTE" falta por definir.
//  Cambiar aquí y la web se actualiza sola.
// =============================================================

const CONFIG = {
  // false = modo "próximamente": carrito oculto y botones de compra desactivados.
  // Cambiar a true cuando estén los datos reales y las páginas legales.
  tiendaAbierta: false,

  // Contacto y pago (PENDIENTE: rellenar con los datos reales)
  email: "PENDIENTE@mossclimbing.com",
  whatsapp: "34000000000",          // formato internacional, sin + ni espacios
  bizum: "PENDIENTE",               // número de teléfono para Bizum
  iban: "PENDIENTE",                // ES00 0000 0000 0000 0000 0000
  titularCuenta: "PENDIENTE",
  instagram: "https://instagram.com/", // PENDIENTE: usuario de Instagram

  // Envío: null = "se confirma por email" (sin precio publicado)
  envio: null,                      // ej: 4.90
  envioGratisDesde: null,           // ej: 60
};

// Precios en euros, IVA incluido. price: null = precio pendiente (no se puede añadir al carrito)
const PRODUCTS = [
  {
    id: "lamina-pedriza",
    category: "laminas",
    name: { es: "La Pedriza", en: "La Pedriza" },
    desc: {
      es: "Lámina ilustrada por Ana. Se entrega sin marco, en funda plástica con pegatina y sello.",
      en: "Illustrated print by Ana. Shipped unframed, in a plastic sleeve with sticker and stamp.",
    },
    variants: [
      { id: "A4", label: { es: "A4", en: "A4" }, price: 25 }, // PENDIENTE confirmar precio
      { id: "A2", label: { es: "A2", en: "A2" }, price: 35 }, // PENDIENTE confirmar precio
    ],
    image: "assets/fotos/lamina-demo-rana.jpg", // PROVISIONAL: rana de demo hasta tener la foto real
  },
  {
    id: "magnesera",
    category: "magneseras",
    name: { es: "Magnesera Moss", en: "Moss Chalk Bag" },
    desc: {
      es: "Magnesera artesanal en Cordura 1000D.",
      en: "Handmade chalk bag in 1000D Cordura.",
    },
    variants: [
      { id: "unica", label: { es: "Talla única", en: "One size" }, price: null }, // PENDIENTE precio y colores
    ],
    image: null,
  },
];
