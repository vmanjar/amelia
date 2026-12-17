import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const outRoot = path.join(projectRoot, 'print-assets');
const perBookDir = path.join(outRoot, 'por-libro');

const BASE_URL = 'https://vmanjar.github.io/amelia/';

const TARGETS = [
  {
    name: 'qr-amelia-general',
    dir: outRoot,
    url: BASE_URL,
    label: 'General (Trilogía completa)',
  },
  {
    name: 'qr-amelia-libro-1',
    dir: perBookDir,
    url: `${BASE_URL}?libro=1`,
    label: 'Libro 1 (directo a sus 3 ambientes)',
  },
  {
    name: 'qr-amelia-libro-2',
    dir: perBookDir,
    url: `${BASE_URL}?libro=2`,
    label: 'Libro 2 (directo a sus 3 ambientes)',
  },
  {
    name: 'qr-amelia-libro-3',
    dir: perBookDir,
    url: `${BASE_URL}?libro=3`,
    label: 'Libro 3 (directo a sus 3 ambientes)',
  },
];

async function generateAll() {
  await fs.mkdir(outRoot, { recursive: true });
  await fs.mkdir(perBookDir, { recursive: true });

  for (const target of TARGETS) {
    // SVG sólido (negro puro 100% sobre blanco — ideal para CMYK en imprenta)
    const svgSolid = await QRCode.toString(target.url, {
      type: 'svg',
      errorCorrectionLevel: 'H',
      margin: 4,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    });
    await fs.writeFile(
      path.join(target.dir, `${target.name}.svg`),
      svgSolid,
      'utf8'
    );

    // SVG con fondo transparente (solo colocar sobre papel/fondo claro con alto contraste)
    const svgTransparent = await QRCode.toString(target.url, {
      type: 'svg',
      errorCorrectionLevel: 'H',
      margin: 4,
      color: {
        dark: '#000000',
        light: '#00000000',
      },
    });
    await fs.writeFile(
      path.join(target.dir, `${target.name}-transparent.svg`),
      svgTransparent,
      'utf8'
    );

    // PNG de alta resolución (2048x2048px, >300 DPI incluso a 17cm)
    await QRCode.toFile(
      path.join(target.dir, `${target.name}-2048px.png`),
      target.url,
      {
        type: 'png',
        width: 2048,
        errorCorrectionLevel: 'H',
        margin: 4,
        color: {
          dark: '#000000',
          light: '#ffffff',
        },
      }
    );

    console.log(`✓ ${target.label}: ${target.url}`);
  }

  const guide = `# Archivos QR para Imprenta — La princesa Amelia y la gran flor azul

Todos los códigos QR están generados con:
- **Corrección de error:** Nivel \`H\` (30% de tolerancia a desgaste o pliegues).
- **Zona de respeto (quiet zone):** 4 módulos de margen blanco.
- **Tinta:** Negro puro (\`#000000\`) sobre blanco (\`#ffffff\`), ideal para convertir a 100% K en Affinity antes de exportar a PDF/X para imprenta.

## Qué archivo usar

### Opción A — Un solo QR idéntico en los 3 libros (más simple, cero riesgo de cruce)
- URL: \`${BASE_URL}\`
- Vectorial (recomendado para Affinity): \`qr-amelia-general.svg\` (o \`qr-amelia-general-transparent.svg\` sobre fondo claro)
- Alta resolución PNG: \`qr-amelia-general-2048px.png\`

### Opción B — Un QR específico por cada libro (en \`por-libro/\`)
Cada libro abre automáticamente sus 3 ambientes sonoros (pero igualmente permite cambiar a los otros libros desde la web):
- **Libro 1:** \`${BASE_URL}?libro=1\` → \`por-libro/qr-amelia-libro-1.svg\`
- **Libro 2:** \`${BASE_URL}?libro=2\` → \`por-libro/qr-amelia-libro-2.svg\`
- **Libro 3:** \`${BASE_URL}?libro=3\` → \`por-libro/qr-amelia-libro-3.svg\`

## Recomendaciones de impresión
1. **Tamaño mínimo recomendado:** al menos **22 × 22 mm** (idealmente 25–30 mm) incluyendo el margen blanco.
2. **Contraste:** mantener módulos oscuros sobre fondo claro (nunca invertir a blanco sobre fondo oscuro sin probar primero con varios celulares).
3. **Verificación previa:** escanea el archivo final desde el arte de impresión antes de enviar a prensa.
`;

  await fs.writeFile(path.join(outRoot, 'README-IMPRENTA.md'), guide, 'utf8');
  console.log(`\nArchivos listos en: ${outRoot}`);
}

generateAll().catch((error) => {
  console.error('Error generando QR:', error);
  process.exit(1);
});
