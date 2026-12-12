'use strict';
// Buscador de ejemplos. Solo usa JavaScript para buscar, mostrar y copiar.
// El catálogo (catalogo.js) ya viene ordenado como ruta de aprendizaje.

const $ = (id) => document.getElementById(id);
const normalize = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

// Temas en el orden en que aparecen en el catálogo, con su número y cantidad.
const TEMAS = [];
for (const item of CATALOG) {
    let t = TEMAS.find((x) => x.nombre === item.category);
    if (!t) TEMAS.push((t = { nombre: item.category, numero: TEMAS.length + 1, total: 0 }));
    t.total++;
}
const numeroTema = Object.fromEntries(TEMAS.map((t) => [t.nombre, t.numero]));
for (const t of TEMAS) {
    const o = document.createElement('option');
    o.value = t.nombre;
    o.textContent = `${t.numero}. ${t.nombre} (${t.total})`;
    $('category').append(o);
}
const porCarpeta = new Map(CATALOG.map((x) => [x.folder, x]));

let selected = null;
let rows = [];

// ------------------------------------------------------------ filtros

function queryWords(text) {
    const q = normalize(text).trim().replace(/\bheaver\b|\bhoover\b|\braton\b/g, 'hover');
    const intent = q.replace(/(?:al )?(?:pasar|poner) (?:el )?(?:hover|cursor)(?: (?:por )?encima)?/g,'hover').replace(/\bcentrar (?:una? )?(?:caja|elemento)\b/g,'centrar');
    const words = intent.split(/\s+/).filter(Boolean);
    const useful = words.filter(w => !['de','el','la','al','en','un','una','con','para','que','como','por','se','los','las'].includes(w));
    return useful.length ? useful : words;
}

function matches(item, words, category, soloHover, soloNuevos) {
    if (category && item.category !== category) return false;
    if (soloHover && !item.hover) return false;
    if (soloNuevos && !item.nuevo) return false;
    const texto = item.search + ' ' + normalize(item.folder);
    return words.every((w) => texto.includes(w));
}

// Relevancia: pesa más que la palabra esté en el nombre que en la explicación o en el código.
const nombreNorm = new Map(CATALOG.map((x) => [x, normalize(x.name)]));
const tipNorm = new Map(CATALOG.map((x) => [x, normalize(x.tip) + ' ' + normalize(x.folder)]));
function puntuar(item, words) {
    const nombre = nombreNorm.get(item);
    const tip = tipNorm.get(item);
    let p = 0;
    for (const w of words) {
        if (new RegExp('(^|[^a-z0-9])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(nombre)) p += 4;
        else if (nombre.includes(w)) p += 3;
        else if (tip.includes(w)) p += 2;
    }
    if (words.length > 1 && nombre.includes(words.join(' '))) p += 3;
    return p;
}

// Con búsqueda, los temas y los ejemplos se ordenan por relevancia; sin búsqueda, por la ruta.
function ordenarPorRelevancia(lista, words) {
    const punt = new Map(lista.map((x) => [x, puntuar(x, words)]));
    const mejorTema = new Map();
    for (const x of lista) mejorTema.set(x.category, Math.max(mejorTema.get(x.category) ?? -1, punt.get(x)));
    return lista.sort(
        (a, b) =>
            mejorTema.get(b.category) - mejorTema.get(a.category) ||
            numeroTema[a.category] - numeroTema[b.category] ||
            punt.get(b) - punt.get(a) ||
            a.orden - b.orden
    );
}

function filter({ nuevaBusqueda = false } = {}) {
    const words = queryWords($('search').value);
    rows = CATALOG.filter((x) => matches(x, words, $('category').value, $('onlyhover').checked, $('onlynew').checked));
    if (words.length) ordenarPorRelevancia(rows, words);
    $('count').textContent = rows.length === CATALOG.length ? CATALOG.length + ' ejemplos' : rows.length + ' de ' + CATALOG.length + ' ejemplos';
    pintarLista();
    const vacio = !rows.length;
    $('empty').hidden = !vacio;
    $('detail').hidden = vacio;
    if (vacio) {
        selected = null;
        return;
    }
    // Al escribir se elige el resultado más relevante; con los demás filtros se mantiene el elegido si sigue.
    const elegido = nuevaBusqueda && words.length ? rows[0] : rows.find((x) => x.folder === selected?.folder) || rows[0];
    chooseExample(elegido, { desplazar: true });
}

function pintarLista() {
    const lista = $('results');
    const frag = document.createDocumentFragment();
    let temaActual = null;
    let grupo = null;
    for (const item of rows) {
        if (item.category !== temaActual) {
            temaActual = item.category;
            const cuantos = rows.filter((x) => x.category === temaActual).length;
            grupo = document.createElement('section');
            grupo.className = 'grupo';
            const h = document.createElement('h3');
            h.className = 'tema';
            h.innerHTML = `<span class="num"></span><span class="nombre"></span><span class="cuantos"></span>`;
            h.querySelector('.num').textContent = numeroTema[temaActual];
            h.querySelector('.nombre').textContent = temaActual;
            h.querySelector('.cuantos').textContent = cuantos;
            grupo.append(h);
            frag.append(grupo);
        }
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'result';
        b.dataset.folder = item.folder;
        const n = document.createElement('span');
        n.className = 'orden';
        n.textContent = item.orden;
        const t = document.createElement('strong');
        t.textContent = item.name;
        const etiquetas = document.createElement('span');
        etiquetas.className = 'etiquetas';
        if (item.nuevo) etiquetas.append(etiqueta('Nuevo', 'nuevo'));
        if (item.hover) etiquetas.append(etiqueta(':hover', 'hover'));
        if (item.image) etiquetas.append(etiqueta('imagen', 'img'));
        b.append(n, t, etiquetas);
        b.onclick = () => { chooseExample(item); if (matchMedia('(max-width:720px)').matches) $('detail').scrollIntoView(); };
        grupo.append(b);
    }
    lista.replaceChildren(frag);
}

function etiqueta(texto, clase) {
    const s = document.createElement('small');
    s.className = 'tag ' + clase;
    s.textContent = texto;
    return s;
}

// ------------------------------------------------------------ detalle

function setTab(name) {
    for (const n of ['preview', 'html', 'css','study']) $(n + 'panel').hidden = n !== name;
    document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === name));
}
document.querySelectorAll('[data-tab]').forEach((b) => (b.onclick = () => setTab(b.dataset.tab)));

