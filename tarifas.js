/* TARIFAS DEL COTIZADOR DE MODLA, en dólares.
   Cambia solo los números. Usa punto para los decimales (12.50) y no borres las comas.
   IMPORTANTE: estos valores son de ejemplo. Reemplázalos por los precios reales. */
const TARIFAS = {
  // Precio por metro de ancho, con el alto y fondo del tamaño mediano
  base: {
    closet: 190,
    cocina: 250,
    tv: 170,
    escritorio: 150,
    repisa: 210,
    zapatera: 150
  },
  cajon: 18,                 // por cada cajón
  ledPorMetro: 14,           // por metro de tira LED
  cierreSuavePorPuerta: 6,   // por cada puerta
  tirador: {                 // recargo por puerta o cajón
    barra: 0,
    negro: 3,
    perfil: 6
  },
  // Rango que ve el cliente: 0.92 = 8 % menos, 1.12 = 12 % más
  rango: [0.92, 1.12]
};
