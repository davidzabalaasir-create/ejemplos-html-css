#!/usr/bin/env node
// Generador de los 600 ejemplos nuevos (Node, sin dependencias).
//
// Uso:  node scripts/generar-ejemplos.mjs
//
// - Los 400 ejemplos originales no se tocan: su ficha del catálogo se guarda
//   una sola vez en scripts/base-400.json y se reutiliza en cada ejecución.
// - Las carpetas generadas se apuntan en scripts/generados.json. Al volver a
//   ejecutar, solo se borran y se reescriben esas carpetas.
// - Al final se regeneran catalogo.js, INDICE.txt y LEEME.txt.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import formularios from './temas/formularios.mjs';
import desplegables from './temas/desplegables.mjs';
import transiciones from './temas/transiciones.mjs';
import animaciones from './temas/animaciones.mjs';
import responsive from './temas/responsive.mjs';
import flexgrid from './temas/flexgrid.mjs';
import { ORDEN_TEMAS } from './temas-orden.mjs';
import { renombrar } from './nombres-base.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EJ = path.join(ROOT, 'Ejemplos');
const BASE_FILE = path.join(ROOT, 'scripts', 'base-400.json');
const MANIFEST = path.join(ROOT, 'scripts', 'generados.json');
const EOL = '\r\n'; // los 400 originales usan finales de línea de Windows

export const CATEGORIAS = {
    'Formularios': 110,
    'Menús desplegables': 70,
    'Transiciones': 110,
    'Animaciones': 90,
    'Responsive': 100,
    'Flexbox avanzado y CSS Grid': 120,
};

const COMMON_CSS = [
    '/* Estilos comunes: puedes cambiarlos según el ejercicio. */',
    '* {',
    '    box-sizing: border-box;',
    '}',
    '',
    'body {',
    '    font-family: Arial, sans-serif;',
    '    margin: 24px;',
    '    line-height: 1.5;',
    '}',
    '',
    '/* Estilos específicos del ejemplo. */',
    '',
].join('\n');

const LEEME_PIE = 'Abre index.html para ver el resultado. Copia HTML y CSS desde el buscador. Para copiar solo una parte, usa el contenido del body y las reglas correspondientes. Mantén imagen.svg junto al HTML cuando se utilice. body y * afectan a toda la página: adáptalos si ya tienes otros estilos.';

// Imagen local de ejemplo: paisaje sencillo, sin texto ni marcas.
export const IMAGEN_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"><defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#e0f2fe"/></linearGradient></defs><rect width="800" height="500" fill="url(#cielo)"/><circle cx="620" cy="120" r="60" fill="#fcd34d"/><path d="M0 380 L200 170 L400 380 Z" fill="#0f766e"/><path d="M250 500 L520 210 L800 420 L800 500 Z" fill="#115e59"/><rect y="430" width="800" height="70" fill="#14532d"/></svg>\n';

// ---------------------------------------------------------------- utilidades

export const quitarTildes = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '');
const normalize = (s) => quitarTildes(String(s).toLowerCase());