function chooseExample(item, { desplazar = false } = {}) {
    selected = item;
    $('detail').hidden = false;
    $('name').textContent = item.name;
    $('topic').textContent = `${numeroTema[item.category]}. ${item.category} › n.º ${item.orden}` + (item.nuevo ? ' · nuevo' : '');
    $('tip').textContent = item.tip;
    $('htmlcode').textContent = item.html;
    $('csscode').textContent = item.css;
    $('lesson').textContent = item.tip;
    $('challenge').textContent = item.task || 'Localiza la línea que produce el efecto descrito. Cambia uno de sus valores en tu copia y compara el resultado con la vista previa.';
    $('xmlinput').hidden = !item.xml;
    $('dataset').textContent = item.xml || '';
    $('xpathlab').hidden = item.language !== 'XPath';
    $('expression').value = item.language === 'XPath' ? item.html : '';
    $('evaluated').textContent = '';
    $('source-name').textContent = item.inline ? item.language : 'index.html';
    $('copyhtml').textContent = item.inline ? 'Copiar ' + item.language : 'Copiar HTML completo';
    $('copybody').hidden = !!item.inline;
    document.querySelector('[data-tab=html]').textContent = item.inline ? 'Código ' + item.language : 'HTML';
    document.querySelector('[data-tab=css]').hidden = !!item.inline;
    if (item.inline && !$('csspanel').hidden) setTab('html');
    if (item.inline) {
        $('preview').srcdoc = item.preview;
        $('open').hidden = true;
        $('files').textContent = 'Práctica incluida · ' + item.language;
    } else {
    $('open').hidden = false;
    $('preview').removeAttribute('srcdoc');
    const ruta = 'Ejemplos/' + encodeURIComponent(item.folder) + '/';
    $('open').href = ruta + 'index.html';
    $('preview').src = ruta + 'index.html';
    $('files').replaceChildren(document.createTextNode('Carpeta: Ejemplos/' + item.folder + ' · '));
    const codigo = document.createElement('a');
    codigo.href = ruta + 'codigo.html';
    codigo.target = '_blank';
    codigo.textContent = 'Ver ambos códigos juntos';
    $('files').append(codigo);
    if (item.image) {
        $('files').append(document.createTextNode(' · '));
        const img = document.createElement('a');
        img.href = ruta + 'imagen.svg';
        img.download = 'imagen.svg';
        img.textContent = 'Descargar imagen.svg';
        $('files').append(img);
    }
    }
    $('status').textContent = '';

    const i = rows.indexOf(item);
    $('prev').disabled = i <= 0;
    $('next').disabled = i < 0 || i >= rows.length - 1;

    let actual = null;
    document.querySelectorAll('.result').forEach((b) => {
        const si = b.dataset.folder === item.folder;
        b.classList.toggle('selected', si);
        if (si) {
            b.setAttribute('aria-current', 'true');
            actual = b;
        } else b.removeAttribute('aria-current');
    });
    if (actual && desplazar) verEnLista(actual);

    // Enlace directo: #Carpeta en la dirección (sin añadir pasos al historial).
    if (location.hash.slice(1) !== item.folder) {
        try {
            history.replaceState(null, '', '#' + item.folder);
        } catch {
            /* algunos navegadores lo impiden en file:// */
        }
    }
}

