// Flexbox avanzado (50) y CSS Grid (70): 120 ejemplos.
export default function flexgrid({ add }) {
    const category = 'Flexbox avanzado y CSS Grid';
    const base = 'body{background:#f8fafc;color:#1e293b}.nota{color:#64748b;font-size:14px;margin:0 0 14px}';
    const colores = '.item{overflow-wrap:anywhere;padding:16px;background:#2563eb;color:white;border-radius:8px;font-weight:bold;text-align:center}.item:nth-child(2){background:#7c3aed}.item:nth-child(3){background:#db2777}.item:nth-child(4){background:#ea580c}.item:nth-child(5){background:#16a34a}.item:nth-child(6){background:#0891b2}';
    const flex = '.contenedor{display:flex;gap:10px;padding:10px;background:#e2e8f0;border-radius:12px}' + colores;
    const grid = '.rejilla{display:grid;gap:10px;padding:10px;background:#e2e8f0;border-radius:12px}' + colores;
    const FX = (name, tip, body, css) => add({ category, name: 'Flex avanzado · ' + name, tip, body, css: base + flex + css });
    const GR = (name, tip, body, css) => add({ category, name: 'Grid · ' + name, tip, body, css: base + grid + css });
    const items = (n, cls = 'contenedor', textos) => `<div class="${cls}">\n` + Array.from({ length: n }, (_, i) => `    <div class="item">${textos ? textos[i] : i + 1}</div>`).join('\n') + '\n</div>';

    // ============================== FLEXBOX AVANZADO (50)

    // flex-grow (5)
    const grows = [
        ['todos iguales', [1, 1, 1], 'Con flex-grow: 1 en todos, el espacio sobrante se reparte a partes iguales.'],
        ['1 2 1', [1, 2, 1], 'El del medio recibe el doble del espacio sobrante que los otros.'],
        ['solo el del medio', [0, 1, 0], 'Solo el segundo crece; los demás se quedan con el ancho de su contenido.'],
        ['3 1 1', [3, 1, 1], 'El primero recibe tres partes del espacio libre y los otros una cada uno.'],
    ];
    for (const [n, v, exp] of grows) {
        FX('flex-grow ' + n, 'flex-grow: ' + v.join(', ') + '. ' + exp,
            items(3, 'contenedor', v.map((x) => 'grow ' + x)),
            v.map((x, i) => `.item:nth-child(${i + 1}){flex-grow:${x}}`).join(''));
    }
    FX('flex-grow con contenidos distintos', 'flex-grow reparte el espacio que sobra, no el ancho total: con textos distintos las cajas no quedan iguales.',
        items(3, 'contenedor', ['Corto', 'Un texto bastante más largo', 'Medio']),
        '.item{flex-grow:1}');
    // flex-shrink (3)
    FX('flex-shrink 0', 'flex-shrink: 0 impide que el primer elemento se encoja aunque no haya sitio; los demás sí se encogen.',
        '<p class="nota">Estrecha la ventana: la caja azul mantiene sus 220px.</p>\n' + items(3, 'contenedor', ['220px fijo', 'Se encoge', 'Se encoge']),
        '.item{flex-basis:220px}.item:nth-child(1){flex-shrink:0}');
    FX('flex-shrink 2', 'Con flex-shrink: 2 el segundo elemento se encoge el doble de rápido que los demás cuando falta espacio.',
        '<p class="nota">Estrecha la ventana para ver cómo se encogen.</p>\n' + items(3, 'contenedor', ['shrink 1', 'shrink 2', 'shrink 1']),
        '.item{flex:0 1 260px;min-width:0}.item:nth-child(2){flex-shrink:2}');
    FX('icono que no se encoge', 'Un icono con flex-shrink: 0 mantiene su tamaño aunque el texto de al lado sea muy largo.',
        '<div class="aviso">\n    <span class="icono" aria-hidden="true">!</span>\n    <p>Este es un aviso con un texto largo que ocupa varias líneas. Gracias a flex-shrink: 0, el círculo del icono no se aplasta.</p>\n</div>',
        '.aviso{display:flex;gap:12px;align-items:flex-start;max-width:420px;padding:14px;background:#fef3c7;border-radius:10px}.aviso p{margin:0}.icono{flex-shrink:0;width:32px;height:32px;display:grid;place-items:center;border-radius:50%;background:#f59e0b;color:white;font-weight:bold}');
    // flex-basis (5)
    for (const [v, exp] of [['200px', 'Cada elemento parte de 200px de ancho antes de crecer o encogerse.'], ['30%', 'El tamaño inicial es el 30 % del contenedor.'], ['auto', 'auto toma el width del elemento o, si no tiene, el tamaño de su contenido.'], ['content', 'content usa siempre el tamaño del contenido, ignorando width.'], ['0', 'Con flex-basis: 0 y flex-grow: 1 todos miden lo mismo aunque su contenido sea distinto.']]) {
        FX('flex-basis ' + v, 'flex-basis: ' + v + '. ' + exp,
            items(3, 'contenedor', ['Uno', 'Un texto más largo', 'Tres']),
            `.item{flex-basis:${v}${v === '0' ? ';flex-grow:1' : ''}}`);
    }
    // flex abreviado (5)
    for (const [v, exp] of [['initial', 'Equivale a 0 1 auto: no crece, puede encogerse y parte de su tamaño. Es el valor por defecto.'], ['auto', 'Equivale a 1 1 auto: crece y encoge partiendo de su contenido.'], ['none', 'Equivale a 0 0 auto: ni crece ni encoge.'], ['1', 'Equivale a 1 1 0: todos crecen por igual desde cero. Es el más usado para columnas iguales.'], ['2 1 150px', 'Tres valores: flex-grow 2, flex-shrink 1 y flex-basis 150px.']]) {
        FX('flex ' + v, 'flex: ' + v + '. ' + exp,
            items(3, 'contenedor', ['flex: ' + v, 'Texto de relleno', 'Tres']),
            `.item{flex:1}.item:nth-child(1){flex:${v}}`);
    }
    // align-self (5)
    for (const v of ['flex-start', 'center', 'flex-end', 'stretch', 'baseline']) {
        FX('align-self ' + v, 'align-self: ' + v + ' cambia la alineación vertical de un solo elemento; los demás siguen la regla del contenedor (align-items: center).',
            items(4, 'contenedor', ['Uno', 'align-self: ' + v, 'Tres', 'Cuatro']),
            `.contenedor{height:200px;align-items:center}.item:nth-child(1){font-size:28px}.item:nth-child(2){align-self:${v}}`);
    }
    // align-content (6)
    for (const v of ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly']) {
        FX('align-content ' + v, 'align-content: ' + v + ' coloca las líneas cuando hay flex-wrap y sobra altura. Con una sola línea no tiene efecto.',
            items(6),
            `.contenedor{flex-wrap:wrap;height:260px;align-content:${v}}.item{flex:0 0 30%}`);
    }
    // margin auto (3)
    FX('margin-left auto', 'margin-left: auto en un elemento consume todo el espacio libre y lo empuja hasta el final de la fila.',
        '<nav class="barra">\n    <strong>Logo</strong>\n    <a href="#">Inicio</a>\n    <a href="#">Cursos</a>\n    <a class="entrar" href="#">Entrar</a>\n</nav>',
        '.barra{display:flex;align-items:center;gap:16px;padding:12px 16px;background:#1e293b;border-radius:10px;color:white}.barra a{color:#cbd5e1;text-decoration:none}.barra .entrar{margin-left:auto;padding:8px 14px;background:#2563eb;color:white;border-radius:6px}');
    FX('margin auto para centrar', 'Dentro de un contenedor flex, margin: auto centra un hijo en horizontal y en vertical a la vez.',
        '<div class="contenedor alto">\n    <div class="item">Centrado con margin: auto</div>\n</div>',
        '.alto{height:220px}.alto .item{margin:auto}');
    FX('margin-top auto en columna', 'En un menú en columna, margin-top: auto manda el último enlace al fondo.',
        '<nav class="lateral">\n    <a href="#">Panel</a>\n    <a href="#">Tareas</a>\n    <a href="#">Mensajes</a>\n    <a class="salir" href="#">Cerrar sesión</a>\n</nav>',
        '.lateral{display:flex;flex-direction:column;gap:4px;width:200px;height:300px;padding:10px;background:#1e293b;border-radius:12px}.lateral a{padding:10px 12px;color:white;text-decoration:none;border-radius:6px}.lateral a:hover{background:#334155}.lateral .salir{margin-top:auto;color:#fca5a5}');
    // gap (2)
    FX('row-gap y column-gap', 'row-gap separa las filas y column-gap las columnas; pueden tener valores distintos.',
        items(6), '.contenedor{flex-wrap:wrap;row-gap:30px;column-gap:6px}.item{flex:1 1 30%}');
    FX('gap frente a margin', 'gap solo separa entre elementos; con margin hay que quitarlo del último. Arriba gap, abajo margin-right.',
        items(4, 'contenedor con-gap') + '\n' + items(4, 'contenedor con-margin'),
        '.contenedor{margin-bottom:12px}.con-margin{gap:0}.con-margin .item{margin-right:16px}.con-margin .item:last-child{margin-right:0}.con-gap{gap:16px}');
    // otras propiedades (8)
    FX('inline-flex', 'display: inline-flex hace un contenedor flexible que se comporta como una palabra dentro del texto.',
        '<p>Pulsa <span class="tecla"><b>Ctrl</b>+<b>S</b></span> para guardar el archivo y <span class="tecla"><b>Ctrl</b>+<b>Z</b></span> para deshacer.</p>',
        '.tecla{display:inline-flex;align-items:center;gap:4px;padding:2px 6px;background:#e2e8f0;border-radius:6px}.tecla b{padding:0 6px;background:white;border:1px solid #94a3b8;border-radius:4px;font:13px monospace}');
    FX('fila con scroll horizontal', 'flex-wrap: nowrap, overflow-x: auto y flex: 0 0 200px hacen una fila de tarjetas que se desliza.',
        '<p class="nota">Desliza la fila hacia los lados.</p>\n' + items(6),
        '.contenedor{overflow-x:auto}.item{flex:0 0 200px;height:120px}');
    FX('flex anidado', 'Cada tarjeta es a la vez hijo de una fila flex y contenedor flex en columna para colocar su propio contenido.',
        '<div class="contenedor">\n' + [1, 2, 3].map((n) => `    <article class="tarjeta">\n        <h3>Paso ${n}</h3>\n        <p>Contenido del paso ${n}.</p>\n        <span class="estado">Listo</span>\n    </article>`).join('\n') + '\n</div>',
        '.tarjeta{flex:1;display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:14px;background:white;border-radius:10px}.tarjeta h3,.tarjeta p{margin:0}.estado{padding:2px 10px;background:#dcfce7;color:#166534;border-radius:10px;font-size:13px}');
    FX('flex-flow', 'flex-flow es la forma corta de flex-direction y flex-wrap: aquí row wrap.',
        items(6), '.contenedor{flex-flow:row wrap}.item{flex:1 1 180px}');
    FX('place-content en flex', 'place-content: center junta align-content y justify-content: las líneas quedan en el centro del contenedor.',
        items(5), '.contenedor{flex-wrap:wrap;height:260px;place-content:center}.item{flex:0 0 100px}');
    FX('align-items baseline', 'align-items: baseline alinea los elementos por la línea base del texto, aunque tengan tamaños de letra distintos.',
        items(3, 'contenedor', ['Pequeño', 'Grande', 'Medio']),
        '.contenedor{align-items:baseline}.item:nth-child(1){font-size:14px}.item:nth-child(2){font-size:36px}.item:nth-child(3){font-size:22px}');
    FX('texto truncado con min-width 0', 'Un hijo flex no se encoge por debajo de su contenido; min-width: 0 lo permite y text-overflow: ellipsis pone los puntos.',
        '<div class="archivo">\n    <span class="icono" aria-hidden="true">📄</span>\n    <span class="nombre">informe-final-del-proyecto-de-diseno-web-version-definitiva.pdf</span>\n    <span class="peso">2 MB</span>\n</div>',
        '.archivo{display:flex;align-items:center;gap:10px;max-width:380px;padding:12px;background:white;border:1px solid #cbd5e1;border-radius:10px}.nombre{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.peso{color:#64748b;flex-shrink:0}');
    FX('columnas exactas con calc', 'flex: 0 0 calc((100% - 2 * 10px) / 3) da tres columnas exactas teniendo en cuenta los dos huecos de gap.',
        items(6), '.contenedor{flex-wrap:wrap}.item{flex:0 0 calc((100% - 2 * 10px) / 3)}');
    // Patrones (8)
    FX('pie siempre abajo', 'body en columna con min-height: 100vh y main con flex: 1 empuja el pie al final aunque haya poco contenido.',
        '<header class="zona">Cabecera</header>\n<main class="zona">Poco contenido</main>\n<footer class="zona">Pie siempre abajo</footer>',
        'body{margin:0;min-height:100vh;display:flex;flex-direction:column}.zona{padding:16px}header{background:#1e293b;color:white}main{flex:1}footer{background:#e2e8f0}');
    FX('objeto multimedia', 'Imagen a la izquierda que no se encoge y texto a la derecha que ocupa el resto: el patrón «media object».',
        '<article class="media">\n    <img src="imagen.svg" alt="Paisaje">\n    <div>\n        <h3>Ruta por la costa</h3>\n        <p>Una caminata de dos horas con vistas al mar y varias calas.</p>\n    </div>\n</article>',
        '.media{display:flex;gap:14px;align-items:flex-start;max-width:480px;padding:12px;background:white;border-radius:12px}.media img{flex:0 0 120px;width:120px;border-radius:8px}.media h3{margin:0 0 4px}.media p{margin:0;color:#64748b}');
    FX('campo con botón pegado', 'El input crece con flex: 1 y el botón se queda con su ancho; juntos forman un solo bloque.',
        '<form class="grupo" action="#">\n    <input type="email" placeholder="tu@correo.com" aria-label="Correo">\n    <button type="submit">Enviar</button>\n</form>',
        '.grupo{display:flex;max-width:420px}.grupo input{flex:1;min-width:0;padding:12px;font:inherit;border:2px solid #2563eb;border-right:0;border-radius:8px 0 0 8px}.grupo button{padding:0 20px;font:inherit;border:0;background:#2563eb;color:white;border-radius:0 8px 8px 0}');
    FX('cabecera logo menú y botón', 'Tres zonas: logo, menú centrado con flex: 1 y justify-content: center, y botón a la derecha.',
        '<header class="cabecera">\n    <strong>Logo</strong>\n    <nav>\n        <a href="#">Inicio</a>\n        <a href="#">Cursos</a>\n        <a href="#">Blog</a>\n    </nav>\n    <a class="boton" href="#">Acceder</a>\n</header>',
        '.cabecera{display:flex;align-items:center;gap:16px;padding:12px 16px;background:white;border:1px solid #cbd5e1;border-radius:12px}.cabecera nav{flex:1;display:flex;justify-content:center;gap:18px}.cabecera nav a{color:#1e293b;text-decoration:none}.boton{padding:8px 14px;background:#0f172a;color:white;border-radius:8px;text-decoration:none}');
    FX('mitad imagen mitad texto', 'Dos hijos con flex: 1 1 0 ocupan cada uno la mitad; flex-wrap los apila si no caben.',
        '<section class="mitades">\n    <img src="imagen.svg" alt="Paisaje">\n    <div class="texto">\n        <h2>Conoce la sierra</h2>\n        <p>Rutas señalizadas para todos los niveles.</p>\n    </div>\n</section>',
        '.mitades{display:flex;flex-wrap:wrap;background:white;border-radius:14px;overflow:hidden}.mitades > *{flex:1 1 260px}.mitades img{display:block;width:100%;height:100%;object-fit:cover}.texto{padding:24px;align-self:center}');
    FX('etiquetas que se envuelven', 'Etiquetas de ancho variable con flex-wrap y gap: bajan de línea solas cuando no caben.',
        '<ul class="chips">\n' + ['html', 'css', 'flexbox', 'grid', 'responsive', 'animaciones', 'formularios', 'accesibilidad', 'selectores'].map((t) => `    <li>${t}</li>`).join('\n') + '\n</ul>',
        '.chips{display:flex;flex-wrap:wrap;gap:8px;max-width:420px;list-style:none;margin:0;padding:0}.chips li{padding:6px 14px;background:#e0e7ff;color:#3730a3;border-radius:20px;font-size:14px}');
    FX('paginación', 'Botones de página centrados con justify-content: center; la página actual se marca con aria-current.',
        '<nav class="paginas" aria-label="Paginación">\n    <a href="#">‹</a>\n    <a href="#">1</a>\n    <a href="#" aria-current="page">2</a>\n    <a href="#">3</a>\n    <span>…</span>\n    <a href="#">9</a>\n    <a href="#">›</a>\n</nav>',
        '.paginas{display:flex;justify-content:center;align-items:center;gap:6px}.paginas a{min-width:38px;height:38px;display:grid;place-items:center;border:1px solid #cbd5e1;border-radius:8px;color:#1e293b;text-decoration:none;background:white}.paginas a[aria-current]{background:#2563eb;border-color:#2563eb;color:white;font-weight:bold}');
    FX('carta con línea de puntos', 'Nombre y precio en los extremos; un span con flex: 1 y borde punteado rellena el hueco entre ellos.',
        '<ul class="carta">\n' + [['Café con leche', '1,50 €'], ['Tostada con tomate', '2,20 €'], ['Zumo de naranja', '2,80 €']].map(([p, e]) => `    <li><span>${p}</span><span class="puntos"></span><span>${e}</span></li>`).join('\n') + '\n</ul>',
        '.carta{list-style:none;margin:0;padding:20px;max-width:380px;background:#fffbeb;border-radius:12px}.carta li{display:flex;align-items:baseline;gap:8px;margin:8px 0}.puntos{flex:1;border-bottom:2px dotted #a16207}');

    // ============================== CSS GRID (70)

    // grid-template-columns (8)
    const cols = [
        ['columnas en px', '150px 150px 150px', 'Tres columnas de 150px fijos.'],
        ['columnas en fr', '1fr 1fr 1fr', 'fr reparte el espacio libre: tres columnas iguales que se adaptan al ancho.'],
        ['repeat', 'repeat(4, 1fr)', 'repeat(4, 1fr) es la forma corta de escribir 1fr cuatro veces.'],
        ['px y fr mezclados', '200px 1fr', 'Una columna fija de 200px y otra que ocupa el resto.'],
        ['fr distintos', '2fr 1fr 1fr', 'La primera columna mide el doble que cada una de las otras.'],
        ['minmax', 'minmax(150px, 1fr) 2fr', 'minmax(150px, 1fr) nunca baja de 150px y puede crecer hasta 1fr.'],
        ['auto', 'auto 1fr auto', 'auto ajusta la columna a su contenido; la del centro se queda el resto.'],
        ['fit-content', 'fit-content(200px) 1fr', 'fit-content(200px) mide lo que su contenido, pero como máximo 200px.'],
    ];
    for (const [n, v, exp] of cols) {
        GR(n, 'grid-template-columns: ' + v + '. ' + exp, items(6, 'rejilla', ['Uno', 'Un texto más largo', 'Tres', 'Cuatro', 'Cinco', 'Seis']), `.rejilla{grid-template-columns:${v}}`);
    }
    // grid-template-rows (2)
    GR('filas de alto fijo', 'grid-template-rows: 60px 120px da a la primera fila 60px y a la segunda 120px.',
        items(6), '.rejilla{grid-template-columns:repeat(3,1fr);grid-template-rows:60px 120px}');
    GR('filas auto y fr', 'grid-template-rows: auto 1fr auto: cabecera y pie a su medida y el centro ocupa la altura que sobra.',
        '<div class="rejilla alta">\n    <header class="item">Cabecera (auto)</header>\n    <main class="item">Contenido (1fr)</main>\n    <footer class="item">Pie (auto)</footer>\n</div>',
        '.alta{height:300px;grid-template-rows:auto 1fr auto}');
    // gap (2)
    GR('gap', 'gap: 20px separa filas y columnas por igual, sin márgenes en los elementos.',
        items(6), '.rejilla{grid-template-columns:repeat(3,1fr);gap:20px}');
    GR('row-gap y column-gap', 'row-gap: 30px separa las filas y column-gap: 6px las columnas.',
        items(6), '.rejilla{grid-template-columns:repeat(3,1fr);row-gap:30px;column-gap:6px}');
    // Colocación (8)
    const coloca = [
        ['grid-column span 2', '.item:nth-child(1){grid-column:span 2}', 'El primer elemento ocupa dos columnas.'],
        ['grid-column por líneas', '.item:nth-child(2){grid-column:1 / 3}', 'grid-column: 1 / 3 va de la línea 1 a la 3: ocupa las columnas 1 y 2.'],
        ['toda la fila con 1 / -1', '.item:nth-child(1){grid-column:1 / -1}', '1 / -1 va de la primera a la última línea: ocupa toda la fila.'],
        ['grid-row span 2', '.item:nth-child(1){grid-row:span 2}', 'El primer elemento ocupa dos filas de alto.'],
        ['bloque de 2 por 2', '.item:nth-child(1){grid-column:span 2;grid-row:span 2}', 'Con span en fila y columna el elemento ocupa un cuadrado de 2 × 2.'],
        ['grid-area con cuatro números', '.item:nth-child(3){grid-area:1 / 2 / 3 / 4}', 'grid-area: fila-inicio / columna-inicio / fila-fin / columna-fin.'],
        ['líneas negativas', '.item:nth-child(1){grid-column:-3 / -1}', 'Los números negativos cuentan desde el final: -3 / -1 ocupa las dos últimas columnas.'],
        ['posición concreta', '.item:nth-child(1){grid-row:2;grid-column:3}', 'grid-row: 2 y grid-column: 3 llevan el primer elemento a la fila 2, columna 3.'],
    ];
    for (const [n, c, exp] of coloca) {
        GR(n, exp, items(6), '.rejilla{grid-template-columns:repeat(3,1fr);grid-auto-rows:70px}' + c);
    }
    // grid-template-areas (5)
    GR('grid-template-areas', 'grid-template-areas dibuja el diseño con nombres; cada zona se asigna con grid-area.',
        '<div class="rejilla areas">\n    <header class="item">Cabecera</header>\n    <nav class="item">Menú</nav>\n    <main class="item">Contenido</main>\n    <footer class="item">Pie</footer>\n</div>',
        '.areas{grid-template-columns:160px 1fr;grid-template-rows:auto 160px auto;grid-template-areas:"cabecera cabecera" "menu contenido" "pie pie"}header{grid-area:cabecera}nav{grid-area:menu}main{grid-area:contenido}footer{grid-area:pie}');
    GR('celdas vacías con punto', 'Un punto en grid-template-areas deja la celda vacía.',
        '<div class="rejilla areas">\n    <div class="item a">A</div>\n    <div class="item b">B</div>\n    <div class="item c">C</div>\n</div>',
        '.areas{grid-template-columns:repeat(3,1fr);grid-auto-rows:80px;grid-template-areas:"a . b" ". c ."}.a{grid-area:a}.b{grid-area:b}.c{grid-area:c}');
    GR('diseño de revista', 'Áreas de distinto tamaño para un titular grande, una foto y dos noticias pequeñas.',
        '<div class="rejilla revista">\n    <article class="item titular">Titular principal</article>\n    <img class="foto" src="imagen.svg" alt="Paisaje">\n    <article class="item n1">Noticia</article>\n    <article class="item n2">Noticia</article>\n</div>',
        '.revista{grid-template-columns:2fr 1fr;grid-template-areas:"titular foto" "titular n1" ". n2";grid-template-rows:140px 90px 90px}.titular{grid-area:titular;font-size:24px;display:grid;place-items:center}.foto{grid-area:foto;width:100%;height:100%;object-fit:cover;border-radius:8px}.n1{grid-area:n1}.n2{grid-area:n2}');
    GR('áreas de un formulario', 'Las áreas también ordenan formularios: nombre y apellidos arriba, mensaje en toda la fila y botón a la derecha.',
        '<form class="rejilla formulario" action="#">\n    <input class="nombre" placeholder="Nombre" aria-label="Nombre">\n    <input class="apellidos" placeholder="Apellidos" aria-label="Apellidos">\n    <textarea class="mensaje" placeholder="Mensaje" aria-label="Mensaje"></textarea>\n    <button class="enviar" type="submit">Enviar</button>\n</form>',
        '.formulario{grid-template-columns:1fr 1fr;grid-template-areas:"nombre apellidos" "mensaje mensaje" ". enviar";background:white}.formulario input,.formulario textarea{min-width:0;padding:10px;font:inherit;border:1px solid #94a3b8;border-radius:8px}.nombre{grid-area:nombre}.apellidos{grid-area:apellidos}.mensaje{grid-area:mensaje;min-height:90px}.enviar{grid-area:enviar;justify-self:end;padding:10px 24px;font:inherit;border:0;border-radius:8px;background:#2563eb;color:white}');
    GR('dos elementos en la misma área', 'Si dos elementos usan el mismo grid-area se superponen; sirve para poner texto sobre una imagen.',
        '<div class="rejilla capas">\n    <img src="imagen.svg" alt="Paisaje">\n    <h2>Texto encima</h2>\n</div>',
        '.capas{grid-template-areas:"todo";max-width:420px;padding:0;overflow:hidden}.capas > *{grid-area:todo}.capas img{width:100%;display:block}.capas h2{align-self:end;margin:0;padding:16px;background:linear-gradient(transparent,rgba(0,0,0,.7));color:white}');
    // Líneas con nombre (1)
    GR('líneas con nombre', 'Las líneas pueden tener nombre entre corchetes: grid-column: inicio / fin es más claro que 1 / 4.',
        items(4), '.rejilla{grid-template-columns:[inicio] 1fr [centro-inicio] 2fr [centro-fin] 1fr [fin]}.item:nth-child(4){grid-column:inicio / fin}.item:nth-child(2){grid-column:centro-inicio / centro-fin}');
    // grid-auto-flow (4)
    GR('grid-auto-flow row', 'Valor por defecto: los elementos se colocan fila a fila, de izquierda a derecha.',
        items(6), '.rejilla{grid-template-columns:repeat(3,1fr);grid-auto-flow:row}');
    GR('grid-auto-flow column', 'grid-auto-flow: column coloca los elementos columna a columna, de arriba abajo.',
        items(6), '.rejilla{grid-template-rows:repeat(2,70px);grid-auto-flow:column}');
    GR('grid-auto-flow dense', 'dense rellena los huecos que dejan los elementos grandes con los siguientes que quepan.',
        items(6), '.rejilla{grid-template-columns:repeat(3,1fr);grid-auto-rows:70px;grid-auto-flow:dense}.item:nth-child(1),.item:nth-child(4){grid-column:span 2}');
    GR('grid-auto-columns', 'Con grid-auto-flow: column, grid-auto-columns da ancho a cada columna nueva; ideal para una fila que se desliza.',
        '<p class="nota">Desliza la fila hacia los lados.</p>\n' + items(6), '.rejilla{grid-auto-flow:column;grid-auto-columns:160px;overflow-x:auto}.item{height:100px}');
    // Rejilla implícita (3)
    GR('grid-auto-rows', 'grid-auto-rows: 90px da alto a las filas que se crean solas, aunque no estén en grid-template-rows.',
        items(6), '.rejilla{grid-template-columns:repeat(3,1fr);grid-auto-rows:90px}');
    GR('grid-auto-rows con minmax', 'minmax(80px, auto): las filas miden al menos 80px y crecen si el contenido lo necesita.',
        items(6, 'rejilla', ['Uno', 'Dos', 'Un texto largo que necesita varias líneas para caber dentro de la celda', 'Cuatro', 'Cinco', 'Seis']), '.rejilla{grid-template-columns:repeat(3,1fr);grid-auto-rows:minmax(80px,auto)}');
    GR('rejilla explícita e implícita', 'grid-template-rows define dos filas (explícitas); los elementos que sobran crean filas nuevas (implícitas) con grid-auto-rows.',
        items(9), '.rejilla{grid-template-columns:repeat(3,1fr);grid-template-rows:60px 60px;grid-auto-rows:30px}.item:nth-child(n+7){background:#94a3b8}');
    // Alineación (17)
    for (const v of ['start', 'center', 'end', 'stretch']) {
        GR('justify-items ' + v, 'justify-items: ' + v + ' alinea el contenido de todas las celdas en horizontal.', items(6), `.rejilla{grid-template-columns:repeat(3,1fr);grid-auto-rows:90px;justify-items:${v}}.item{min-width:60px}`);
    }
    for (const v of ['start', 'center', 'end', 'stretch']) {
        GR('align-items ' + v, 'align-items: ' + v + ' alinea el contenido de todas las celdas en vertical.', items(6), `.rejilla{grid-template-columns:repeat(3,1fr);grid-auto-rows:100px;align-items:${v}}`);
    }
    GR('place-items center', 'place-items: center junta align-items y justify-items: todo queda centrado dentro de su celda.',
        items(6), '.rejilla{grid-template-columns:repeat(3,1fr);grid-auto-rows:100px;place-items:center}');
    for (const v of ['center', 'space-between', 'space-evenly']) {
        GR('justify-content ' + v, 'justify-content: ' + v + ' reparte las columnas cuando la rejilla es más estrecha que el contenedor.', items(6), `.rejilla{grid-template-columns:repeat(3,90px);justify-content:${v}}`);
    }
    for (const v of ['center', 'space-between']) {
        GR('align-content ' + v, 'align-content: ' + v + ' reparte las filas cuando la rejilla es más baja que el contenedor.', items(6), `.rejilla{height:300px;grid-template-columns:repeat(3,1fr);grid-auto-rows:60px;align-content:${v}}`);
    }
    GR('justify-self', 'justify-self cambia la alineación horizontal de una sola celda: aquí la segunda va al final y la quinta al centro.',
        items(6), '.rejilla{grid-template-columns:repeat(3,1fr);grid-auto-rows:80px}.item:nth-child(2){justify-self:end}.item:nth-child(5){justify-self:center}');
    GR('align-self', 'align-self cambia la alineación vertical de una sola celda.',
        items(3), '.rejilla{grid-template-columns:repeat(3,1fr);height:180px}.item:nth-child(1){align-self:start}.item:nth-child(2){align-self:center}.item:nth-child(3){align-self:end}');
    GR('place-self', 'place-self: center end coloca un solo elemento centrado en vertical y al final en horizontal.',
        items(3, 'rejilla', ['Normal', 'place-self: center end', 'Normal']), '.rejilla{grid-template-columns:repeat(3,1fr);height:160px}.item:nth-child(2){place-self:center end}');
    // Superposición (3)
    GR('superponer en la misma celda', 'Dos elementos en grid-row: 1 y grid-column: 1 ocupan la misma celda y se tapan.',
        '<div class="rejilla una">\n    <div class="item">Abajo</div>\n    <div class="item encima">Encima</div>\n</div>',
        '.una{grid-template-columns:240px;grid-template-rows:140px}.una .item{grid-row:1;grid-column:1}.encima{margin:30px;opacity:.9}');
    GR('z-index en grid', 'En grid, z-index funciona sin position: el elemento con el valor mayor queda delante.',
        items(3, 'rejilla', ['z-index 1', 'z-index 3', 'z-index 2']),
        '.rejilla{grid-template-columns:repeat(4,1fr);grid-template-rows:120px}.item:nth-child(1){grid-column:1 / 3;grid-row:1;z-index:1}.item:nth-child(2){grid-column:2 / 4;grid-row:1;z-index:3;margin:20px 0}.item:nth-child(3){grid-column:3 / 5;grid-row:1;z-index:2;margin:40px 0 0}');
    GR('insignia sobre una tarjeta', 'Tarjeta e insignia comparten celda; la insignia se va a la esquina con justify-self: end y align-self: start.',
        '<div class="rejilla una">\n    <article class="tarjeta">Curso de Grid</article>\n    <span class="insignia">Nuevo</span>\n</div>',
        '.una{grid-template-columns:260px;padding:20px;background:none}.una > *{grid-area:1 / 1}.tarjeta{padding:40px 20px;background:white;border-radius:14px;box-shadow:0 2px 6px rgba(0,0,0,.1);font-weight:bold}.insignia{justify-self:end;align-self:start;margin:-10px -10px 0 0;padding:4px 10px;background:#dc2626;color:white;font-size:13px;font-weight:bold;border-radius:12px}');
    // subgrid (2)
    GR('subgrid en filas', 'grid-template-rows: subgrid hace que las partes de cada tarjeta usen las filas del padre: títulos y botones quedan alineados.',
        '<div class="rejilla tarjetas">\n' + [['Básico', 'Lo justo para empezar.'], ['Completo', 'Incluye apuntes, ejercicios resueltos y tutorías semanales.'], ['Equipo', 'Para grupos.']].map(([t, d]) => `    <article class="tarjeta">\n        <h3>${t}</h3>\n        <p>${d}</p>\n        <a href="#">Elegir</a>\n    </article>`).join('\n') + '\n</div>',
        '.tarjetas{grid-template-columns:repeat(3,1fr);grid-template-rows:auto 1fr auto;column-gap:12px;row-gap:0}.tarjeta{grid-row:span 3;display:grid;grid-template-rows:subgrid;gap:8px;padding:14px;background:white;border-radius:12px}.tarjeta h3,.tarjeta p{margin:0}.tarjeta a{padding:8px;text-align:center;background:#2563eb;color:white;border-radius:8px;text-decoration:none}');
    GR('subgrid en columnas', 'grid-template-columns: subgrid hace que las filas de una lista compartan las columnas del padre.',
        '<div class="rejilla lista">\n' + [['Ana', 'Diseño', '9'], ['Roberto', 'Programación web', '7'], ['Inés', 'Fotografía', '8']].map((f) => `    <div class="fila">${f.map((c) => `<span>${c}</span>`).join('')}</div>`).join('\n') + '\n</div>',
        '.lista{grid-template-columns:auto 1fr auto;background:white}.fila{grid-column:1 / -1;display:grid;grid-template-columns:subgrid;padding:10px;border-bottom:1px solid #e2e8f0}.fila span:last-child{font-weight:bold;color:#2563eb}');
    // Patrones (15)
    GR('calendario mensual', 'repeat(7, 1fr) da las siete columnas de la semana; el primer día se coloca con grid-column-start.',
        '<div class="calendario">\n    <b>L</b><b>M</b><b>X</b><b>J</b><b>V</b><b>S</b><b>D</b>\n' + Array.from({ length: 30 }, (_, i) => `    <span${i === 0 ? ' class="primero"' : ''}${i === 14 ? ' class="hoy"' : ''}>${i + 1}</span>`).join('\n') + '\n</div>',
        '.calendario{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;max-width:360px;padding:12px;background:white;border-radius:12px;text-align:center}.calendario b{color:#64748b;font-size:13px}.calendario span{padding:6px 0;border-radius:6px}.primero{grid-column-start:3}.hoy{background:#2563eb;color:white;font-weight:bold}');
    GR('tablero de ajedrez', 'Una rejilla de 8 × 8 con aspect-ratio: 1; las casillas oscuras se eligen con :nth-child.',
        '<div class="tablero" role="img" aria-label="Tablero de ajedrez">\n' + Array.from({ length: 8 }, () => '    ' + '<span></span>'.repeat(8)).join('\n') + '\n</div>',
        '.tablero{display:grid;grid-template-columns:repeat(8,1fr);width:min(100%,320px);aspect-ratio:1;border:6px solid #78350f}.tablero span{background:#fde68a}.tablero span:nth-child(16n+2),.tablero span:nth-child(16n+4),.tablero span:nth-child(16n+6),.tablero span:nth-child(16n+8),.tablero span:nth-child(16n+9),.tablero span:nth-child(16n+11),.tablero span:nth-child(16n+13),.tablero span:nth-child(16n+15){background:#92400e}');
    GR('galería con fotos grandes', 'Algunas fotos ocupan dos columnas o dos filas con span; grid-auto-flow: dense rellena los huecos.',
        '<div class="galeria">\n' + Array.from({ length: 7 }, (_, i) => `    <img${[' class="ancha"', '', ' class="alta"', '', '', ' class="ancha"', ''][i]} src="imagen.svg" alt="Foto ${i + 1}">`).join('\n') + '\n</div>',
        '.galeria{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:90px;grid-auto-flow:dense;gap:8px;max-width:520px}.galeria img{width:100%;height:100%;object-fit:cover;border-radius:8px}.ancha{grid-column:span 2}.alta{grid-row:span 2}');
    GR('mosaico de alturas variables', 'Filas pequeñas de 10px y grid-row: span N para cada tarjeta dan un mosaico de alturas distintas.',
        items(6), '.rejilla{grid-template-columns:repeat(3,1fr);grid-auto-rows:10px}.item:nth-child(1){grid-row:span 12}.item:nth-child(2){grid-row:span 8}.item:nth-child(3){grid-row:span 15}.item:nth-child(4){grid-row:span 10}.item:nth-child(5){grid-row:span 14}.item:nth-child(6){grid-row:span 7}');
    GR('panel de control', 'Indicadores pequeños arriba y dos bloques grandes debajo, uno de ellos con dos columnas.',
        '<div class="panel">\n    <div class="dato">Visitas<b>1.204</b></div>\n    <div class="dato">Alumnos<b>86</b></div>\n    <div class="dato">Tareas<b>14</b></div>\n    <div class="grafico">Gráfico</div>\n    <div class="lista">Últimos avisos</div>\n</div>',
        '.panel{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:minmax(70px,auto);gap:10px}.panel > div{padding:14px;background:white;border-radius:12px}.dato{display:grid;color:#64748b}.dato b{font-size:24px;color:#1e293b}.panel .grafico{grid-column:span 2;grid-row:span 2;background:linear-gradient(0deg,#dbeafe 40%,white 40%)}.panel .lista{grid-row:span 2}');
    GR('línea de tiempo', 'Tres columnas: fecha, línea central y texto. La línea es un elemento que ocupa todas las filas.',
        '<div class="linea">\n    <span class="eje"></span>\n' + [['2022', 'Primer curso de HTML'], ['2023', 'Proyecto de CSS'], ['2024', 'Web completa']].map(([a, t]) => `    <b>${a}</b><p>${t}</p>`).join('\n') + '\n</div>',
        '.linea{display:grid;grid-template-columns:60px 20px 1fr;row-gap:20px;max-width:420px}.linea b{grid-column:1;text-align:right;color:#2563eb}.linea p{grid-column:3;margin:0;padding:10px;background:white;border-radius:8px}.eje{grid-column:2;grid-row:1 / span 3;justify-self:center;width:4px;background:#bfdbfe;border-radius:2px}');
    GR('formulario de etiquetas y campos', 'grid-template-columns: max-content 1fr alinea todas las etiquetas a la izquierda y los campos a la derecha.',
        '<form class="datos" action="#">\n    <label for="d1">Nombre</label><input id="d1">\n    <label for="d2">Correo electrónico</label><input id="d2" type="email">\n    <label for="d3">Ciudad</label><input id="d3">\n</form>',
        '.datos{display:grid;grid-template-columns:max-content 1fr;gap:10px 14px;align-items:center;max-width:460px;padding:18px;background:white;border-radius:12px}.datos label{font-weight:bold}.datos input{min-width:0;padding:8px;font:inherit;border:1px solid #94a3b8;border-radius:6px}');
    GR('teclado numérico', 'Una rejilla de tres columnas; el 0 ocupa dos columnas con grid-column: span 2.',
        '<div class="teclado">\n' + ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', ','].map((t) => `    <button type="button"${t === '0' ? ' class="cero"' : ''}>${t}</button>`).join('\n') + '\n</div>',
        '.teclado{display:grid;grid-template-columns:repeat(3,64px);gap:8px;padding:12px;background:#1e293b;border-radius:14px;width:max-content}.teclado button{height:64px;font-size:22px;border:0;border-radius:10px;background:#334155;color:white}.teclado button:hover{background:#475569}.cero{grid-column:span 2}');
    GR('horario semanal', 'Columna de horas más estrecha y cinco días; una clase larga ocupa dos filas con grid-row: span 2.',
        '<div class="horario">\n    <span></span><b>Lun</b><b>Mar</b><b>Mié</b><b>Jue</b><b>Vie</b>\n    <i>9:00</i><span class="c html">HTML</span><span></span><span class="c css doble">CSS</span><span></span><span class="c html">HTML</span>\n    <i>10:00</i><span></span><span class="c grid">Grid</span><span></span><span class="c grid">Grid</span>\n</div>',
        '.horario{display:grid;grid-template-columns:50px repeat(5,1fr);grid-auto-rows:50px;gap:4px;max-width:520px;padding:10px;background:white;border-radius:12px;font-size:14px}.horario b,.horario i{display:grid;place-items:center;color:#64748b;font-style:normal}.c{display:grid;place-items:center;border-radius:6px;color:white;font-weight:bold}.html{background:#ea580c}.css{background:#2563eb}.grid{background:#16a34a}.doble{grid-row:span 2}');
    GR('cabecera auto 1fr auto', 'grid-template-columns: auto 1fr auto: logo y botón a su medida y el buscador ocupa el centro.',
        '<header class="cabecera">\n    <strong>Logo</strong>\n    <input type="search" placeholder="Buscar" aria-label="Buscar">\n    <a href="#">Entrar</a>\n</header>',
        '.cabecera{display:grid;grid-template-columns:auto 1fr auto;gap:16px;align-items:center;padding:12px 16px;background:#1e293b;color:white;border-radius:12px}.cabecera input{padding:8px 12px;font:inherit;border:0;border-radius:6px}.cabecera a{color:#fde68a}');
    GR('rejilla de iconos', 'Accesos directos en una rejilla de columnas iguales con el icono encima del texto.',
        '<nav class="iconos">\n' + [['📚', 'Apuntes'], ['📝', 'Tareas'], ['📅', 'Agenda'], ['💬', 'Foro'], ['🎓', 'Notas'], ['⚙', 'Ajustes']].map(([i, t]) => `    <a href="#"><span aria-hidden="true">${i}</span>${t}</a>`).join('\n') + '\n</nav>',
        '.iconos{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:360px}.iconos a{display:grid;justify-items:center;gap:6px;padding:16px;background:white;border-radius:12px;color:#1e293b;text-decoration:none;font-size:14px}.iconos span{font-size:28px}.iconos a:hover{background:#eff6ff}');
    GR('tres en raya', 'repeat(3, 1fr) con aspect-ratio: 1 hace un tablero cuadrado; el borde es el gap sobre un fondo oscuro.',
        '<div class="tablero" role="img" aria-label="Partida de tres en raya">\n' + ['X', 'O', '', '', 'X', 'O', '', '', 'X'].map((c) => `    <span>${c}</span>`).join('\n') + '\n</div>',
        '.tablero{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:240px;aspect-ratio:1;background:#1e293b;padding:6px;border-radius:10px}.tablero span{display:grid;place-items:center;background:white;font-size:40px;font-weight:bold;color:#2563eb;border-radius:4px}');
    GR('tarjeta con rejilla interna', 'Dentro de la tarjeta, grid coloca el avatar ocupando dos filas a la izquierda y nombre y cargo a la derecha.',
        '<article class="tarjeta">\n    <span class="avatar" aria-hidden="true">MS</span>\n    <h3>Marta Sanz</h3>\n    <p>Profesora de diseño</p>\n</article>',
        '.tarjeta{display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:14px;align-items:center;max-width:320px;padding:16px;background:white;border-radius:14px}.avatar{grid-row:span 2;width:56px;height:56px;display:grid;place-items:center;border-radius:50%;background:#fbcfe8;color:#9d174d;font-weight:bold}.tarjeta h3{margin:0;align-self:end}.tarjeta p{margin:0;color:#64748b;align-self:start}');
    GR('conversación de chat', 'Una sola columna; justify-self: end lleva los mensajes propios a la derecha y start los recibidos a la izquierda.',
        '<div class="chat">\n    <p class="otro">¿Has terminado la práctica de Grid?</p>\n    <p class="yo">Casi, me falta el calendario.</p>\n    <p class="otro">Usa repeat(7, 1fr).</p>\n    <p class="yo">¡Gracias!</p>\n</div>',
        '.chat{display:grid;gap:8px;max-width:380px;padding:14px;background:white;border-radius:14px}.chat p{margin:0;padding:10px 14px;max-width:75%;border-radius:14px}.otro{justify-self:start;background:#e2e8f0;border-bottom-left-radius:4px}.yo{justify-self:end;background:#2563eb;color:white;border-bottom-right-radius:4px}');
    GR('centrar con place-items', 'display: grid y place-items: center es la forma más corta de centrar un elemento en las dos direcciones.',
        '<div class="centro">\n    <div class="item">Centrado</div>\n</div>',
        '.centro{display:grid;place-items:center;height:240px;background:#e2e8f0;border-radius:12px}');
}