export function slug(text) {
    return quitarTildes(text)
        .replace(/[·:()%,.'"/=<>!?¿¡+*#]/g, ' ')
        .replace(/[^A-Za-z0-9_\- ]/g, ' ')
        .trim()
        .replace(/[\s\-]+/g, '_')
        .replace(/_+/g, '_');
}

export function dedent(text) {
    const lines = String(text).replace(/\r\n/g, '\n').split('\n');
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    const min = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
    return lines.map((l) => l.slice(min).replace(/\s+$/, '')).join('\n');
}

// Formatea CSS compacto ("a{b:c;d:e}") en el estilo de los ejemplos
// (una declaración por línea, sangría de 4 espacios, línea en blanco entre reglas).
export function formatCss(css) {
    const out = [];
    let depth = 0;
    let buf = '';
    const ind = () => '    '.repeat(depth);
    const sel = (s) => s.replace(/\s+/g, ' ').replace(/\s*,\s*/g, ', ').trim();
    const decl = (s) => {
        s = s.replace(/\s+/g, ' ').trim();
        const i = s.indexOf(':');
        return s.slice(0, i).trim() + ': ' + s.slice(i + 1).trim() + ';';
    };
    for (let i = 0; i < css.length; ) {
        const c = css[i];
        if (c === '/' && css[i + 1] === '*') {
            const j = css.indexOf('*/', i + 2) + 2;
            out.push(ind() + css.slice(i, j).replace(/\s+/g, ' '));
            i = j;
            continue;
        }
        if (c === '"' || c === "'") {
            const j = css.indexOf(c, i + 1) + 1;
            buf += css.slice(i, j);
            i = j;
            continue;
        }
        if (c === '(') {
            let d = 0, j = i;
            do {
                if (css[j] === '(') d++;
                else if (css[j] === ')') d--;
                j++;
            } while (d > 0 && j < css.length);
            buf += css.slice(i, j);
            i = j;
            continue;
        }
        if (c === '{') {
            out.push(ind() + sel(buf) + ' {');
            depth++;
            buf = '';
        } else if (c === ';') {
            if (buf.trim()) out.push(ind() + decl(buf));
            buf = '';
        } else if (c === '}') {
            if (buf.trim()) out.push(ind() + decl(buf));
            buf = '';
            depth--;
            out.push(ind() + '}');
            out.push('');
        } else {
            buf += c;
        }
        i++;
    }
    if (depth !== 0) throw new Error('CSS con llaves desequilibradas:\n' + css);
    // Quita líneas vacías antes de un cierre y las duplicadas.
    const clean = [];
    for (let k = 0; k < out.length; k++) {
        const line = out[k];
        if (line === '' && (clean[clean.length - 1] === '' || /^\s*\}$/.test(out[k + 1] || '') || k === out.length - 1)) continue;
        clean.push(line);
    }
    return clean.join('\n') + '\n';
}

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const crlf = (s) => s.replace(/\r\n/g, '\n').replace(/\n/g, EOL);

// ------------------------------------------------------------- construcción

function construir(ej) {
    const body = '<!-- ' + ej.tip + ' -->\n' + dedent(ej.body);
    const html = [
        '<!DOCTYPE html>',
        '<html lang="es">',
        '    <head>',
        '        <meta charset="UTF-8">',
        '        <meta name="viewport" content="width=device-width, initial-scale=1">',
        '        <title>' + ej.name + '</title>',
        '        <link rel="stylesheet" href="estilo.css">',
        '    </head>',
        '    <body>',
        ...body.split('\n').map((l) => (l ? '        ' + l : '')),
        '    </body>',
        '</html>',
        '',
    ].join('\n');
    const css = COMMON_CSS + formatCss(ej.css);
    const image = /imagen\.svg/.test(html + css);
    return {
        folder: ej.folder,
        name: ej.name,
        category: ej.category,
        tip: ej.tip,
        html,
        css,
        body,
        image,
        hover: css.includes(':hover'),
        search: normalize(ej.name + ' ' + ej.category + ' ' + ej.tip + ' ' + body + ' ' + css),
    };
}

function codigoHtml(e) {
    return '<!DOCTYPE html>\n<html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Código · ' + escapeHtml(e.name) + '</title><link rel="stylesheet" href="../../buscador.css"></head><body><main style="max-width:1100px;margin:30px auto"><p><a href="../../ABRIR_BUSCADOR.html">Volver al buscador</a> · <a href="index.html">Ver resultado</a></p><h1>' + escapeHtml(e.name) + '</h1><p>' + escapeHtml(e.tip) + '</p><h2>HTML</h2><pre><code>' + escapeHtml(e.html) + '</code></pre><h2>CSS</h2><pre><code>' + escapeHtml(e.css) + '</code></pre></main></body></html>';
}

function leeme(e) {
    return [e.name, 'Tema: ' + e.category, '', e.tip, '', LEEME_PIE, ''].join('\n');
}

// ------------------------------------------------------------------ principal

function cargarBase() {
    if (fs.existsSync(BASE_FILE)) return JSON.parse(fs.readFileSync(BASE_FILE, 'utf8'));
    const src = fs.readFileSync(path.join(ROOT, 'catalogo.js'), 'utf8');
    const all = new Function(src + '\nreturn CATALOG;')();
    const previos = fs.existsSync(MANIFEST) ? new Set(JSON.parse(fs.readFileSync(MANIFEST, 'utf8'))) : new Set();
    const base = all.filter((e) => !previos.has(e.folder));
    if (base.length !== 400) throw new Error('Se esperaban 400 ejemplos base y hay ' + base.length);
    fs.writeFileSync(BASE_FILE, JSON.stringify(base, null, 1) + '\n');
    return base;
}

function main() {
    const base = cargarBase();
    const baseFolders = new Set(base.map((e) => e.folder));

    const nuevos = [];
    const usados = new Set(baseFolders);
    const add = (ej) => {
        for (const k of ['name', 'category', 'tip', 'body', 'css']) {
            if (!ej[k]) throw new Error('Falta ' + k + ' en ' + JSON.stringify(ej.name));
        }
        if (!(ej.category in CATEGORIAS)) throw new Error('Categoría desconocida: ' + ej.category);
        if (ej.tip.includes('--')) throw new Error('El tip no puede contener "--" (rompe el comentario HTML): ' + ej.name);
        ej.folder = ej.folder || slug(ej.name);
        if (!/^[A-Za-z0-9_]+$/.test(ej.folder)) throw new Error('Carpeta no válida: ' + ej.folder);
        if (usados.has(ej.folder)) throw new Error('Carpeta repetida: ' + ej.folder);
        if (/<script/i.test(ej.body)) throw new Error('Los ejemplos no llevan <script>: ' + ej.name);
        usados.add(ej.folder);
        nuevos.push(construir(ej));
    };

    const ctx = { add, dedent, IMAGEN_SVG };
    formularios(ctx);
    desplegables(ctx);
    transiciones(ctx);
    animaciones(ctx);
    responsive(ctx);
    flexgrid(ctx);

    // Recuentos por categoría
    const cuenta = {};
    for (const e of nuevos) cuenta[e.category] = (cuenta[e.category] || 0) + 1;
    let errores = 0;
    for (const [cat, n] of Object.entries(CATEGORIAS)) {
        const real = cuenta[cat] || 0;
        console.log((real === n ? '  ok ' : ' !!! ') + cat.padEnd(30) + real + ' / ' + n);
        if (real !== n) errores++;
    }
    if (nuevos.length !== 600) errores++;
    console.log('Nuevos: ' + nuevos.length);
    if (process.argv.includes('--revisar-nombres')) {
        for (const e of base) {
            const n = renombrar(e.name);
            console.log((n === e.name ? '  ' : '* ') + e.name.padEnd(42) + ' → ' + n);
        }
        return;
    }
    if (errores && !process.argv.includes('--forzar')) {
        console.error('Los recuentos no cuadran: no se escribe nada (usa --forzar para escribir igualmente).');
        process.exit(1);
    }

    // Borra solo las carpetas que generó una ejecución anterior.
    if (fs.existsSync(MANIFEST)) {
        for (const f of JSON.parse(fs.readFileSync(MANIFEST, 'utf8'))) {
            if (baseFolders.has(f)) continue;
            fs.rmSync(path.join(EJ, f), { recursive: true, force: true });
        }
    }
    for (const e of nuevos) {
        const dir = path.join(EJ, e.folder);
        if (fs.existsSync(dir)) throw new Error('La carpeta ya existe y no es generada: ' + e.folder);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), crlf(e.html));
        fs.writeFileSync(path.join(dir, 'estilo.css'), crlf(e.css));
        fs.writeFileSync(path.join(dir, 'codigo.html'), crlf(codigoHtml(e)));
        fs.writeFileSync(path.join(dir, 'LEEME.txt'), crlf(leeme(e)));
        if (e.image) fs.writeFileSync(path.join(dir, 'imagen.svg'), IMAGEN_SVG);
    }
    fs.writeFileSync(MANIFEST, JSON.stringify(nuevos.map((e) => e.folder), null, 1) + '\n');

    // Los 400 antiguos: nombre visible con tildes y formato «Prefijo · resto».
    // El nombre antiguo se queda en search para que se siga encontrando.
    const antiguos = base.map((e) => {
        const name = renombrar(e.name);
        return { ...e, name, search: name === e.name ? e.search : normalize(name) + ' ' + e.search, nuevo: false };
    });
    // Ruta de aprendizaje: por tema y, dentro de cada tema, en el orden original (sort estable).
    const catalogo = [...antiguos, ...nuevos.map((e) => ({ ...e, nuevo: true }))]
        .sort((a, b) => posTema(a.category) - posTema(b.category))
        .map((e, i) => ({ ...e, orden: i + 1 }));
    fs.writeFileSync(
        path.join(ROOT, 'catalogo.js'),
        'const CATALOG = [\n' + catalogo.map((e) => JSON.stringify(e)).join(',\n') + '\n];\n'
    );

    const indice = [];
    let temaActual = null;
    for (const e of catalogo) {
        if (e.category !== temaActual) {
            temaActual = e.category;
            const n = catalogo.filter((x) => x.category === temaActual).length;
            if (indice.length) indice.push('');
            indice.push('== ' + (posTema(temaActual) + 1) + '. ' + temaActual + ' (' + n + ') ==');
        }
        indice.push(String(e.orden).padStart(4, '0') + ' | ' + e.name + ' | ' + e.category + ' | Ejemplos/' + e.folder);
    }
    fs.writeFileSync(path.join(ROOT, 'INDICE.txt'), crlf(indice.join('\n') + '\n'));

    escribirLeeme(catalogo);
    console.log('Catálogo: ' + catalogo.length + ' ejemplos.');
}