// Desplaza solo la lista (no la página) para que el ejemplo elegido quede a la vista,
// por debajo del encabezado fijo de su tema.
function verEnLista(boton) {
    const lista = $('results');
    const cabecera = boton.parentElement.querySelector('.tema');
    const margen = (cabecera ? cabecera.offsetHeight : 0) + 6;
    const c = lista.getBoundingClientRect();
    const r = boton.getBoundingClientRect();
    if (r.top < c.top + margen) lista.scrollTop -= c.top + margen - r.top;
    else if (r.bottom > c.bottom - 6) lista.scrollTop += r.bottom - c.bottom + 6;
}

function mover(delta) {
    if (!rows.length) return;
    let i = rows.indexOf(selected);
    i = delta === Infinity ? rows.length - 1 : delta === -Infinity ? 0 : Math.min(rows.length - 1, Math.max(0, i + delta));
    chooseExample(rows[i], { desplazar: true });
}

// ------------------------------------------------------------ eventos

function limpiar() {
    $('search').value = '';
    $('category').value = '';
    $('onlyhover').checked = false;
    $('onlynew').checked = false;
    filter();
}

$('search').oninput = () => filter({ nuevaBusqueda: true });
$('category').onchange = filter;
$('onlyhover').onchange = filter;
$('onlynew').onchange = filter;
$('reset').onclick = () => {
    limpiar();
    $('search').focus();
};
$('reset2').onclick = $('reset').onclick;
$('prev').onclick = () => mover(-1);
$('next').onclick = () => mover(1);

document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const enCampo = e.target.matches('input[type=search], input[type=text], textarea, select');
    if (e.key === '/' && !enCampo) {
        e.preventDefault();
        $('search').focus();
        $('search').select();
    } else if (e.key === 'Escape' && e.target === $('search')) {
        $('search').value = '';
        filter();
    } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && (!enCampo || e.target === $('search'))) {
        e.preventDefault();
        mover(e.key === 'ArrowDown' ? 1 : -1);
    } else if ((e.key === 'Home' || e.key === 'End') && !enCampo) {
        e.preventDefault();
        mover(e.key === 'End' ? Infinity : -Infinity);
    }
});

function abrirDesdeHash(hash = location.hash) {
    const item = porCarpeta.get(decodeURIComponent(hash.slice(1)));
    if (!item) return false;
    if (!rows.includes(item)) limpiar();
    chooseExample(item, { desplazar: true });
    return true;
}
window.addEventListener('hashchange', () => abrirDesdeHash());

// ------------------------------------------------------------ copiar

async function copy(text) {
    try {
        await navigator.clipboard.writeText(text);
        $('status').textContent = 'Copiado. Pégalo en tu archivo con Ctrl+V.';
    } catch {
        const box = document.createElement('textarea');
        box.value = text;
        box.style.position = 'fixed';
        box.style.left = '-10000px';
        document.body.append(box);
        box.select();
        const ok = document.execCommand('copy');
        box.remove();
        $('status').textContent = ok ? 'Copiado. Pégalo con Ctrl+V.' : 'Selecciona el código visible y pulsa Ctrl+C.';
    }
}
$('copyhtml').onclick = () => selected && copy(selected.html);
$('copycss').onclick = () => selected && copy(selected.css);
$('copybody').onclick = () => selected && copy(selected.body);

// Se lee el #Carpeta antes de filtrar, porque filtrar selecciona el primer ejemplo y cambia el hash.
const hashInicial = location.hash;
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
filter();
abrirDesdeHash(hashInicial);
// Al terminar de cargar, vuelve a colocar la lista en el ejemplo elegido.
// Al recargar, algunos navegadores restauran después la posición antigua de la lista: se repite al poco.
function recolocar() {
    const b = document.querySelector('.result.selected');
    if (b) verEnLista(b);
}
window.addEventListener('load', () => {
    recolocar();
    setTimeout(recolocar, 150);
});

$('back-results').onclick = () => {const button = document.querySelector('.result.selected');button?.focus();button?.scrollIntoView({block:'center'});};
$('evaluate').onclick = () => {
    if (!selected?.xml) return;
    try {
        const doc = new DOMParser().parseFromString(selected.xml,'application/xml');
        const result = doc.evaluate($('expression').value,doc,null,XPathResult.ANY_TYPE,null);
        let value;
        if (result.resultType === XPathResult.STRING_TYPE) value = result.stringValue;
        else if (result.resultType === XPathResult.NUMBER_TYPE) value = result.numberValue;
        else if (result.resultType === XPathResult.BOOLEAN_TYPE) value = result.booleanValue;
        else {const nodes=[]; for (let node=result.iterateNext(); node; node=result.iterateNext()) nodes.push(node.textContent); value=nodes.join('\n') || 'Sin coincidencias';}
        $('evaluated').textContent = String(value);
    } catch { $('evaluated').textContent = 'Consulta XPath no válida. Revisa la expresión.'; }
};