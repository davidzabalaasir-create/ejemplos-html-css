// Transiciones: 110 ejemplos.
export default function transiciones({ add }) {
    const category = 'Transiciones';
    const base = 'body{background:#f8fafc;color:#1e293b}.nota{color:#64748b;font-size:14px;margin:0 0 16px}';
    const T = (o) => add({ category, ...o, css: base + o.css });
    const caja = '.caja{width:180px;padding:24px;background:#2563eb;color:white;border-radius:10px;text-align:center;font-weight:bold}';

    // 1. transition-timing-function (12)
    const curvas = [
        ['ease', 'ease', 'Empieza despacio, acelera y frena al final. Es el valor por defecto.'],
        ['linear', 'linear', 'Velocidad constante de principio a fin.'],
        ['ease-in', 'ease-in', 'Empieza despacio y acelera hasta el final.'],
        ['ease-out', 'ease-out', 'Empieza rápido y frena al llegar.'],
        ['ease-in-out', 'ease-in-out', 'Arranca y frena con suavidad; muy natural para movimientos de ida y vuelta.'],
        ['step-start', 'step-start', 'Salta al valor final en cuanto empieza la transición.'],
        ['step-end', 'step-end', 'Se queda quieto todo el tiempo y salta al final.'],
        ['steps(4)', 'steps(4)', 'Avanza en 4 saltos iguales, como un reloj.'],
        ['steps(4, jump-both)', 'steps(4, jump-both)', 'Hace saltos también al principio y al final del recorrido.'],
        ['cubic-bezier con rebote', 'cubic-bezier(.68,-0.55,.27,1.55)', 'Retrocede un poco, se pasa de largo y vuelve: efecto de rebote.'],
        ['cubic-bezier de salida suave', 'cubic-bezier(.25,1,.5,1)', 'Curva a medida: sale muy rápido y se posa despacio.'],
        ['cubic-bezier de arranque fuerte', 'cubic-bezier(.7,0,.84,0)', 'Curva a medida: tarda en arrancar y termina de golpe.'],
    ];
    for (const [nombre, valor, exp] of curvas) {
        T({
            name: 'Transición · ' + nombre,
            tip: 'transition-timing-function: ' + valor + '. ' + exp,
            body: `
                <p class="nota">Pasa el ratón por el recuadro: las dos bolas tardan 1,5 s, pero se mueven con curvas distintas.</p>
                <div class="carrera">
                    <div class="fila"><span class="etiqueta">linear</span><span class="bola"></span></div>
                    <div class="fila"><span class="etiqueta">${valor.startsWith('cubic') ? 'cubic-bezier' : valor}</span><span class="bola prueba"></span></div>
                </div>`,
            css: `.carrera{max-width:440px;padding:16px;background:white;border:1px solid #cbd5e1;border-radius:12px}
                .fila{display:flex;align-items:center;gap:12px;margin:10px 0}
                .etiqueta{width:110px;font:13px monospace;color:#475569}
                .bola{width:28px;height:28px;border-radius:50%;background:#94a3b8;transition:transform 1.5s linear}
                .prueba{background:#2563eb;transition-timing-function:${valor}}
                .carrera:hover .bola{transform:translateX(250px)}`,
        });
    }

    // 2. transition-duration (6)
    for (const [d, exp] of [['0s', 'Sin duración: el cambio es instantáneo, no hay transición.'], ['0.2s', 'Muy rápida: ideal para botones y enlaces.'], ['0.5s', 'Duración media, cómoda para la mayoría de efectos.'], ['1s', 'Un segundo: el cambio se aprecia claramente.'], ['2s', 'Lenta: útil para efectos decorativos.'], ['4s', 'Muy lenta: se nota cada paso del cambio.']]) {
        T({
            name: 'Transición · duración ' + d,
            tip: 'transition-duration: ' + d + '. ' + exp,
            body: `
                <p class="nota">Pasa el ratón por la barra para llenarla.</p>
                <div class="barra"><div class="relleno">${d}</div></div>`,
            css: `.barra{max-width:420px;height:44px;background:#e2e8f0;border-radius:22px;overflow:hidden}
                .relleno{width:20%;height:100%;padding:0 16px;display:flex;align-items:center;background:#16a34a;color:white;font-weight:bold;transition-property:width;transition-duration:${d}}
                .barra:hover .relleno{width:100%}`,
        });
    }

    // 3. transition-delay (4)
    T({
        name: 'Transición · retardo de 0,3 s',
        tip: 'transition-delay: 0.3s. El cambio espera 0,3 segundos antes de empezar; evita efectos al pasar el ratón sin querer.',
        body: `<p class="nota">Deja el ratón encima un momento.</p>\n<div class="caja">Espero 0,3 s</div>`,
        css: caja + '.caja{transition:background-color .4s ease;transition-delay:.3s}.caja:hover{background:#f59e0b}',
    });
    T({
        name: 'Transición · retardo de 1 s',
        tip: 'transition: transform .5s ease 1s. El cuarto valor de la forma abreviada es el retardo.',
        body: `<p class="nota">Pasa el ratón y espera un segundo.</p>\n<div class="caja">Me muevo al rato</div>`,
        css: caja + '.caja{transition:transform .5s ease 1s}.caja:hover{transform:translateX(120px)}',
    });
    T({
        name: 'Transición · retardo solo al salir',
        tip: 'Con transition-delay en el estado normal y 0s en :hover, el efecto entra al momento y tarda en desaparecer.',
        body: `<p class="nota">Entra y sal con el ratón: al salir, el color espera 1 segundo.</p>\n<div class="caja">Entro rápido, salgo tarde</div>`,
        css: caja + '.caja{transition:background-color .3s;transition-delay:1s}.caja:hover{background:#db2777;transition-delay:0s}',
    });
    T({
        name: 'Transición · lista escalonada',
        tip: 'Cada elemento usa un transition-delay mayor con :nth-child, así los cambios aparecen uno detrás de otro.',
        body: `
            <p class="nota">Pasa el ratón por la lista.</p>
            <ul class="lista">
                <li>Primero</li>
                <li>Segundo</li>
                <li>Tercero</li>
                <li>Cuarto</li>
                <li>Quinto</li>
            </ul>`,
        css: `.lista{list-style:none;padding:16px;margin:0;max-width:360px;background:white;border-radius:12px;border:1px solid #cbd5e1}
            .lista li{padding:8px 12px;margin:6px 0;background:#e0e7ff;border-radius:6px;transition:transform .4s ease,background-color .4s ease}
            .lista:hover li{transform:translateX(40px);background:#a5b4fc}
            .lista li:nth-child(2){transition-delay:.1s}
            .lista li:nth-child(3){transition-delay:.2s}
            .lista li:nth-child(4){transition-delay:.3s}
            .lista li:nth-child(5){transition-delay:.4s}`,
    });

    // 4. Una propiedad cada vez (26)
    const props = [
        ['background-color', 'background-color', '', 'background-color:#f59e0b', 'El color de fondo cambia poco a poco.'],
        ['color del texto', 'color', 'background:#1e293b', 'color:#fde68a', 'El color de las letras cambia con suavidad.'],
        ['width', 'width', '', 'width:300px', 'La anchura crece desde 180px hasta 300px.'],
        ['height', 'height', 'height:80px', 'height:160px', 'La altura crece de 80px a 160px.'],
        ['padding', 'padding', 'padding:12px', 'padding:40px', 'El relleno interior aumenta y la caja se hace más grande.'],
        ['border-radius', 'border-radius', 'height:180px;display:grid;place-items:center', 'border-radius:50%', 'Las esquinas se redondean hasta formar un círculo.'],
        ['border-color', 'border-color', 'background:white;color:#1e293b;border:4px solid #cbd5e1', 'border-color:#2563eb', 'Solo cambia el color del borde.'],
        ['border-width', 'border-width', 'background:white;color:#1e293b;border:2px solid #2563eb', 'border-width:12px', 'El borde se ensancha; con box-sizing: border-box la caja no crece.'],
        ['box-shadow', 'box-shadow', 'background:white;color:#1e293b;box-shadow:0 1px 2px rgba(0,0,0,.2)', 'box-shadow:0 18px 30px rgba(15,23,42,.25)', 'La sombra se hace grande y suave, parece que la caja se acerca.'],
        ['opacity', 'opacity', '', 'opacity:.3', 'La caja se vuelve casi transparente.'],
        ['letter-spacing', 'letter-spacing', '', 'letter-spacing:6px', 'Las letras se separan entre sí.'],
        ['word-spacing', 'word-spacing', 'width:300px', 'word-spacing:14px', 'Aumenta el espacio entre palabras.'],
        ['font-size', 'font-size', 'font-size:18px', 'font-size:28px', 'El tamaño del texto crece.'],
        ['line-height', 'line-height', 'width:300px;text-align:left;font-weight:normal;line-height:1.2', 'line-height:2', 'El interlineado del párrafo se abre.'],
        ['outline-offset', 'outline-offset', 'outline:3px solid #2563eb;outline-offset:0', 'outline-offset:10px', 'El contorno se separa de la caja.'],
        ['filter blur', 'filter', 'filter:blur(0)', 'filter:blur(4px)', 'filter: blur() desenfoca la caja.'],
        ['filter brightness', 'filter', 'filter:brightness(1)', 'filter:brightness(1.5)', 'filter: brightness() aclara la caja.'],
        ['text-shadow', 'text-shadow', 'background:#0f172a;color:#bfdbfe;text-shadow:0 0 0 transparent', 'text-shadow:0 0 12px #60a5fa', 'El texto brilla como un neón.'],
        ['margin-left', 'margin-left', '', 'margin-left:120px', 'El margen izquierdo empuja la caja hacia la derecha.'],
        ['top con position relative', 'top', 'position:relative;top:0', 'top:30px', 'Con position: relative, la propiedad top se puede animar para bajar la caja.'],
        ['background-position', 'background-position', 'background:linear-gradient(90deg,#2563eb 50%,#f59e0b 50%);background-size:200% 100%;background-position:0 0', 'background-position:-100% 0', 'Un degradado al doble de ancho se desplaza y cambia el color.'],
        ['clip-path', 'clip-path', 'height:180px;display:grid;place-items:center;background:linear-gradient(135deg,#2563eb,#db2777);clip-path:circle(35% at 50% 50%)', 'clip-path:circle(75% at 50% 50%)', 'El recorte circular se agranda y muestra toda la caja.'],
        ['text-decoration-color', 'text-decoration-color', 'background:white;color:#1e293b;text-decoration:underline 3px;text-decoration-color:transparent', 'text-decoration-color:#db2777', 'El subrayado aparece cambiando de transparente a color.'],
        ['text-underline-offset', 'text-underline-offset', 'background:white;color:#1e293b;text-decoration:underline 2px #2563eb;text-underline-offset:2px', 'text-underline-offset:10px', 'El subrayado se separa del texto.'],
        ['rotate (propiedad individual)', 'rotate', '', 'rotate:15deg', 'La propiedad rotate gira sin escribir transform.'],
        ['scale (propiedad individual)', 'scale', '', 'scale:1.2', 'La propiedad scale agranda sin escribir transform.'],
        ['translate (propiedad individual)', 'translate', '', 'translate:60px 10px', 'La propiedad translate mueve en X y en Y sin escribir transform.'],
    ];
    for (const [nombre, prop, extra, hover, exp] of props) {
        T({
            name: 'Transición de ' + nombre,
            tip: 'transition: ' + prop + ' .5s ease. ' + exp,
            body: `<p class="nota">Pasa el ratón por la caja.</p>\n<div class="caja">${prop === 'line-height' ? 'Un párrafo con varias líneas de texto para notar cómo se abre el interlineado.' : 'Pasa por aquí'}</div>`,
            css: caja + `.caja{${extra};transition:${prop} .5s ease}.caja:hover{${hover}}`,
        });
    }
    T({
        name: 'Transición de gap',
        tip: 'transition: gap .4s ease. El hueco entre los elementos flexibles crece al pasar el ratón.',
        body: `<p class="nota">Pasa el ratón por la fila.</p>\n<div class="fila">\n    <span>A</span>\n    <span>B</span>\n    <span>C</span>\n    <span>D</span>\n</div>`,
        css: '.fila{display:flex;gap:4px;padding:12px;background:white;border:1px solid #cbd5e1;border-radius:10px;width:max-content;transition:gap .4s ease}.fila span{width:48px;height:48px;display:grid;place-items:center;background:#2563eb;color:white;border-radius:8px}.fila:hover{gap:24px}',
    });
    T({
        name: 'Transición de flex-grow',
        tip: 'transition: flex-grow .5s. La columna sobre la que está el ratón crece y las demás se encogen.',
        body: `<p class="nota">Pasa el ratón por cada panel.</p>\n<div class="paneles">\n    <div>Uno</div>\n    <div>Dos</div>\n    <div>Tres</div>\n</div>`,
        css: '.paneles{display:flex;gap:8px;max-width:520px;height:140px}.paneles div{flex-grow:1;flex-basis:0;display:grid;place-items:center;background:#0ea5e9;color:white;border-radius:10px;font-weight:bold;transition:flex-grow .5s ease}.paneles div:nth-child(2){background:#6366f1}.paneles div:nth-child(3){background:#db2777}.paneles div:hover{flex-grow:3}',
    });

    // 5. transform (9)
    const trans = [
        ['translateX', 'translateX(60px)', 'Mueve la caja 60px hacia la derecha.'],
        ['translateY', 'translateY(-14px)', 'Sube la caja 14px: un valor negativo va hacia arriba.'],
        ['rotate 45 grados', 'rotate(45deg)', 'Gira la caja 45 grados en el sentido de las agujas del reloj.'],
        ['rotate 180 grados', 'rotate(180deg)', 'Da media vuelta: el texto queda boca abajo.'],
        ['scale para agrandar', 'scale(1.25)', 'Agranda la caja un 25 % sin mover lo que tiene alrededor.'],
        ['scale para encoger', 'scale(.8)', 'Encoge la caja al 80 %.'],
        ['skewX', 'skewX(-15deg)', 'Inclina la caja hacia un lado.'],
    ];
    for (const [nombre, valor, exp] of trans) {
        T({
            name: 'Transición · transform ' + nombre,
            tip: 'transform: ' + valor + ' con transition: transform .4s. ' + exp,
            body: `<p class="nota">Pasa el ratón por la caja.</p>\n<div class="zona">\n    <div class="caja">${valor}</div>\n</div>`,
            css: caja + `.zona{padding:30px;background:white;border:1px dashed #94a3b8;border-radius:12px;width:max-content}.caja{transition:transform .4s ease}.caja:hover{transform:${valor}}`,
        });
    }
    T({
        name: 'Transición · varias transformaciones juntas',
        tip: 'transform admite varias funciones separadas por espacios. El orden importa: no es lo mismo girar y mover que mover y girar.',
        body: `<p class="nota">Pasa el ratón por cada caja.</p>\n<div class="dos">\n    <div class="caja a">rotate y translate</div>\n    <div class="caja b">translate y rotate</div>\n</div>`,
        css: caja + '.dos{display:flex;gap:30px;padding:30px 30px 90px}.caja{transition:transform .6s ease}.a:hover{transform:rotate(45deg) translateX(60px)}.b{background:#db2777}.b:hover{transform:translateX(60px) rotate(45deg)}',
    });
    T({
        name: 'Transición · tarjeta que se voltea',
        tip: 'perspective, transform: rotateY(180deg) y backface-visibility: hidden crean una tarjeta con dos caras.',
        body: `
            <p class="nota">Pasa el ratón por la tarjeta.</p>
            <div class="tarjeta">
                <div class="giro">
                    <div class="cara frente">Pregunta: ¿qué propiedad gira en 3D?</div>
                    <div class="cara detras">Respuesta: transform: rotateY()</div>
                </div>
            </div>`,
        css: '.tarjeta{width:260px;height:160px;perspective:800px}.giro{position:relative;width:100%;height:100%;transition:transform .8s ease;transform-style:preserve-3d}.tarjeta:hover .giro{transform:rotateY(180deg)}.cara{position:absolute;inset:0;display:grid;place-items:center;padding:20px;text-align:center;border-radius:14px;backface-visibility:hidden;font-weight:bold}.frente{background:#2563eb;color:white}.detras{background:#fde68a;color:#78350f;transform:rotateY(180deg)}',
    });

    // 6. transform-origin (6)
    const origenes = [
        ['center', 'center', '50%', '50%', 'Es el valor por defecto: gira sobre su centro.'],
        ['top left', 'top left', '0', '0', 'Gira sobre la esquina superior izquierda.'],
        ['bottom right', 'bottom right', '100%', '100%', 'Gira sobre la esquina inferior derecha.'],
        ['left center', 'left center', '0', '50%', 'Gira como una puerta sujeta por el lado izquierdo.'],
        ['bottom center', 'bottom center', '50%', '100%', 'Gira sobre el centro del lado inferior, como un péndulo al revés.'],
        ['fuera de la caja', '-40px -40px', '-40px', '-40px', 'El punto de giro puede estar fuera del elemento.'],
    ];
    for (const [nombre, valor, x, y, exp] of origenes) {
        T({
            name: 'Transición · transform-origin ' + nombre,
            tip: 'transform-origin: ' + valor + '. ' + exp + ' El punto rojo marca el origen.',
            body: `<p class="nota">Pasa el ratón por la zona gris.</p>\n<div class="zona">\n    <div class="caja">rotate(25deg)</div>\n</div>`,
            css: caja + `.zona{padding:60px;background:#e2e8f0;border-radius:12px;width:max-content}.caja{position:relative;transform-origin:${valor};transition:transform .6s ease}.caja::after{content:"";position:absolute;left:${x};top:${y};width:12px;height:12px;margin:-6px 0 0 -6px;background:#dc2626;border:2px solid white;border-radius:50%}.zona:hover .caja{transform:rotate(25deg)}`,
        });
    }

    // 7. Casos prácticos (38)
    const P = (name, tip, body, css) => T({ name: 'Transición · ' + name, tip, body, css });
    const boton = '.boton{display:inline-block;padding:14px 26px;border-radius:8px;font-weight:bold;text-decoration:none;border:0;font-size:16px;cursor:pointer}';

    P('botón que se eleva', 'Al pasar el ratón, translateY(-4px) y una sombra mayor hacen que el botón parezca levantarse.',
        `<a class="boton" href="#">Empezar ahora</a>`,
        boton + '.boton{background:#2563eb;color:white;box-shadow:0 2px 4px rgba(0,0,0,.15);transition:transform .2s ease,box-shadow .2s ease}.boton:hover{transform:translateY(-4px);box-shadow:0 10px 20px rgba(37,99,235,.35)}');
    P('botón con relleno desde la izquierda', 'Un degradado de un solo color con background-size de 0% a 100% rellena el botón de izquierda a derecha.',
        `<a class="boton" href="#">Ver catálogo</a>`,
        boton + '.boton{color:#2563eb;border:2px solid #2563eb;background:linear-gradient(#2563eb,#2563eb) no-repeat left / 0% 100%;transition:background-size .4s ease,color .4s ease}.boton:hover{background-size:100% 100%;color:white}');
    P('botón con relleno desde abajo', 'El fondo sube desde abajo cambiando background-size de 100% 0% a 100% 100%.',
        `<a class="boton" href="#">Suscribirme</a>`,
        boton + '.boton{color:#16a34a;border:2px solid #16a34a;background:linear-gradient(#16a34a,#16a34a) no-repeat bottom / 100% 0%;transition:background-size .35s ease,color .35s ease}.boton:hover{background-size:100% 100%;color:white}');
    P('botón de contorno que se rellena', 'Un botón solo con borde pasa a botón relleno cambiando background-color y color.',
        `<button class="boton" type="button">Más información</button>`,
        boton + '.boton{background:transparent;color:#7c3aed;border:2px solid #7c3aed;transition:background-color .3s,color .3s}.boton:hover{background-color:#7c3aed;color:white}');
    P('botón que se hunde al pulsar', 'La pseudoclase :active baja el botón y reduce la sombra mientras se mantiene pulsado.',
        `<p class="nota">Haz clic y mantén pulsado.</p>\n<button class="boton" type="button">Púlsame</button>`,
        boton + '.boton{background:#f59e0b;color:#422006;box-shadow:0 6px 0 #b45309;transition:transform .1s,box-shadow .1s}.boton:active{transform:translateY(6px);box-shadow:0 0 0 #b45309}');
    P('subrayado desde la izquierda', 'Un ::after con width de 0 a 100% dibuja el subrayado del enlace de izquierda a derecha.',
        `<nav class="menu">\n    <a href="#">Inicio</a>\n    <a href="#">Cursos</a>\n    <a href="#">Contacto</a>\n</nav>`,
        '.menu{display:flex;gap:28px}.menu a{position:relative;color:#1e293b;text-decoration:none;font-weight:bold;padding:4px 0}.menu a::after{content:"";position:absolute;left:0;bottom:0;width:0;height:3px;background:#2563eb;transition:width .3s ease}.menu a:hover::after{width:100%}');
    P('subrayado desde el centro', 'transform: scaleX(0) a scaleX(1) con transform-origin: center hace crecer la línea desde el centro.',
        `<nav class="menu">\n    <a href="#">Inicio</a>\n    <a href="#">Cursos</a>\n    <a href="#">Contacto</a>\n</nav>`,
        '.menu{display:flex;gap:28px}.menu a{position:relative;color:#1e293b;text-decoration:none;font-weight:bold;padding:4px 0}.menu a::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:#db2777;transform:scaleX(0);transform-origin:center;transition:transform .3s ease}.menu a:hover::after{transform:scaleX(1)}');
    P('subrayado que entra y sale por lados distintos', 'Cambiando transform-origin entre el estado normal y :hover, la línea entra por la izquierda y sale por la derecha.',
        `<nav class="menu">\n    <a href="#">Inicio</a>\n    <a href="#">Cursos</a>\n    <a href="#">Contacto</a>\n</nav>`,
        '.menu{display:flex;gap:28px}.menu a{position:relative;color:#1e293b;text-decoration:none;font-weight:bold;padding:4px 0}.menu a::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:#16a34a;transform:scaleX(0);transform-origin:right;transition:transform .35s ease}.menu a:hover::after{transform:scaleX(1);transform-origin:left}');
    P('enlace con flecha que avanza', 'La flecha es un span que se desplaza con translateX cuando el ratón pasa por el enlace.',
        `<a class="enlace" href="#">Leer el artículo <span>→</span></a>`,
        '.enlace{font-size:18px;color:#2563eb;font-weight:bold;text-decoration:none}.enlace span{display:inline-block;transition:transform .25s ease}.enlace:hover span{transform:translateX(8px)}');
    P('tarjeta que se eleva', 'La tarjeta sube y gana sombra al pasar el ratón. Útil en listados de productos o artículos.',
        `<div class="tarjetas">\n    <article class="tarjeta">\n        <h2>Curso de HTML</h2>\n        <p>Estructura de páginas desde cero.</p>\n    </article>\n    <article class="tarjeta">\n        <h2>Curso de CSS</h2>\n        <p>Colores, cajas y diseño.</p>\n    </article>\n</div>`,
        '.tarjetas{display:flex;gap:20px;flex-wrap:wrap}.tarjeta{width:220px;padding:20px;background:white;border-radius:14px;box-shadow:0 1px 3px rgba(0,0,0,.12);transition:transform .25s ease,box-shadow .25s ease}.tarjeta h2{margin:0 0 6px;font-size:18px}.tarjeta p{margin:0;color:#64748b}.tarjeta:hover{transform:translateY(-6px);box-shadow:0 16px 30px rgba(15,23,42,.15)}');
    P('zoom de imagen dentro del marco', 'El marco tiene overflow: hidden y la imagen hace transform: scale(1.15): crece sin salirse.',
        `<div class="marco">\n    <img src="imagen.svg" alt="Paisaje de montañas">\n</div>`,
        '.marco{width:320px;height:200px;overflow:hidden;border-radius:14px}.marco img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s ease}.marco:hover img{transform:scale(1.15)}');
    P('capa de texto sobre la imagen', 'Una capa absoluta con opacity: 0 aparece encima de la imagen al pasar el ratón.',
        `<figure class="foto">\n    <img src="imagen.svg" alt="Paisaje de montañas">\n    <figcaption>Montañas al amanecer</figcaption>\n</figure>`,
        '.foto{position:relative;width:320px;margin:0;border-radius:14px;overflow:hidden}.foto img{display:block;width:100%}.foto figcaption{position:absolute;inset:0;display:grid;place-items:center;background:rgba(15,23,42,.6);color:white;font-size:20px;font-weight:bold;opacity:0;transition:opacity .4s ease}.foto:hover figcaption{opacity:1}');
    P('pie de foto que sube', 'El pie de foto empieza fuera de la imagen con translateY(100%) y sube a su sitio.',
        `<figure class="foto">\n    <img src="imagen.svg" alt="Paisaje de montañas">\n    <figcaption>Ruta por la sierra · 12 km</figcaption>\n</figure>`,
        '.foto{position:relative;width:320px;margin:0;border-radius:14px;overflow:hidden}.foto img{display:block;width:100%}.foto figcaption{position:absolute;left:0;right:0;bottom:0;padding:14px;background:rgba(255,255,255,.92);color:#0f172a;font-weight:bold;transform:translateY(100%);transition:transform .35s ease}.foto:hover figcaption{transform:translateY(0)}');
    P('galería de grises a color', 'filter: grayscale(1) deja las fotos en gris; al pasar el ratón vuelven a color.',
        `<div class="galeria">\n    <img src="imagen.svg" alt="Paisaje 1">\n    <img src="imagen.svg" alt="Paisaje 2">\n    <img src="imagen.svg" alt="Paisaje 3">\n</div>`,
        '.galeria{display:flex;flex-wrap:wrap;gap:12px}.galeria img{width:150px;border-radius:10px;filter:grayscale(1);transition:filter .4s ease,transform .4s ease}.galeria img:hover{filter:grayscale(0);transform:scale(1.05)}');
    P('tooltip que aparece', 'El mensaje usa opacity, visibility y translateY. visibility evita que se pueda pulsar cuando está oculto.',
        `<p class="nota">Pasa el ratón por el botón.</p>\n<span class="ayuda">\n    <button type="button">?</button>\n    <span class="globo">Esto es una ayuda corta</span>\n</span>`,
        '.ayuda{position:relative;display:inline-block;margin-top:50px}.ayuda button{width:40px;height:40px;border-radius:50%;border:0;background:#2563eb;color:white;font-size:18px;font-weight:bold}.globo{position:absolute;bottom:calc(100% + 10px);left:50%;width:180px;margin-left:-90px;padding:8px 10px;background:#0f172a;color:white;font-size:13px;text-align:center;border-radius:6px;opacity:0;visibility:hidden;transform:translateY(6px);transition:opacity .25s,transform .25s,visibility .25s}.ayuda:hover .globo,.ayuda:focus-within .globo{opacity:1;visibility:visible;transform:translateY(0)}');
    P('acordeón con max-height', 'Una casilla oculta controla el panel: max-height pasa de 0 a un valor suficiente y la transición lo despliega.',
        `<div class="acordeon">\n    <input type="checkbox" id="panel1">\n    <label for="panel1">¿Qué es una transición?</label>\n    <div class="contenido">\n        <p>Es el cambio suave entre dos estados de un elemento, por ejemplo al pasar el ratón.</p>\n    </div>\n</div>`,
        '.acordeon{max-width:420px;background:white;border:1px solid #cbd5e1;border-radius:10px;overflow:hidden}.acordeon input{position:absolute;opacity:0}.acordeon label{display:block;padding:14px 16px;font-weight:bold;cursor:pointer;background:#eff6ff}.acordeon input:focus-visible + label{outline:3px solid #2563eb}.contenido{max-height:0;overflow:hidden;padding:0 16px;transition:max-height .4s ease}.acordeon input:checked ~ .contenido{max-height:200px}');
    P('interruptor', 'Una casilla con appearance: none y un ::before que se desplaza con translateX funciona como interruptor.',
        `<label class="interruptor">\n    <input type="checkbox">\n    Modo oscuro\n</label>`,
        '.interruptor{display:flex;align-items:center;gap:12px;font-weight:bold;cursor:pointer}.interruptor input{appearance:none;width:56px;height:30px;margin:0;background:#cbd5e1;border-radius:15px;position:relative;cursor:pointer;transition:background-color .3s}.interruptor input::before{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;background:white;border-radius:50%;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:transform .3s}.interruptor input:checked{background:#16a34a}.interruptor input:checked::before{transform:translateX(26px)}.interruptor input:focus-visible{outline:3px solid #2563eb;outline-offset:2px}');
    P('icono de menú que se convierte en X', 'Tres barras; al marcar la casilla oculta, la primera y la tercera giran 45° y la del centro desaparece.',
        `<p class="nota">Haz clic en el icono.</p>\n<input type="checkbox" id="menu" class="oculto">\n<label for="menu" class="hamburguesa" aria-label="Abrir menú">\n    <span></span>\n    <span></span>\n    <span></span>\n</label>`,
        '.oculto{position:absolute;opacity:0}.hamburguesa{display:inline-flex;flex-direction:column;justify-content:space-between;width:44px;height:34px;padding:4px;cursor:pointer}.hamburguesa span{height:4px;background:#0f172a;border-radius:2px;transition:transform .3s ease,opacity .3s ease}#menu:checked + .hamburguesa span:nth-child(1){transform:translateY(11px) rotate(45deg)}#menu:checked + .hamburguesa span:nth-child(2){opacity:0}#menu:checked + .hamburguesa span:nth-child(3){transform:translateY(-11px) rotate(-45deg)}#menu:focus-visible + .hamburguesa{outline:3px solid #2563eb}');
    P('buscador que se ensancha', 'El campo de búsqueda pasa de 160px a 300px de ancho cuando recibe el foco.',
        `<p class="nota">Haz clic dentro del campo.</p>\n<input class="buscar" type="search" placeholder="Buscar…" aria-label="Buscar">`,
        '.buscar{width:160px;padding:10px 14px;border:2px solid #cbd5e1;border-radius:20px;font-size:15px;transition:width .4s ease,border-color .4s ease}.buscar:focus{width:300px;border-color:#2563eb;outline:none}');
    P('etiqueta flotante', 'La etiqueta está dentro del campo y sube cuando el campo tiene foco o texto (:placeholder-shown).',
        `<div class="campo">\n    <input id="nombre" type="text" placeholder=" ">\n    <label for="nombre">Tu nombre</label>\n</div>`,
        '.campo{position:relative;width:300px;margin-top:10px}.campo input{width:100%;padding:20px 12px 8px;font-size:16px;border:2px solid #cbd5e1;border-radius:8px;background:white}.campo label{position:absolute;left:12px;top:14px;color:#64748b;pointer-events:none;transition:transform .2s ease,font-size .2s ease,color .2s ease;transform-origin:left}.campo input:focus{outline:none;border-color:#2563eb}.campo input:focus + label,.campo input:not(:placeholder-shown) + label{transform:translateY(-10px);font-size:12px;color:#2563eb}');
    P('barras de habilidades', 'Cada barra crece hasta su porcentaje cuando el ratón está sobre el bloque.',
        `<p class="nota">Pasa el ratón por el bloque.</p>\n<div class="habilidades">\n    <p>HTML</p>\n    <div class="barra"><span class="html"></span></div>\n    <p>CSS</p>\n    <div class="barra"><span class="css"></span></div>\n    <p>Diseño</p>\n    <div class="barra"><span class="diseno"></span></div>\n</div>`,
        '.habilidades{max-width:380px;padding:16px;background:white;border-radius:12px;border:1px solid #cbd5e1}.habilidades p{margin:8px 0 4px;font-weight:bold}.barra{height:12px;background:#e2e8f0;border-radius:6px;overflow:hidden}.barra span{display:block;height:100%;width:0;background:#2563eb;transition:width 1s ease}.habilidades:hover .html{width:90%}.habilidades:hover .css{width:75%}.habilidades:hover .diseno{width:55%;background:#db2777}');
    P('indicador de menú que se desliza', 'Con :has() la barra inferior sabe qué enlace tiene el ratón encima y se mueve hasta él con una transición.',
        `<nav class="menu">\n    <a href="#">Inicio</a>\n    <a href="#">Cursos</a>\n    <a href="#">Blog</a>\n    <a href="#">Contacto</a>\n    <span class="indicador"></span>\n</nav>`,
        '.menu{position:relative;display:flex;width:100%;max-width:480px;background:white;border-radius:10px;border:1px solid #cbd5e1}.menu a{flex:1;padding:14px 0;text-align:center;color:#1e293b;text-decoration:none;font-weight:bold}.indicador{position:absolute;left:0;bottom:0;width:25%;height:4px;background:#2563eb;border-radius:2px;transition:transform .3s ease}.menu:has(a:nth-child(2):hover) .indicador{transform:translateX(100%)}.menu:has(a:nth-child(3):hover) .indicador{transform:translateX(200%)}.menu:has(a:nth-child(4):hover) .indicador{transform:translateX(300%)}');
    P('panel lateral que se abre', 'El panel está fuera de la pantalla con translateX(-100%) y entra al marcar la casilla del botón.',
        `<input type="checkbox" id="abrir" class="oculto">\n<label for="abrir" class="boton">☰ Abrir panel</label>\n<aside class="panel">\n    <label for="abrir" class="cerrar">✕ Cerrar</label>\n    <a href="#">Perfil</a>\n    <a href="#">Ajustes</a>\n    <a href="#">Salir</a>\n</aside>`,
        boton + '.oculto{position:absolute;opacity:0}.boton{background:#0f172a;color:white}.panel{position:fixed;top:0;left:0;bottom:0;width:240px;padding:20px;background:#1e293b;display:flex;flex-direction:column;gap:14px;transform:translateX(-100%);transition:transform .35s ease;box-shadow:4px 0 20px rgba(0,0,0,.3)}.panel a{color:white;text-decoration:none}.cerrar{color:#fca5a5;cursor:pointer;font-weight:bold}#abrir:checked ~ .panel{transform:translateX(0)}');
    P('botón redondo que muestra su texto', 'El botón mide lo mismo que su icono y, al pasar el ratón, crece su max-width y aparece el texto.',
        `<a class="redondo" href="#">\n    <span class="icono">+</span>\n    <span class="texto">Añadir a la lista</span>\n</a>`,
        '.redondo{display:inline-flex;align-items:center;max-width:52px;height:52px;overflow:hidden;white-space:nowrap;background:#16a34a;color:white;border-radius:26px;text-decoration:none;font-weight:bold;transition:max-width .4s ease}.icono{flex:0 0 52px;text-align:center;font-size:26px}.texto{padding-right:20px}.redondo:hover{max-width:260px}');
    P('cambio entre dos degradados', 'Los degradados no se pueden interpolar; el truco es un ::before con el otro degradado que pasa de opacity 0 a 1.',
        `<div class="degradado">Pasa el ratón</div>`,
        '.degradado{position:relative;isolation:isolate;width:300px;padding:40px;color:white;font-weight:bold;text-align:center;border-radius:14px;background:linear-gradient(135deg,#2563eb,#06b6d4)}.degradado::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:linear-gradient(135deg,#db2777,#f59e0b);opacity:0;transition:opacity .5s ease}.degradado:hover::before{opacity:1}');
    P('icono que gira', 'El icono de recargar da una vuelta completa con rotate(360deg) al pasar el ratón por el botón.',
        `<button class="boton" type="button"><span class="icono">⟳</span> Recargar</button>`,
        boton + '.boton{background:#0f172a;color:white}.icono{display:inline-block;transition:transform .6s ease}.boton:hover .icono{transform:rotate(360deg)}');
    P('lista con desplazamiento al pasar', 'Cada opción crece su padding-left y colorea su borde izquierdo al pasar el ratón.',
        `<ul class="opciones">\n    <li><a href="#">Mis pedidos</a></li>\n    <li><a href="#">Direcciones</a></li>\n    <li><a href="#">Métodos de envío</a></li>\n    <li><a href="#">Ayuda</a></li>\n</ul>`,
        '.opciones{list-style:none;margin:0;padding:0;width:260px;background:white;border-radius:10px;overflow:hidden;border:1px solid #cbd5e1}.opciones a{display:block;padding:12px 16px;color:#1e293b;text-decoration:none;border-left:4px solid transparent;transition:padding-left .25s,border-color .25s,background-color .25s}.opciones a:hover{padding-left:26px;border-left-color:#2563eb;background:#eff6ff}');
    P('pestañas con fundido', 'Botones de radio ocultos eligen la pestaña; el panel elegido pasa de opacity 0 a 1.',
        `<div class="pestanas">\n    <input type="radio" name="tab" id="t1" checked>\n    <label for="t1">HTML</label>\n    <input type="radio" name="tab" id="t2">\n    <label for="t2">CSS</label>\n    <div class="paneles">\n        <p class="p1">HTML define la estructura de la página.</p>\n        <p class="p2">CSS define su aspecto.</p>\n    </div>\n</div>`,
        '.pestanas{max-width:420px}.pestanas input{position:absolute;opacity:0}.pestanas label{display:inline-block;padding:10px 18px;background:#e2e8f0;border-radius:8px 8px 0 0;cursor:pointer;font-weight:bold}.pestanas input:checked + label{background:#2563eb;color:white}.pestanas input:focus-visible + label{outline:3px solid #f59e0b}.paneles{position:relative;height:90px;background:white;border:1px solid #cbd5e1;border-radius:0 8px 8px 8px}.paneles p{position:absolute;inset:0;margin:0;padding:20px;opacity:0;transition:opacity .4s ease}#t1:checked ~ .paneles .p1,#t2:checked ~ .paneles .p2{opacity:1}');
    P('texto que se desvela', 'clip-path: inset() recorta el texto de color y lo descubre de izquierda a derecha.',
        `<h1 class="titulo">\n    <span class="base">Aprende CSS</span>\n    <span class="color" aria-hidden="true">Aprende CSS</span>\n</h1>`,
        '.titulo{position:relative;display:inline-block;font-size:48px;margin:0}.base{color:#cbd5e1}.color{position:absolute;left:0;top:0;color:#2563eb;clip-path:inset(0 100% 0 0);transition:clip-path .6s ease}.titulo:hover .color{clip-path:inset(0 0 0 0)}');
    P('borde que se dibuja', '::before y ::after crecen en anchura y altura con retardos distintos: el borde parece dibujarse.',
        `<a class="dibujo" href="#">Pasa el ratón</a>`,
        '.dibujo{position:relative;display:inline-block;padding:18px 34px;color:#0f172a;font-weight:bold;text-decoration:none}.dibujo::before,.dibujo::after{content:"";position:absolute;width:0;height:0;border:3px solid transparent}.dibujo::before{top:0;left:0}.dibujo::after{bottom:0;right:0}.dibujo:hover::before{width:100%;height:100%;border-top-color:#2563eb;border-right-color:#2563eb;transition:width .2s ease,height .2s ease .2s}.dibujo:hover::after{width:100%;height:100%;border-bottom-color:#2563eb;border-left-color:#2563eb;transition:border-color 0s .4s,width .2s ease .4s,height .2s ease .6s}');
    P('tarjeta que despliega más texto', 'El texto extra está oculto con max-height: 0 y aparece cuando el ratón entra en la tarjeta.',
        `<article class="tarjeta">\n    <h2>Taller de diseño</h2>\n    <p>Sábado por la mañana.</p>\n    <p class="extra">Trae tu portátil. Veremos colores, tipografías y cómo organizar una página paso a paso.</p>\n</article>`,
        '.tarjeta{width:280px;padding:20px;background:white;border-radius:14px;border:1px solid #cbd5e1}.tarjeta h2{margin:0;font-size:20px}.extra{max-height:0;overflow:hidden;margin:0;color:#475569;opacity:0;transition:max-height .4s ease,opacity .4s ease}.tarjeta:hover .extra{max-height:120px;opacity:1}');
    P('insignia que aparece', 'La insignia del carrito pasa de scale(0) a scale(1) con una curva de rebote.',
        `<p class="nota">Pasa el ratón por el botón.</p>\n<button class="carrito" type="button">\n    Carrito\n    <span class="insignia">3</span>\n</button>`,
        '.carrito{position:relative;padding:14px 24px;font-size:16px;font-weight:bold;border:0;border-radius:10px;background:#0f172a;color:white}.insignia{position:absolute;top:-10px;right:-10px;width:26px;height:26px;display:grid;place-items:center;background:#dc2626;border-radius:50%;font-size:13px;transform:scale(0);transition:transform .35s cubic-bezier(.68,-0.55,.27,1.55)}.carrito:hover .insignia{transform:scale(1)}');
    P('valoración con estrellas', 'Botones de radio en orden inverso: con row-reverse y el selector ~ se iluminan todas las estrellas anteriores.',
        `<fieldset class="estrellas">\n    <legend>¿Te ha gustado?</legend>\n    <input type="radio" name="nota" id="e5"><label for="e5" title="5 estrellas">★</label>\n    <input type="radio" name="nota" id="e4"><label for="e4" title="4 estrellas">★</label>\n    <input type="radio" name="nota" id="e3"><label for="e3" title="3 estrellas">★</label>\n    <input type="radio" name="nota" id="e2"><label for="e2" title="2 estrellas">★</label>\n    <input type="radio" name="nota" id="e1"><label for="e1" title="1 estrella">★</label>\n</fieldset>`,
        '.estrellas{display:inline-flex;flex-direction:row-reverse;justify-content:flex-end;gap:4px;border:0;padding:0}.estrellas legend{width:100%;font-weight:bold;margin-bottom:6px}.estrellas input{position:absolute;opacity:0}.estrellas label{font-size:38px;color:#cbd5e1;cursor:pointer;transition:color .2s,transform .2s}.estrellas label:hover,.estrellas label:hover ~ label,.estrellas input:checked ~ label{color:#f59e0b}.estrellas label:hover{transform:scale(1.15)}');
    P('sombra interior al pasar', 'box-shadow con inset dibuja un relleno desde un lado sin cambiar el tamaño del botón.',
        `<a class="boton" href="#">Descargar apuntes</a>`,
        boton + '.boton{color:#0f766e;border:2px solid #0f766e;box-shadow:inset 0 0 0 0 #0f766e;transition:box-shadow .4s ease,color .4s ease}.boton:hover{box-shadow:inset 240px 0 0 0 #0f766e;color:white}');
    P('foco del teclado con transición', ':focus-visible muestra un contorno grueso solo al navegar con el teclado. Pulsa Tab para verlo.',
        `<p class="nota">Pulsa la tecla Tab para ir de un enlace a otro.</p>\n<nav class="menu">\n    <a href="#">Inicio</a>\n    <a href="#">Cursos</a>\n    <a href="#">Contacto</a>\n</nav>`,
        '.menu{display:flex;gap:16px}.menu a{padding:10px 16px;border-radius:8px;color:#1e293b;background:white;text-decoration:none;font-weight:bold;outline:3px solid transparent;outline-offset:6px;transition:outline-color .2s,outline-offset .2s}.menu a:focus-visible{outline-color:#2563eb;outline-offset:2px}');
    P('menú que aparece con @starting-style', '@starting-style define desde dónde empieza la transición cuando un elemento pasa de display: none a visible. Junto con transition-behavior: allow-discrete se puede animar display.',
        `<p class="nota">Pasa el ratón por el botón.</p>\n<div class="zona">\n    <button type="button">Opciones ▾</button>\n    <ul class="lista">\n        <li>Editar</li>\n        <li>Duplicar</li>\n        <li>Borrar</li>\n    </ul>\n</div>`,
        '.zona{display:inline-block}.zona button{padding:10px 18px;font-size:15px;border:0;border-radius:8px;background:#2563eb;color:white}.lista{display:none;list-style:none;margin:6px 0 0;padding:6px;width:160px;background:white;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.15);opacity:0;transform:translateY(-8px);transition:opacity .3s,transform .3s,display .3s allow-discrete}.lista li{padding:8px 10px;border-radius:6px}.lista li:hover{background:#eff6ff}.zona:hover .lista{display:block;opacity:1;transform:translateY(0)}@starting-style{.zona:hover .lista{opacity:0;transform:translateY(-8px)}}');
    P('aviso que desaparece con allow-discrete', 'transition-behavior: allow-discrete deja que display: none espere a que termine el fundido antes de ocultar el aviso.',
        `<p class="nota">Marca la casilla para ocultar el aviso.</p>\n<label><input type="checkbox" id="cerrar"> Ocultar aviso</label>\n<div class="aviso">Tienes 2 mensajes nuevos.</div>`,
        '.aviso{margin-top:14px;padding:16px;width:300px;background:#fef3c7;color:#78350f;border-left:5px solid #f59e0b;border-radius:8px;transition:opacity .5s,display .5s;transition-behavior:allow-discrete}label:has(#cerrar:checked) + .aviso{opacity:0;display:none}');

    // 8. Uso de la propiedad (7)
    T({
        name: 'Transición · transition all',
        tip: 'transition: all .4s anima todas las propiedades que cambian. Es cómodo, pero conviene indicar solo las necesarias.',
        body: `<p class="nota">Pasa el ratón por la caja.</p>\n<div class="caja">Cambian varias cosas</div>`,
        css: caja + '.caja{transition:all .4s ease}.caja:hover{background:#7c3aed;border-radius:40px;transform:scale(1.1);letter-spacing:2px}',
    });
    T({
        name: 'Transición · varias propiedades con tiempos distintos',
        tip: 'Se separan con comas: cada propiedad tiene su propia duración, curva y retardo.',
        body: `<p class="nota">Fíjate: primero cambia el color, después el tamaño y al final el giro.</p>\n<div class="caja">Por turnos</div>`,
        css: caja + '.caja{transition:background-color .3s ease,transform .5s ease .3s,border-radius .5s ease .8s}.caja:hover{background:#16a34a;transform:scale(1.15);border-radius:50px}',
    });
    T({
        name: 'Transición · forma abreviada y propiedades largas',
        tip: 'transition: background-color .5s ease-in .1s equivale a escribir transition-property, transition-duration, transition-timing-function y transition-delay.',
        body: `<p class="nota">Las dos cajas hacen lo mismo.</p>\n<div class="dos">\n    <div class="caja corta">Abreviada</div>\n    <div class="caja larga">Larga</div>\n</div>`,
        css: caja + '.dos{display:flex;gap:20px}.corta{transition:background-color .5s ease-in .1s}.larga{transition-property:background-color;transition-duration:.5s;transition-timing-function:ease-in;transition-delay:.1s}.dos:hover .caja{background:#db2777}',
    });
    T({
        name: 'Transición · distinta al entrar y al salir',
        tip: 'La transición escrita en :hover se usa al entrar; la del estado normal, al salir. Aquí entra rápido y sale despacio.',
        body: `<p class="nota">Entra y sal con el ratón.</p>\n<div class="caja">Entrada 0,2 s · salida 1,5 s</div>`,
        css: caja + '.caja{transition:transform 1.5s ease}.caja:hover{transform:translateX(120px);transition:transform .2s ease}',
    });
    T({
        name: 'Transición · al pulsar con :active',
        tip: ':active se aplica mientras se mantiene pulsado el ratón. Con una transición corta el botón responde al instante.',
        body: `<p class="nota">Mantén pulsado el botón.</p>\n<button class="boton" type="button">Mantén pulsado</button>`,
        css: boton + '.boton{background:#2563eb;color:white;transition:transform .1s ease,background-color .1s ease}.boton:active{transform:scale(.92);background:#1e40af}',
    });
    T({
        name: 'Transición · en el foco de un campo',
        tip: 'Al hacer clic en el campo, :focus cambia borde y sombra con una transición suave.',
        body: `<label class="campo">Correo electrónico\n    <input type="email" placeholder="nombre@ejemplo.com">\n</label>`,
        css: '.campo{display:grid;gap:6px;width:320px;font-weight:bold}.campo input{padding:12px;font-size:15px;border:2px solid #cbd5e1;border-radius:8px;transition:border-color .25s,box-shadow .25s}.campo input:focus{outline:none;border-color:#2563eb;box-shadow:0 0 0 4px rgba(37,99,235,.2)}',
    });
    T({
        name: 'Transición · respetar menos movimiento',
        tip: '@media (prefers-reduced-motion: reduce) quita el desplazamiento a quien ha pedido menos movimiento en su sistema; el cambio de color se mantiene.',
        body: `<p class="nota">Pasa el ratón por la caja.</p>\n<div class="caja">Me muevo o solo cambio de color</div>`,
        css: caja + '.caja{transition:transform .5s ease,background-color .5s ease}.caja:hover{transform:translateX(100px);background:#0f766e}@media (prefers-reduced-motion: reduce){.caja{transition:background-color .5s ease}.caja:hover{transform:none}}',
    });
}