function posTema(cat) {
    const i = ORDEN_TEMAS.indexOf(cat);
    if (i < 0) throw new Error('El tema no está en scripts/temas-orden.mjs: ' + cat);
    return i;
}

function escribirLeeme(catalogo) {
    const temas = [];
    for (const e of catalogo) {
        let t = temas.find((x) => x[0] === e.category);
        if (!t) temas.push((t = [e.category, 0]));
        t[1]++;
    }
    const conHover = catalogo.filter((e) => e.hover).length;
    const texto = `${catalogo.length} EJEMPLOS HTML Y CSS

EMPIEZA AQUÍ
1. Extrae TODO el ZIP (o clona el repositorio) en una carpeta. No abras solo un archivo dentro de WinRAR.
2. Abre ABRIR_BUSCADOR.html con Chrome, Edge o Firefox. No necesitas Internet.
3. Los ejemplos siguen una ruta de aprendizaje, de lo básico a lo avanzado. Busca por palabra o elige un tema. Puedes filtrar solo los nuevos o solo los que usan :hover.
4. Elige un ejemplo, mira el resultado y pulsa HTML o CSS.
5. Copia el documento completo, solo el body o el CSS. Si el navegador impide copiar, selecciona el texto y usa Ctrl+C.

${catalogo.length} carpetas: los 400 ejemplos anteriores y 600 nuevos sobre formularios, menús desplegables, transiciones, animaciones, responsive, Flexbox avanzado y CSS Grid.
Todos tienen index.html, estilo.css, codigo.html y LEEME.txt. Las imágenes son archivos locales (imagen.svg), sin cadenas base64 ni recursos de Internet.
El buscador utiliza JavaScript únicamente para buscar y copiar. Los ${catalogo.length} ejemplos son solo HTML y CSS: ninguno lleva <script>.
${conHover} ejemplos usan :hover.

PARA ADAPTAR
Cambia textos, colores, tamaños y rutas. Si copias a una página que ya existe, revisa los estilos de body y *: afectan a toda la página. Copia también imagen.svg cuando aparezca en el ejemplo. Los formularios son demostraciones sin envío ni guardado.
Las animaciones incluyen @media (prefers-reduced-motion: reduce) para quien prefiere menos movimiento.
Los menús desplegables funcionan sin JavaScript: con :hover, :focus-within, <details> o una casilla oculta.

TEMAS (en el orden de la ruta de aprendizaje)
${temas.map(([t, n], i) => i + 1 + '. ' + t + ': ' + n).join('\n')}

Enlace directo a un ejemplo: ABRIR_BUSCADOR.html#NombreDeLaCarpeta (por ejemplo #Grid_calendario_mensual).
Teclado en el buscador: flechas arriba y abajo para recorrer la lista, / para buscar, Esc para borrar la búsqueda.

PARA MANTENER LA COLECCIÓN
node scripts/generar-ejemplos.mjs   regenera los 600 ejemplos nuevos, catalogo.js, INDICE.txt y este archivo.
node scripts/validar-ejemplos.mjs   comprueba carpetas, archivos, enlaces, imágenes y catálogo.
`;
    fs.writeFileSync(path.join(ROOT, 'LEEME.txt'), crlf(texto));
}

main();
