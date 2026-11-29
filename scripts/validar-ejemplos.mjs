#!/usr/bin/env node
// Validador de la colección (Node, sin dependencias).
//
// Uso:  node scripts/validar-ejemplos.mjs
//
// Comprueba:
//  - que hay exactamente 1000 carpetas en Ejemplos/ y que sus nombres son únicos
//  - que cada carpeta tiene index.html, estilo.css, codigo.html y LEEME.txt
//  - que index.html enlaza estilo.css
//  - que ningún ejemplo lleva <script>
//  - que cada imagen local referenciada (src, href o url()) existe
//  - que no hay recursos externos (http://, https://, //) ni cadenas base64
//  - que codigo.html enlaza ../../buscador.css, ../../ABRIR_BUSCADOR.html e index.html
//  - que catalogo.js tiene una entrada por carpeta y que su HTML y CSS coinciden con los archivos
// Sale con código 1 si encuentra algún error.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ORDEN_TEMAS } from './temas-orden.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EJ = path.join(ROOT, 'Ejemplos');
const TOTAL = 1000;
const ARCHIVOS = ['index.html', 'estilo.css', 'codigo.html', 'LEEME.txt'];

const errores = [];
const error = (carpeta, msg) => errores.push((carpeta ? carpeta + ': ' : '') + msg);
const lf = (s) => s.replace(/\r\n/g, '\n');
const leer = (p) => lf(fs.readFileSync(p, 'utf8'));

// 1. Carpetas
const carpetas = fs.readdirSync(EJ, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
if (carpetas.length !== TOTAL) error('', `hay ${carpetas.length} carpetas y se esperaban ${TOTAL}`);
const minus = new Map();
for (const c of carpetas) {
    const k = c.toLowerCase();
    if (minus.has(k)) error(c, 'nombre repetido (sin distinguir mayúsculas) con ' + minus.get(k));
    minus.set(k, c);
}

// Referencias a recursos dentro de HTML y CSS
function referencias(texto) {
    const refs = [];
    for (const m of texto.matchAll(/\b(?:src|href|srcset|poster)\s*=\s*"([^"]*)"/gi)) refs.push(m[1]);
    for (const m of texto.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/gi)) refs.push(m[1]);
    return refs.map((r) => r.trim());
}

