# Chuletas Lenguaje de marcas

Colección de 1000 ejemplos pequeños de HTML y CSS, en español, para buscar, copiar y adaptar. Funciona sin Internet: abre `ABRIR_BUSCADOR.html` en el navegador.

**🌐 Web:** https://davidzabalaasir-create.github.io/ejemplos-html-css/

![Buscador con la lista de ejemplos y el resultado de uno de ellos](.github/captura.webp)

- 400 ejemplos anteriores: páginas completas, cajas, posición, Flexbox, tablas, texto, imágenes y hover.
- 600 ejemplos nuevos sobre los temas de clase:

| Tema | Ejemplos |
| --- | ---: |
| Formularios | 110 |
| Menús desplegables | 70 |
| Transiciones | 110 |
| Animaciones | 90 |
| Responsive | 100 |
| Flexbox avanzado y CSS Grid | 120 |

## Cómo se usa

1. Abre `ABRIR_BUSCADOR.html` con Chrome, Edge o Firefox.
2. Busca una palabra (por ejemplo `grid`, `desplegable`, `transition`) o elige un tema.
3. Mira el resultado y copia el HTML, solo el body o el CSS.

Los ejemplos están ordenados como una **ruta de aprendizaje**: HTML básico → Selectores → Texto → Cajas → Display → Desbordamiento → Imágenes → Posición → Menús → Tablas → Formularios → Flexbox → Flexbox avanzado y Grid → Responsive → Hover → Menús desplegables → Transiciones → Animaciones → Páginas completas. El orden está en `scripts/temas-orden.mjs`.

En el buscador:
- la lista se agrupa por tema; se puede filtrar «Solo los nuevos» o «Solo con :hover»;
- cada ejemplo tiene un enlace directo: `ABRIR_BUSCADOR.html#Grid_calendario_mensual`;
- teclado: `/` busca, `↑` `↓` recorren la lista, `Inicio` y `Fin` van al primero y al último, `Esc` borra la búsqueda;
- los botones «Anterior» y «Siguiente» recorren los resultados.

En los ejemplos de responsive, abre el ejemplo en su propia pestaña y cambia el ancho de la ventana. Algunos traen un recuadro que se puede estirar desde la esquina para probar las container queries.

## Estructura

```
ABRIR_BUSCADOR.html   buscador (usa catalogo.js, buscador.js y buscador.css)
catalogo.js           const CATALOG = [{ folder, name, category, tip, html, css, body, image, hover, search, nuevo, orden }, ...]
                      (ya ordenado por la ruta; orden va de 1 a 1000; nuevo es true en los 600 nuevos)
INDICE.txt            listado numerado de los 1000 ejemplos, con un bloque por tema
LEEME.txt             instrucciones y recuento por tema
Ejemplos/<Carpeta>/
    index.html        el ejemplo (enlaza estilo.css; la explicación va en un comentario)
    estilo.css        estilos del ejemplo
    codigo.html       HTML y CSS juntos para leerlos
    LEEME.txt         nombre, «Tema: …» y explicación
    imagen.svg        solo si el ejemplo usa una imagen
scripts/
    generar-ejemplos.mjs   genera los 600 ejemplos nuevos y regenera catalogo.js, INDICE.txt y LEEME.txt
    temas/*.mjs            plantillas de cada tema
    temas-orden.mjs        orden de los temas en la ruta de aprendizaje
    nombres-base.mjs       nombres visibles de los 400 antiguos (tildes y formato «Prefijo · resto»)
    base-400.json          fichas de los 400 ejemplos originales (no se regeneran)
    generados.json         carpetas creadas por el generador
    validar-ejemplos.mjs   comprobaciones de la colección
```

Los ejemplos no llevan `<script>`, ni recursos de Internet, ni imágenes en base64. Los menús desplegables funcionan con `:hover`, `:focus-within`, `<details>` o una casilla oculta. Todas las animaciones incluyen `@media (prefers-reduced-motion: reduce)`.

## Mantenimiento

Requiere Node 18 o superior; no hay dependencias.

```
node scripts/generar-ejemplos.mjs
node scripts/validar-ejemplos.mjs
```

`node scripts/generar-ejemplos.mjs --revisar-nombres` muestra cómo quedan los nombres de los 400 antiguos sin escribir nada. Esos nombres solo cambian en el catálogo y en el índice; las carpetas y sus archivos siguen como estaban.

El generador solo borra y reescribe las carpetas que aparecen en `scripts/generados.json`; los 400 ejemplos originales no se tocan. Para cambiar o añadir un ejemplo nuevo, edita el archivo de su tema en `scripts/temas/`, ejecuta el generador y después el validador. El generador se detiene sin escribir nada si los recuentos por tema no cuadran.

El validador comprueba que hay 1000 carpetas únicas con sus cuatro archivos, que `index.html` enlaza `estilo.css`, que no hay `<script>`, que cada imagen referenciada existe, que no hay recursos externos, que `catalogo.js` coincide con las carpetas y que sigue el orden de la ruta (con `orden` de 1 a 1000 y 600 entradas marcadas como `nuevo`).

## Licencia

© 2026 David Zabala. Publicado bajo licencia [MIT](LICENSE).
