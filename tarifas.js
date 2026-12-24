/* TARIFAS DE MODLA, en dólares por metro cuadrado o metro lineal.
   Cambia solo los números. Usa punto para los decimales (170.50) y no borres las comas.

   Cómo se calcula:
   - Muebles de más de 1 m de alto: ancho x alto = metros cuadrados.
   - Muebles de hasta 1 m de alto: ancho = metros lineales.
   - Cocinas: metros lineales de muebles bajos + metros lineales de muebles altos. */
const TARIFAS = {
  planes: {
    color:     { precio: 170, nombre: 'Full color',        detalle: 'Los tonos que elijas, con fondo' },
    bicolor:   { precio: 155, nombre: 'Bicolor',           detalle: 'Un color y blanco, sin fondo', fondo: false },
    blanco:    { precio: 140, nombre: 'Blanco con fondo',  detalle: 'Todo en blanco, con fondo' },
    blancoSin: { precio: 130, nombre: 'Blanco sin fondo',  detalle: 'Todo en blanco, sin fondo', fondo: false }
  },
  // 2 = se cobran por separado los muebles bajos y los altos. 1 = un solo metro incluye ambos.
  filasCocina: 2
};
