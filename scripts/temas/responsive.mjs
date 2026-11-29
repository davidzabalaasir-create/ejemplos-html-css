// Diseño responsive: 100 ejemplos.
export default function responsive({ add }) {
    const category = 'Responsive';
    const base = 'body{background:#f8fafc;color:#1e293b}.nota{color:#64748b;font-size:14px;margin:0 0 14px}';
    const R = (name, tip, body, css) => add({ category, name: 'Responsive · ' + name, tip, body, css: base + css });
    const ancho = '<p class="nota">Abre el ejemplo y cambia el ancho de la ventana para ver el cambio.</p>\n';
    const arrastra = '<p class="nota">Arrastra la esquina inferior derecha del recuadro para cambiar su ancho.</p>\n';
    const ind = (s, n) => s.replace(/\n/g, '\n' + ' '.repeat(n));
    const tarjetas = (n = 4, cls = 'tarjeta') => Array.from({ length: n }, (_, i) => `<article class="${cls}">\n    <h2>Tarjeta ${i + 1}</h2>\n    <p>Texto breve de ejemplo.</p>\n</article>`).join('\n');
    const tarjetaCss = '.tarjeta{padding:16px;background:white;border:1px solid #cbd5e1;border-radius:12px}.tarjeta h2{margin:0 0 4px;font-size:18px}.tarjeta p{margin:0;color:#64748b}';
    const estado = (inicial) => `.estado{padding:18px;border-radius:12px;background:#fee2e2;color:#991b1b;font-weight:bold;text-align:center}.estado::after{content:"${inicial}"}`;

    // A. Media queries (16)
    const mq = (nombre, tip, cond, inicial, final, color = '#dcfce7;color:#166534') =>
        R(nombre, tip, ancho + '<div class="estado"></div>', estado(inicial) + `@media ${cond}{.estado{background:${color}}.estado::after{content:"${final}"}}`);
    mq('min-width 600px', '@media (min-width: 600px) aplica los estilos desde 600px de ancho en adelante.', '(min-width: 600px)', 'Menos de 600px', '600px o más');
    mq('min-width 768px', '768px es el ancho típico de una tableta en vertical; a partir de ahí cambia el estilo.', '(min-width: 768px)', 'Menos de 768px', 'Tableta o más (768px o más)');
    mq('min-width 1024px', '1024px suele marcar el paso a pantallas de ordenador.', '(min-width: 1024px)', 'Menos de 1024px', 'Ordenador (1024px o más)');
    mq('max-width 600px', '@media (max-width: 600px) aplica los estilos solo hasta 600px: es el enfoque «escritorio primero».', '(max-width: 600px)', 'Más de 600px', 'Hasta 600px', '#dbeafe;color:#1e40af');
    mq('entre dos anchos', 'Con and se combinan min-width y max-width para un tramo concreto: de 600px a 900px.', '(min-width: 600px) and (max-width: 900px)', 'Fuera del tramo', 'Entre 600px y 900px');
    mq('sintaxis de rango', '(width >= 700px) es la sintaxis moderna de rango, más fácil de leer que min-width.', '(width >= 700px)', 'Menos de 700px', '700px o más');
    mq('rango entre dos valores', '(500px <= width <= 900px) expresa un tramo en una sola condición.', '(500px <= width <= 900px)', 'Fuera de 500–900px', 'Entre 500px y 900px');
    mq('orientación horizontal', '(orientation: landscape) se cumple cuando la ventana es más ancha que alta.', '(orientation: landscape)', 'Vertical (más alta que ancha)', 'Horizontal (más ancha que alta)');
    mq('orientación vertical', '(orientation: portrait) se cumple cuando la ventana es más alta que ancha, como un móvil en la mano.', '(orientation: portrait)', 'Horizontal', 'Vertical', '#ede9fe;color:#5b21b6');
    mq('proporción de pantalla', '(min-aspect-ratio: 16/9) detecta ventanas muy panorámicas.', '(min-aspect-ratio: 16/9)', 'Menos panorámica que 16:9', 'Panorámica (16:9 o más)');
    mq('varias condiciones con coma', 'La coma funciona como «o»: basta con que se cumpla una de las condiciones.', '(max-width: 500px), (orientation: portrait)', 'Ninguna se cumple', 'Estrecha o vertical');
    mq('con not', 'not niega toda la condición: aquí se aplica cuando la ventana NO llega a 600px.', 'not all and (min-width: 600px)', '600px o más', 'Menos de 600px (not)', '#fef3c7;color:#92400e');
    R('modo oscuro del sistema', '@media (prefers-color-scheme: dark) aplica colores oscuros si el sistema está en modo oscuro.',
        '<p class="nota">Cambia tu sistema a modo oscuro para verlo.</p>\n<article class="tarjeta">\n    <h2>Modo claro u oscuro</h2>\n    <p>Los colores siguen la preferencia del sistema.</p>\n</article>',
        tarjetaCss + '.tarjeta{max-width:400px}@media (prefers-color-scheme: dark){body{background:#0f172a;color:#e2e8f0}.tarjeta{background:#1e293b;border-color:#334155}.tarjeta p{color:#94a3b8}}');
    R('menos movimiento', '@media (prefers-reduced-motion: reduce) detecta si la persona ha pedido menos animaciones en su sistema.',
        '<div class="caja">Si pides menos movimiento, dejo de moverme.</div>',
        '.caja{max-width:300px;padding:20px;background:#2563eb;color:white;border-radius:12px;animation:ir 2s ease-in-out infinite alternate}@keyframes ir{to{transform:translateX(60px)}}@media (prefers-reduced-motion: reduce){.caja{animation:none}}');
    R('pantalla táctil', '(pointer: coarse) detecta un puntero poco preciso, como un dedo; ahí los botones se hacen más grandes.',
        '<p class="nota">En un móvil o tableta los botones son más grandes.</p>\n<div class="botones">\n    <button type="button">Anterior</button>\n    <button type="button">Siguiente</button>\n</div>',
        '.botones{display:flex;gap:10px}button{padding:6px 12px;font:inherit;border:0;border-radius:6px;background:#2563eb;color:white}@media (pointer: coarse){button{padding:14px 24px;font-size:18px}}');
    R('estilos de impresión', '@media print cambia la página al imprimir: oculta el menú y quita los fondos. Pulsa Ctrl+P para verlo.',
        '<nav class="menu">Menú · Inicio · Cursos</nav>\n<article>\n    <h1>Apuntes de CSS</h1>\n    <p>Al imprimir desaparece el menú y el texto queda en negro sobre blanco.</p>\n    <p>Fuente: <a href="#">apuntes de clase</a></p>\n</article>',
        '.menu{padding:12px;background:#1e293b;color:white;border-radius:8px}article{margin-top:14px;padding:20px;background:#dbeafe;border-radius:12px}@media print{.menu{display:none}body,article{background:white;color:black}a::after{content:" (" attr(href) ")"}}');

    // B. Patrones móvil primero (10)
    R('móvil primero con flex', 'Sin media query las tarjetas van en columna; desde 600px pasan a dos y desde 900px a cuatro.',
        ancho + `<div class="fila">\n    ${ind(tarjetas(4), 4)}\n</div>`,
        tarjetaCss + '.fila{display:flex;flex-direction:column;gap:12px}@media (min-width:600px){.fila{flex-direction:row;flex-wrap:wrap}.tarjeta{flex:1 1 calc(50% - 12px)}}@media (min-width:900px){.tarjeta{flex-basis:0}}');
    R('escritorio primero', 'El mismo diseño escrito al revés: cuatro columnas por defecto y max-width para reducirlas en pantallas pequeñas.',
        ancho + `<div class="rejilla">\n    ${ind(tarjetas(4), 4)}\n</div>`,
        tarjetaCss + '.rejilla{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}@media (max-width:900px){.rejilla{grid-template-columns:repeat(2,1fr)}}@media (max-width:600px){.rejilla{grid-template-columns:1fr}}');
    R('columnas con grid', 'grid-template-columns cambia en cada punto de corte: 1, 2 y 3 columnas.',
        ancho + `<div class="rejilla">\n    ${ind(tarjetas(6), 4)}\n</div>`,
        tarjetaCss + '.rejilla{display:grid;gap:12px}@media (min-width:600px){.rejilla{grid-template-columns:1fr 1fr}}@media (min-width:900px){.rejilla{grid-template-columns:repeat(3,1fr)}}');
    R('menú en columna en el móvil', 'Los enlaces se apilan en pantallas pequeñas y se ponen en fila desde 600px.',
        ancho + '<nav class="menu">\n    <a href="#">Inicio</a>\n    <a href="#">Cursos</a>\n    <a href="#">Blog</a>\n    <a href="#">Contacto</a>\n</nav>',
        '.menu{display:flex;flex-direction:column;background:#1e293b;border-radius:10px;overflow:hidden}.menu a{padding:12px 16px;color:white;text-decoration:none;border-bottom:1px solid #334155}@media (min-width:600px){.menu{flex-direction:row}.menu a{border-bottom:0}}');
    R('ocultar en el móvil', 'display: none dentro de @media (max-width: 600px) esconde la barra lateral en pantallas pequeñas.',
        ancho + '<div class="pagina">\n    <main>Contenido principal</main>\n    <aside class="lateral">Barra lateral (se oculta en el móvil)</aside>\n</div>',
        '.pagina{display:flex;gap:12px}main,aside{padding:24px;border-radius:12px}main{flex:1;background:#dbeafe}aside{width:220px;background:#fde68a}@media (max-width:600px){.lateral{display:none}}');
    R('mostrar solo en el móvil', 'Un aviso visible solo en pantallas pequeñas: oculto por defecto y display: block por debajo de 600px.',
        ancho + '<p class="solo-movil">📱 Estás en una pantalla pequeña.</p>\n<p>Este párrafo se ve siempre.</p>',
        '.solo-movil{display:none;padding:12px;background:#dcfce7;border-radius:8px}@media (max-width:600px){.solo-movil{display:block}}');
    R('tamaño de letra por pantalla', 'El título crece en cada punto de corte cambiando font-size dentro de cada media query.',
        ancho + '<h1 class="titulo">Título que crece</h1>\n<p>El texto de este párrafo mantiene su tamaño.</p>',
        '.titulo{font-size:24px;margin:0}@media (min-width:600px){.titulo{font-size:36px}}@media (min-width:900px){.titulo{font-size:52px}}');
    R('espaciado por pantalla', 'Menos margen y relleno en el móvil para aprovechar el espacio; más en pantallas grandes.',
        ancho + '<section class="seccion">\n    <h2>Sección</h2>\n    <p>El relleno de esta caja aumenta con el ancho de la ventana.</p>\n</section>',
        '.seccion{padding:12px;background:white;border:1px solid #cbd5e1;border-radius:12px}@media (min-width:600px){.seccion{padding:32px}}@media (min-width:900px){.seccion{padding:56px}}');
    R('barra lateral debajo en el móvil', 'Con flex-direction: column la barra lateral pasa debajo del contenido; desde 700px vuelve al lado.',
        ancho + '<div class="pagina">\n    <main>Contenido principal</main>\n    <aside>Barra lateral</aside>\n</div>',
        '.pagina{display:flex;flex-direction:column;gap:12px}main,aside{padding:24px;border-radius:12px}main{background:#dbeafe;flex:1}aside{background:#fde68a}@media (min-width:700px){.pagina{flex-direction:row}aside{width:240px}}');
    R('orden distinto en el móvil', 'order cambia la posición visual: en el móvil el bloque de compra sube arriba del todo.',
        ancho + '<div class="ficha">\n    <section class="fotos">Fotos del producto</section>\n    <section class="texto">Descripción</section>\n    <section class="compra">Precio y botón de compra</section>\n</div>',
        '.ficha{display:flex;flex-direction:column;gap:10px}.ficha section{padding:20px;border-radius:10px;background:white;border:1px solid #cbd5e1}.ficha .compra{background:#dcfce7;order:-1}@media (min-width:700px){.ficha{flex-direction:row}.ficha section{flex:1}.ficha .compra{order:0}}');

    // C. Unidades (15)
    const unidad = (nombre, tip, cssCaja, texto, extra = '') => R('unidad ' + nombre, tip, (extra || ancho) + `<div class="medida">${texto}</div>`,
        `.medida{padding:14px;background:#2563eb;color:white;font-weight:bold;border-radius:10px;${cssCaja}}`);
    unidad('%', 'width: 50% ocupa la mitad del ancho de su contenedor, sea cual sea la pantalla.', 'width:50%', 'width: 50%');
    unidad('vw', '1vw es el 1 % del ancho de la ventana. Aquí la caja mide 60vw.', 'width:60vw', 'width: 60vw');
    unidad('vh', '1vh es el 1 % del alto de la ventana. Aquí la caja mide 40vh de alto.', 'height:40vh;display:grid;place-items:center', 'height: 40vh');
    unidad('dvh', 'dvh usa el alto visible real, que en el móvil cambia al aparecer o esconderse la barra del navegador.', 'min-height:50dvh;display:grid;place-items:center', 'min-height: 50dvh');
    unidad('svh y lvh', 'svh es el alto más pequeño de la ventana (con barras del navegador) y lvh el más grande (sin ellas).', 'height:30svh;max-height:30lvh;display:grid;place-items:center', 'height: 30svh');
    unidad('vmin', 'vmin toma el lado más corto de la ventana: un cuadrado de 40vmin siempre cabe.', 'width:40vmin;height:40vmin;display:grid;place-items:center', '40vmin');
    unidad('vmax', 'vmax toma el lado más largo de la ventana.', 'width:30vmax;max-width:100%;display:grid;place-items:center;aspect-ratio:2', '30vmax');
    R('unidad rem', '1rem es el tamaño de letra del elemento html (normalmente 16px). Cambiarlo allí escala toda la página.',
        '<p class="r1">1rem</p>\n<p class="r15">1.5rem</p>\n<p class="r2">2rem</p>',
        '.r1{font-size:1rem}.r15{font-size:1.5rem}.r2{font-size:2rem}p{margin:.5rem 0;padding:.5rem 1rem;background:#dbeafe;border-radius:.5rem;width:max-content}');
    R('unidad em', 'em depende del tamaño de letra del propio elemento: el padding en em crece junto con el texto del botón.',
        '<button class="boton pequeno" type="button">Pequeño</button>\n<button class="boton" type="button">Normal</button>\n<button class="boton grande" type="button">Grande</button>',
        '.boton{font-size:16px;padding:.6em 1.2em;border:0;border-radius:.4em;background:#2563eb;color:white}.pequeno{font-size:12px}.grande{font-size:24px}');
    R('unidad ch', 'max-width: 60ch limita la línea a unos 60 caracteres, una longitud cómoda para leer.',
        '<p class="texto">Las líneas demasiado largas cansan la vista porque cuesta encontrar el principio de la siguiente. Con max-width en unidades ch el párrafo nunca pasa de unos sesenta caracteres por línea, aunque la ventana sea muy ancha.</p>',
        '.texto{max-width:60ch;padding:16px;background:white;border-left:4px solid #2563eb}');
    R('clamp para el texto', 'font-size: clamp(1.5rem, 5vw, 3rem): crece con la ventana, pero nunca baja de 1.5rem ni pasa de 3rem.',
        ancho + '<h1 class="fluido">Título fluido</h1>',
        '.fluido{font-size:clamp(1.5rem,5vw,3rem);margin:0}');
    R('clamp para el espacio', 'padding: clamp(12px, 4vw, 48px) da un relleno que se adapta sin media queries.',
        ancho + '<section class="seccion">Relleno fluido entre 12px y 48px</section>',
        '.seccion{padding:clamp(12px,4vw,48px);background:#fde68a;border-radius:12px}');
    R('función min', 'width: min(100%, 500px) usa el valor más pequeño: 500px en pantallas grandes y el 100 % en las pequeñas.',
        ancho + '<div class="caja">width: min(100%, 500px)</div>',
        '.caja{width:min(100%,500px);padding:20px;background:#dbeafe;border-radius:12px}');
    R('función max', 'font-size: max(16px, 2vw) usa el valor más grande: nunca baja de 16px.',
        ancho + '<p class="texto">Este texto nunca será menor de 16px.</p>',
        '.texto{font-size:max(16px,2vw)}');
    R('función calc', 'calc() mezcla unidades: el contenido ocupa todo el ancho menos los 260px de la barra lateral.',
        '<div class="pagina">\n    <aside>260px</aside>\n    <main>calc(100% - 260px)</main>\n</div>',
        '.pagina{display:flex}aside{width:260px;padding:20px;background:#fde68a}main{width:calc(100% - 260px);padding:20px;background:#dbeafe}');

    // D. Imágenes (13)
    const foto = (cls, alt = 'Paisaje de montañas') => `<img class="${cls}" src="imagen.svg" alt="${alt}">`;
    R('imagen fluida', 'max-width: 100% y height: auto evitan que la imagen se salga de su caja en pantallas pequeñas.',
        ancho + '<div class="columna">\n    ' + foto('fluida') + '\n</div>',
        '.columna{max-width:500px;padding:10px;background:white;border:1px solid #cbd5e1}.fluida{max-width:100%;height:auto;display:block}');
    for (const [v, exp] of [['cover', 'La imagen cubre toda la caja y se recorta lo que sobra, sin deformarse.'], ['contain', 'La imagen se ve entera dentro de la caja; puede quedar espacio vacío.'], ['fill', 'La imagen se estira hasta llenar la caja y se deforma.'], ['none', 'La imagen mantiene su tamaño original y se recorta.'], ['scale-down', 'Elige entre none y contain el que deje la imagen más pequeña.']]) {
        R('object-fit ' + v, 'object-fit: ' + v + '. ' + exp,
            '<div class="marcos">\n    <figure>' + foto('alta') + '<figcaption>Caja alta</figcaption></figure>\n    <figure>' + foto('ancha') + '<figcaption>Caja ancha</figcaption></figure>\n</div>',
            `.marcos{display:flex;gap:20px;flex-wrap:wrap}figure{margin:0}figcaption{font-size:13px;color:#64748b}img{display:block;background:#e2e8f0;border:1px solid #94a3b8;object-fit:${v}}.alta{width:160px;height:220px}.ancha{width:300px;height:120px}`);
    }
    R('object-position', 'object-position elige qué parte de la imagen se ve cuando object-fit: cover la recorta.',
        '<div class="marcos">\n    ' + foto('izquierda') + '\n    ' + foto('centro') + '\n    ' + foto('derecha') + '\n</div>',
        '.marcos{display:flex;gap:12px}img{width:100px;height:150px;object-fit:cover;border-radius:10px}.izquierda{object-position:left}.centro{object-position:center}.derecha{object-position:right}');
    for (const [v, exp] of [['16 / 9', 'Proporción panorámica, la de los vídeos.'], ['1 / 1', 'Un cuadrado perfecto, típico en galerías y avatares.'], ['4 / 3', 'La proporción clásica de las fotos.']]) {
        R('aspect-ratio ' + v.replace(/ /g, ''), 'aspect-ratio: ' + v + '. ' + exp + ' La altura se calcula sola a partir del ancho.',
            ancho + '<div class="contenedor">\n    ' + foto('proporcion') + '\n</div>',
            `.contenedor{width:min(100%,420px)}.proporcion{width:100%;aspect-ratio:${v};object-fit:cover;display:block;border-radius:12px}`);
    }
    R('fondo con background-size cover', 'background-size: cover hace que la imagen de fondo cubra la cabecera a cualquier ancho.',
        ancho + '<header class="portada">\n    <h1>Escapada a la montaña</h1>\n</header>',
        '.portada{min-height:220px;display:grid;place-items:center;background:url(imagen.svg) center / cover;border-radius:14px}.portada h1{margin:0;padding:8px 16px;background:rgba(255,255,255,.85);border-radius:8px}');
    R('fondo con background-size contain', 'background-size: contain muestra la imagen de fondo entera; puede sobrar espacio a los lados.',
        '<div class="fondo"></div>',
        '.fondo{height:220px;background:#e2e8f0 url(imagen.svg) center / contain no-repeat;border-radius:14px}');
    R('figura con pie fluido', 'figure y figcaption con max-width: 100%; en pantallas anchas la imagen va a un lado y el pie al otro.',
        ancho + '<figure class="figura">\n    ' + foto('img') + '\n    <figcaption>Vista de la sierra desde el refugio. La foto se coloca al lado del texto en pantallas anchas.</figcaption>\n</figure>',
        '.figura{margin:0;display:grid;gap:12px;padding:12px;background:white;border-radius:14px}.img{width:100%;display:block;border-radius:10px}@media (min-width:700px){.figura{grid-template-columns:1fr 1fr;align-items:center}}');

    // E. Grid responsive (7)
    R('grid con auto-fit y minmax', 'repeat(auto-fit, minmax(180px, 1fr)) crea tantas columnas como quepan sin media queries.',
        ancho + `<div class="rejilla">\n    ${ind(tarjetas(6), 4)}\n</div>`,
        tarjetaCss + '.rejilla{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px}');
    R('grid con auto-fill y minmax', 'auto-fill crea columnas vacías si sobra sitio; las tarjetas no se estiran tanto como con auto-fit.',
        ancho + `<div class="rejilla">\n    ${ind(tarjetas(2), 4)}\n</div>`,
        tarjetaCss + '.rejilla{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px;background:repeating-linear-gradient(90deg,#f1f5f9 0 10px,transparent 10px 20px);padding:8px;border-radius:12px}');
    R('auto-fit frente a auto-fill', 'Con pocos elementos, auto-fit estira las columnas para llenar la fila y auto-fill deja huecos.',
        ancho + `<h3>auto-fit</h3>\n<div class="rejilla fit">\n    ${ind(tarjetas(2), 4)}\n</div>\n<h3>auto-fill</h3>\n<div class="rejilla fill">\n    ${ind(tarjetas(2), 4)}\n</div>`,
        tarjetaCss + 'h3{margin:12px 0 6px}.rejilla{display:grid;gap:12px;padding:8px;border:2px dashed #cbd5e1;border-radius:12px}.fit{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}.fill{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}');
    R('grid areas que cambian', 'grid-template-areas redistribuye cabecera, menú, contenido y pie según el ancho de pantalla.',
        ancho + '<div class="pagina">\n    <header>Cabecera</header>\n    <nav>Menú</nav>\n    <main>Contenido</main>\n    <footer>Pie</footer>\n</div>',
        '.pagina{display:grid;gap:10px;grid-template-areas:"cabecera" "menu" "contenido" "pie"}.pagina > *{padding:20px;border-radius:10px;background:white;border:1px solid #cbd5e1}.pagina header{grid-area:cabecera;background:#dbeafe}.pagina nav{grid-area:menu;background:#fde68a}.pagina main{grid-area:contenido;min-height:120px}.pagina footer{grid-area:pie;background:#e2e8f0}@media (min-width:700px){.pagina{grid-template-columns:200px 1fr;grid-template-areas:"cabecera cabecera" "menu contenido" "pie pie"}}');
    R('minmax sin desbordar', 'minmax(min(100%, 260px), 1fr) evita que una columna de 260px se salga en pantallas más estrechas que eso.',
        ancho + `<div class="rejilla">\n    ${ind(tarjetas(3), 4)}\n</div>`,
        tarjetaCss + '.rejilla{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px}');
    R('galería que se adapta', 'Las fotos se reparten con auto-fill y aspect-ratio 1, así siempre son cuadradas.',
        ancho + '<div class="galeria">\n    ' + Array.from({ length: 8 }, (_, i) => foto('', 'Foto ' + (i + 1)).replace(' class=""', '')).join('\n    ') + '\n</div>',
        '.galeria{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px}.galeria img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px;display:block}');
    R('rejilla de 12 columnas', 'Una rejilla de 12 columnas; cada bloque cambia cuántas ocupa (span) en cada punto de corte.',
        ancho + '<div class="doce">\n    <div class="a">A</div>\n    <div class="b">B</div>\n    <div class="c">C</div>\n</div>',
        '.doce{display:grid;grid-template-columns:repeat(12,1fr);gap:10px}.doce div{grid-column:span 12;padding:20px;border-radius:10px;background:#c7d2fe;font-weight:bold;text-align:center}@media (min-width:600px){.a{grid-column:span 12}.b,.c{grid-column:span 6}}@media (min-width:900px){.a{grid-column:span 6}.b,.c{grid-column:span 3}}');

    // F. Flex responsive (5)
    R('tarjetas con flex-wrap', 'flex-wrap: wrap y flex: 1 1 200px hacen que las tarjetas bajen de línea cuando no caben.',
        ancho + `<div class="fila">\n    ${ind(tarjetas(5), 4)}\n</div>`,
        tarjetaCss + '.fila{display:flex;flex-wrap:wrap;gap:12px}.tarjeta{flex:1 1 200px}');
    R('flex-basis con mínimo', 'flex: 1 1 250px con min-width: 0 reparte el ancho y deja que el texto largo se ajuste.',
        ancho + '<div class="fila">\n    <div class="bloque">Un texto largo que debe partirse en varias líneas sin desbordar.</div>\n    <div class="bloque">Otro bloque.</div>\n</div>',
        '.fila{display:flex;flex-wrap:wrap;gap:12px}.bloque{flex:1 1 250px;min-width:0;padding:20px;background:#dbeafe;border-radius:10px}');
    R('dirección según la pantalla', 'flex-direction: column en el móvil y row desde 600px: la misma caja de icono y texto cambia de forma.',
        ancho + '<div class="media">\n    <div class="icono" aria-hidden="true">★</div>\n    <div>\n        <h2>Destacado</h2>\n        <p>El icono va encima en el móvil y a la izquierda en pantallas anchas.</p>\n    </div>\n</div>',
        '.media{display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px;padding:20px;background:white;border-radius:14px}.media h2{margin:0}.icono{flex:0 0 auto;width:64px;height:64px;display:grid;place-items:center;font-size:30px;background:#fde68a;border-radius:50%}@media (min-width:600px){.media{flex-direction:row;text-align:left}}');
    R('barra de herramientas que se envuelve', 'Botones con flex-wrap; el grupo de la derecha se separa con margin-left: auto y baja de línea si no cabe.',
        ancho + '<div class="herramientas">\n    <button type="button">Negrita</button>\n    <button type="button">Cursiva</button>\n    <button type="button">Lista</button>\n    <button type="button">Enlace</button>\n    <span class="derecha">\n        <button type="button">Deshacer</button>\n        <button type="button">Guardar</button>\n    </span>\n</div>',
        '.herramientas{display:flex;flex-wrap:wrap;gap:8px;padding:10px;background:white;border:1px solid #cbd5e1;border-radius:10px}button{padding:8px 12px;font:inherit;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc}.derecha{margin-left:auto;display:flex;gap:8px}');
    R('botones a todo el ancho en el móvil', 'En pantallas pequeñas cada botón ocupa toda la fila (flex: 1 1 100%); en grandes van juntos a la derecha.',
        ancho + '<div class="acciones">\n    <button class="sec" type="button">Cancelar</button>\n    <button class="pri" type="button">Aceptar</button>\n</div>',
        '.acciones{display:flex;flex-wrap:wrap;gap:10px}.acciones button{flex:1 1 100%;padding:12px 20px;font:inherit;border-radius:8px;border:0}.pri{background:#2563eb;color:white}.sec{background:#e2e8f0}@media (min-width:600px){.acciones{justify-content:flex-end}.acciones button{flex:0 0 auto}}');

    // G. Container queries (7)
    const resiz = '.redimensionable{resize:horizontal;overflow:auto;width:520px;min-width:200px;max-width:100%;padding:10px;border:2px dashed #94a3b8;border-radius:12px}';
    R('container query básica', 'container-type: inline-size convierte el recuadro en contenedor; @container (min-width: 400px) reacciona a su ancho, no al de la ventana.',
        arrastra + '<div class="redimensionable">\n    <div class="tarjeta-cont">\n        <div class="estado"></div>\n    </div>\n</div>',
        resiz + '.tarjeta-cont{container-type:inline-size}' + estado('Contenedor estrecho') + '@container (min-width: 400px){.estado{background:#dcfce7;color:#166534}.estado::after{content:"Contenedor de 400px o más"}}');
    R('tarjeta horizontal o vertical', 'La misma tarjeta pone la imagen encima si su contenedor es estrecho y al lado si es ancho.',
        arrastra + '<div class="redimensionable">\n    <div class="envoltorio">\n        <article class="ficha">\n            ' + foto('') .replace(' class=""', '') + '\n            <div>\n                <h2>Ruta del río</h2>\n                <p>Paseo de 8 km junto al agua, apto para familias.</p>\n            </div>\n        </article>\n    </div>\n</div>',
        resiz + '.envoltorio{container-type:inline-size}.ficha{display:grid;gap:12px;background:white;border-radius:12px;padding:12px}.ficha img{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:8px}.ficha h2{margin:0}@container (min-width: 420px){.ficha{grid-template-columns:160px 1fr;align-items:center}.ficha img{aspect-ratio:1}}');
    R('contenedor con nombre', 'container-name (o la forma container: lateral / inline-size) permite elegir a qué contenedor responde cada regla.',
        arrastra + '<div class="redimensionable">\n    <aside class="lateral">\n        <div class="estado"></div>\n    </aside>\n</div>',
        resiz + '.lateral{container:lateral / inline-size}' + estado('lateral: estrecho') + '@container lateral (min-width: 350px){.estado{background:#dbeafe;color:#1e40af}.estado::after{content:"lateral: 350px o más"}}');
    R('unidades cqi', '1cqi es el 1 % del ancho del contenedor. El título usa clamp con cqi y crece al ensanchar el recuadro.',
        arrastra + '<div class="redimensionable">\n    <div class="caja">\n        <h2>Título del contenedor</h2>\n    </div>\n</div>',
        resiz + '.caja{container-type:inline-size}.caja h2{margin:0;font-size:clamp(16px,8cqi,48px)}');
    R('container query con varias reglas', 'Dentro de un mismo @container se cambian varias cosas: columnas, tamaño del precio y botón.',
        arrastra + '<div class="redimensionable">\n    <div class="envoltorio">\n        <div class="producto">\n            <h3>Cuaderno A5</h3>\n            <p class="precio">4,50 €</p>\n            <a class="boton" href="#">Añadir</a>\n        </div>\n    </div>\n</div>',
        resiz + '.envoltorio{container-type:inline-size}.producto{display:grid;gap:8px;padding:14px;background:white;border-radius:12px}.producto h3,.precio{margin:0}.precio{font-weight:bold;color:#16a34a}.boton{padding:8px;text-align:center;background:#2563eb;color:white;border-radius:8px;text-decoration:none}@container (min-width: 380px){.producto{grid-template-columns:1fr auto auto;align-items:center;gap:16px}.precio{font-size:22px}.boton{padding:10px 18px}}');
    R('container query frente a media query', 'Dos tarjetas iguales en columnas de distinto ancho: la container query las adapta a cada columna.',
        '<div class="dos">\n    <div class="col estrecha"><div class="envoltorio"><div class="estado"></div></div></div>\n    <div class="col"><div class="envoltorio"><div class="estado"></div></div></div>\n</div>',
        '.dos{display:flex;gap:12px}.col{flex:2}.estrecha{flex:1}.envoltorio{container-type:inline-size}' + estado('Columna estrecha') + '@container (min-width: 300px){.estado{background:#dcfce7;color:#166534}.estado::after{content:"Columna ancha"}}');
    R('lista que cambia a rejilla', 'En un contenedor estrecho los elementos van en lista; en uno ancho, en una rejilla de tres columnas.',
        arrastra + '<div class="redimensionable">\n    <div class="envoltorio">\n        <ul class="lista">\n            <li>HTML</li>\n            <li>CSS</li>\n            <li>Grid</li>\n            <li>Flexbox</li>\n            <li>Animaciones</li>\n            <li>Formularios</li>\n        </ul>\n    </div>\n</div>',
        resiz + '.envoltorio{container-type:inline-size}.lista{list-style:none;margin:0;padding:0;display:grid;gap:6px}.lista li{padding:10px;background:#e0e7ff;border-radius:6px}@container (min-width: 420px){.lista{grid-template-columns:repeat(3,1fr)}}');

    // H. Tipografía y texto (7)
    R('título fluido con clamp', 'font-size: clamp(2rem, 1rem + 4vw, 4rem) mezcla rem y vw para crecer suavemente con la ventana.',
        ancho + '<h1 class="titulo">Diseño que se adapta</h1>\n<p class="sub">Subtítulo con clamp(1rem, 0.9rem + 0.5vw, 1.25rem).</p>',
        '.titulo{font-size:clamp(2rem,1rem + 4vw,4rem);line-height:1.1;margin:0 0 10px}.sub{font-size:clamp(1rem,.9rem + .5vw,1.25rem);color:#475569}');
    R('longitud de línea cómoda', 'Un artículo centrado con max-width: 65ch y margin: auto se lee bien en cualquier pantalla.',
        '<article class="articulo">\n    <h1>Cómo leer mejor</h1>\n    <p>Las líneas de entre 45 y 75 caracteres son las más cómodas. En pantallas pequeñas el texto ocupa todo el ancho; en las grandes se queda en el centro con un ancho máximo para no cansar la vista.</p>\n</article>',
        '.articulo{max-width:65ch;margin:0 auto;padding:20px;background:white;border-radius:12px}.articulo h1{margin-top:0}');
    R('text-wrap balance', 'text-wrap: balance reparte el texto de los títulos en líneas de longitud parecida.',
        ancho + '<h2 class="normal">Un título bastante largo que se parte en dos líneas desiguales</h2>\n<h2 class="balance">Un título bastante largo que se parte en dos líneas desiguales</h2>',
        'h2{max-width:520px;padding:10px;background:white;border-radius:8px}.normal{border-left:4px solid #94a3b8}.balance{text-wrap:balance;border-left:4px solid #16a34a}');
    R('text-wrap pretty', 'text-wrap: pretty evita que la última línea de un párrafo quede con una sola palabra.',
        '<p class="normal">Este párrafo de ejemplo tiene una longitud pensada para que la última línea pueda quedar con una palabra.</p>\n<p class="bonito">Este párrafo de ejemplo tiene una longitud pensada para que la última línea pueda quedar con una palabra.</p>',
        'p{max-width:330px;padding:10px;background:white;border-radius:8px}.normal{border-left:4px solid #94a3b8}.bonito{text-wrap:pretty;border-left:4px solid #16a34a}');
    R('palabras largas que no desbordan', 'overflow-wrap: anywhere parte direcciones o palabras muy largas para que no se salgan en el móvil.',
        '<div class="caja mal">https://www.ejemplo.com/una-direccion-muy-larga-sin-espacios-que-no-cabe</div>\n<div class="caja bien">https://www.ejemplo.com/una-direccion-muy-larga-sin-espacios-que-no-cabe</div>',
        '.caja{width:220px;padding:10px;margin-bottom:10px;background:white;border:2px solid #94a3b8;border-radius:8px}.mal{border-color:#dc2626}.bien{overflow-wrap:anywhere;border-color:#16a34a}');
    R('guiones automáticos', 'hyphens: auto con lang="es" parte las palabras con guion al final de línea en columnas estrechas.',
        '<p class="columna" lang="es">La responsabilidad de la maquetación adaptable consiste en garantizar una experiencia comprensible independientemente del dispositivo.</p>',
        '.columna{width:180px;padding:12px;background:white;border-radius:8px;text-align:justify;hyphens:auto}');
    R('tamaño base en html', 'Cambiando el font-size de html en una media query, todo lo medido en rem crece a la vez.',
        ancho + '<h1>Título en rem</h1>\n<p>Párrafo en rem. Desde 900px todo es un poco más grande.</p>\n<button type="button">Botón en rem</button>',
        'html{font-size:15px}@media (min-width:900px){html{font-size:18px}}h1{font-size:2rem}p{font-size:1rem}button{font-size:1rem;padding:.6rem 1.2rem;border:0;border-radius:.4rem;background:#2563eb;color:white}');

    // I. Tablas (3)
    const tabla = '<table>\n    <thead>\n        <tr><th>Curso</th><th>Horas</th><th>Nivel</th><th>Precio</th></tr>\n    </thead>\n    <tbody>\n        <tr><td data-titulo="Curso">HTML</td><td data-titulo="Horas">20</td><td data-titulo="Nivel">Inicial</td><td data-titulo="Precio">60 €</td></tr>\n        <tr><td data-titulo="Curso">CSS</td><td data-titulo="Horas">30</td><td data-titulo="Nivel">Medio</td><td data-titulo="Precio">90 €</td></tr>\n        <tr><td data-titulo="Curso">Grid</td><td data-titulo="Horas">10</td><td data-titulo="Nivel">Avanzado</td><td data-titulo="Precio">40 €</td></tr>\n    </tbody>\n</table>';
    const tablaCss = 'table{border-collapse:collapse;width:100%;min-width:480px;background:white}th,td{padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:left}th{background:#1e293b;color:white}';
    R('tabla con scroll horizontal', 'Un contenedor con overflow-x: auto deja deslizar la tabla en el móvil en lugar de romper la página.',
        ancho + '<div class="desliza">\n    ' + ind(tabla, 4) + '\n</div>',
        tablaCss + '.desliza{overflow-x:auto;max-width:100%;border-radius:10px;border:1px solid #cbd5e1}');
    R('tabla que se convierte en tarjetas', 'En el móvil cada fila es una tarjeta; el título de cada dato se pinta con content: attr(data-titulo).',
        ancho + tabla,
        tablaCss + '@media (max-width:600px){table{min-width:0}thead{display:none}table,tbody,tr,td{display:block;width:100%}tr{margin-bottom:12px;border:1px solid #cbd5e1;border-radius:10px;overflow:hidden}td{display:flex;justify-content:space-between}td::before{content:attr(data-titulo);font-weight:bold;color:#475569}}');
    R('ocultar columnas en el móvil', 'Las columnas menos importantes se ocultan con :nth-child en pantallas pequeñas.',
        ancho + tabla,
        tablaCss + 'table{min-width:0}@media (max-width:600px){th:nth-child(3),td:nth-child(3),th:nth-child(2),td:nth-child(2){display:none}}');

    // J. Patrones de página (14)
    R('cabecera con menú que se apila', 'Logotipo y menú en fila en pantallas anchas; en el móvil el menú baja debajo del logotipo.',
        ancho + '<header class="cabecera">\n    <strong class="logo">Aula Norte</strong>\n    <nav>\n        <a href="#">Inicio</a>\n        <a href="#">Cursos</a>\n        <a href="#">Contacto</a>\n    </nav>\n</header>',
        '.cabecera{display:flex;flex-direction:column;gap:10px;padding:16px;background:#1e293b;color:white;border-radius:12px}.logo{font-size:20px}.cabecera nav{display:flex;flex-wrap:wrap;gap:16px}.cabecera a{color:#cbd5e1;text-decoration:none}@media (min-width:640px){.cabecera{flex-direction:row;justify-content:space-between;align-items:center}}');
    R('portada a pantalla completa', 'min-height: 100dvh hace que la portada ocupe exactamente la pantalla visible, también en el móvil.',
        '<header class="portada">\n    <h1>Bienvenida al curso</h1>\n    <p>Todo lo que necesitas para empezar.</p>\n    <a href="#contenido">Empezar ↓</a>\n</header>\n<main id="contenido"><p>Contenido.</p></main>',
        'body{margin:0}.portada{min-height:100dvh;display:grid;place-content:center;text-align:center;padding:20px;background:linear-gradient(135deg,#1e3a8a,#7c3aed);color:white}.portada h1{font-size:clamp(2rem,6vw,4rem);margin:0}.portada a{color:#fde68a}main{padding:20px}');
    R('página con barra lateral', 'Grid de una columna en el móvil y de 1fr y 280px desde 800px, con la barra lateral a la derecha.',
        ancho + '<div class="pagina">\n    <main><h2>Artículo</h2><p>Texto principal del artículo.</p></main>\n    <aside><h2>Relacionados</h2><p>Enlaces y avisos.</p></aside>\n</div>',
        '.pagina{display:grid;gap:16px}.pagina > *{padding:20px;background:white;border-radius:12px}.pagina h2{margin-top:0}@media (min-width:800px){.pagina{grid-template-columns:1fr 280px}}');
    R('diseño de tres columnas', 'Cabecera, menú, contenido, lateral y pie con grid-template-areas: una columna en el móvil y tres en escritorio.',
        ancho + '<div class="layout">\n    <header>Cabecera</header>\n    <nav>Menú</nav>\n    <main>Contenido</main>\n    <aside>Lateral</aside>\n    <footer>Pie</footer>\n</div>',
        '.layout{display:grid;gap:10px;grid-template-areas:"h" "n" "m" "a" "f"}.layout > *{padding:18px;border-radius:10px;background:white;border:1px solid #cbd5e1}header{grid-area:h}nav{grid-area:n}main{grid-area:m;min-height:140px}aside{grid-area:a}footer{grid-area:f}@media (min-width:900px){.layout{grid-template-columns:180px 1fr 200px;grid-template-areas:"h h h" "n m a" "f f f"}}');
    R('tabla de precios', 'Tres planes en columnas con auto-fit; en el móvil se apilan. El destacado tiene borde de color.',
        ancho + '<div class="precios">\n    <section class="plan"><h2>Básico</h2><p class="cifra">0 €</p><p>Acceso a apuntes</p></section>\n    <section class="plan destacado"><h2>Estudiante</h2><p class="cifra">5 €</p><p>Apuntes y ejercicios</p></section>\n    <section class="plan"><h2>Centro</h2><p class="cifra">30 €</p><p>Para toda la clase</p></section>\n</div>',
        '.precios{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}.plan{padding:20px;background:white;border:2px solid #e2e8f0;border-radius:14px;text-align:center}.plan h2{margin:0}.cifra{font-size:32px;font-weight:bold;margin:8px 0}.destacado{border-color:#2563eb;box-shadow:0 10px 24px rgba(37,99,235,.15)}');
    R('pie con columnas', 'El pie reparte sus bloques con auto-fit: cuatro columnas en pantallas anchas y menos en las estrechas.',
        ancho + '<footer class="pie">\n    <section><h3>Escuela</h3><p>Quiénes somos</p></section>\n    <section><h3>Cursos</h3><p>HTML · CSS</p></section>\n    <section><h3>Ayuda</h3><p>Preguntas</p></section>\n    <section><h3>Contacto</h3><p>Escríbenos</p></section>\n</footer>',
        '.pie{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:16px;padding:20px;background:#0f172a;color:#cbd5e1;border-radius:12px}.pie h3{margin:0 0 6px;color:white;font-size:16px}.pie p{margin:0}');
    R('navegación inferior en el móvil', 'En el móvil el menú se fija abajo como una barra de iconos; desde 700px vuelve a la parte de arriba.',
        ancho + '<nav class="abajo">\n    <a href="#">🏠<span>Inicio</span></a>\n    <a href="#">🔍<span>Buscar</span></a>\n    <a href="#">👤<span>Perfil</span></a>\n</nav>\n<main><p>Contenido de la página.</p></main>',
        'body{padding-bottom:80px}.abajo{position:fixed;left:0;right:0;bottom:0;display:flex;background:white;border-top:1px solid #cbd5e1}.abajo a{flex:1;display:grid;justify-items:center;padding:8px;font-size:22px;text-decoration:none;color:#1e293b}.abajo span{font-size:12px}@media (min-width:700px){body{padding-bottom:0}.abajo{position:static;justify-content:flex-start;gap:10px;border:1px solid #cbd5e1;border-radius:10px}.abajo a{flex:0 0 auto;display:flex;gap:6px;align-items:center;font-size:16px;padding:12px 16px}.abajo span{font-size:16px}}');
    R('formulario de dos a una columna', 'Los campos van en dos columnas en pantallas anchas y en una sola en el móvil.',
        ancho + '<form class="form" action="#">\n    <label>Nombre <input name="nombre"></label>\n    <label>Apellidos <input name="apellidos"></label>\n    <label>Correo <input name="correo" type="email"></label>\n    <label>Teléfono <input name="telefono" type="tel"></label>\n    <button type="submit">Enviar</button>\n</form>',
        '.form{display:grid;gap:12px;padding:20px;background:white;border-radius:12px}.form label{display:grid;gap:4px;font-weight:bold}.form input{padding:10px;font:inherit;border:1px solid #94a3b8;border-radius:8px}.form button{padding:12px;font:inherit;border:0;border-radius:8px;background:#2563eb;color:white;font-weight:bold}@media (min-width:640px){.form{grid-template-columns:1fr 1fr}.form button{grid-column:1 / -1;justify-self:start;padding:12px 30px}}');
    R('marco de vídeo 16:9', 'Un contenedor con aspect-ratio: 16 / 9 reserva el hueco del vídeo y se adapta a cualquier ancho.',
        ancho + '<div class="video">\n    <span>▶ Aquí iría un vídeo o un iframe</span>\n</div>',
        '.video{width:100%;max-width:640px;aspect-ratio:16 / 9;display:grid;place-items:center;background:#0f172a;color:white;border-radius:12px}');
    R('lista de productos', 'Rejilla de productos con auto-fill: cada tarjeta tiene imagen cuadrada, nombre, precio y botón.',
        ancho + '<div class="productos">\n' + ['Mochila', 'Estuche', 'Cuaderno', 'Agenda'].map((p, i) => `    <article class="producto">\n        <img src="imagen.svg" alt="${p}">\n        <h3>${p}</h3>\n        <p>${[18, 6, 3, 9][i]} €</p>\n        <a href="#">Ver</a>\n    </article>`).join('\n') + '\n</div>',
        '.productos{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:14px}.producto{padding:12px;background:white;border-radius:12px;display:grid;gap:6px}.producto img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px}.producto h3,.producto p{margin:0}.producto a{padding:8px;text-align:center;background:#16a34a;color:white;border-radius:8px;text-decoration:none}');
    R('perfil de usuario', 'Avatar y datos uno encima de otro en el móvil; al lado y alineados a la izquierda en pantallas anchas.',
        ancho + '<section class="perfil">\n    <div class="avatar" aria-hidden="true">PR</div>\n    <div>\n        <h1>Pablo Ruiz</h1>\n        <p>Estudiante de diseño web · 12 proyectos</p>\n    </div>\n    <a class="seguir" href="#">Seguir</a>\n</section>',
        '.perfil{display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;padding:20px;background:white;border-radius:14px}.perfil h1{margin:0;font-size:22px}.perfil p{margin:0;color:#64748b}.avatar{width:80px;height:80px;display:grid;place-items:center;border-radius:50%;background:#c7d2fe;color:#3730a3;font-size:28px;font-weight:bold}.seguir{padding:10px 20px;background:#2563eb;color:white;border-radius:20px;text-decoration:none}@media (min-width:640px){.perfil{flex-direction:row;text-align:left}.seguir{margin-left:auto}}');
    R('panel de control', 'Cuatro indicadores en rejilla 1-2-4 columnas y un bloque grande que ocupa dos columnas desde 900px.',
        ancho + '<div class="panel">\n    <div class="dato"><small>Alumnos</small><strong>128</strong></div>\n    <div class="dato"><small>Cursos</small><strong>9</strong></div>\n    <div class="dato"><small>Tareas</small><strong>34</strong></div>\n    <div class="dato"><small>Notas</small><strong>7,8</strong></div>\n    <div class="grafico">Gráfico de asistencia</div>\n</div>',
        '.panel{display:grid;gap:12px}.panel > div{padding:16px;background:white;border-radius:12px}.dato{display:grid}.dato small{color:#64748b}.dato strong{font-size:28px}.panel .grafico{min-height:140px;display:grid;place-items:center;background:repeating-linear-gradient(90deg,#dbeafe 0 30px,white 30px 40px)}@media (min-width:600px){.panel{grid-template-columns:1fr 1fr}.grafico{grid-column:1 / -1}}@media (min-width:900px){.panel{grid-template-columns:repeat(4,1fr)}.grafico{grid-column:span 2}}');
    R('blog con artículo y lateral', 'Artículo con imagen fluida y barra lateral que baja al final en pantallas pequeñas.',
        ancho + '<div class="blog">\n    <article>\n        <img src="imagen.svg" alt="Paisaje">\n        <h1>Diez trucos de CSS</h1>\n        <p>Un repaso a las propiedades que más tiempo ahorran al maquetar.</p>\n    </article>\n    <aside>\n        <h2>Etiquetas</h2>\n        <p>css · grid · flexbox</p>\n    </aside>\n</div>',
        '.blog{display:grid;gap:16px}.blog > *{padding:16px;background:white;border-radius:12px}.blog img{width:100%;height:auto;display:block;border-radius:8px}.blog h1{font-size:clamp(1.5rem,4vw,2.2rem)}@media (min-width:800px){.blog{grid-template-columns:2fr 1fr;align-items:start}}');
    R('galería con columnas', 'columns: 200px reparte las fotos en tantas columnas de unos 200px como quepan, como un mural.',
        ancho + '<div class="mural">\n' + Array.from({ length: 6 }, (_, i) => `    <img class="${i % 2 ? 'alta' : 'baja'}" src="imagen.svg" alt="Foto ${i + 1}">`).join('\n') + '\n</div>',
        '.mural{columns:200px;column-gap:10px}.mural img{width:100%;margin-bottom:10px;object-fit:cover;border-radius:10px;display:block}.alta{aspect-ratio:3 / 4}.baja{aspect-ratio:4 / 3}');

    // K. Otros (3)
    R('meta viewport', '<meta name="viewport" content="width=device-width, initial-scale=1"> es imprescindible: sin ella el móvil muestra la página como si fuera de ordenador.',
        '<p class="aviso">Mira el &lt;head&gt; de este ejemplo: la etiqueta meta viewport hace que las media queries funcionen en el móvil.</p>',
        '.aviso{max-width:520px;padding:18px;background:#fef3c7;border-left:5px solid #f59e0b;border-radius:8px}');
    R('carrusel con scroll-snap', 'overflow-x: auto con scroll-snap-type: x mandatory hace que cada tarjeta quede encajada al deslizar.',
        '<p class="nota">Desliza la fila de tarjetas hacia los lados.</p>\n<div class="carrusel">\n    ' + ind(tarjetas(6), 4) + '\n</div>',
        tarjetaCss + '.carrusel{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:10px}.carrusel .tarjeta{flex:0 0 75%;max-width:280px;scroll-snap-align:start}');
    R('max-width en lugar de width', 'width: 600px se sale en pantallas pequeñas; max-width: 600px se adapta. Compara las dos cajas al estrechar.',
        ancho + '<div class="caja fija">width: 600px</div>\n<div class="caja flexible">max-width: 600px</div>',
        '.caja{padding:20px;margin-bottom:10px;border-radius:10px;font-weight:bold}.fija{width:600px;background:#fee2e2}.flexible{max-width:600px;background:#dcfce7}');
}