// 2. Archivos de cada ejemplo
for (const c of carpetas) {
    const dir = path.join(EJ, c);
    for (const f of ARCHIVOS) if (!fs.existsSync(path.join(dir, f))) error(c, 'falta ' + f);
    if (!fs.existsSync(path.join(dir, 'index.html')) || !fs.existsSync(path.join(dir, 'estilo.css'))) continue;

    const html = leer(path.join(dir, 'index.html'));
    const css = leer(path.join(dir, 'estilo.css'));
    if (!/<link[^>]+rel="stylesheet"[^>]+href="estilo\.css"/i.test(html)) error(c, 'index.html no enlaza estilo.css');
    if (/<script\b/i.test(html)) error(c, 'index.html contiene <script>');
    if (/<\/html>/i.test(html) === false) error(c, 'index.html incompleto');
    if (/base64/i.test(html + css)) error(c, 'contiene base64');

    for (const ref of [...referencias(html), ...referencias(css)]) {
        if (/^(https?:)?\/\//i.test(ref)) { error(c, 'recurso externo: ' + ref); continue; }
        if (ref === '' || ref.startsWith('#') || /^(mailto|tel|data):/i.test(ref)) continue;
        if (ref === 'estilo.css') continue;
        const destino = path.join(dir, decodeURI(ref.split(/[?#]/)[0]));
        if (!fs.existsSync(destino)) error(c, 'no existe el archivo referenciado: ' + ref);
    }

    if (fs.existsSync(path.join(dir, 'codigo.html'))) {
        const codigo = leer(path.join(dir, 'codigo.html'));
        for (const enlace of ['../../buscador.css', '../../ABRIR_BUSCADOR.html', 'index.html']) {
            if (!codigo.includes('href="' + enlace + '"')) error(c, 'codigo.html no enlaza ' + enlace);
        }
        if (/<script\b/i.test(codigo)) error(c, 'codigo.html contiene <script>');
    }
    if (fs.existsSync(path.join(dir, 'LEEME.txt'))) {
        const l = leer(path.join(dir, 'LEEME.txt')).split('\n');
        if (!l[1] || !l[1].startsWith('Tema: ')) error(c, 'LEEME.txt sin la línea «Tema: …»');
    }
}

// 3. Catálogo
let catalogo = [];
try {
    const src = fs.readFileSync(path.join(ROOT, 'catalogo.js'), 'utf8');
    catalogo = new Function(src + '\nreturn CATALOG;')();
} catch (e) {
    error('catalogo.js', 'no se puede leer: ' + e.message);
}
if (catalogo.length !== TOTAL) error('catalogo.js', `tiene ${catalogo.length} entradas y se esperaban ${TOTAL}`);
const enCatalogo = new Set();
for (const e of catalogo) {
    if (enCatalogo.has(e.folder)) error('catalogo.js', 'carpeta repetida: ' + e.folder);
    enCatalogo.add(e.folder);
    for (const k of ['folder', 'name', 'category', 'tip', 'html', 'css', 'body', 'search']) {
        if (typeof e[k] !== 'string' || !e[k]) error('catalogo.js', `${e.folder}: falta el campo ${k}`);
    }
    const dir = path.join(EJ, e.folder || '');
    if (!e.folder || !fs.existsSync(dir)) { error('catalogo.js', 'apunta a una carpeta que no existe: ' + e.folder); continue; }
    if (fs.existsSync(path.join(dir, 'index.html')) && leer(path.join(dir, 'index.html')) !== e.html) error(e.folder, 'el HTML del catálogo no coincide con index.html');
    if (fs.existsSync(path.join(dir, 'estilo.css')) && leer(path.join(dir, 'estilo.css')) !== e.css) error(e.folder, 'el CSS del catálogo no coincide con estilo.css');
    if (!!e.image !== fs.existsSync(path.join(dir, 'imagen.svg'))) error(e.folder, 'el campo image del catálogo no coincide con imagen.svg');
    if (!!e.hover !== e.css.includes(':hover')) error(e.folder, 'el campo hover del catálogo no coincide con el CSS');
}
for (const c of carpetas) if (!enCatalogo.has(c)) error(c, 'la carpeta no está en catalogo.js');

// Orden de ruta de aprendizaje, número de orden y marca de nuevo
let posAnterior = -1;
catalogo.forEach((e, i) => {
    const pos = ORDEN_TEMAS.indexOf(e.category);
    if (pos < 0) error('catalogo.js', `${e.folder}: el tema «${e.category}» no está en scripts/temas-orden.mjs`);
    else if (pos < posAnterior) error('catalogo.js', `${e.folder}: está fuera del orden de temas de la ruta`);
    posAnterior = Math.max(posAnterior, pos);
    if (e.orden !== i + 1) error('catalogo.js', `${e.folder}: orden ${e.orden} y se esperaba ${i + 1}`);
    if (typeof e.nuevo !== 'boolean') error('catalogo.js', `${e.folder}: falta el campo nuevo`);
});
const nuevos = catalogo.filter((e) => e.nuevo).length;
if (nuevos !== 600) error('catalogo.js', `hay ${nuevos} ejemplos marcados como nuevos y se esperaban 600`);

// 4. Índice (las líneas de ejemplo empiezan por el número de cuatro cifras)
const indice = leer(path.join(ROOT, 'INDICE.txt')).split('\n').filter((l) => /^\d{4} \|/.test(l));
if (indice.length !== TOTAL) error('INDICE.txt', `tiene ${indice.length} ejemplos y se esperaban ${TOTAL}`);

// Resultado
const cats = {};
for (const e of catalogo) cats[e.category] = (cats[e.category] || 0) + 1;
console.log('Carpetas: ' + carpetas.length + ' · Catálogo: ' + catalogo.length);
for (const [k, v] of Object.entries(cats)) console.log('  ' + k.padEnd(30) + v);
if (errores.length) {
    console.error('\n' + errores.length + ' errores:');
    for (const e of errores.slice(0, 100)) console.error('  - ' + e);
    if (errores.length > 100) console.error('  … y ' + (errores.length - 100) + ' más');
    process.exit(1);
}
console.log('\nOK: la colección es válida.');
