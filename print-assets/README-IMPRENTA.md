# Archivos QR para Imprenta — La princesa Amelia y la gran flor azul

Todos los códigos QR están generados con:
- **Corrección de error:** Nivel `H` (30% de tolerancia a desgaste o pliegues).
- **Zona de respeto (quiet zone):** 4 módulos de margen blanco.
- **Tinta:** Negro puro (`#000000`) sobre blanco (`#ffffff`), ideal para convertir a 100% K en Affinity antes de exportar a PDF/X para imprenta.

## Qué archivo usar

### Opción A — Un solo QR idéntico en los 3 libros (más simple, cero riesgo de cruce)
- URL: `https://vmanjar.github.io/amelia/`
- Vectorial (recomendado para Affinity): `qr-amelia-general.svg` (o `qr-amelia-general-transparent.svg` sobre fondo claro)
- Alta resolución PNG: `qr-amelia-general-2048px.png`

### Opción B — Un QR específico por cada libro (en `por-libro/`)
Cada libro abre automáticamente sus 3 ambientes sonoros (pero igualmente permite cambiar a los otros libros desde la web):
- **Libro 1:** `https://vmanjar.github.io/amelia/?libro=1` → `por-libro/qr-amelia-libro-1.svg`
- **Libro 2:** `https://vmanjar.github.io/amelia/?libro=2` → `por-libro/qr-amelia-libro-2.svg`
- **Libro 3:** `https://vmanjar.github.io/amelia/?libro=3` → `por-libro/qr-amelia-libro-3.svg`

## Recomendaciones de impresión
1. **Tamaño mínimo recomendado:** al menos **22 × 22 mm** (idealmente 25–30 mm) incluyendo el margen blanco.
2. **Contraste:** mantener módulos oscuros sobre fondo claro (nunca invertir a blanco sobre fondo oscuro sin probar primero con varios celulares).
3. **Verificación previa:** escanea el archivo final desde el arte de impresión antes de enviar a prensa.
