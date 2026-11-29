// Menús desplegables sin JavaScript: 70 ejemplos.
export default function desplegables({ add }) {
    const category = 'Menús desplegables';
    const base = 'body{background:#f1f5f9;color:#1e293b;min-height:340px}.nota{color:#64748b;font-size:14px;margin:0 0 14px}';
    // La nota de ayuda nombra «Cursos» por defecto. Si el menú desplegable
    // tiene otra etiqueta (Cuenta, Tienda…), la nota usa la etiqueta real.
    const etiquetaDesplegable = (body) => {
        const m = body.match(/class="desplegable[^"]*">\s*<a href="#">\s*(?:◂\s*)?([^<▾▸▴]+?)\s*(?:<span[^>]*>)?[▾▸▴<]/);
        return m ? m[1].trim() : null;
    };
    const corregirNota = (body) => {
        if (!body.includes('«Cursos»') || />\s*(?:◂\s*)?Cursos\b/.test(body)) return body;
        const etiqueta = etiquetaDesplegable(body);
        return etiqueta ? body.replaceAll('«Cursos»', `«${etiqueta}»`) : body;
    };
    const D = (name, tip, body, css) => add({ category, name: 'Desplegable · ' + name, tip, body: corregirNota(body), css: base + css });

    const opciones = (items = ['HTML', 'CSS', 'Diseño web']) => items.map((t) => `<li><a href="#">${t}</a></li>`).join('\n');
    const ind = (s, n) => s.replace(/\n/g, '\n' + ' '.repeat(n));
    // Barra con tres entradas; la segunda («Cursos») despliega el submenú.
    const nav = (sub = opciones(), etiqueta = 'Cursos ▾', clase = 'desplegable') => `<nav class="barra">
    <ul class="menu">
        <li><a href="#">Inicio</a></li>
        <li class="${clase}">
            <a href="#">${etiqueta}</a>
            <ul class="submenu">
                ${ind(sub, 16)}
            </ul>
        </li>
        <li><a href="#">Contacto</a></li>
    </ul>
</nav>`;
    const barra = '.barra{background:#1e293b;border-radius:10px}.menu{list-style:none;margin:0;padding:0 8px;display:flex}.menu > li{position:relative}.menu a{display:block;padding:14px 18px;color:white;text-decoration:none}.menu > li > a:hover,.menu > li:focus-within > a{background:#334155}';
    const caja = '.submenu{list-style:none;margin:0;padding:6px 0;position:absolute;top:100%;left:0;min-width:190px;background:white;border-radius:8px;box-shadow:0 10px 24px rgba(15,23,42,.18);z-index:10}.submenu a{color:#1e293b;padding:10px 16px}.submenu a:hover,.submenu a:focus{background:#eff6ff;color:#1d4ed8}';
    const abrir = '.submenu{display:none}.desplegable:hover > .submenu,.desplegable:focus-within > .submenu{display:block}';
    const pasa = '<p class="nota">Pasa el ratón por «Cursos» o llega con la tecla Tab.</p>\n';
    const std = barra + caja;

    // A. Técnicas para abrir (6)
    D('con :hover y display', 'El submenú tiene display: none y se muestra con display: block cuando el ratón está sobre su li.',
        '<p class="nota">Pasa el ratón por «Cursos».</p>\n' + nav(),
        std + '.submenu{display:none}.desplegable:hover .submenu{display:block}');
    D('con :focus-within para el teclado', ':focus-within abre el submenú cuando el enlace o una de sus opciones tiene el foco; así funciona con Tab.',
        '<p class="nota">Pulsa Tab hasta llegar a «Cursos».</p>\n' + nav(),
        std + '.submenu{display:none}.desplegable:focus-within .submenu{display:block}');
    D('con :hover y :focus-within', 'Combinar las dos pseudoclases abre el menú con el ratón y con el teclado. Es la opción recomendada.',
        pasa + nav(), std + abrir);
    D('con details y summary', '<details> se abre y se cierra con un clic sin CSS ni JavaScript; <summary> es el botón visible.',
        `<details class="opciones">\n    <summary>Opciones</summary>\n    <ul>\n        ${ind(opciones(['Editar', 'Duplicar', 'Archivar']), 8)}\n    </ul>\n</details>`,
        '.opciones{position:relative;display:inline-block}.opciones summary{padding:10px 18px;background:#2563eb;color:white;border-radius:8px;cursor:pointer;font-weight:bold}.opciones ul{list-style:none;margin:6px 0 0;padding:6px 0;position:absolute;min-width:180px;background:white;border-radius:8px;box-shadow:0 10px 24px rgba(15,23,42,.18)}.opciones a{display:block;padding:10px 16px;color:#1e293b;text-decoration:none}.opciones a:hover{background:#eff6ff}');
    D('con una casilla oculta', 'Un checkbox oculto y su label hacen de botón: #abrir:checked ~ .submenu muestra el menú con cada clic.',
        `<p class="nota">Haz clic en «Menú» para abrir y cerrar.</p>\n<div class="contenedor">\n    <input type="checkbox" id="abrir" class="oculto">\n    <label for="abrir" class="boton">Menú ▾</label>\n    <ul class="submenu">\n        ${ind(opciones(['Perfil', 'Ajustes', 'Salir']), 8)}\n    </ul>\n</div>`,
        caja + '.contenedor{position:relative;display:inline-block}.oculto{position:absolute;opacity:0}.boton{display:inline-block;padding:10px 18px;background:#1e293b;color:white;border-radius:8px;cursor:pointer;font-weight:bold}.oculto:focus-visible + .boton{outline:3px solid #f59e0b}.submenu{display:none;margin-top:6px}.submenu a{display:block;text-decoration:none}#abrir:checked ~ .submenu{display:block}');
    D('con visibility en lugar de display', 'visibility: hidden oculta el menú pero, a diferencia de display, se puede animar junto con opacity.',
        pasa + nav(), std + '.submenu{visibility:hidden;opacity:0;transition:opacity .25s,visibility .25s}.desplegable:hover .submenu,.desplegable:focus-within .submenu{visibility:visible;opacity:1}');

    // B. Efectos de aparición (8)
    const efecto = (nombre, tip, cerrado, abierto, extra = '') => D('efecto ' + nombre, tip, pasa + nav(),
        std + `.submenu{${cerrado}}.desplegable:hover .submenu,.desplegable:focus-within .submenu{${abierto}}${extra}`);
    efecto('fundido', 'El submenú pasa de opacity 0 a 1. visibility evita que se pueda pulsar mientras está oculto.',
        'opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s', 'opacity:1;visibility:visible');
    efecto('deslizar hacia abajo', 'Además del fundido, translateY(-10px) a 0 hace que el menú baje un poco al aparecer.',
        'opacity:0;visibility:hidden;transform:translateY(-10px);transition:opacity .25s,transform .25s,visibility .25s', 'opacity:1;visibility:visible;transform:translateY(0)');
    efecto('escala vertical', 'transform: scaleY(0) con transform-origin: top hace que el menú se despliegue desde arriba como una persiana.',
        'transform:scaleY(0);transform-origin:top;transition:transform .25s ease', 'transform:scaleY(1)');
    efecto('max-height', 'max-height de 0 a 300px y overflow: hidden despliegan el menú creciendo hacia abajo.',
        'max-height:0;overflow:hidden;padding:0;transition:max-height .35s ease,padding .35s', 'max-height:300px;padding:6px 0');
    efecto('clip-path', 'clip-path: inset(0 0 100% 0) recorta todo el menú; al abrir el recorte pasa a 0 y se descubre de arriba abajo.',
        'clip-path:inset(0 0 100% 0);transition:clip-path .3s ease', 'clip-path:inset(0 0 0 0)');
    efecto('giro 3D', 'rotateX(-90deg) con perspective hace que el menú caiga como una tapa que se abre.',
        'transform:perspective(600px) rotateX(-90deg);transform-origin:top;opacity:0;transition:transform .35s ease,opacity .35s', 'transform:perspective(600px) rotateX(0);opacity:1');
    efecto('retardo al cerrar', 'transition-delay en el estado cerrado deja el menú abierto 0,4 s después de salir con el ratón; perdona pequeños despistes.',
        'opacity:0;visibility:hidden;transition:opacity .2s .4s,visibility 0s .6s', 'opacity:1;visibility:visible;transition-delay:0s');
    efecto('opciones escalonadas', 'Cada opción aparece un poco después que la anterior gracias a transition-delay con :nth-child.',
        'visibility:hidden;transition:visibility 0s .4s', 'visibility:visible;transition-delay:0s',
        '.submenu li{opacity:0;transform:translateX(-10px);transition:opacity .2s,transform .2s}.desplegable:hover .submenu li,.desplegable:focus-within .submenu li{opacity:1;transform:none}.submenu li:nth-child(2){transition-delay:.07s}.submenu li:nth-child(3){transition-delay:.14s}');

    // C. Posición (7)
    D('alineado a la derecha', 'right: 0 en lugar de left: 0 alinea el submenú con el borde derecho de su opción; útil en el último elemento.',
        pasa + nav(opciones(['Mi perfil', 'Pedidos', 'Cerrar sesión']), 'Cuenta ▾').replace('\n        <li><a href="#">Contacto</a></li>', '').replace('<li><a href="#">Inicio</a></li>', '<li><a href="#">Inicio</a></li>\n        <li class="empuja"><a href="#">Ayuda</a></li>'),
        std + abrir + '.menu{justify-content:flex-start}.empuja{margin-right:auto}.submenu{left:auto;right:0}');
    D('centrado bajo la opción', 'left: 50% y translateX(-50%) centran el submenú respecto a la opción que lo abre.',
        pasa + nav(), std + abrir + '.submenu{left:50%;transform:translateX(-50%);text-align:center}');
    D('hacia arriba', 'bottom: 100% en lugar de top: 100% abre el menú hacia arriba; útil en barras inferiores.',
        `<p class="nota">Pasa el ratón por «Cursos».</p>\n<div class="hueco"></div>\n` + nav(opciones(), 'Cursos ▴'),
        std + abrir + '.hueco{height:150px}.submenu{top:auto;bottom:100%}');
    D('submenú lateral a la derecha', 'Dentro de un menú vertical, left: 100% y top: 0 colocan el submenú a la derecha de su opción.',
        `<p class="nota">Pasa el ratón por «Cursos».</p>\n<ul class="vertical">\n    <li><a href="#">Inicio</a></li>\n    <li class="desplegable">\n        <a href="#">Cursos ▸</a>\n        <ul class="submenu">\n            ${ind(opciones(), 12)}\n        </ul>\n    </li>\n    <li><a href="#">Contacto</a></li>\n</ul>`,
        caja + abrir + '.vertical{list-style:none;margin:0;padding:6px 0;width:200px;background:#1e293b;border-radius:10px}.vertical > li{position:relative}.vertical a{display:block;padding:12px 16px;color:white;text-decoration:none}.vertical > li > a:hover{background:#334155}.submenu{top:0;left:100%;margin-left:4px}.submenu a{display:block}');
    D('submenú lateral a la izquierda', 'right: 100% coloca el submenú a la izquierda; útil cuando el menú está pegado al borde derecho.',
        `<p class="nota">Pasa el ratón por «Cursos».</p>\n<ul class="vertical">\n    <li><a href="#">Inicio</a></li>\n    <li class="desplegable">\n        <a href="#">◂ Cursos</a>\n        <ul class="submenu">\n            ${ind(opciones(), 12)}\n        </ul>\n    </li>\n    <li><a href="#">Contacto</a></li>\n</ul>`,
        caja + abrir + '.vertical{list-style:none;margin:0 0 0 auto;padding:6px 0;width:200px;background:#1e293b;border-radius:10px}.vertical > li{position:relative}.vertical a{display:block;padding:12px 16px;color:white;text-decoration:none}.vertical > li > a:hover{background:#334155}.submenu{top:0;left:auto;right:100%;margin-right:4px}.submenu a{display:block}');
    D('del mismo ancho que la opción', 'left: 0 y right: 0 con min-width: 0 hacen que el submenú mida justo lo que su opción.',
        pasa + nav(opciones(['Uno', 'Dos', 'Tres']), 'Cursos disponibles ▾'), std + abrir + '.submenu{right:0;min-width:0}');
    D('pegado a la barra', 'border-radius solo abajo y sin hueco entre la barra y el submenú: parece que el menú sale de la propia barra.',
        pasa + nav(), std + abrir + '.submenu{border-radius:0 0 8px 8px;background:#334155;box-shadow:none}.submenu a{color:#e2e8f0}.submenu a:hover,.submenu a:focus{background:#475569;color:white}');

    // D. Niveles y megamenús (6)
    D('dos niveles', 'Un submenú dentro de otro: el segundo nivel se abre a la derecha con left: 100%.',
        pasa + nav(`<li><a href="#">HTML</a></li>\n<li class="desplegable">\n    <a href="#">CSS ▸</a>\n    <ul class="submenu lado">\n        ${ind(opciones(['Flexbox', 'Grid', 'Animaciones']), 8)}\n    </ul>\n</li>\n<li><a href="#">Diseño web</a></li>`),
        std + abrir + '.submenu li{position:relative}.lado{top:-6px;left:100%}');
    D('tres niveles', 'Cada li con hijos lleva .desplegable; el selector > abre solo el nivel siguiente y no todos a la vez.',
        pasa + nav(`<li><a href="#">HTML</a></li>\n<li class="desplegable">\n    <a href="#">CSS ▸</a>\n    <ul class="submenu lado">\n        <li><a href="#">Colores</a></li>\n        <li class="desplegable">\n            <a href="#">Maquetación ▸</a>\n            <ul class="submenu lado">\n                ${ind(opciones(['Flexbox', 'Grid', 'Position']), 16)}\n            </ul>\n        </li>\n    </ul>\n</li>`),
        std + abrir + '.submenu li{position:relative}.lado{top:-6px;left:100%}');
    D('megamenú en columnas', 'Un panel ancho con grid-template-columns: repeat(3, 1fr) muestra muchas opciones agrupadas.',
        pasa + `<nav class="barra">\n    <ul class="menu">\n        <li><a href="#">Inicio</a></li>\n        <li class="desplegable mega">\n            <a href="#">Cursos ▾</a>\n            <div class="submenu panel">\n                <section>\n                    <h3>Estructura</h3>\n                    <a href="#">HTML básico</a>\n                    <a href="#">Formularios</a>\n                    <a href="#">Tablas</a>\n                </section>\n                <section>\n                    <h3>Estilo</h3>\n                    <a href="#">Colores</a>\n                    <a href="#">Tipografía</a>\n                    <a href="#">Animaciones</a>\n                </section>\n                <section>\n                    <h3>Maquetación</h3>\n                    <a href="#">Flexbox</a>\n                    <a href="#">Grid</a>\n                    <a href="#">Responsive</a>\n                </section>\n            </div>\n        </li>\n        <li><a href="#">Contacto</a></li>\n    </ul>\n</nav>`,
        std + abrir + '.panel{display:none;grid-template-columns:repeat(3,1fr);gap:10px;width:540px;padding:16px}.desplegable:hover > .panel,.desplegable:focus-within > .panel{display:grid}.panel h3{margin:0 0 6px;padding:0 10px;font-size:13px;text-transform:uppercase;color:#64748b}.panel a{border-radius:6px;padding:8px 10px}');
    D('megamenú con destacado', 'Grid con dos columnas de enlaces y una tercera columna destacada con fondo de color.',
        pasa + `<nav class="barra">\n    <ul class="menu">\n        <li><a href="#">Inicio</a></li>\n        <li class="desplegable">\n            <a href="#">Tienda ▾</a>\n            <div class="submenu panel">\n                <ul>\n                    ${ind(opciones(['Libros', 'Cuadernos', 'Material']), 20)}\n                </ul>\n                <ul>\n                    ${ind(opciones(['Ofertas', 'Novedades', 'Regalos']), 20)}\n                </ul>\n                <a class="destacado" href="#"><strong>Pack de inicio</strong><span>Todo lo necesario para empezar el curso.</span></a>\n            </div>\n        </li>\n        <li><a href="#">Contacto</a></li>\n    </ul>\n</nav>`,
        std + abrir + '.panel{display:none;grid-template-columns:1fr 1fr 1.3fr;gap:8px;width:520px;padding:12px}.desplegable:hover > .panel,.desplegable:focus-within > .panel{display:grid}.panel ul{list-style:none;margin:0;padding:0}.panel a{border-radius:6px}.panel .destacado{display:grid;gap:6px;padding:14px;background:#2563eb;color:white;border-radius:10px}.panel .destacado:hover{background:#1d4ed8;color:white}.destacado span{font-size:13px;color:#dbeafe}');
    D('megamenú a todo el ancho', 'El li no es relativo; el panel se posiciona respecto a la barra (position: relative) y ocupa todo su ancho con left: 0 y right: 0.',
        pasa + `<nav class="barra">\n    <ul class="menu">\n        <li><a href="#">Inicio</a></li>\n        <li class="desplegable ancho">\n            <a href="#">Cursos ▾</a>\n            <div class="submenu panel">\n                <a href="#">HTML</a>\n                <a href="#">CSS</a>\n                <a href="#">Flexbox</a>\n                <a href="#">Grid</a>\n                <a href="#">Formularios</a>\n                <a href="#">Animaciones</a>\n                <a href="#">Responsive</a>\n                <a href="#">Accesibilidad</a>\n            </div>\n        </li>\n        <li><a href="#">Contacto</a></li>\n    </ul>\n</nav>`,
        std + abrir + '.barra{position:relative}.menu > li.ancho{position:static}.panel{display:none;grid-template-columns:repeat(4,1fr);gap:4px;left:0;right:0;padding:12px}.desplegable:hover > .panel,.desplegable:focus-within > .panel{display:grid}.panel a{border-radius:6px}');
    D('menú vertical con desplegables', 'Menú lateral en columna: cada grupo se abre hacia la derecha al pasar el ratón.',
        `<p class="nota">Pasa el ratón por cada sección.</p>\n<ul class="vertical">\n    <li class="desplegable">\n        <a href="#">Cursos ▸</a>\n        <ul class="submenu">\n            ${ind(opciones(), 12)}\n        </ul>\n    </li>\n    <li class="desplegable">\n        <a href="#">Recursos ▸</a>\n        <ul class="submenu">\n            ${ind(opciones(['Apuntes', 'Ejercicios', 'Vídeos']), 12)}\n        </ul>\n    </li>\n    <li><a href="#">Contacto</a></li>\n</ul>`,
        caja + abrir + '.vertical{list-style:none;margin:0;padding:6px 0;width:200px;background:#0f766e;border-radius:10px}.vertical > li{position:relative}.vertical a{display:block;padding:12px 16px;color:white;text-decoration:none}.vertical > li > a:hover,.vertical > li:focus-within > a{background:#115e59}.submenu{top:0;left:100%;margin-left:4px}.submenu a{display:block}');

    // E. Decoración (10)
    D('flecha que gira', 'La flecha es un span que gira 180° con una transición cuando el menú está abierto.',
        pasa + nav(opciones(), 'Cursos <span class="flecha">▾</span>'),
        std + abrir + '.flecha{display:inline-block;transition:transform .25s}.desplegable:hover .flecha,.desplegable:focus-within .flecha{transform:rotate(180deg)}');
    D('con triángulo indicador', 'Un ::before con bordes transparentes dibuja un triángulo que apunta a la opción que abre el menú.',
        pasa + nav(), std + abrir + '.submenu{top:calc(100% + 10px)}.submenu::before{content:"";position:absolute;top:-8px;left:24px;border:8px solid transparent;border-top:0;border-bottom-color:white}.desplegable::after{content:"";position:absolute;left:0;right:0;top:100%;height:10px}');
    D('con separadores', 'border-top en cada opción excepto la primera (li + li) separa las opciones con una línea fina.',
        pasa + nav(opciones(['HTML', 'CSS', 'Flexbox', 'Grid'])), std + abrir + '.submenu li + li{border-top:1px solid #e2e8f0}');
    D('con títulos de grupo', 'Elementos li sin enlace hacen de títulos para ordenar las opciones en grupos.',
        pasa + nav(`<li class="titulo">Empezar</li>\n${opciones(['HTML', 'CSS'])}\n<li class="titulo">Avanzado</li>\n${opciones(['Grid', 'Animaciones'])}`),
        std + abrir + '.titulo{padding:8px 16px 4px;font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:1px;color:#94a3b8}.titulo:not(:first-child){border-top:1px solid #e2e8f0;margin-top:6px}');
    D('con iconos', 'Cada opción lleva un símbolo en un span; display: flex y gap los separan del texto.',
        pasa + nav(['✎ Editar', '⧉ Duplicar', '⇩ Descargar', '⌫ Borrar'].map((t) => { const [i, ...r] = t.split(' '); return `<li><a href="#"><span class="icono" aria-hidden="true">${i}</span> ${r.join(' ')}</a></li>`; }).join('\n'), 'Acciones ▾'),
        std + abrir + '.submenu a{display:flex;align-items:center;gap:10px}.icono{width:20px;text-align:center;color:#64748b}');
    D('opción actual marcada', 'aria-current="page" indica la página actual; el CSS la marca con una barra de color a la izquierda.',
        pasa + nav(`<li><a href="#">HTML</a></li>\n<li><a href="#" aria-current="page">CSS</a></li>\n<li><a href="#">Diseño web</a></li>`),
        std + abrir + '.submenu a[aria-current="page"]{font-weight:bold;color:#1d4ed8;box-shadow:inset 4px 0 0 #2563eb;background:#eff6ff}');
    D('tema oscuro', 'Submenú oscuro sobre barra oscura, con el color de acento en la opción activa.',
        pasa + nav(), barra + caja + abrir + '.barra{background:#020617}.submenu{background:#1e293b;box-shadow:0 10px 30px rgba(0,0,0,.5)}.submenu a{color:#cbd5e1}.submenu a:hover,.submenu a:focus{background:#334155;color:#fbbf24}');
    D('barra clara con línea inferior', 'Barra blanca con un borde inferior; la opción abierta se marca con una línea de color debajo.',
        pasa + nav(), std + abrir + '.barra{background:white;border:1px solid #e2e8f0}.menu a{color:#1e293b}.menu > li > a:hover,.menu > li:focus-within > a{background:transparent;box-shadow:inset 0 -3px 0 #2563eb}.submenu{border:1px solid #e2e8f0}');
    D('opciones con descripción', 'Cada opción tiene un título en negrita y una línea de descripción más pequeña.',
        pasa + nav([['HTML', 'La estructura de la página'], ['CSS', 'Colores, cajas y diseño'], ['Grid', 'Maquetación en dos ejes']].map(([t, d]) => `<li><a href="#"><strong>${t}</strong><small>${d}</small></a></li>`).join('\n')),
        std + abrir + '.submenu{min-width:260px}.submenu a{display:grid}.submenu small{color:#64748b}');
    D('con atajos de teclado', 'Cada opción muestra a la derecha un atajo en <kbd>; justify-content: space-between los separa.',
        pasa + nav([['Copiar', 'Ctrl+C'], ['Pegar', 'Ctrl+V'], ['Deshacer', 'Ctrl+Z']].map(([t, k]) => `<li><a href="#">${t} <kbd>${k}</kbd></a></li>`).join('\n'), 'Editar ▾'),
        std + abrir + '.submenu{min-width:220px}.submenu a{display:flex;justify-content:space-between;gap:20px}kbd{font:12px monospace;padding:2px 6px;background:#f1f5f9;border:1px solid #cbd5e1;border-radius:4px;color:#475569}');

    // F. details y summary (8)
    const det = '.caja{max-width:440px;background:white;border-radius:10px;border:1px solid #cbd5e1;overflow:hidden}details{border-bottom:1px solid #e2e8f0}details:last-child{border-bottom:0}summary{padding:14px 16px;font-weight:bold;cursor:pointer}details p{margin:0;padding:0 16px 14px;color:#475569}';
    const faq = (n = 3, attrs = '') => [['¿Necesito instalar algo?', 'No, basta con un navegador y un editor de texto.'], ['¿Cuánto dura el curso?', 'Diez semanas, con dos clases por semana.'], ['¿Hay certificado?', 'Sí, al entregar el proyecto final.']].slice(0, n).map(([q, a]) => `<details${attrs}>\n    <summary>${q}</summary>\n    <p>${a}</p>\n</details>`).join('\n');
    D('details con marcador por defecto', 'Sin CSS extra, <summary> muestra un triángulo que gira al abrir. Es el desplegable más sencillo.',
        `<div class="caja">\n    ${ind(faq(), 4)}\n</div>`, det);
    D('details sin marcador', 'list-style: none en summary (y ::-webkit-details-marker para Safari) quita el triángulo por defecto.',
        `<div class="caja">\n    ${ind(faq(), 4)}\n</div>`, det + 'summary{list-style:none}summary::-webkit-details-marker{display:none}');
    D('details con marcador propio', 'Se quita el marcador y un ::after con «+» se convierte en «−» con details[open].',
        `<div class="caja">\n    ${ind(faq(), 4)}\n</div>`, det + 'summary{list-style:none;display:flex;justify-content:space-between}summary::-webkit-details-marker{display:none}summary::after{content:"+";font-size:20px;line-height:1;color:#2563eb}details[open] summary::after{content:"−"}');
    D('details abierto con open', 'El atributo open hace que el bloque aparezca ya desplegado al cargar la página.',
        `<div class="caja">\n    <details open>\n        <summary>Abierto al cargar</summary>\n        <p>Este bloque lleva el atributo open.</p>\n    </details>\n    <details>\n        <summary>Cerrado al cargar</summary>\n        <p>Este no lo lleva.</p>\n    </details>\n</div>`, det + 'details[open] summary{color:#2563eb}');
    D('acordeón exclusivo con name', 'Varios details con el mismo atributo name funcionan como un acordeón: al abrir uno se cierran los demás.',
        `<div class="caja">\n    ${ind(faq(3, ' name="preguntas"'), 4)}\n</div>`, det + 'details[open]{background:#f8fafc}');
    D('preguntas frecuentes', 'Bloque de preguntas frecuentes con details separados, flecha propia que gira y respuesta con fondo suave.',
        `<h2>Preguntas frecuentes</h2>\n<div class="faq">\n    ${ind(faq(), 4)}\n</div>`,
        '.faq{display:grid;gap:10px;max-width:480px}.faq details{background:white;border-radius:10px;box-shadow:0 1px 3px rgba(0,0,0,.1)}.faq summary{list-style:none;display:flex;justify-content:space-between;padding:16px;font-weight:bold;cursor:pointer}.faq summary::-webkit-details-marker{display:none}.faq summary::after{content:"›";transform:rotate(90deg);transition:transform .2s;font-size:20px;line-height:1}.faq details[open] summary::after{transform:rotate(-90deg)}.faq p{margin:0;padding:0 16px 16px;color:#475569}');
    D('árbol de carpetas', 'details dentro de details crean un árbol que se despliega por niveles, como un explorador de archivos.',
        `<div class="arbol">\n    <details open>\n        <summary>📁 proyecto</summary>\n        <details>\n            <summary>📁 css</summary>\n            <p>📄 estilo.css</p>\n        </details>\n        <details>\n            <summary>📁 imagenes</summary>\n            <p>🖼 logo.svg</p>\n            <p>🖼 portada.svg</p>\n        </details>\n        <p>📄 index.html</p>\n    </details>\n</div>`,
        '.arbol{max-width:320px;padding:14px;background:white;border-radius:10px;font-family:monospace;font-size:15px}.arbol details details,.arbol details p{margin-left:20px}.arbol summary{cursor:pointer;padding:3px 0}.arbol p{margin:3px 0 3px 20px}');
    D('details flotante sobre el contenido', 'position: absolute en el contenido del details hace que el menú flote encima del texto en lugar de empujarlo.',
        `<details class="flotante">\n    <summary>Ordenar por ▾</summary>\n    <ul>\n        ${ind(opciones(['Más recientes', 'Más antiguos', 'Nombre']), 8)}\n    </ul>\n</details>\n<p>Este párrafo no se mueve al abrir el menú porque la lista está posicionada de forma absoluta.</p>`,
        '.flotante{position:relative;display:inline-block}.flotante summary{list-style:none;padding:10px 16px;background:white;border:1px solid #cbd5e1;border-radius:8px;cursor:pointer}.flotante summary::-webkit-details-marker{display:none}.flotante ul{position:absolute;z-index:5;list-style:none;margin:4px 0 0;padding:6px 0;min-width:100%;width:max-content;background:white;border-radius:8px;box-shadow:0 10px 24px rgba(15,23,42,.18)}.flotante a{display:block;padding:8px 14px;color:#1e293b;text-decoration:none}.flotante a:hover{background:#eff6ff}');

    // G. Casos prácticos (20)
    const flot = '.flotante{position:relative;display:inline-block}.flotante > summary{list-style:none;cursor:pointer}.flotante > summary::-webkit-details-marker{display:none}.lista{position:absolute;z-index:5;list-style:none;margin:6px 0 0;padding:6px 0;min-width:200px;background:white;border-radius:10px;box-shadow:0 12px 30px rgba(15,23,42,.18)}.lista a{display:block;padding:10px 16px;color:#1e293b;text-decoration:none}.lista a:hover{background:#f1f5f9}';
    D('menú de usuario', 'Un avatar redondo abre las opciones de la cuenta con details; la lista se alinea a la derecha.',
        `<header class="cabecera">\n    <strong>Mi aula</strong>\n    <details class="flotante">\n        <summary class="avatar" aria-label="Menú de usuario">LM</summary>\n        <ul class="lista derecha">\n            <li class="quien">Lucía Martín<br><small>lucia@ejemplo.com</small></li>\n            ${ind(opciones(['Mi perfil', 'Ajustes', 'Cerrar sesión']), 12)}\n        </ul>\n    </details>\n</header>`,
        flot + '.cabecera{display:flex;justify-content:space-between;align-items:center;padding:10px 16px;background:white;border-radius:12px}.avatar{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;background:#7c3aed;color:white;font-weight:bold}.derecha{right:0}.quien{padding:10px 16px;border-bottom:1px solid #e2e8f0}.quien small{color:#64748b}');
    D('selector de idioma', 'Un details compacto con el idioma actual; lang y hreflang indican el idioma de cada enlace.',
        `<details class="flotante">\n    <summary class="idioma">🌐 ES ▾</summary>\n    <ul class="lista">\n        <li><a href="#" lang="es" hreflang="es">Español</a></li>\n        <li><a href="#" lang="ca" hreflang="ca">Català</a></li>\n        <li><a href="#" lang="eu" hreflang="eu">Euskara</a></li>\n        <li><a href="#" lang="gl" hreflang="gl">Galego</a></li>\n    </ul>\n</details>`,
        flot + '.idioma{padding:8px 14px;border:1px solid #cbd5e1;border-radius:20px;background:white;font-weight:bold}.lista{min-width:160px}');
    D('notificaciones', 'Una campana con contador abre una lista de avisos con hora; los no leídos tienen fondo de color.',
        `<details class="flotante">\n    <summary class="campana" aria-label="Notificaciones">🔔<span>2</span></summary>\n    <ul class="lista avisos">\n        <li class="nuevo"><a href="#">Nueva tarea de CSS<small>hace 5 min</small></a></li>\n        <li class="nuevo"><a href="#">Mensaje del profesor<small>hace 1 h</small></a></li>\n        <li><a href="#">Nota publicada<small>ayer</small></a></li>\n    </ul>\n</details>`,
        flot + '.campana{position:relative;font-size:26px;padding:4px 8px}.campana span{position:absolute;top:0;right:0;min-width:18px;height:18px;display:grid;place-items:center;border-radius:9px;background:#dc2626;color:white;font-size:11px;font-weight:bold}.avisos{width:260px}.avisos a{display:grid}.avisos small{color:#64748b}.nuevo{background:#eff6ff}');
    D('menú de tres puntos', 'El botón ⋯ abre las acciones de una tarjeta; la lista se coloca en la esquina superior derecha.',
        `<article class="tarjeta">\n    <h3>Práctica 4 · Formularios</h3>\n    <p>Entrega el viernes.</p>\n    <details class="flotante acciones">\n        <summary aria-label="Más acciones">⋯</summary>\n        <ul class="lista derecha">\n            ${ind(opciones(['Abrir', 'Compartir', 'Archivar']), 12)}\n        </ul>\n    </details>\n</article>`,
        flot + '.tarjeta{position:relative;max-width:340px;padding:18px;background:white;border-radius:12px}.tarjeta h3{margin:0 0 4px}.acciones{position:absolute;top:10px;right:10px}.acciones summary{width:34px;height:34px;display:grid;place-items:center;border-radius:50%;font-size:20px}.acciones summary:hover{background:#f1f5f9}.derecha{right:0}');
    D('botón dividido', 'Un botón principal y, pegado a él, un details con la flecha que muestra acciones secundarias.',
        `<div class="dividido">\n    <a class="principal" href="#">Guardar</a>\n    <details class="flotante">\n        <summary aria-label="Más opciones de guardado">▾</summary>\n        <ul class="lista derecha">\n            ${ind(opciones(['Guardar como…', 'Guardar copia', 'Exportar']), 12)}\n        </ul>\n    </details>\n</div>`,
        flot + '.dividido{display:inline-flex}.principal,.dividido summary{padding:10px 16px;background:#16a34a;color:white;text-decoration:none;font-weight:bold}.principal{border-radius:8px 0 0 8px}.dividido summary{border-radius:0 8px 8px 0;border-left:1px solid #15803d}.derecha{right:0}');
    D('lista con scroll', 'max-height y overflow-y: auto limitan la altura del desplegable cuando hay muchas opciones.',
        `<details class="flotante">\n    <summary class="boton">Elige provincia ▾</summary>\n    <ul class="lista largo">\n        ${ind(opciones(['Álava', 'Albacete', 'Alicante', 'Almería', 'Asturias', 'Ávila', 'Badajoz', 'Barcelona', 'Burgos', 'Cáceres', 'Cádiz', 'Cantabria']), 8)}\n    </ul>\n</details>`,
        flot + '.boton{padding:10px 16px;background:white;border:1px solid #cbd5e1;border-radius:8px}.largo{max-height:200px;overflow-y:auto}');
    D('con buscador dentro', 'El menú tiene un campo de búsqueda; :focus-within lo mantiene abierto mientras se escribe.',
        `<p class="nota">Pasa el ratón por «Filtrar» y escribe en el campo.</p>\n<div class="desplegable filtro">\n    <button type="button">Filtrar ▾</button>\n    <div class="submenu">\n        <input type="search" placeholder="Buscar etiqueta" aria-label="Buscar etiqueta">\n        <ul>\n            ${ind(opciones(['diseño', 'html', 'css', 'tipografía']), 12)}\n        </ul>\n    </div>\n</div>`,
        caja + abrir + '.filtro{position:relative;display:inline-block}.filtro button{padding:10px 16px;border:1px solid #cbd5e1;border-radius:8px;background:white;font:inherit}.filtro .submenu{padding:10px;min-width:220px}.filtro input{width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:6px;font:inherit}.filtro ul{list-style:none;margin:8px 0 0;padding:0}.filtro a{display:block;text-decoration:none;border-radius:6px}');
    D('menú móvil con botón', 'En pantallas estrechas el menú se oculta y se abre con un details; en anchas se ve siempre en fila.',
        `<nav class="movil">\n    <details>\n        <summary>☰ Menú</summary>\n        <ul>\n            ${ind(opciones(['Inicio', 'Cursos', 'Blog', 'Contacto']), 12)}\n        </ul>\n    </details>\n</nav>`,
        '.movil{max-width:600px;background:#1e293b;border-radius:10px;color:white}.movil summary{padding:14px 18px;font-weight:bold;cursor:pointer;list-style:none}.movil summary::-webkit-details-marker{display:none}.movil ul{list-style:none;margin:0;padding:0 0 8px}.movil a{display:block;padding:12px 18px;color:white;text-decoration:none}.movil a:hover{background:#334155}@media (min-width:700px){.movil summary{display:none}.movil details > ul{display:flex}.movil ul{padding:0}}');
    D('pestaña Más', 'Las pestañas que no caben se agrupan en «Más ▾», un desplegable al final de la fila.',
        `<p class="nota">Pasa el ratón por «Más».</p>\n<nav class="pestanas">\n    <ul class="menu">\n        <li><a href="#" aria-current="page">Resumen</a></li>\n        <li><a href="#">Tareas</a></li>\n        <li><a href="#">Notas</a></li>\n        <li class="desplegable">\n            <a href="#">Más ▾</a>\n            <ul class="submenu derecha">\n                ${ind(opciones(['Archivos', 'Calendario', 'Ajustes']), 16)}\n            </ul>\n        </li>\n    </ul>\n</nav>`,
        caja + abrir + '.pestanas{border-bottom:2px solid #cbd5e1;max-width:520px}.menu{list-style:none;margin:0;padding:0;display:flex}.menu > li{position:relative}.menu > li > a{display:block;padding:12px 16px;color:#475569;text-decoration:none;margin-bottom:-2px;border-bottom:2px solid transparent}.menu > li > a[aria-current]{color:#2563eb;border-bottom-color:#2563eb;font-weight:bold}.menu > li > a:hover{color:#1e293b}.submenu a{display:block;text-decoration:none}.derecha{left:auto;right:0}');
    D('compartir', 'Un botón «Compartir» con un pequeño menú de opciones en fila, que flota encima del contenido.',
        `<p class="nota">Pasa el ratón por «Compartir».</p>\n<div class="desplegable compartir">\n    <button type="button">↗ Compartir</button>\n    <ul class="submenu fila">\n        <li><a href="#">Correo</a></li>\n        <li><a href="#">Enlace</a></li>\n        <li><a href="#">Imprimir</a></li>\n    </ul>\n</div>`,
        caja + abrir + '.compartir{position:relative;display:inline-block;margin-top:70px}.compartir button{padding:10px 16px;border:0;border-radius:8px;background:#0f172a;color:white;font:inherit}.fila{top:auto;bottom:calc(100% + 6px);min-width:0;padding:6px}.desplegable:hover > .fila,.desplegable:focus-within > .fila{display:flex}.fila a{display:block;padding:8px 12px;border-radius:6px;text-decoration:none;white-space:nowrap}');
    D('en cabecera fija', 'La cabecera usa position: sticky; el desplegable sigue funcionando y queda por encima del contenido gracias a z-index.',
        `<header class="fija">\n    ${ind(nav(), 4)}\n</header>\n<main>\n    <p>Desplázate hacia abajo: la cabecera se queda arriba.</p>\n    <p class="relleno">Contenido de la página.</p>\n</main>`,
        std + abrir + '.fija{position:sticky;top:0;z-index:20}main{padding:10px 0}.relleno{height:600px;background:repeating-linear-gradient(#fff 0 40px,#f1f5f9 40px 80px);border-radius:10px;padding:10px}');
    D('filtros con casillas', 'El desplegable contiene casillas; :focus-within lo deja abierto mientras se marcan.',
        `<p class="nota">Pasa el ratón por «Nivel» y marca opciones.</p>\n<div class="desplegable filtro">\n    <button type="button">Nivel ▾</button>\n    <fieldset class="submenu">\n        <legend class="oculto">Nivel</legend>\n        <label><input type="checkbox" checked> Inicial</label>\n        <label><input type="checkbox"> Intermedio</label>\n        <label><input type="checkbox"> Avanzado</label>\n    </fieldset>\n</div>`,
        caja + abrir + '.filtro{position:relative;display:inline-block}.filtro button{padding:10px 16px;border:1px solid #cbd5e1;border-radius:8px;background:white;font:inherit}.filtro .submenu{border:0;padding:10px 14px}.desplegable:hover > .submenu,.desplegable:focus-within > .submenu{display:grid;gap:8px}.oculto{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}');
    D('selector de ordenación con radios', 'Un details con radios: la opción marcada se resalta con :has(:checked).',
        `<details class="flotante">\n    <summary class="boton">Ordenar ▾</summary>\n    <fieldset class="lista">\n        <legend>Ordenar por</legend>\n        <label><input type="radio" name="orden" checked> Relevancia</label>\n        <label><input type="radio" name="orden"> Precio</label>\n        <label><input type="radio" name="orden"> Novedad</label>\n    </fieldset>\n</details>`,
        flot + '.boton{padding:10px 16px;background:white;border:1px solid #cbd5e1;border-radius:8px}.lista{display:grid;gap:2px;border:0;padding:8px}.lista legend{padding:4px 8px;font-size:12px;color:#64748b}.lista label{padding:8px;border-radius:6px;cursor:pointer}.lista label:has(:checked){background:#eff6ff;color:#1d4ed8;font-weight:bold}');
    D('ruta de navegación con desplegable', 'En una ruta de migas, un tramo esconde las secciones hermanas en un desplegable.',
        `<p class="nota">Pasa el ratón por «Cursos».</p>\n<nav class="migas" aria-label="Ruta">\n    <ol class="menu">\n        <li><a href="#">Inicio</a></li>\n        <li class="desplegable">\n            <a href="#">Cursos ▾</a>\n            <ul class="submenu">\n                ${ind(opciones(['Talleres', 'Másteres', 'Cursos cortos']), 16)}\n            </ul>\n        </li>\n        <li aria-current="page">CSS avanzado</li>\n    </ol>\n</nav>`,
        caja + abrir + '.migas .menu{list-style:none;margin:0;padding:0;display:flex;align-items:center}.migas .menu > li{position:relative}.migas .menu > li + li::before{content:"/";margin:0 10px;color:#94a3b8}.migas .menu > li > a{color:#2563eb;text-decoration:none}.migas .submenu{top:calc(100% + 4px)}.submenu a{display:block;text-decoration:none}');
    D('desplegable en dos columnas', 'columns: 2 reparte una lista larga de opciones en dos columnas dentro del mismo submenú.',
        pasa + nav(opciones(['HTML', 'CSS', 'Flexbox', 'Grid', 'Formularios', 'Tablas', 'Animaciones', 'Responsive'])),
        std + abrir + '.submenu{columns:2;column-gap:0;width:340px}.submenu li{break-inside:avoid}');
    D('categorías con colores', 'Cada opción muestra un cuadrado de color hecho con ::before, como etiquetas de categoría.',
        pasa + nav(`<li><a href="#" class="c1">Diseño</a></li>\n<li><a href="#" class="c2">Programación</a></li>\n<li><a href="#" class="c3">Fotografía</a></li>`, 'Categorías ▾'),
        std + abrir + '.submenu a{display:flex;align-items:center;gap:10px}.submenu a::before{content:"";width:12px;height:12px;border-radius:3px;background:var(--color)}.c1{--color:#db2777}.c2{--color:#2563eb}.c3{--color:#16a34a}');
    D('opción peligrosa en rojo', 'La acción de borrar va al final, separada por una línea y en rojo para evitar pulsarla por error.',
        pasa + nav(`<li><a href="#">Renombrar</a></li>\n<li><a href="#">Mover</a></li>\n<li class="peligro"><a href="#">Borrar</a></li>`, 'Archivo ▾'),
        std + abrir + '.peligro{border-top:1px solid #e2e8f0;margin-top:6px;padding-top:6px}.peligro a{color:#dc2626}.peligro a:hover,.peligro a:focus{background:#fef2f2;color:#b91c1c}');
    D('opciones con contador', 'Cada opción lleva a la derecha una insignia con el número de elementos.',
        pasa + nav([['Bandeja', 12], ['Destacados', 3], ['Archivados', 40]].map(([t, n]) => `<li><a href="#">${t} <span class="num">${n}</span></a></li>`).join('\n'), 'Correo ▾'),
        std + abrir + '.submenu a{display:flex;justify-content:space-between;align-items:center}.num{min-width:26px;padding:1px 8px;border-radius:10px;background:#e2e8f0;font-size:12px;text-align:center}');
    D('menú del pie hacia arriba', 'En un pie de página, el desplegable se abre hacia arriba con bottom: 100% para no salirse de la ventana.',
        `<div class="hueco"></div>\n<footer class="pie">\n    <span>© Escuela de práctica</span>\n    <div class="desplegable">\n        <a href="#">Legal ▴</a>\n        <ul class="submenu">\n            ${ind(opciones(['Aviso legal', 'Privacidad', 'Accesibilidad']), 12)}\n        </ul>\n    </div>\n</footer>`,
        caja + abrir + '.hueco{height:160px}.pie{display:flex;justify-content:space-between;align-items:center;padding:14px 18px;background:#0f172a;color:#cbd5e1;border-radius:10px}.pie .desplegable{position:relative}.pie .desplegable > a{color:white;text-decoration:none}.pie .submenu{top:auto;bottom:calc(100% + 8px);left:auto;right:0}.pie .submenu a{display:block;text-decoration:none}');
    D('selector de tema', 'Un details con tres opciones de tema; cada radio muestra un círculo con los colores del tema.',
        `<details class="flotante">\n    <summary class="boton">🎨 Tema ▾</summary>\n    <fieldset class="lista temas">\n        <legend>Tema</legend>\n        <label><input type="radio" name="tema" checked><span class="claro"></span> Claro</label>\n        <label><input type="radio" name="tema"><span class="oscuro"></span> Oscuro</label>\n        <label><input type="radio" name="tema"><span class="sepia"></span> Sepia</label>\n    </fieldset>\n</details>`,
        flot + '.boton{padding:10px 16px;background:white;border:1px solid #cbd5e1;border-radius:8px}.temas{display:grid;gap:4px;border:0;padding:8px}.temas legend{font-size:12px;color:#64748b;padding:4px 8px}.temas label{display:flex;align-items:center;gap:10px;padding:8px;border-radius:6px;cursor:pointer}.temas input{accent-color:#2563eb}.temas span{width:20px;height:20px;border-radius:50%;border:1px solid #94a3b8}.claro{background:linear-gradient(135deg,#fff 50%,#2563eb 50%)}.oscuro{background:linear-gradient(135deg,#0f172a 50%,#fbbf24 50%)}.sepia{background:linear-gradient(135deg,#f5e6c8 50%,#78350f 50%)}');

    // H. Detalles importantes (5)
    D('z-index para no quedar debajo', 'Sin z-index, un elemento posicionado que viene después tapa el submenú. z-index: 10 lo pone por encima.',
        pasa + nav() + '\n<div class="banda">Esta banda tiene position: relative y aparece después en el HTML.</div>',
        std + abrir + '.banda{position:relative;margin-top:10px;padding:30px;background:#fde68a;border-radius:10px}.submenu{z-index:10}');
    D('overflow hidden corta el menú', 'Si un contenedor tiene overflow: hidden, el submenú queda recortado. Arriba falla; abajo se quitó overflow.',
        `<p class="nota">Pasa el ratón por «Cursos» en cada barra.</p>\n<div class="recorta">\n    ${ind(nav(), 4)}\n</div>\n<div class="bien">\n    ${ind(nav(), 4)}\n</div>`,
        std + abrir + '.recorta{overflow:hidden;border-radius:10px;margin-bottom:120px}.recorta .barra{outline:3px solid #dc2626}.bien .barra{outline:3px solid #16a34a}');
    D('puente para no perder el hover', 'Si hay hueco entre la opción y el submenú, el ratón lo cruza y el menú se cierra. Un ::after transparente rellena ese hueco.',
        pasa + nav(), std + abrir + '.submenu{top:calc(100% + 14px)}.desplegable::after{content:"";position:absolute;left:0;right:0;top:100%;height:14px}');
    D('hover solo con ratón', '@media (hover: hover) aplica el desplegable por :hover solo en dispositivos con ratón; en pantallas táctiles queda :focus-within.',
        pasa + nav(), std + '.submenu{display:none}.desplegable:focus-within .submenu{display:block}@media (hover: hover){.desplegable:hover .submenu{display:block}}');
    D('opciones fáciles de tocar', 'min-height: 44px y padding generoso hacen que cada opción se pueda pulsar con el dedo sin fallar.',
        pasa + nav(), std + abrir + '.submenu a{min-height:44px;display:flex;align-items:center;padding:12px 18px;font-size:16px}');
}
