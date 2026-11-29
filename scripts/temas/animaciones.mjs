// Animaciones con @keyframes: 90 ejemplos. Todos respetan prefers-reduced-motion.
export default function animaciones({ add }) {
    const category = 'Animaciones';
    const base = 'body{background:#f8fafc;color:#1e293b}.nota{color:#64748b;font-size:14px;margin:0 0 16px}';
    const reducir = '@media (prefers-reduced-motion: reduce){*,*::before,*::after{animation:none !important}}';
    const A = (name, tip, body, css) => add({ category, name: 'Animación · ' + name, tip, body, css: base + css + reducir });
    const cuadro = '.cuadro{width:90px;height:90px;background:#2563eb;border-radius:14px}';
    const escena = '.escena{display:grid;place-items:center;min-height:200px;max-width:420px;background:white;border:1px solid #cbd5e1;border-radius:14px}';

    // 1. Catálogo de efectos (40)
    A('girar', '@keyframes con rotate de 0 a 360 grados y animation-iteration-count: infinite hacen que el cuadro no pare de girar.',
        `<div class="escena">\n    <div class="cuadro"></div>\n</div>`,
        escena + cuadro + '.cuadro{animation:girar 2s linear infinite}@keyframes girar{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}');
    A('latido', 'El cuadro crece y vuelve a su tamaño con scale; alternate hace el camino de vuelta igual de suave.',
        `<div class="escena">\n    <div class="cuadro"></div>\n</div>`,
        escena + cuadro + '.cuadro{animation:latido .8s ease-in-out infinite alternate}@keyframes latido{from{transform:scale(1)}to{transform:scale(1.15)}}');
    A('rebote', 'La pelota sube y cae: los porcentajes de @keyframes marcan cada punto del salto.',
        `<div class="escena">\n    <div class="pelota"></div>\n</div>`,
        escena + '.pelota{width:60px;height:60px;border-radius:50%;background:#f59e0b;animation:rebote 1s ease-in infinite}@keyframes rebote{0%,100%{transform:translateY(0);animation-timing-function:ease-out}50%{transform:translateY(-90px);animation-timing-function:ease-in}}');
    A('parpadeo', 'opacity pasa de 1 a 0.2 una y otra vez. Úsalo poco: un parpadeo constante cansa la vista.',
        `<p class="aviso">● Grabando</p>`,
        '.aviso{display:inline-block;padding:8px 16px;background:#fee2e2;color:#b91c1c;font-weight:bold;border-radius:20px;animation:parpadeo 1.2s ease-in-out infinite}@keyframes parpadeo{50%{opacity:.2}}');
    A('aparecer', 'El bloque aparece una sola vez al cargar la página, de opacity 0 a 1. Recarga con F5 para verlo de nuevo.',
        `<div class="bloque">Hola, ya estoy aquí</div>`,
        '.bloque{padding:30px;max-width:360px;background:#2563eb;color:white;font-size:20px;font-weight:bold;border-radius:14px;animation:aparecer 1.5s ease both}@keyframes aparecer{from{opacity:0}to{opacity:1}}');
    A('deslizar desde la izquierda', 'translateX(-120%) a 0 hace entrar el bloque desde fuera, por la izquierda. Recarga para repetir.',
        `<div class="bloque">Entro por la izquierda</div>`,
        'body{overflow-x:hidden}.bloque{padding:24px;max-width:360px;background:#16a34a;color:white;font-weight:bold;border-radius:14px;animation:entrar .8s ease-out both}@keyframes entrar{from{transform:translateX(-120%)}to{transform:translateX(0)}}');
    A('deslizar desde abajo', 'Combina translateY y opacity: el bloque sube un poco mientras aparece. Recarga para repetir.',
        `<div class="bloque">Subo y aparezco</div>`,
        '.bloque{padding:24px;max-width:360px;background:#7c3aed;color:white;font-weight:bold;border-radius:14px;animation:subir .7s ease-out both}@keyframes subir{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}');
    A('sacudida', 'Movimientos cortos a izquierda y derecha, como un campo con un error. Se repite al pasar el ratón.',
        `<p class="nota">Pasa el ratón por el campo.</p>\n<input class="campo" type="text" value="Contraseña incorrecta" aria-label="Ejemplo de campo con error">`,
        '.campo{padding:12px;font-size:15px;border:2px solid #dc2626;border-radius:8px;color:#b91c1c}.campo:hover{animation:sacudir .5s ease}@keyframes sacudir{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}');
    A('balanceo', 'El cartel gira a un lado y a otro desde su borde superior gracias a transform-origin: top center.',
        `<div class="escena">\n    <div class="cartel">ABIERTO</div>\n</div>`,
        escena + '.cartel{padding:16px 28px;background:#16a34a;color:white;font-weight:bold;letter-spacing:2px;border-radius:8px;transform-origin:top center;animation:balanceo 2s ease-in-out infinite alternate}@keyframes balanceo{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}');
    A('flotar', 'Un movimiento vertical lento con ease-in-out y alternate da sensación de flotar.',
        `<div class="escena">\n    <div class="globo"></div>\n</div>`,
        escena + '.globo{width:70px;height:85px;background:#db2777;border-radius:50% 50% 48% 48%;animation:flotar 3s ease-in-out infinite alternate}@keyframes flotar{from{transform:translateY(12px)}to{transform:translateY(-12px)}}');
    A('onda expansiva', 'Un box-shadow que crece y se vuelve transparente dibuja ondas alrededor del botón.',
        `<div class="escena">\n    <button class="llamar" type="button">Llamar</button>\n</div>`,
        escena + '.llamar{padding:16px 28px;font-size:16px;font-weight:bold;border:0;border-radius:40px;background:#16a34a;color:white;animation:onda 1.8s ease-out infinite}@keyframes onda{from{box-shadow:0 0 0 0 rgba(22,163,74,.6)}to{box-shadow:0 0 0 24px rgba(22,163,74,0)}}');
    A('cambio de color de fondo', 'background-color recorre varios colores marcados con porcentajes.',
        `<div class="bloque">Colores en bucle</div>`,
        '.bloque{padding:40px;max-width:360px;color:white;font-weight:bold;text-align:center;border-radius:14px;animation:colores 6s linear infinite}@keyframes colores{0%,100%{background-color:#2563eb}33%{background-color:#db2777}66%{background-color:#16a34a}}');
    A('degradado en movimiento', 'El degradado mide el triple que la caja y se desplaza con background-position.',
        `<div class="bloque">Fondo en movimiento</div>`,
        '.bloque{padding:40px;max-width:360px;color:white;font-weight:bold;text-align:center;border-radius:14px;background:linear-gradient(120deg,#2563eb,#7c3aed,#db2777,#2563eb);background-size:300% 100%;animation:mover 8s linear infinite}@keyframes mover{from{background-position:0% 50%}to{background-position:100% 50%}}');
    A('máquina de escribir', 'El texto se descubre letra a letra: width en unidades ch con steps() igual al número de letras.',
        `<p class="maquina">Hola, mundo CSS</p>`,
        '.maquina{font:24px monospace;width:15ch;white-space:nowrap;overflow:hidden;border-right:3px solid #1e293b;animation:escribir 3s steps(15) infinite alternate,cursor .7s step-end infinite}@keyframes escribir{from{width:0}}@keyframes cursor{50%{border-color:transparent}}');
    A('barra de carga indeterminada', 'Un tramo de color recorre la barra sin parar: indica que algo carga sin saber cuánto falta.',
        `<p>Cargando…</p>\n<div class="barra"><span></span></div>`,
        '.barra{position:relative;max-width:400px;height:8px;background:#e2e8f0;border-radius:4px;overflow:hidden}.barra span{position:absolute;top:0;bottom:0;width:35%;background:#2563eb;border-radius:4px;animation:cargar 1.4s ease-in-out infinite}@keyframes cargar{from{left:-35%}to{left:100%}}');
    A('spinner de borde', 'Un círculo con un solo lado del borde de color que gira: el indicador de carga más común.',
        `<div class="escena">\n    <div class="spinner" role="status" aria-label="Cargando"></div>\n</div>`,
        escena + '.spinner{width:56px;height:56px;border:6px solid #e2e8f0;border-top-color:#2563eb;border-radius:50%;animation:girar .9s linear infinite}@keyframes girar{to{transform:rotate(360deg)}}');
    A('tres puntos de carga', 'Los tres puntos usan la misma animación con animation-delay distinto, así saltan uno detrás de otro.',
        `<div class="escena">\n    <div class="puntos" role="status" aria-label="Cargando">\n        <span></span>\n        <span></span>\n        <span></span>\n    </div>\n</div>`,
        escena + '.puntos{display:flex;gap:10px}.puntos span{width:16px;height:16px;border-radius:50%;background:#2563eb;animation:saltar .9s ease-in-out infinite}.puntos span:nth-child(2){animation-delay:.15s}.puntos span:nth-child(3){animation-delay:.3s}@keyframes saltar{0%,60%,100%{transform:translateY(0);opacity:.4}30%{transform:translateY(-14px);opacity:1}}');
    A('ecualizador', 'Cinco barras cambian su altura con scaleY y retardos negativos para empezar en momentos distintos.',
        `<div class="escena">\n    <div class="ecualizador">\n        <span></span>\n        <span></span>\n        <span></span>\n        <span></span>\n        <span></span>\n    </div>\n</div>`,
        escena + '.ecualizador{display:flex;align-items:flex-end;gap:6px;height:80px}.ecualizador span{width:14px;height:100%;background:#16a34a;border-radius:3px;transform-origin:bottom;animation:barra 1s ease-in-out infinite alternate}.ecualizador span:nth-child(2){animation-delay:-.4s}.ecualizador span:nth-child(3){animation-delay:-.8s}.ecualizador span:nth-child(4){animation-delay:-.2s}.ecualizador span:nth-child(5){animation-delay:-.6s}@keyframes barra{from{transform:scaleY(.2)}to{transform:scaleY(1)}}');
    A('corazón que late', 'Dos golpes rápidos y una pausa: varios porcentajes en @keyframes imitan el ritmo de un latido.',
        `<div class="escena">\n    <span class="corazon" aria-hidden="true">♥</span>\n</div>`,
        escena + '.corazon{font-size:80px;line-height:1;color:#dc2626;animation:latir 1.3s ease-in-out infinite}@keyframes latir{0%,40%,100%{transform:scale(1)}10%,30%{transform:scale(1.2)}20%{transform:scale(1.05)}}');
    A('zoom de entrada', 'La ventana aparece creciendo desde scale(0.6) con un pequeño rebote al final. Recarga para repetir.',
        `<div class="ventana">\n    <h2>¡Bienvenida!</h2>\n    <p>Esta ventana aparece con un zoom.</p>\n</div>`,
        '.ventana{max-width:320px;padding:24px;background:white;border-radius:16px;box-shadow:0 20px 40px rgba(15,23,42,.18);animation:zoom .5s cubic-bezier(.34,1.56,.64,1) both}.ventana h2{margin:0 0 6px}@keyframes zoom{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}');
    A('volteo 3D', 'rotateY gira la tarjeta en profundidad. perspective en el contenedor da sensación de 3D.',
        `<div class="escena">\n    <div class="tarjeta">CSS</div>\n</div>`,
        escena + '.escena{perspective:600px}.tarjeta{width:120px;height:150px;display:grid;place-items:center;background:#7c3aed;color:white;font-size:28px;font-weight:bold;border-radius:12px;animation:voltear 3s ease-in-out infinite}@keyframes voltear{to{transform:rotateY(360deg)}}');
    A('péndulo', 'transform-origin: top center coloca el giro en el punto de anclaje y ease-in-out imita la gravedad.',
        `<div class="escena">\n    <div class="pendulo"><span></span></div>\n</div>`,
        escena + '.escena{align-items:start;padding-top:20px}.pendulo{width:4px;height:130px;background:#475569;transform-origin:top center;position:relative;animation:pendulo 1.6s ease-in-out infinite alternate}.pendulo span{position:absolute;bottom:-20px;left:-18px;width:40px;height:40px;border-radius:50%;background:#f59e0b}@keyframes pendulo{from{transform:rotate(30deg)}to{transform:rotate(-30deg)}}');
    A('órbita', 'El contenedor gira y lleva consigo a la luna, que está desplazada del centro con position.',
        `<div class="escena">\n    <div class="sistema">\n        <div class="planeta"></div>\n        <div class="orbita"><span class="luna"></span></div>\n    </div>\n</div>`,
        escena + '.sistema{position:relative;width:160px;height:160px}.planeta{position:absolute;inset:50px;border-radius:50%;background:#2563eb}.orbita{position:absolute;inset:0;border:1px dashed #94a3b8;border-radius:50%;animation:orbitar 4s linear infinite}.luna{position:absolute;top:-10px;left:70px;width:20px;height:20px;border-radius:50%;background:#94a3b8}@keyframes orbitar{to{transform:rotate(360deg)}}');
    A('ola de letras', 'Cada letra es un span con animation-delay creciente: la palabra se mueve como una ola.',
        `<p class="ola" aria-label="Cargando"><span>C</span><span>a</span><span>r</span><span>g</span><span>a</span><span>n</span><span>d</span><span>o</span></p>`,
        '.ola{font-size:36px;font-weight:bold;color:#2563eb}.ola span{display:inline-block;animation:ola 1.2s ease-in-out infinite}.ola span:nth-child(2){animation-delay:.1s}.ola span:nth-child(3){animation-delay:.2s}.ola span:nth-child(4){animation-delay:.3s}.ola span:nth-child(5){animation-delay:.4s}.ola span:nth-child(6){animation-delay:.5s}.ola span:nth-child(7){animation-delay:.6s}.ola span:nth-child(8){animation-delay:.7s}@keyframes ola{0%,40%,100%{transform:translateY(0)}20%{transform:translateY(-12px)}}');
    A('marquesina', 'El texto se desplaza de derecha a izquierda dentro de una franja con overflow: hidden.',
        `<div class="franja">\n    <p>Matrícula abierta · Cursos de HTML, CSS y diseño web · Plazas limitadas</p>\n</div>`,
        '.franja{max-width:460px;overflow:hidden;background:#0f172a;color:#fde68a;border-radius:8px}.franja p{margin:0;padding:12px 0;white-space:nowrap;display:inline-block;padding-left:100%;animation:marquesina 12s linear infinite}@keyframes marquesina{to{transform:translateX(-100%)}}');
    A('esqueleto de carga', 'Bloques grises con un brillo que los recorre: indican dónde aparecerá el contenido.',
        `<div class="ficha" aria-hidden="true">\n    <div class="avatar brillo"></div>\n    <div class="lineas">\n        <div class="linea brillo"></div>\n        <div class="linea corta brillo"></div>\n    </div>\n</div>`,
        '.ficha{display:flex;gap:16px;align-items:center;max-width:400px;padding:16px;background:white;border-radius:12px}.avatar{width:60px;height:60px;border-radius:50%}.lineas{flex:1}.linea{height:14px;border-radius:7px;margin:8px 0}.corta{width:60%}.brillo{background:linear-gradient(90deg,#e2e8f0 25%,#f8fafc 50%,#e2e8f0 75%);background-size:200% 100%;animation:brillo 1.4s linear infinite}@keyframes brillo{from{background-position:150% 0}to{background-position:-50% 0}}');
    A('notificación que entra y sale', 'Un solo @keyframes entra, espera y sale: los porcentajes intermedios mantienen el aviso quieto.',
        `<div class="toast">✔ Cambios guardados</div>`,
        '.toast{display:inline-block;padding:14px 20px;background:#0f172a;color:white;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.2);animation:toast 4s ease infinite}@keyframes toast{0%{opacity:0;transform:translateY(20px)}10%,80%{opacity:1;transform:translateY(0)}90%,100%{opacity:0;transform:translateY(20px)}}');
    A('brillo que cruza un botón', 'Un ::after inclinado y semitransparente cruza el botón de lado a lado cada pocos segundos.',
        `<a class="boton" href="#">Comprar entrada</a>`,
        '.boton{position:relative;display:inline-block;overflow:hidden;padding:16px 30px;background:#2563eb;color:white;font-weight:bold;text-decoration:none;border-radius:10px}.boton::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:rgba(255,255,255,.35);transform:skewX(-20deg);animation:brillo 3s ease-in-out infinite}@keyframes brillo{0%{left:-60%}40%,100%{left:130%}}');
    A('texto con degradado animado', 'background-clip: text pinta el texto con un degradado que se desplaza.',
        `<h1 class="titulo">Diseño web</h1>`,
        '.titulo{font-size:56px;margin:0;background:linear-gradient(90deg,#2563eb,#db2777,#f59e0b,#2563eb);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:degradado 6s linear infinite}@keyframes degradado{to{background-position:300% 0}}');
    A('borde de colores que gira', 'Un ::before con conic-gradient gira detrás de la tarjeta; la tarjeta tapa el centro y solo se ve el borde.',
        `<div class="marco">\n    <div class="contenido">Borde animado</div>\n</div>`,
        '.marco{position:relative;width:280px;padding:4px;border-radius:16px;overflow:hidden;isolation:isolate}.marco::before{content:"";position:absolute;left:-50%;top:-150%;width:200%;height:400%;z-index:-1;background:conic-gradient(#2563eb,#db2777,#f59e0b,#16a34a,#2563eb);animation:girar 4s linear infinite}.contenido{padding:40px 20px;background:white;border-radius:12px;text-align:center;font-weight:bold}@keyframes girar{to{transform:rotate(360deg)}}');
    A('mancha que cambia de forma', 'border-radius con ocho valores distintos en cada paso crea una forma orgánica que se transforma.',
        `<div class="escena">\n    <div class="mancha"></div>\n</div>`,
        escena + '.mancha{width:140px;height:140px;background:linear-gradient(135deg,#06b6d4,#7c3aed);animation:forma 6s ease-in-out infinite}@keyframes forma{0%,100%{border-radius:60% 40% 30% 70% / 60% 30% 70% 40%}50%{border-radius:30% 60% 70% 40% / 50% 60% 30% 60%}}');
    A('sombra que respira', 'box-shadow crece y se reduce despacio, como si la tarjeta respirase.',
        `<div class="escena">\n    <div class="tarjeta">Destacado</div>\n</div>`,
        escena + '.tarjeta{padding:30px 40px;background:white;font-weight:bold;border-radius:14px;animation:respirar 3s ease-in-out infinite alternate}@keyframes respirar{from{box-shadow:0 2px 6px rgba(37,99,235,.2)}to{box-shadow:0 14px 40px rgba(37,99,235,.45)}}');
    A('desenfoque que se aclara', 'filter: blur() pasa de 12px a 0 y el contenido se enfoca al cargar. Recarga para repetir.',
        `<h1 class="titulo">Enfocando…</h1>`,
        '.titulo{font-size:48px;margin:0;animation:enfocar 1.5s ease-out both}@keyframes enfocar{from{filter:blur(12px);opacity:0}to{filter:blur(0);opacity:1}}');
    A('gelatina', 'scale con valores distintos en X y en Y aplasta y estira el botón como una gelatina. Se activa al pasar el ratón.',
        `<p class="nota">Pasa el ratón por el botón.</p>\n<button class="boton" type="button">Gelatina</button>`,
        '.boton{padding:16px 32px;font-size:18px;font-weight:bold;border:0;border-radius:12px;background:#db2777;color:white}.boton:hover{animation:gelatina .8s ease}@keyframes gelatina{0%,100%{transform:scale(1,1)}30%{transform:scale(1.25,.75)}40%{transform:scale(.75,1.25)}60%{transform:scale(1.15,.85)}75%{transform:scale(.95,1.05)}}');
    A('borde de hormigas', 'Un degradado repetido como borde se desplaza con background-position: parece una línea de puntos en marcha.',
        `<div class="seleccion">Zona seleccionada</div>`,
        '.seleccion{width:300px;padding:40px;text-align:center;font-weight:bold;border:3px solid transparent;background:linear-gradient(white,white) padding-box,repeating-linear-gradient(45deg,#0f172a 0 8px,white 8px 16px) border-box;background-size:auto,22.6px 22.6px;animation:hormigas 1s linear infinite}@keyframes hormigas{to{background-position:0 0,22.6px 0}}');
    A('reloj de arena', 'steps(2) hace que el reloj gire de golpe cada medio ciclo, en lugar de girar de forma continua.',
        `<div class="escena">\n    <span class="arena" aria-hidden="true">⌛</span>\n</div>`,
        escena + '.arena{font-size:64px;animation:arena 3s steps(2) infinite}@keyframes arena{to{transform:rotate(360deg)}}');
    A('indicador en directo', 'Un punto rojo fijo y una copia con ::after que crece y se desvanece señalan una emisión en directo.',
        `<p class="directo"><span class="punto"></span> EN DIRECTO</p>`,
        '.directo{display:inline-flex;align-items:center;gap:10px;padding:8px 16px;background:#0f172a;color:white;font-weight:bold;letter-spacing:1px;border-radius:20px}.punto{position:relative;width:12px;height:12px;border-radius:50%;background:#ef4444}.punto::after{content:"";position:absolute;inset:0;border-radius:50%;background:#ef4444;animation:directo 1.5s ease-out infinite}@keyframes directo{from{transform:scale(1);opacity:.8}to{transform:scale(3);opacity:0}}');
    A('olas del mar', 'Dos cuadrados enormes con border-radius giran despacio y su borde superior dibuja olas.',
        `<div class="mar">\n    <div class="ola uno"></div>\n    <div class="ola dos"></div>\n</div>`,
        '.mar{position:relative;width:100%;max-width:360px;height:200px;overflow:hidden;background:#e0f2fe;border-radius:14px}.ola{position:absolute;left:-50%;top:110px;width:200%;height:400px;border-radius:43%;animation:olas 8s linear infinite}.uno{background:rgba(37,99,235,.5)}.dos{top:120px;background:rgba(14,116,144,.6);animation-duration:12s}@keyframes olas{to{transform:rotate(360deg)}}');
    A('nubes que pasan', 'Dos nubes hechas con border-radius y sombras cruzan el cielo a velocidades distintas.',
        `<div class="cielo">\n    <div class="nube lenta"></div>\n    <div class="nube rapida"></div>\n</div>`,
        '.cielo{position:relative;width:100%;max-width:400px;height:180px;overflow:hidden;background:linear-gradient(#7dd3fc,#e0f2fe);border-radius:14px}.nube{position:absolute;width:90px;height:30px;background:white;border-radius:30px;box-shadow:22px -16px 0 6px white,48px -4px 0 2px white;animation:nube 14s linear infinite}.lenta{top:60px}.rapida{top:120px;animation-duration:9s;animation-delay:-4s;transform:scale(.7)}@keyframes nube{from{left:-150px}to{left:420px}}');
    A('estrellas que titilan', 'Varias estrellas con la misma animación de opacity y scale, pero con duraciones y retardos distintos.',
        `<div class="noche">\n    <span>★</span>\n    <span>★</span>\n    <span>★</span>\n    <span>★</span>\n    <span>★</span>\n</div>`,
        '.noche{position:relative;width:100%;max-width:400px;height:180px;background:#0f172a;border-radius:14px}.noche span{position:absolute;color:#fde68a;animation:titilar 2s ease-in-out infinite}.noche span:nth-child(1){left:40px;top:30px}.noche span:nth-child(2){left:140px;top:90px;font-size:24px;animation-delay:.5s}.noche span:nth-child(3){left:230px;top:40px;animation-duration:3s}.noche span:nth-child(4){left:320px;top:110px;font-size:20px;animation-delay:1.2s}.noche span:nth-child(5){left:90px;top:130px;animation-duration:2.6s;animation-delay:.8s}@keyframes titilar{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.2;transform:scale(.6)}}');

    // 2. animation-timing-function (7)
    const curvas = [
        ['linear', 'Velocidad constante, ideal para giros continuos.'],
        ['ease', 'Valor por defecto: arranca suave, acelera y frena.'],
        ['ease-in', 'Empieza despacio y acelera.'],
        ['ease-out', 'Empieza rápido y frena al final.'],
        ['ease-in-out', 'Suave al principio y al final.'],
        ['steps(6)', 'Avanza en 6 saltos, sin pasos intermedios.'],
        ['cubic-bezier(.68,-0.6,.32,1.6)', 'Curva a medida que se pasa de largo y vuelve.'],
    ];
    const carril = '.carril{position:relative;max-width:420px;height:60px;background:white;border:1px solid #cbd5e1;border-radius:30px}.bola{position:absolute;left:10px;top:10px;width:40px;height:40px;border-radius:50%;background:#2563eb}';
    for (const [v, exp] of curvas) {
        A('timing ' + (v.startsWith('cubic') ? 'cubic-bezier' : v), 'animation-timing-function: ' + v + '. ' + exp,
            `<p class="nota">La bola va y vuelve con animation-timing-function: ${v}.</p>\n<div class="carril"><span class="bola"></span></div>`,
            carril + `.bola{animation:mover 2s ${v} infinite alternate}@keyframes mover{to{left:calc(100% - 50px)}}`);
    }

    // 3. animation-iteration-count (4)
    for (const [v, exp] of [['1', 'La animación se ejecuta una sola vez.'], ['3', 'Se repite tres veces y se detiene.'], ['2.5', 'Admite decimales: se detiene a mitad de la tercera vuelta.'], ['infinite', 'Se repite sin fin.']]) {
        A('iteration-count ' + v, 'animation-iteration-count: ' + v + '. ' + exp + ' Pasa el ratón por el carril para empezar.',
            `<p class="nota">Pasa el ratón por el carril y deja el ratón encima.</p>\n<div class="carril"><span class="bola"></span></div>`,
            carril + `.carril:hover .bola{animation:mover .8s ease-in-out ${v}}@keyframes mover{50%{left:calc(100% - 50px)}}`);
    }

    // 4. animation-direction (4)
    for (const [v, exp] of [['normal', 'Cada vuelta va de 0% a 100% y salta al principio.'], ['reverse', 'Cada vuelta va al revés, de 100% a 0%.'], ['alternate', 'Una vuelta hacia delante y la siguiente hacia atrás.'], ['alternate-reverse', 'Como alternate, pero empieza hacia atrás.']]) {
        A('direction ' + v, 'animation-direction: ' + v + '. ' + exp,
            `<p class="nota">La bola de color cambia de azul a rosa al avanzar.</p>\n<div class="carril"><span class="bola"></span></div>`,
            carril + `.bola{animation:mover 1.5s ease-in-out infinite ${v}}@keyframes mover{from{left:10px;background:#2563eb}to{left:calc(100% - 50px);background:#db2777}}`);
    }

    // 5. animation-fill-mode (4)
    for (const [v, exp] of [['none', 'Antes y después de la animación la bola está en su sitio normal, a la izquierda.'], ['forwards', 'Al terminar, la bola se queda como en el último fotograma.'], ['backwards', 'Durante el retardo de 1 s, la bola ya se coloca como en el primer fotograma.'], ['both', 'Aplica backwards durante el retardo y forwards al terminar.']]) {
        A('fill-mode ' + v, 'animation-fill-mode: ' + v + '. ' + exp,
            `<p class="nota">Pasa el ratón y déjalo encima: la animación espera 1 s, va del centro al final y termina.</p>\n<div class="carril"><span class="bola"></span></div>`,
            carril + `.carril:hover .bola{animation:mover 1.5s ease 1s 1 ${v}}@keyframes mover{from{left:40%;background:#db2777}to{left:calc(100% - 50px);background:#16a34a}}`);
    }

    // 6. animation-delay (4)
    A('delay de 1 s', 'animation-delay: 1s. La animación espera un segundo antes de empezar.',
        `<p class="nota">La bola de abajo empieza un segundo más tarde.</p>\n<div class="carril"><span class="bola"></span></div>\n<div class="carril"><span class="bola tarde"></span></div>`,
        carril + '.carril{margin-bottom:10px}.bola{animation:mover 2s ease-in-out infinite alternate}.tarde{background:#db2777;animation-delay:1s}@keyframes mover{to{left:calc(100% - 50px)}}');
    A('delay negativo', 'animation-delay: -1s. Con un valor negativo la animación empieza ya avanzada, como si llevara un segundo en marcha.',
        `<p class="nota">La bola de abajo empieza a mitad de camino.</p>\n<div class="carril"><span class="bola"></span></div>\n<div class="carril"><span class="bola adelantada"></span></div>`,
        carril + '.carril{margin-bottom:10px}.bola{animation:mover 2s linear infinite alternate}.adelantada{background:#16a34a;animation-delay:-1s}@keyframes mover{to{left:calc(100% - 50px)}}');
    A('delay escalonado', 'Cada barra tiene un animation-delay mayor que la anterior, creando una entrada en cascada. Recarga para repetir.',
        `<div class="cascada">\n    <span>HTML</span>\n    <span>CSS</span>\n    <span>Flexbox</span>\n    <span>Grid</span>\n    <span>Animaciones</span>\n</div>`,
        '.cascada{display:grid;gap:8px;max-width:320px}.cascada span{padding:12px 16px;background:#2563eb;color:white;font-weight:bold;border-radius:8px;animation:entrar .5s ease-out both}.cascada span:nth-child(2){animation-delay:.15s}.cascada span:nth-child(3){animation-delay:.3s}.cascada span:nth-child(4){animation-delay:.45s}.cascada span:nth-child(5){animation-delay:.6s}@keyframes entrar{from{opacity:0;transform:translateX(-30px)}}');
    A('pausa entre repeticiones', 'Para esperar entre vueltas, la animación no cambia nada desde el 50% hasta el 100% de su duración.',
        `<div class="escena">\n    <div class="cuadro"></div>\n</div>`,
        escena + cuadro + '.cuadro{animation:girar 3s ease-in-out infinite}@keyframes girar{0%{transform:rotate(0)}50%,100%{transform:rotate(180deg)}}');

    // 7. animation-duration (4)
    for (const [v, exp] of [['0.5s', 'Medio segundo por vuelta: muy rápida.'], ['1s', 'Un segundo por vuelta.'], ['3s', 'Tres segundos por vuelta: tranquila.'], ['6s', 'Seis segundos por vuelta: muy lenta, casi decorativa.']]) {
        A('duración ' + v, 'animation-duration: ' + v + '. ' + exp,
            `<div class="escena">\n    <div class="cuadro">${v}</div>\n</div>`,
            escena + cuadro + `.cuadro{display:grid;place-items:center;color:white;font-weight:bold;animation-name:girar;animation-duration:${v};animation-timing-function:linear;animation-iteration-count:infinite}@keyframes girar{to{transform:rotate(360deg)}}`);
    }

    // 8. animation-play-state (2)
    A('pausar al pasar el ratón', 'animation-play-state: paused detiene la animación mientras el ratón está encima y la reanuda al salir.',
        `<p class="nota">Pasa el ratón por el cuadro para pausarlo.</p>\n<div class="escena">\n    <div class="cuadro"></div>\n</div>`,
        escena + cuadro + '.cuadro{animation:girar 2s linear infinite}.escena:hover .cuadro{animation-play-state:paused}@keyframes girar{to{transform:rotate(360deg)}}');
    A('arrancar al pasar el ratón', 'La animación empieza en pausa (paused) y solo avanza mientras el ratón está encima (running).',
        `<p class="nota">Pasa el ratón por el cuadro para que gire.</p>\n<div class="escena">\n    <div class="cuadro"></div>\n</div>`,
        escena + cuadro + '.cuadro{animation:girar 2s linear infinite paused}.escena:hover .cuadro{animation-play-state:running}@keyframes girar{to{transform:rotate(360deg)}}');

    // 9. Estructura de @keyframes (7)
    A('keyframes con from y to', 'from equivale a 0% y to a 100%. Basta con indicar el principio y el final.',
        `<div class="escena">\n    <div class="cuadro"></div>\n</div>`,
        escena + cuadro + '.cuadro{animation:cambio 2s ease-in-out infinite alternate}@keyframes cambio{from{background:#2563eb;transform:translateX(-80px)}to{background:#f59e0b;transform:translateX(80px)}}');
    A('keyframes con porcentajes', 'Con porcentajes se marcan pasos intermedios: aquí el cuadro recorre las cuatro esquinas.',
        `<div class="escena">\n    <div class="cuadro"></div>\n</div>`,
        escena + cuadro + '.cuadro{width:50px;height:50px;animation:esquinas 4s ease-in-out infinite}@keyframes esquinas{0%,100%{transform:translate(-80px,-50px)}25%{transform:translate(80px,-50px)}50%{transform:translate(80px,50px);background:#db2777}75%{transform:translate(-80px,50px)}}');
    A('keyframes sin from', 'Si falta from o to, el navegador usa el estilo normal del elemento como punto de partida.',
        `<div class="escena">\n    <div class="cuadro"></div>\n</div>`,
        escena + cuadro + '.cuadro{animation:crecer 1.5s ease-in-out infinite alternate}@keyframes crecer{to{transform:scale(1.4);border-radius:50%}}');
    A('varias animaciones a la vez', 'animation admite varias animaciones separadas por comas, cada una con su duración.',
        `<div class="escena">\n    <div class="cuadro"></div>\n</div>`,
        escena + cuadro + '.cuadro{animation:girar 3s linear infinite,color 2s ease-in-out infinite alternate}@keyframes girar{to{rotate:360deg}}@keyframes color{to{background:#16a34a;border-radius:50%}}');
    A('forma abreviada y propiedades largas', 'animation: girar 2s linear infinite equivale a escribir animation-name, animation-duration, animation-timing-function y animation-iteration-count.',
        `<div class="escena">\n    <div class="dos">\n        <div class="cuadro corta"></div>\n        <div class="cuadro larga"></div>\n    </div>\n</div>`,
        escena + cuadro + '.dos{display:flex;gap:40px}.corta{animation:girar 2s linear infinite}.larga{background:#db2777;animation-name:girar;animation-duration:2s;animation-timing-function:linear;animation-iteration-count:infinite}@keyframes girar{to{transform:rotate(360deg)}}');
    A('curva distinta en cada tramo', 'animation-timing-function dentro de un fotograma cambia la curva solo para el tramo que empieza ahí.',
        `<div class="carril"><span class="bola"></span></div>`,
        carril + '.bola{animation:tramos 3s infinite}@keyframes tramos{0%{left:10px;animation-timing-function:ease-in}50%{left:50%;animation-timing-function:steps(4)}100%{left:calc(100% - 50px)}}');
    A('animar al pasar el ratón', 'La animación se asigna en :hover, así solo se ejecuta mientras el ratón está sobre el elemento.',
        `<p class="nota">Pasa el ratón por la campana.</p>\n<div class="escena">\n    <span class="campana" aria-hidden="true">🔔</span>\n</div>`,
        escena + '.campana{font-size:64px;transform-origin:top center}.escena:hover .campana{animation:sonar .6s ease-in-out infinite}@keyframes sonar{0%,100%{transform:rotate(0)}25%{transform:rotate(15deg)}75%{transform:rotate(-15deg)}}');

    // 10. Casos prácticos (16)
    A('botón que llama la atención', 'El botón da un pequeño salto cada cuatro segundos: el movimiento ocupa solo el primer 15% de la animación.',
        `<a class="boton" href="#">Inscribirme</a>`,
        '.boton{display:inline-block;padding:16px 30px;background:#f59e0b;color:#422006;font-weight:bold;text-decoration:none;border-radius:10px;animation:llamar 4s ease infinite}@keyframes llamar{0%,15%,100%{transform:translateY(0)}5%{transform:translateY(-10px)}10%{transform:translateY(-4px)}}');
    A('insignia de notificaciones', 'Un número pequeño sobre un icono que crece y vuelve con un rebote cada pocos segundos.',
        `<div class="icono">\n    ✉\n    <span class="insignia">5</span>\n</div>`,
        '.icono{position:relative;display:inline-grid;place-items:center;width:64px;height:64px;margin-top:10px;background:white;border-radius:16px;font-size:30px;box-shadow:0 4px 12px rgba(0,0,0,.1)}.insignia{position:absolute;top:-8px;right:-8px;min-width:24px;height:24px;padding:0 6px;display:grid;place-items:center;background:#dc2626;color:white;font-size:13px;font-weight:bold;border-radius:12px;animation:insignia 3s ease infinite}@keyframes insignia{0%,20%,100%{transform:scale(1)}10%{transform:scale(1.35)}}');
    A('carrusel de imágenes', 'Una fila de tres imágenes se desplaza con translateX y se detiene en cada una con porcentajes repetidos.',
        `<div class="carrusel">\n    <div class="pista">\n        <img src="imagen.svg" alt="Paisaje 1">\n        <img src="imagen.svg" alt="Paisaje 2" class="sepia">\n        <img src="imagen.svg" alt="Paisaje 3" class="gris">\n    </div>\n</div>`,
        '.carrusel{width:100%;max-width:360px;overflow:hidden;border-radius:14px}.pista{display:flex;width:300%;animation:carrusel 9s ease-in-out infinite}.pista img{width:33.333%;display:block}.sepia{filter:sepia(.8)}.gris{filter:grayscale(1)}@keyframes carrusel{0%,28%{transform:translateX(0)}33%,61%{transform:translateX(-33.333%)}66%,95%{transform:translateX(-66.666%)}100%{transform:translateX(0)}}');
    A('flecha para bajar', 'La flecha baja y vuelve para invitar a desplazarse por la página.',
        `<div class="portada">\n    <h1>Mi portfolio</h1>\n    <span class="flecha" aria-hidden="true">↓</span>\n</div>`,
        '.portada{display:grid;justify-items:center;gap:10px;max-width:420px;padding:30px;background:#0f172a;color:white;border-radius:14px}.portada h1{margin:0}.flecha{font-size:32px;animation:bajar 1.6s ease-in-out infinite}@keyframes bajar{0%,100%{transform:translateY(0);opacity:1}50%{transform:translateY(10px);opacity:.5}}');
    A('reloj de agujas', 'Dos agujas giran con transform-origin en su base: la larga da una vuelta en 6 s y la corta en 72 s.',
        `<div class="reloj" role="img" aria-label="Reloj">\n    <span class="horas"></span>\n    <span class="minutos"></span>\n</div>`,
        '.reloj{position:relative;width:160px;height:160px;border:6px solid #0f172a;border-radius:50%;background:white}.reloj span{position:absolute;left:50%;bottom:50%;transform-origin:bottom center;background:#0f172a;border-radius:3px}.horas{width:6px;height:45px;margin-left:-3px;animation:girar 72s linear infinite}.minutos{width:4px;height:65px;margin-left:-2px;animation:girar 6s linear infinite}.reloj .minutos{background:#dc2626}.reloj::after{content:"";position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px;border-radius:50%;background:#0f172a}@keyframes girar{to{transform:rotate(360deg)}}');
    A('semáforo', 'Las tres luces usan la misma animación de 6 s con distintos retardos negativos, así nunca coinciden encendidas.',
        `<div class="semaforo" role="img" aria-label="Semáforo">\n    <span class="rojo"></span>\n    <span class="ambar"></span>\n    <span class="verde"></span>\n</div>`,
        '.semaforo{display:inline-grid;gap:10px;padding:14px;background:#1e293b;border-radius:16px}.semaforo span{width:50px;height:50px;border-radius:50%;opacity:.2;animation:luz 6s steps(1) infinite}.rojo{background:#ef4444}.ambar{background:#f59e0b}.verde{background:#22c55e}.semaforo .ambar{animation-delay:-2s}.semaforo .verde{animation-delay:-4s}@keyframes luz{0%{opacity:1}33.33%,100%{opacity:.2}}');
    A('menú con entrada escalonada', 'Los enlaces del menú aparecen uno a uno al cargar la página gracias a animation-delay. Recarga para repetir.',
        `<nav class="menu">\n    <a href="#">Inicio</a>\n    <a href="#">Cursos</a>\n    <a href="#">Blog</a>\n    <a href="#">Contacto</a>\n</nav>`,
        '.menu{display:flex;flex-wrap:wrap;gap:10px;padding:12px;background:#0f172a;border-radius:12px;width:max-content;max-width:100%}.menu a{padding:10px 16px;color:white;text-decoration:none;border-radius:8px;background:#1e293b;animation:caer .5s ease-out both}.menu a:nth-child(2){animation-delay:.1s}.menu a:nth-child(3){animation-delay:.2s}.menu a:nth-child(4){animation-delay:.3s}@keyframes caer{from{opacity:0;transform:translateY(-20px)}}');
    A('tarjetas que aparecen en cuadrícula', 'Una cuadrícula de tarjetas que aparecen con zoom y retardos crecientes. Recarga para repetir.',
        `<div class="rejilla">\n    <div>1</div>\n    <div>2</div>\n    <div>3</div>\n    <div>4</div>\n    <div>5</div>\n    <div>6</div>\n</div>`,
        '.rejilla{display:grid;grid-template-columns:repeat(3,100px);gap:12px}.rejilla div{height:80px;display:grid;place-items:center;background:#6366f1;color:white;font-weight:bold;border-radius:10px;animation:zoom .4s ease-out both}.rejilla div:nth-child(2){animation-delay:.1s}.rejilla div:nth-child(3){animation-delay:.2s}.rejilla div:nth-child(4){animation-delay:.3s}.rejilla div:nth-child(5){animation-delay:.4s}.rejilla div:nth-child(6){animation-delay:.5s}@keyframes zoom{from{opacity:0;transform:scale(.5)}}');
    A('progreso circular', '@property registra un ángulo animable; conic-gradient lo usa para dibujar el anillo que se llena desde 0 hasta su valor final.',
        `<div class="anillo" role="img" aria-label="Progreso 75 %"><span>75 %</span></div>`,
        '@property --angulo{syntax:"<angle>";inherits:false;initial-value:0deg}.anillo{width:140px;height:140px;display:grid;place-items:center;border-radius:50%;--angulo:270deg;background:conic-gradient(#2563eb var(--angulo),#e2e8f0 0);animation:llenar 2s ease-out}.anillo span{width:104px;height:104px;display:grid;place-items:center;border-radius:50%;background:#f8fafc;font-size:24px;font-weight:bold}@keyframes llenar{from{--angulo:0deg}}');
    A('barra de progreso que se llena', 'width de 0 al valor final con animation-fill-mode: forwards; se queda llena al terminar. Recarga para repetir.',
        `<p>Descargando apuntes… 80 %</p>\n<div class="barra"><span></span></div>`,
        '.barra{max-width:400px;height:16px;background:#e2e8f0;border-radius:8px;overflow:hidden}.barra span{display:block;height:100%;width:80%;background:linear-gradient(90deg,#16a34a,#4ade80);border-radius:8px;animation:llenar 2.5s ease-out both}@keyframes llenar{from{width:0}}');
    A('palabras que se turnan', 'Una columna de palabras se desplaza con translateY y se para en cada una: el texto parece cambiar.',
        `<p class="frase">Aprende\n    <span class="ventana">\n        <span class="palabras">\n            <span>HTML</span>\n            <span>CSS</span>\n            <span>Grid</span>\n            <span>HTML</span>\n        </span>\n    </span>\n</p>`,
        '.frase{font-size:32px;font-weight:bold;display:flex;gap:10px;align-items:flex-start}.ventana{display:inline-block;height:1.5em;overflow:hidden;color:#2563eb}.palabras{display:flex;flex-direction:column;animation:turnos 6s ease-in-out infinite}.palabras span{height:1.5em}@keyframes turnos{0%,25%{transform:translateY(0)}33%,58%{transform:translateY(-1.5em)}66%,91%{transform:translateY(-3em)}100%{transform:translateY(-4.5em)}}');
    A('aviso de cookies que sube', 'La franja inferior sube desde fuera de la pantalla con un retardo de medio segundo. Recarga para repetir.',
        `<p>Contenido de la página.</p>\n<div class="franja">\n    <p>Esta web de práctica no usa cookies.</p>\n    <a href="#">Entendido</a>\n</div>`,
        '.franja{position:fixed;left:16px;right:16px;bottom:16px;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px 18px;background:#0f172a;color:white;border-radius:12px;animation:subir .6s ease-out .5s both}.franja p{margin:0}.franja a{color:#0f172a;background:#fde68a;padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:bold}@keyframes subir{from{transform:translateY(150%)}}');
    A('lluvia de puntos', 'Varios puntos caen con la misma animación; animation-duration y animation-delay distintos evitan que caigan a la vez.',
        `<div class="ventana">\n    <span></span>\n    <span></span>\n    <span></span>\n    <span></span>\n    <span></span>\n    <span></span>\n</div>`,
        '.ventana{position:relative;width:100%;max-width:360px;height:200px;overflow:hidden;background:#1e293b;border-radius:14px}.ventana span{position:absolute;top:-20px;width:3px;height:16px;background:#7dd3fc;border-radius:2px;animation:caer 1.2s linear infinite}.ventana span:nth-child(1){left:10%}.ventana span:nth-child(2){left:28%;animation-delay:-.4s;animation-duration:1s}.ventana span:nth-child(3){left:45%;animation-delay:-.8s}.ventana span:nth-child(4){left:62%;animation-delay:-.2s;animation-duration:1.4s}.ventana span:nth-child(5){left:78%;animation-delay:-.6s}.ventana span:nth-child(6){left:92%;animation-delay:-1s;animation-duration:.9s}@keyframes caer{to{transform:translateY(240px)}}');
    A('icono de carga en cuadrícula', 'Nueve cuadrados con la misma animación de escala y retardos en diagonal.',
        `<div class="escena">\n    <div class="nueve" role="status" aria-label="Cargando">\n        <span></span><span></span><span></span>\n        <span></span><span></span><span></span>\n        <span></span><span></span><span></span>\n    </div>\n</div>`,
        escena + '.nueve{display:grid;grid-template-columns:repeat(3,18px);gap:4px}.nueve span{height:18px;background:#7c3aed;animation:pulso 1.2s ease-in-out infinite}.nueve span:nth-child(2),.nueve span:nth-child(4){animation-delay:.1s}.nueve span:nth-child(3),.nueve span:nth-child(5),.nueve span:nth-child(7){animation-delay:.2s}.nueve span:nth-child(6),.nueve span:nth-child(8){animation-delay:.3s}.nueve span:nth-child(9){animation-delay:.4s}@keyframes pulso{0%,70%,100%{transform:scale(1)}35%{transform:scale(0)}}');
}
