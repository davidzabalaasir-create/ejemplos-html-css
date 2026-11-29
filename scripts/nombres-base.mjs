// Nombres visibles de los 400 ejemplos antiguos: tildes y formato «Prefijo · resto».
// Solo cambia el nombre que muestran el buscador y el índice; las carpetas y sus
// archivos (index.html, LEEME.txt…) se quedan como estaban.

// Palabras escritas sin tilde o sin ñ en los nombres originales.
const TILDES = {
    alineacion: 'alineación', almacen: 'almacén', articulo: 'artículo', asociacion: 'asociación',
    automatico: 'automático', bibliografia: 'bibliografía', boton: 'botón', cafeteria: 'cafetería',
    catalogo: 'catálogo', categorias: 'categorías', circulo: 'círculo', clasificacion: 'clasificación',
    coleccion: 'colección', construccion: 'construcción', curriculum: 'currículum', descripcion: 'descripción',
    direccion: 'dirección', estadisticas: 'estadísticas', exposicion: 'exposición', fotografia: 'fotografía',
    fotografo: 'fotógrafo', galeria: 'galería', imagenes: 'imágenes', libreria: 'librería', linea: 'línea',
    mas: 'más', maxima: 'máxima', maximo: 'máximo', mayusculas: 'mayúsculas', menu: 'menú', minima: 'mínima',
    minimo: 'mínimo', minusculas: 'minúsculas', navegacion: 'navegación', nutricion: 'nutrición',
    opcion: 'opción', pagina: 'página', paginas: 'páginas', parrafos: 'párrafos', pildora: 'píldora',
    pildoras: 'píldoras', portatiles: 'portátiles', posicion: 'posición', presentacion: 'presentación',
    raton: 'ratón', sangria: 'sangría', seccion: 'sección', seleccion: 'selección', separacion: 'separación',
    submenu: 'submenú', tamano: 'tamaño', titulo: 'título', titulos: 'títulos', ultimo: 'último', vinetas: 'viñetas',
};

// Pares de palabras que en CSS se escriben con guion.
const TERMINOS_CSS = [
    [/\bborder box\b/gi, 'border-box'],
    [/\bcontent box\b/gi, 'content-box'],
    [/\binline block\b/gi, 'inline-block'],
    [/\bz index\b/gi, 'z-index'],
];

// Primera palabra que pasa a ser el prefijo «Prefijo · resto».
const PREFIJOS = {
    caja: 'Caja', flex: 'Flex', menu: 'Menú', posicion: 'Posición', position: 'Posición',
    texto: 'Texto', tabla: 'Tabla', imagen: 'Imagen', fondo: 'Fondo', hover: 'Hover',
    selector: 'Selector', pagina: 'Página', display: 'Display', overflow: 'Overflow',
    formulario: 'Formulario', listas: 'Listas', enlaces: 'Enlaces', capas: 'Capas', galeria: 'Galería',
};

// Casos en los que el prefijo no tiene sentido o el nombre se lee mejor escrito a mano.
const EXCEPCIONES = {
    'Imagen con pie': 'Imagen con pie de foto',
    'Texto negrita cursiva': 'Texto en negrita y cursiva',
    'Titulos y parrafos': 'Títulos y párrafos',
    'Plantilla HTML': 'Plantilla HTML básica',
    'Boton enlace': 'Botón con enlace',
    'Pie fijo': 'Pie de página fijo',
    'Herencia y prioridad': 'Herencia y prioridad',
};

const SIGLAS = /^(HTML|CSS|ID|DIV|SPAN|RGB)$/;

function conservarMayuscula(original, nueva) {
    return original[0] === original[0].toUpperCase() ? nueva[0].toUpperCase() + nueva.slice(1) : nueva;
}

function corregirPalabras(texto) {
    return texto.replace(/[A-Za-zñÑ]+/g, (w) => {
        const t = TILDES[w.toLowerCase()];
        return t ? conservarMayuscula(w, t) : w;
    });
}

export function renombrar(nombre) {
    if (EXCEPCIONES[nombre]) return EXCEPCIONES[nombre];
    let palabras = nombre.trim().split(/\s+/);
    const prefijo = PREFIJOS[palabras[0].toLowerCase()];
    let resultado;
    if (prefijo && palabras.length > 1) {
        let resto = corregirPalabras(palabras.slice(1).join(' '));
        if (!SIGLAS.test(resto.split(' ')[0])) resto = resto[0].toLowerCase() + resto.slice(1);
        resultado = prefijo + ' · ' + resto;
    } else {
        resultado = corregirPalabras(nombre);
    }
    for (const [re, t] of TERMINOS_CSS) resultado = resultado.replace(re, t);
    return resultado;
}
