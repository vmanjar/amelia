/**
 * Estructura base de la trilogía "La princesa Amelia y la gran flor azul".
 * 3 libros × 3 dobles páginas = 9 ambientes sonoros en total.
 * En la Fase 2 cada doble página enlazará sus archivos de audio (.webm / .m4a).
 */
export const SERIES_TITLE = 'La princesa Amelia y la gran flor azul';

export const BOOKS = [
  {
    number: 1,
    slug: 'libro-1',
    label: 'Libro 1',
    spreadsCount: 3,
    placeholderMessage:
      'Has abierto el espacio del Libro 1. Sus 3 ambientes sonoros (una atmósfera para cada doble página) estarán listos muy pronto aquí mismo.',
    spreads: [
      { id: 'b1-s1', pages: '1 – 2', title: 'Ambiente 1' },
      { id: 'b1-s2', pages: '3 – 4', title: 'Ambiente 2' },
      { id: 'b1-s3', pages: '5 – 6', title: 'Ambiente 3' },
    ],
  },
  {
    number: 2,
    slug: 'libro-2',
    label: 'Libro 2',
    spreadsCount: 3,
    placeholderMessage:
      'Has abierto el espacio del Libro 2. Sus 3 ambientes sonoros (una atmósfera para cada doble página) estarán listos muy pronto aquí mismo.',
    spreads: [
      { id: 'b2-s1', pages: '1 – 2', title: 'Ambiente 4' },
      { id: 'b2-s2', pages: '3 – 4', title: 'Ambiente 5' },
      { id: 'b2-s3', pages: '5 – 6', title: 'Ambiente 6' },
    ],
  },
  {
    number: 3,
    slug: 'libro-3',
    label: 'Libro 3',
    spreadsCount: 3,
    placeholderMessage:
      'Has abierto el espacio del Libro 3. Sus 3 ambientes sonoros (una atmósfera para cada doble página) estarán listos muy pronto aquí mismo.',
    spreads: [
      { id: 'b3-s1', pages: '1 – 2', title: 'Ambiente 7' },
      { id: 'b3-s2', pages: '3 – 4', title: 'Ambiente 8' },
      { id: 'b3-s3', pages: '5 – 6', title: 'Ambiente 9' },
    ],
  },
];
