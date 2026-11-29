// Formularios: 110 ejemplos.
export default function formularios({ add }) {
    const category = 'Formularios';
    const base = 'body{background:#f1f5f9;color:#1e293b}.formulario{max-width:440px;padding:24px;background:white;border-radius:14px;box-shadow:0 1px 3px rgba(0,0,0,.12)}.campo{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;margin-bottom:16px}label{font-weight:bold}input,select,textarea,button{font:inherit}.control{width:100%;padding:10px 12px;border:1px solid #94a3b8;border-radius:8px;background:white;color:#1e293b}.ayuda{margin:0;font-size:13px;color:#64748b;font-weight:normal}.enviar{padding:12px 22px;border:0;border-radius:8px;background:#2563eb;color:white;font-weight:bold;cursor:pointer}.nota{color:#64748b;font-size:14px}input[type=file]{max-width:100%}';
    const F = (name, tip, body, css = '') => add({ category, name: 'Formulario · ' + name, tip, body, css: base + css });
    const form = (inner) => `<form class="formulario" action="#">\n${inner.replace(/^/gm, '    ')}\n</form>`;
    const campo = (id, label, control, ayuda = '') =>
        `<div class="campo">\n    <label for="${id}">${label}</label>\n    ${control}${ayuda ? `\n    <p class="ayuda">${ayuda}</p>` : ''}\n</div>`;
    const enviar = (t = 'Enviar') => `<button class="enviar" type="submit">${t}</button>`;

    // 1. Tipos de input y controles (23)
    const tipos = [
        ['text', 'Texto de una línea', 'nombre', 'Nombre', 'type="text"', 'Campo de texto normal de una sola línea.'],
        ['email', 'Correo electrónico', 'correo', 'Correo electrónico', 'type="email" placeholder="nombre@ejemplo.com"', 'El navegador comprueba que haya una @ y en el móvil muestra un teclado con @.'],
        ['password', 'Contraseña', 'clave', 'Contraseña', 'type="password"', 'Oculta lo que se escribe con puntos.'],
        ['number', 'Número', 'cantidad', 'Cantidad', 'type="number" value="1"', 'Solo admite números y muestra flechas para subir y bajar.'],
        ['tel', 'Teléfono', 'telefono', 'Teléfono', 'type="tel" placeholder="600 000 000"', 'En el móvil abre el teclado numérico. No valida el formato por sí solo.'],
        ['url', 'Dirección web', 'web', 'Página web', 'type="url" placeholder="https://"', 'Comprueba que el texto sea una dirección web completa.'],
        ['search', 'Búsqueda', 'buscar', 'Buscar', 'type="search" placeholder="Escribe y pulsa Intro"', 'Campo de búsqueda; algunos navegadores añaden una X para borrar.'],
        ['date', 'Fecha', 'fecha', 'Fecha de nacimiento', 'type="date"', 'Muestra un calendario para elegir día, mes y año.'],
        ['time', 'Hora', 'hora', 'Hora de la cita', 'type="time"', 'Permite elegir horas y minutos.'],
        ['datetime-local', 'Fecha y hora', 'momento', 'Fecha y hora', 'type="datetime-local"', 'Combina fecha y hora en un solo control, sin zona horaria.'],
        ['month', 'Mes', 'mes', 'Mes de inicio', 'type="month"', 'Elige un mes y un año.'],
        ['color', 'Color', 'color', 'Color favorito', 'type="color" value="#2563eb"', 'Abre un selector de color y guarda el valor en hexadecimal.'],
        ['range', 'Deslizador', 'volumen', 'Volumen', 'type="range" min="0" max="10" value="6"', 'Un deslizador para elegir un número aproximado entre min y max.'],
        ['file', 'Archivo', 'archivo', 'Sube tu trabajo', 'type="file"', 'Abre la ventana para elegir un archivo del equipo.'],
    ];
    for (const [type, titulo, id, label, attrs, exp] of tipos) {
        const cls = ['color', 'range', 'file'].includes(type) ? '' : ' class="control"';
        F('input ' + type, '<input ' + attrs.split(' ')[0] + '>: ' + exp, form(campo(id, label, `<input${cls} id="${id}" name="${id}" ${attrs}>`) + '\n' + enviar()),
            type === 'range' ? 'input[type=range]{width:100%}' : type === 'color' ? 'input[type=color]{width:80px;height:44px;border:0;padding:0;background:none}' : '');
    }
    F('casilla checkbox', '<input type="checkbox">: casilla que se marca o desmarca. El label alrededor permite pulsar también el texto.',
        form(`<label class="opcion"><input type="checkbox" name="condiciones"> Acepto las normas del curso</label>\n<label class="opcion"><input type="checkbox" name="avisos" checked> Quiero recibir avisos</label>\n${enviar()}`),
        '.opcion{display:flex;gap:10px;align-items:center;margin-bottom:12px;font-weight:normal}.opcion input{width:18px;height:18px}');
    F('botones de radio', '<input type="radio"> con el mismo name forma un grupo: solo se puede elegir una opción.',
        form(`<p><strong>Turno</strong></p>\n<label class="opcion"><input type="radio" name="turno" value="manana" checked> Mañana</label>\n<label class="opcion"><input type="radio" name="turno" value="tarde"> Tarde</label>\n<label class="opcion"><input type="radio" name="turno" value="noche"> Noche</label>\n${enviar()}`),
        '.opcion{display:flex;gap:10px;align-items:center;margin-bottom:10px;font-weight:normal}.opcion input{width:18px;height:18px}');
    F('textarea', '<textarea> sirve para textos largos de varias líneas, como un mensaje.',
        form(campo('mensaje', 'Mensaje', '<textarea class="control" id="mensaje" name="mensaje" rows="5"></textarea>') + '\n' + enviar()));
    F('select con option', '<select> con <option> crea una lista desplegable. value es lo que se envía y el texto es lo que se ve.',
        form(campo('provincia', 'Provincia', '<select class="control" id="provincia" name="provincia">\n        <option value="">Elige una opción</option>\n        <option value="mad">Madrid</option>\n        <option value="sev">Sevilla</option>\n        <option value="val">Valencia</option>\n    </select>') + '\n' + enviar()));
    F('select multiple', 'Con el atributo multiple y size se ven varias opciones a la vez y se eligen varias con Ctrl o Mayús.',
        form(campo('idiomas', 'Idiomas', '<select class="control" id="idiomas" name="idiomas" multiple size="4">\n        <option>Español</option>\n        <option>Inglés</option>\n        <option>Francés</option>\n        <option>Alemán</option>\n    </select>', 'Mantén Ctrl pulsado para elegir varios.') + '\n' + enviar()));
    F('select con optgroup', '<optgroup label="…"> agrupa las opciones de un select bajo un título que no se puede elegir.',
        form(campo('plato', 'Plato', '<select class="control" id="plato" name="plato">\n        <optgroup label="Entrantes">\n            <option>Ensalada</option>\n            <option>Sopa</option>\n        </optgroup>\n        <optgroup label="Principales">\n            <option>Pasta</option>\n            <option>Verduras al horno</option>\n        </optgroup>\n    </select>') + '\n' + enviar()));
    F('datalist con sugerencias', '<datalist> da sugerencias mientras se escribe, pero deja escribir cualquier otro valor. Se une al input con list.',
        form(campo('ciudad', 'Ciudad', '<input class="control" id="ciudad" name="ciudad" list="ciudades">\n    <datalist id="ciudades">\n        <option value="Bilbao">\n        <option value="Granada">\n        <option value="Zaragoza">\n    </datalist>', 'Escribe o elige una sugerencia.') + '\n' + enviar()));
    F('tipos de botón', 'type="submit" envía el formulario, type="reset" lo vacía y type="button" no hace nada sin JavaScript.',
        form(campo('n', 'Nombre', '<input class="control" id="n" name="n" value="Texto de prueba">') + '\n<div class="botones">\n    <button type="submit" class="enviar">submit</button>\n    <button type="reset" class="gris">reset</button>\n    <button type="button" class="gris">button</button>\n</div>'),
        '.botones{display:flex;gap:10px}.gris{padding:12px 22px;border:1px solid #94a3b8;border-radius:8px;background:white;cursor:pointer}');
    F('input hidden', '<input type="hidden"> no se ve en la página, pero su valor se envía con el formulario. Mira el código.',
        form(`<input type="hidden" name="origen" value="pagina-cursos">\n${campo('c', 'Correo', '<input class="control" id="c" name="correo" type="email">', 'Este formulario envía también un campo oculto llamado origen.')}\n${enviar()}`));
    F('progress', '<progress value="70" max="100"> muestra cuánto se ha completado una tarea.',
        form(`<label for="p">Perfil completado: 70 %</label>\n<progress id="p" value="70" max="100">70 %</progress>`),
        'progress{display:block;width:100%;height:18px;margin-top:8px;accent-color:#16a34a}');
    F('meter', '<meter> mide un valor dentro de un rango. Con low, high y optimum el navegador lo colorea según si es bueno o malo.',
        form(`<p><label for="m1">Espacio usado (bien)</label><br><meter id="m1" min="0" max="100" low="60" high="85" optimum="20" value="35">35</meter></p>\n<p><label for="m2">Espacio usado (regular)</label><br><meter id="m2" min="0" max="100" low="60" high="85" optimum="20" value="70">70</meter></p>\n<p><label for="m3">Espacio usado (mal)</label><br><meter id="m3" min="0" max="100" low="60" high="85" optimum="20" value="95">95</meter></p>`),
        'meter{width:100%;height:20px}');

    // 2. Atributos (20)
    const attr = (nombre, tip, inner, css = '') => F('atributo ' + nombre, tip, form(inner), css);
    attr('placeholder', 'placeholder muestra un texto de ejemplo que desaparece al escribir. No sustituye a la etiqueta.',
        campo('p1', 'Ciudad', '<input class="control" id="p1" name="ciudad" placeholder="Por ejemplo, Toledo">') + '\n' + enviar());
    attr('required', 'required hace que el campo sea obligatorio: el navegador no envía el formulario si está vacío.',
        campo('r1', 'Nombre <span class="obligatorio">*</span>', '<input class="control" id="r1" name="nombre" required>', 'Pulsa Enviar sin escribir nada.') + '\n' + enviar(),
        '.obligatorio{color:#dc2626}');
    attr('disabled', 'disabled desactiva el campo: no se puede usar y su valor no se envía.',
        campo('d1', 'Código del curso', '<input class="control" id="d1" name="codigo" value="CSS-01" disabled>') + '\n' + '<button class="enviar" type="submit" disabled>Enviar</button>',
        '.control:disabled{background:#f1f5f9;color:#94a3b8}.enviar:disabled{background:#94a3b8;cursor:not-allowed}');
    attr('readonly', 'readonly deja leer y copiar el valor, pero no cambiarlo. A diferencia de disabled, sí se envía.',
        campo('ro', 'Número de alumno', '<input class="control" id="ro" name="alumno" value="2024-0153" readonly>') + '\n' + enviar(),
        '.control[readonly]{background:#f8fafc;border-style:dashed}');
    attr('maxlength', 'maxlength="10" impide escribir más de 10 caracteres.',
        campo('ml', 'Usuario', '<input class="control" id="ml" name="usuario" maxlength="10">', 'Máximo 10 caracteres.') + '\n' + enviar());
    attr('minlength', 'minlength="8" exige al menos 8 caracteres antes de enviar.',
        campo('mn', 'Contraseña', '<input class="control" id="mn" name="clave" type="password" minlength="8" required>', 'Mínimo 8 caracteres.') + '\n' + enviar());
    attr('min max y step', 'min, max y step limitan un número: aquí de 0 a 50, de 5 en 5.',
        campo('mm', 'Personas', '<input class="control" id="mm" name="personas" type="number" min="0" max="50" step="5" value="10">', 'Usa las flechas: sube de 5 en 5.') + '\n' + enviar());
    attr('pattern', 'pattern compara el texto con una expresión regular: aquí, un código postal de 5 cifras.',
        campo('cp', 'Código postal', '<input class="control" id="cp" name="cp" pattern="[0-9]{5}" title="Cinco cifras" inputmode="numeric" required>', 'Cinco cifras, por ejemplo 28001.') + '\n' + enviar());
    attr('autocomplete', 'autocomplete indica qué dato es (name, email, tel…) para que el navegador ofrezca rellenarlo.',
        campo('ac1', 'Nombre completo', '<input class="control" id="ac1" name="nombre" autocomplete="name">') + '\n' + campo('ac2', 'Correo', '<input class="control" id="ac2" name="correo" type="email" autocomplete="email">') + '\n' + enviar());
    attr('size', 'size indica cuántos caracteres caben a la vista; el campo se dimensiona según ese número.',
        `<label for="sz">Iniciales</label>\n<input id="sz" name="iniciales" size="4" maxlength="4">\n${enviar()}`,
        '#sz{padding:8px;margin:0 10px;border:1px solid #94a3b8;border-radius:6px}');
    attr('multiple', 'multiple en un input de tipo file permite elegir varios archivos a la vez.',
        campo('mu', 'Fotos del proyecto', '<input id="mu" name="fotos" type="file" multiple>') + '\n' + enviar());
    attr('accept', 'accept limita los archivos que se ofrecen al elegir: aquí solo imágenes.',
        campo('acc', 'Foto de perfil', '<input id="acc" name="foto" type="file" accept="image/*">', 'Solo imágenes (png, jpg, svg…).') + '\n' + enviar());
    attr('value', 'value da un valor inicial al campo, que la persona puede cambiar.',
        campo('va', 'País', '<input class="control" id="va" name="pais" value="España">') + '\n' + enviar());
    attr('checked', 'checked deja marcada una casilla o un botón de radio al cargar la página.',
        `<label class="opcion"><input type="checkbox" name="boletin" checked> Recibir el boletín</label>\n<label class="opcion"><input type="checkbox" name="sms"> Recibir SMS</label>\n${enviar()}`,
        '.opcion{display:flex;gap:10px;align-items:center;margin-bottom:12px;font-weight:normal}');
    attr('selected', 'selected elige de antemano una opción de un select.',
        campo('se', 'Nivel', '<select class="control" id="se" name="nivel">\n        <option>Inicial</option>\n        <option selected>Intermedio</option>\n        <option>Avanzado</option>\n    </select>') + '\n' + enviar());
    attr('rows y cols', 'rows y cols indican el alto y el ancho inicial de un textarea en líneas y caracteres.',
        `<label for="rc">Comentario</label><br>\n<textarea id="rc" name="comentario" rows="6" cols="40"></textarea><br>\n${enviar()}`,
        'textarea{margin:8px 0 14px;padding:10px;border:1px solid #94a3b8;border-radius:8px;max-width:100%}');
    attr('inputmode', 'inputmode elige el teclado del móvil sin cambiar el tipo de campo: numeric, decimal, tel, email…',
        campo('im1', 'Código de verificación', '<input class="control" id="im1" name="codigo" inputmode="numeric" autocomplete="one-time-code">') + '\n' + campo('im2', 'Precio', '<input class="control" id="im2" name="precio" inputmode="decimal">') + '\n' + enviar());
    attr('spellcheck', 'spellcheck="false" quita el subrayado rojo de ortografía, útil para códigos o nombres de usuario.',
        campo('sp1', 'Con corrector', '<textarea class="control" id="sp1" rows="2">Esto tiene un herror</textarea>') + '\n' + campo('sp2', 'Sin corrector', '<textarea class="control" id="sp2" rows="2" spellcheck="false">Esto tiene un herror</textarea>'));
    F('atributo novalidate', 'novalidate en el form desactiva la validación del navegador; los campos required no bloquean el envío.',
        `<form class="formulario" action="#" novalidate>\n    ${campo('nv', 'Correo (obligatorio)', '<input class="control" id="nv" name="correo" type="email" required>', 'Con novalidate se envía aunque esté vacío.').replace(/\n/g, '\n    ')}\n    ${enviar()}\n</form>`);
    F('atributo form', 'El atributo form="id" une un botón o un campo a un formulario aunque esté fuera de él en el HTML.',
        `<form class="formulario" id="pedido" action="#">\n    ${campo('fa', 'Producto', '<input class="control" id="fa" name="producto">').replace(/\n/g, '\n    ')}\n</form>\n<p class="nota">El botón está fuera del form, pero lo envía:</p>\n<button class="enviar" type="submit" form="pedido">Enviar pedido</button>`);

    // 3. Estructura y formularios completos (21)
    F('label implícito', 'El input va dentro del label. No hace falta for ni id, y al pulsar el texto se activa el campo.',
        form(`<label class="campo">Nombre\n    <input class="control" name="nombre">\n</label>\n${enviar()}`));
    F('label explícito', 'El label va separado y se une al campo con for="id". Así se puede colocar donde se quiera.',
        form(`<label for="ex">Apellidos</label>\n<p class="ayuda">El for del label coincide con el id del input.</p>\n<input class="control" id="ex" name="apellidos">\n<p>${enviar()}</p>`));
    F('fieldset y legend', '<fieldset> agrupa campos relacionados y <legend> le pone título.',
        form(`<fieldset>\n    <legend>Datos personales</legend>\n    ${campo('fn', 'Nombre', '<input class="control" id="fn" name="nombre">').replace(/\n/g, '\n    ')}\n    ${campo('fe', 'Edad', '<input class="control" id="fe" name="edad" type="number" min="0">').replace(/\n/g, '\n    ')}\n</fieldset>\n${enviar()}`),
        'fieldset{border:2px solid #cbd5e1;border-radius:10px;padding:16px;margin:0 0 16px}legend{padding:0 8px;font-weight:bold;color:#2563eb}');
    F('grupo de radios con fieldset', 'Un fieldset con legend es la forma correcta de dar un título a un grupo de botones de radio.',
        form(`<fieldset>\n    <legend>¿Cómo nos conociste?</legend>\n    <label><input type="radio" name="origen" value="amigos"> Por amigos</label>\n    <label><input type="radio" name="origen" value="redes"> Redes sociales</label>\n    <label><input type="radio" name="origen" value="otro"> Otro</label>\n</fieldset>\n${enviar()}`),
        'fieldset{display:grid;gap:8px;border:1px solid #cbd5e1;border-radius:10px;padding:16px;margin:0 0 16px}fieldset label{font-weight:normal}legend{font-weight:bold}');
    F('grupo de casillas', 'Varias casillas con el mismo name envían todos los valores marcados.',
        form(`<fieldset>\n    <legend>Temas que te interesan</legend>\n    <label><input type="checkbox" name="temas" value="html"> HTML</label>\n    <label><input type="checkbox" name="temas" value="css"> CSS</label>\n    <label><input type="checkbox" name="temas" value="diseno"> Diseño</label>\n    <label><input type="checkbox" name="temas" value="accesibilidad"> Accesibilidad</label>\n</fieldset>\n${enviar()}`),
        'fieldset{display:grid;grid-template-columns:1fr 1fr;gap:8px;border:1px solid #cbd5e1;border-radius:10px;padding:16px;margin:0 0 16px}fieldset label{font-weight:normal}legend{font-weight:bold}');
    F('texto de ayuda con aria-describedby', 'aria-describedby une el campo con su texto de ayuda para que los lectores de pantalla lo lean.',
        form(`<div class="campo">\n    <label for="us">Nombre de usuario</label>\n    <input class="control" id="us" name="usuario" aria-describedby="us-ayuda">\n    <p class="ayuda" id="us-ayuda">Entre 4 y 12 letras, sin espacios.</p>\n</div>\n${enviar()}`));
    F('en dos columnas con grid', 'grid-template-columns: 1fr 1fr coloca los campos en dos columnas; .ancho ocupa las dos con grid-column: 1 / -1.',
        `<form class="formulario rejilla" action="#">\n    ${campo('g1', 'Nombre', '<input class="control" id="g1" name="nombre">').replace(/\n/g, '\n    ')}\n    ${campo('g2', 'Apellidos', '<input class="control" id="g2" name="apellidos">').replace(/\n/g, '\n    ')}\n    ${campo('g3', 'Correo', '<input class="control" id="g3" name="correo" type="email">').replace(/\n/g, '\n    ')}\n    ${campo('g4', 'Teléfono', '<input class="control" id="g4" name="telefono" type="tel">').replace(/\n/g, '\n    ')}\n    <div class="campo ancho">\n        <label for="g5">Mensaje</label>\n        <textarea class="control" id="g5" name="mensaje" rows="3"></textarea>\n    </div>\n    <button class="enviar ancho" type="submit">Enviar</button>\n</form>`,
        '.rejilla{max-width:600px;display:grid;grid-template-columns:1fr 1fr;column-gap:16px}.ancho{grid-column:1 / -1}');
    F('en línea con flex', 'display: flex pone etiqueta, campo y botón en una sola fila; el campo crece con flex: 1.',
        `<form class="formulario linea" action="#">\n    <label for="li">Correo</label>\n    <input class="control" id="li" name="correo" type="email" placeholder="nombre@ejemplo.com">\n    ${enviar('Apuntarme')}\n</form>`,
        '.linea{max-width:600px;display:flex;align-items:center;gap:10px}.linea .control{flex:1}');
    F('barra de búsqueda', 'role="search" indica que el formulario es un buscador. El botón va pegado al campo.',
        `<form class="buscador" action="#" role="search">\n    <input type="search" name="q" placeholder="Buscar cursos…" aria-label="Buscar cursos">\n    <button type="submit">Buscar</button>\n</form>`,
        '.buscador{display:flex;max-width:440px}.buscador input{flex:1;padding:12px 16px;border:2px solid #2563eb;border-right:0;border-radius:24px 0 0 24px}.buscador button{padding:0 22px;border:0;border-radius:0 24px 24px 0;background:#2563eb;color:white;font-weight:bold}');
    F('inicio de sesión', 'Formulario de acceso con usuario, contraseña, casilla de recordar y enlace de ayuda. Es solo una maqueta.',
        `<form class="formulario acceso" action="#">\n    <h1>Entrar</h1>\n    ${campo('lu', 'Usuario o correo', '<input class="control" id="lu" name="usuario" autocomplete="username" required>').replace(/\n/g, '\n    ')}\n    ${campo('lp', 'Contraseña', '<input class="control" id="lp" name="clave" type="password" autocomplete="current-password" required>').replace(/\n/g, '\n    ')}\n    <label class="recordar"><input type="checkbox" name="recordar"> Recordarme</label>\n    <button class="enviar" type="submit">Entrar</button>\n    <p class="ayuda"><a href="#">¿Has olvidado la contraseña?</a></p>\n</form>`,
        '.acceso{max-width:360px;margin:0 auto}.acceso h1{margin:0 0 16px;text-align:center}.recordar{display:flex;gap:8px;font-weight:normal;margin-bottom:16px}.acceso .enviar{width:100%;margin-bottom:12px}.acceso .ayuda{text-align:center}');
    F('registro', 'Formulario de alta con nombre, correo, contraseña y aceptación de normas, todos obligatorios.',
        form(`<h1>Crear cuenta</h1>\n${campo('rn', 'Nombre', '<input class="control" id="rn" name="nombre" autocomplete="name" required>')}\n${campo('re', 'Correo', '<input class="control" id="re" name="correo" type="email" autocomplete="email" required>')}\n${campo('rp', 'Contraseña', '<input class="control" id="rp" name="clave" type="password" minlength="8" autocomplete="new-password" required>', 'Al menos 8 caracteres.')}\n<label class="normas"><input type="checkbox" name="normas" required> Acepto las normas de uso</label>\n${enviar('Crear cuenta')}`),
        'h1{margin:0 0 16px}.normas{display:flex;gap:8px;font-weight:normal;margin-bottom:16px}');
    F('contacto completo', 'Formulario de contacto clásico: nombre, correo, asunto y mensaje.',
        form(`${campo('cn', 'Nombre', '<input class="control" id="cn" name="nombre" required>')}\n${campo('ce', 'Correo', '<input class="control" id="ce" name="correo" type="email" required>')}\n${campo('ca', 'Asunto', '<select class="control" id="ca" name="asunto">\n        <option>Información</option>\n        <option>Matrícula</option>\n        <option>Otro</option>\n    </select>')}\n${campo('cm', 'Mensaje', '<textarea class="control" id="cm" name="mensaje" rows="4" required></textarea>')}\n${enviar()}`));
    F('encuesta', 'Encuesta con valoración del 1 al 5 en radios en fila, una pregunta de sí o no y un comentario.',
        form(`<fieldset>\n    <legend>¿Qué te ha parecido el curso?</legend>\n    <div class="escala">\n        <label><input type="radio" name="nota" value="1"> 1</label>\n        <label><input type="radio" name="nota" value="2"> 2</label>\n        <label><input type="radio" name="nota" value="3"> 3</label>\n        <label><input type="radio" name="nota" value="4"> 4</label>\n        <label><input type="radio" name="nota" value="5"> 5</label>\n    </div>\n</fieldset>\n<fieldset>\n    <legend>¿Lo recomendarías?</legend>\n    <label><input type="radio" name="recomienda" value="si"> Sí</label>\n    <label><input type="radio" name="recomienda" value="no"> No</label>\n</fieldset>\n${campo('ec', 'Comentario', '<textarea class="control" id="ec" name="comentario" rows="3"></textarea>')}\n${enviar()}`),
        'fieldset{border:1px solid #cbd5e1;border-radius:10px;padding:12px 16px;margin:0 0 14px}fieldset label{font-weight:normal;margin-right:14px}legend{font-weight:bold}.escala{display:flex;justify-content:space-between}');
    F('reserva de mesa', 'Reserva con fecha, hora, número de personas y peticiones especiales, organizada con grid.',
        `<form class="formulario reserva" action="#">\n    <h1>Reservar mesa</h1>\n    ${campo('rf', 'Fecha', '<input class="control" id="rf" name="fecha" type="date" required>').replace(/\n/g, '\n    ')}\n    ${campo('rh', 'Hora', '<input class="control" id="rh" name="hora" type="time" min="13:00" max="23:00" required>').replace(/\n/g, '\n    ')}\n    ${campo('rpz', 'Personas', '<input class="control" id="rpz" name="personas" type="number" min="1" max="12" value="2">').replace(/\n/g, '\n    ')}\n    ${campo('rz', 'Zona', '<select class="control" id="rz" name="zona"><option>Interior</option><option>Terraza</option></select>').replace(/\n/g, '\n    ')}\n    <div class="campo ancho">\n        <label for="rpe">Peticiones especiales</label>\n        <textarea class="control" id="rpe" name="peticiones" rows="2"></textarea>\n    </div>\n    <button class="enviar ancho" type="submit">Reservar</button>\n</form>`,
        '.reserva{max-width:520px;display:grid;grid-template-columns:1fr 1fr;column-gap:14px}.reserva h1,.ancho{grid-column:1 / -1}.reserva h1{margin:0 0 12px}');
    F('suscripción al boletín', 'Bloque destacado con un solo campo de correo y un botón, típico al pie de una web.',
        `<form class="boletin" action="#">\n    <h2>Recibe novedades</h2>\n    <p>Un correo al mes con recursos de diseño web.</p>\n    <div class="fila">\n        <input type="email" name="correo" placeholder="tu@correo.com" aria-label="Correo electrónico" required>\n        <button type="submit">Suscribirme</button>\n    </div>\n</form>`,
        '.boletin{max-width:520px;padding:28px;background:#1e3a8a;color:white;border-radius:16px}.boletin h2{margin:0}.boletin p{color:#bfdbfe}.fila{display:flex;gap:8px}.fila input{flex:1;min-width:0;padding:12px;border:0;border-radius:8px}.fila button{padding:12px 18px;border:0;border-radius:8px;background:#fbbf24;color:#422006;font-weight:bold}');
    F('comentario', 'Caja de comentario con avatar a la izquierda y el textarea ocupando el resto.',
        `<form class="comentario" action="#">\n    <div class="avatar" aria-hidden="true">AL</div>\n    <div class="cuerpo">\n        <label for="co">Escribe un comentario</label>\n        <textarea id="co" name="comentario" rows="3" placeholder="¿Qué opinas?"></textarea>\n        <button class="enviar" type="submit">Publicar</button>\n    </div>\n</form>`,
        '.comentario{display:flex;gap:14px;max-width:520px;padding:18px;background:white;border-radius:14px}.avatar{flex:0 0 48px;height:48px;display:grid;place-items:center;border-radius:50%;background:#c7d2fe;color:#3730a3;font-weight:bold}.cuerpo{flex:1;display:grid;gap:8px}.cuerpo textarea{padding:10px;border:1px solid #94a3b8;border-radius:8px;resize:vertical}.cuerpo .enviar{justify-self:end}');
    F('filtros de búsqueda', 'Panel lateral de filtros con casillas, rango de precio y orden, agrupado con fieldset.',
        `<form class="filtros" action="#">\n    <h2>Filtrar</h2>\n    <fieldset>\n        <legend>Categoría</legend>\n        <label><input type="checkbox" name="cat" value="libros"> Libros</label>\n        <label><input type="checkbox" name="cat" value="cursos"> Cursos</label>\n        <label><input type="checkbox" name="cat" value="talleres"> Talleres</label>\n    </fieldset>\n    <fieldset>\n        <legend>Precio máximo</legend>\n        <input type="range" name="precio" min="0" max="200" value="80" aria-label="Precio máximo">\n    </fieldset>\n    <label for="orden">Ordenar por</label>\n    <select id="orden" name="orden"><option>Más recientes</option><option>Precio</option></select>\n    <button class="enviar" type="submit">Aplicar</button>\n</form>`,
        '.filtros{width:260px;padding:18px;background:white;border-radius:14px;display:grid;gap:10px}.filtros h2{margin:0}fieldset{display:grid;gap:4px;border:0;border-top:1px solid #e2e8f0;padding:10px 0 0;margin:0}legend{font-weight:bold}fieldset label{font-weight:normal}select{padding:8px;border:1px solid #94a3b8;border-radius:8px}');
    F('inscripción a un curso', 'Formulario con datos personales, elección de curso con radios y turno con select, en dos fieldsets.',
        form(`<fieldset>\n    <legend>Tus datos</legend>\n    ${campo('in', 'Nombre completo', '<input class="control" id="in" name="nombre" required>').replace(/\n/g, '\n    ')}\n    ${campo('ie', 'Correo', '<input class="control" id="ie" name="correo" type="email" required>').replace(/\n/g, '\n    ')}\n</fieldset>\n<fieldset>\n    <legend>Curso</legend>\n    <label><input type="radio" name="curso" value="html" required> HTML desde cero</label>\n    <label><input type="radio" name="curso" value="css"> CSS y maquetación</label>\n    ${campo('it', 'Turno', '<select class="control" id="it" name="turno"><option>Mañana</option><option>Tarde</option></select>').replace(/\n/g, '\n    ')}\n</fieldset>\n${enviar('Inscribirme')}`),
        'fieldset{display:grid;gap:6px;border:1px solid #cbd5e1;border-radius:10px;padding:14px;margin:0 0 14px}fieldset > label{font-weight:normal}legend{font-weight:bold;color:#2563eb}');
    F('solicitud de cita', 'Formulario de cita con motivo, fecha, franja horaria en radios con aspecto de botones y observaciones.',
        form(`${campo('sm', 'Motivo', '<select class="control" id="sm" name="motivo"><option>Revisión</option><option>Consulta</option><option>Otro</option></select>')}\n${campo('sf', 'Fecha', '<input class="control" id="sf" name="fecha" type="date">')}\n<fieldset class="franjas">\n    <legend>Franja</legend>\n    <label><input type="radio" name="franja" value="9" checked><span>9:00</span></label>\n    <label><input type="radio" name="franja" value="11"><span>11:00</span></label>\n    <label><input type="radio" name="franja" value="16"><span>16:00</span></label>\n</fieldset>\n${enviar('Pedir cita')}`),
        '.franjas{display:flex;gap:8px;border:0;padding:0;margin:0 0 16px}.franjas legend{font-weight:bold;margin-bottom:6px}.franjas input{position:absolute;opacity:0}.franjas span{display:block;padding:8px 14px;border:2px solid #cbd5e1;border-radius:8px;font-weight:normal;cursor:pointer}.franjas input:checked + span{border-color:#2563eb;background:#eff6ff;color:#1d4ed8;font-weight:bold}.franjas input:focus-visible + span{outline:3px solid #f59e0b}');
    F('por pasos numerados', 'Cada fieldset es un paso con un número dibujado por un contador de CSS (counter-increment).',
        form(`<fieldset>\n    <legend>Tus datos</legend>\n    <input class="control" name="nombre" placeholder="Nombre" aria-label="Nombre">\n</fieldset>\n<fieldset>\n    <legend>Dirección</legend>\n    <input class="control" name="direccion" placeholder="Calle y número" aria-label="Dirección">\n</fieldset>\n<fieldset>\n    <legend>Confirmación</legend>\n    <label><input type="checkbox" name="ok" required> Los datos son correctos</label>\n</fieldset>\n${enviar('Terminar')}`),
        '.formulario{counter-reset:paso}fieldset{border:0;border-left:3px solid #bfdbfe;margin:0 0 16px;padding:0 0 0 18px}legend{counter-increment:paso;font-weight:bold;margin-bottom:8px}legend::before{content:counter(paso);display:inline-grid;place-items:center;width:26px;height:26px;margin-right:8px;border-radius:50%;background:#2563eb;color:white;font-size:14px}fieldset label{font-weight:normal}');
    F('method get y post', 'method="get" añade los datos a la dirección (útil en buscadores); method="post" los envía aparte (útil en registros).',
        `<form class="formulario" action="#" method="get">\n    <p><strong>method="get"</strong>: al enviar verás ?q=… en la barra de direcciones.</p>\n    <input class="control" name="q" placeholder="Buscar" aria-label="Buscar">\n    <p>${enviar('Buscar')}</p>\n</form>\n<form class="formulario" action="#" method="post">\n    <p><strong>method="post"</strong>: los datos no aparecen en la dirección.</p>\n    <input class="control" name="usuario" placeholder="Usuario" aria-label="Usuario">\n    <p>${enviar('Entrar')}</p>\n</form>`,
        '.formulario{margin-bottom:16px}');

    // 4. Pseudoclases y pseudoelementos (18)
    F(':focus con sombra', ':focus da estilo al campo que está recibiendo lo que se escribe.',
        form(campo('fo', 'Nombre', '<input class="control" id="fo" name="nombre">') + '\n' + campo('fo2', 'Ciudad', '<input class="control" id="fo2" name="ciudad">')),
        '.control:focus{outline:none;border-color:#2563eb;background:#eff6ff;box-shadow:0 0 0 3px rgba(37,99,235,.25)}');
    F(':focus-visible', ':focus-visible muestra el contorno solo cuando se navega con el teclado, no al hacer clic con el ratón.',
        form(`<p class="nota">Pulsa Tab para moverte por los botones y compara con hacer clic.</p>\n<button class="enviar" type="button">Uno</button>\n<button class="enviar" type="button">Dos</button>`),
        '.enviar:focus{outline:none}.enviar:focus-visible{outline:3px solid #f59e0b;outline-offset:3px}');
    F(':focus-within', ':focus-within se aplica al contenedor cuando cualquiera de sus campos tiene el foco.',
        `<form class="formulario" action="#">\n    <fieldset class="grupo">\n        <legend>Dirección</legend>\n        <input class="control" name="calle" placeholder="Calle" aria-label="Calle">\n        <input class="control" name="ciudad" placeholder="Ciudad" aria-label="Ciudad">\n    </fieldset>\n</form>`,
        '.grupo{display:grid;gap:10px;border:2px solid #e2e8f0;border-radius:12px;padding:16px;transition:border-color .2s,background-color .2s}.grupo:focus-within{border-color:#2563eb;background:#f8fbff}');
    F(':valid e :invalid', ':valid e :invalid colorean el campo según si su contenido cumple las reglas (aquí, un correo válido).',
        form(campo('vi', 'Correo', '<input class="control" id="vi" name="correo" type="email" value="correo-mal" required>', 'Escribe un correo con @ para verlo en verde.')),
        '.control:invalid{border-color:#dc2626;background:#fef2f2}.control:valid{border-color:#16a34a;background:#f0fdf4}');
    F(':user-invalid', ':user-invalid solo marca el error después de que la persona haya tocado el campo, no nada más cargar.',
        form(campo('ui', 'Teléfono', '<input class="control" id="ui" name="telefono" type="tel" pattern="[0-9]{9}" required>', 'Escribe algo y sal del campo: si no son 9 cifras, se marca.') + '\n' + enviar()),
        '.control:user-invalid{border-color:#dc2626;background:#fef2f2}.control:user-valid{border-color:#16a34a}');
    F(':required y :optional', ':required selecciona los campos obligatorios y :optional los que no lo son.',
        form(campo('rq1', 'Nombre', '<input class="control" id="rq1" name="nombre" required>') + '\n' + campo('rq2', 'Empresa', '<input class="control" id="rq2" name="empresa">')),
        '.control:required{border-left:5px solid #dc2626}.control:optional{border-left:5px solid #cbd5e1}');
    F(':checked', ':checked da estilo a las casillas y radios marcados; con + se cambia también el texto de al lado.',
        form(`<label class="tarea"><input type="checkbox" checked><span>Leer el tema 1</span></label>\n<label class="tarea"><input type="checkbox"><span>Hacer los ejercicios</span></label>\n<label class="tarea"><input type="checkbox"><span>Repasar</span></label>`),
        '.tarea{display:flex;gap:10px;align-items:center;margin-bottom:10px;font-weight:normal}.tarea input{width:18px;height:18px;accent-color:#16a34a}.tarea input:checked + span{text-decoration:line-through;color:#94a3b8}');
    F(':disabled y :enabled', ':disabled da estilo a los campos desactivados y :enabled a los activos.',
        form(campo('de1', 'Activo', '<input class="control" id="de1" value="Puedes escribir">') + '\n' + campo('de2', 'Desactivado', '<input class="control" id="de2" value="No puedes escribir" disabled>')),
        '.control:enabled{border-color:#2563eb}.control:disabled{background:repeating-linear-gradient(45deg,#f1f5f9 0 6px,#e2e8f0 6px 12px);color:#94a3b8;cursor:not-allowed}');
    F(':read-only', ':read-only selecciona campos con readonly; :read-write los que sí se pueden editar.',
        form(campo('rw1', 'Editable', '<input class="control" id="rw1" value="Puedes cambiarme">') + '\n' + campo('rw2', 'Solo lectura', '<input class="control" id="rw2" value="REF-2048" readonly>')),
        '.control:read-only{background:#f8fafc;border-style:dashed;color:#475569}.control:read-write{border-color:#2563eb}');
    F(':placeholder-shown', ':placeholder-shown se cumple mientras se ve el placeholder, es decir, mientras el campo está vacío.',
        form(campo('ps', 'Ciudad', '<input class="control" id="ps" placeholder="Escribe tu ciudad">', 'El borde se vuelve verde cuando escribes.')),
        '.control:placeholder-shown{border-color:#f59e0b}.control:not(:placeholder-shown){border-color:#16a34a}');
    F(':in-range y :out-of-range', ':in-range y :out-of-range comprueban si un número está entre min y max.',
        form(campo('ir', 'Nota (0 a 10)', '<input class="control" id="ir" type="number" min="0" max="10" value="12">', 'Prueba con 12 y con 7.')),
        '.control:out-of-range{border-color:#dc2626;background:#fef2f2}.control:in-range{border-color:#16a34a;background:#f0fdf4}');
    F(':indeterminate', 'Un grupo de radios sin ninguno marcado cumple :indeterminate; sirve para avisar de que falta elegir.',
        form(`<fieldset>\n    <legend>Talla</legend>\n    <label><input type="radio" name="talla" value="s"> S</label>\n    <label><input type="radio" name="talla" value="m"> M</label>\n    <label><input type="radio" name="talla" value="l"> L</label>\n</fieldset>`),
        'fieldset{border:1px solid #cbd5e1;border-radius:10px;padding:14px}fieldset label{font-weight:normal;margin-right:12px;padding:4px 8px;border-radius:6px}label:has(input:indeterminate){background:#fef3c7}');
    F('::placeholder', '::placeholder cambia el color y el estilo del texto de ejemplo.',
        form(campo('ph', 'Buscar', '<input class="control" id="ph" placeholder="Escribe aquí…">')),
        '.control::placeholder{color:#7c3aed;font-style:italic;opacity:1}');
    F('::file-selector-button', '::file-selector-button da estilo al botón «Elegir archivo» de un input file.',
        form(campo('fs', 'Adjunto', '<input id="fs" type="file">')),
        'input[type=file]::file-selector-button{margin-right:12px;padding:10px 16px;border:0;border-radius:8px;background:#2563eb;color:white;font-weight:bold;cursor:pointer}input[type=file]::file-selector-button:hover{background:#1d4ed8}');
    F(':default', ':default marca la opción que viene elegida por defecto, aunque luego se elija otra.',
        form(`<label class="opcion"><input type="radio" name="envio" checked> Envío normal (por defecto)</label>\n<label class="opcion"><input type="radio" name="envio"> Envío urgente</label>`),
        '.opcion{display:flex;gap:8px;margin-bottom:10px;font-weight:normal}.opcion:has(:default)::after{content:"recomendado";margin-left:8px;padding:0 8px;font-size:12px;background:#dcfce7;color:#166534;border-radius:10px}');
    F('botón activo solo si todo es válido', 'form:has(:invalid) detecta si algún campo no es válido y deja el botón en gris.',
        form(campo('hv1', 'Nombre', '<input class="control" id="hv1" required>') + '\n' + campo('hv2', 'Correo', '<input class="control" id="hv2" type="email" required>') + '\n' + enviar()),
        '.formulario:has(:invalid) .enviar{background:#94a3b8;cursor:not-allowed}');
    F('opción marcada con :has()', 'label:has(:checked) resalta la tarjeta entera cuando su radio está marcado.',
        form(`<label class="plan"><input type="radio" name="plan" checked> Mensual</label>\n<label class="plan"><input type="radio" name="plan"> Anual</label>`),
        '.plan{display:flex;gap:10px;padding:14px;margin-bottom:10px;border:2px solid #e2e8f0;border-radius:10px;cursor:pointer}.plan:has(:checked){border-color:#2563eb;background:#eff6ff}');
    F('mensaje de error con :invalid', 'Un párrafo de error justo después del campo se muestra con :user-invalid + .error.',
        form(`<div class="campo">\n    <label for="er">Correo</label>\n    <input class="control" id="er" type="email" required>\n    <p class="error">Escribe un correo válido, por ejemplo ana@ejemplo.com</p>\n</div>`),
        '.error{display:none;margin:0;font-size:13px;color:#dc2626}.control:user-invalid{border-color:#dc2626}.control:user-invalid + .error{display:block}');

    // 5. Estilos de controles (28)
    for (const [c, nombre] of [['#16a34a', 'verde'], ['#7c3aed', 'morado'], ['#ea580c', 'naranja']]) {
        F('accent-color ' + nombre, 'accent-color: ' + c + ' cambia el color de casillas, radios, deslizadores y barras de progreso de una vez.',
            form(`<label class="opcion"><input type="checkbox" checked> Casilla</label>\n<label class="opcion"><input type="radio" name="r" checked> Radio</label>\n<input type="range" value="70" aria-label="Deslizador">\n<progress value="60" max="100">60 %</progress>`),
            `.formulario{accent-color:${c};display:grid;gap:12px}.opcion{display:flex;gap:8px;font-weight:normal}progress{width:100%}`);
    }
    F('casilla personalizada', 'appearance: none quita el aspecto del navegador; luego se dibuja la casilla con borde y la marca con ::after.',
        form(`<label class="opcion"><input type="checkbox" checked> Recordar mis datos</label>\n<label class="opcion"><input type="checkbox"> Recibir avisos</label>`),
        '.opcion{display:flex;gap:10px;align-items:center;margin-bottom:12px;font-weight:normal}.opcion input{appearance:none;width:22px;height:22px;margin:0;border:2px solid #94a3b8;border-radius:6px;display:grid;place-items:center;cursor:pointer}.opcion input::after{content:"✓";color:white;font-weight:bold;font-size:15px;opacity:0}.opcion input:checked{background:#2563eb;border-color:#2563eb}.opcion input:checked::after{opacity:1}.opcion input:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}');
    F('radio personalizado', 'Con appearance: none el radio se dibuja con un borde redondo y un punto interior hecho con box-shadow inset.',
        form(`<label class="opcion"><input type="radio" name="pago" checked> En efectivo</label>\n<label class="opcion"><input type="radio" name="pago"> Por transferencia</label>`),
        '.opcion{display:flex;gap:10px;align-items:center;margin-bottom:12px;font-weight:normal}.opcion input{appearance:none;width:22px;height:22px;margin:0;border:2px solid #94a3b8;border-radius:50%;cursor:pointer}.opcion input:checked{border-color:#7c3aed;box-shadow:inset 0 0 0 4px white;background:#7c3aed}.opcion input:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}');
    F('caret-color', 'caret-color cambia el color de la barrita que parpadea al escribir.',
        form(campo('cc', 'Escribe aquí', '<input class="control" id="cc" value="El cursor es rosa">')),
        '.control{caret-color:#db2777;font-size:18px}');
    F('select con flecha propia', 'appearance: none quita la flecha del select y dos degradados dibujan una flecha nueva a la derecha.',
        form(campo('sf2', 'Categoría', '<select class="control flecha" id="sf2"><option>Diseño</option><option>Programación</option><option>Fotografía</option></select>')),
        '.flecha{appearance:none;padding-right:40px;background-image:linear-gradient(45deg,transparent 50%,#2563eb 50%),linear-gradient(135deg,#2563eb 50%,transparent 50%);background-position:calc(100% - 20px) 50%,calc(100% - 14px) 50%;background-size:6px 6px;background-repeat:no-repeat;cursor:pointer}');
    for (const [v, exp] of [['none', 'El textarea no se puede redimensionar.'], ['vertical', 'Solo se puede estirar hacia abajo: la opción más práctica.'], ['horizontal', 'Solo se puede estirar a lo ancho.'], ['both', 'Se puede estirar en las dos direcciones (valor habitual por defecto).']]) {
        F('resize ' + v, 'resize: ' + v + '. ' + exp + ' Prueba a arrastrar la esquina inferior derecha.',
            form(campo('rz' + v, 'Mensaje', '<textarea class="control" id="rz' + v + '" rows="3"></textarea>')),
            `.control{resize:${v};max-width:100%}`);
    }
    F('estilos de botón', 'Cuatro variantes con una clase base: principal, secundario, de contorno y desactivado.',
        `<div class="botones">\n    <button class="btn principal" type="button">Principal</button>\n    <button class="btn secundario" type="button">Secundario</button>\n    <button class="btn contorno" type="button">Contorno</button>\n    <button class="btn principal" type="button" disabled>Desactivado</button>\n</div>`,
        '.botones{display:flex;flex-wrap:wrap;gap:10px}.btn{padding:12px 20px;border:2px solid transparent;border-radius:8px;font-weight:bold;cursor:pointer}.principal{background:#2563eb;color:white}.principal:hover{background:#1d4ed8}.secundario{background:#e2e8f0;color:#1e293b}.secundario:hover{background:#cbd5e1}.contorno{background:white;color:#2563eb;border-color:#2563eb}.contorno:hover{background:#eff6ff}.btn:disabled{opacity:.5;cursor:not-allowed}');
    F('botón de ancho completo', 'width: 100% hace que el botón ocupe todo el ancho del formulario, cómodo en el móvil.',
        form(campo('bw', 'Correo', '<input class="control" id="bw" type="email">') + '\n<button class="enviar completo" type="submit">Continuar</button>'),
        '.completo{width:100%;padding:14px}');
    F('campo con icono', 'El icono es texto dentro de un contenedor relativo y se coloca con position: absolute; el campo deja sitio con padding-left.',
        form(`<label for="ic">Buscar</label>\n<div class="con-icono">\n    <span aria-hidden="true">🔍</span>\n    <input class="control" id="ic" type="search" placeholder="Buscar curso">\n</div>`),
        '.con-icono{position:relative;margin-top:6px}.con-icono span{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:16px}.con-icono .control{padding-left:40px}');
    F('campo con prefijo y sufijo', 'Prefijo y sufijo son span dentro de un flex con borde; el input no lleva borde y crece con flex: 1.',
        form(`<label for="pf">Precio</label>\n<div class="grupo">\n    <span>€</span>\n    <input id="pf" type="number" min="0" value="25">\n    <span>,00</span>\n</div>\n<label for="pf2">Tu web</label>\n<div class="grupo">\n    <span>https://</span>\n    <input id="pf2" placeholder="miweb.es">\n</div>`),
        '.grupo{display:flex;margin:6px 0 14px;border:1px solid #94a3b8;border-radius:8px;overflow:hidden}.grupo span{padding:10px 12px;background:#f1f5f9;color:#475569}.grupo input{flex:1;min-width:0;padding:10px;border:0}.grupo:focus-within{outline:3px solid rgba(37,99,235,.3);border-color:#2563eb}.grupo input:focus{outline:none}');
    F('campo solo con línea inferior', 'Sin borde excepto el inferior: un estilo limpio. En :focus la línea cambia de color y grosor.',
        form(campo('li2', 'Nombre', '<input class="linea" id="li2">') + '\n' + campo('li3', 'Apellidos', '<input class="linea" id="li3">')),
        '.linea{padding:8px 0;border:0;border-bottom:2px solid #cbd5e1;background:transparent;font-size:16px}.linea:focus{outline:none;border-bottom:3px solid #2563eb}');
    F('campos redondeados', 'border-radius grande da campos y botones con forma de píldora.',
        form(`<input class="pildora" placeholder="Nombre" aria-label="Nombre">\n<input class="pildora" type="email" placeholder="Correo" aria-label="Correo">\n<button class="pildora boton" type="submit">Enviar</button>`),
        '.formulario{display:grid;gap:12px}.pildora{padding:12px 20px;border:2px solid #e2e8f0;border-radius:999px}.boton{border:0;background:#db2777;color:white;font-weight:bold}');
    F('tamaños de campo', 'Tres tamaños con la misma clase base y modificadores que cambian padding y font-size.',
        form(`<input class="control pequeno" placeholder="Pequeño" aria-label="Campo pequeño">\n<input class="control" placeholder="Normal" aria-label="Campo normal">\n<input class="control grande" placeholder="Grande" aria-label="Campo grande">`),
        '.formulario{display:grid;gap:12px}.pequeno{padding:6px 8px;font-size:13px}.grande{padding:16px;font-size:20px}');
    F('buscador con botón dentro', 'El botón se coloca dentro del campo con position: absolute; el campo reserva sitio con padding-right.',
        `<form class="buscador" action="#" role="search">\n    <input type="search" placeholder="Buscar apuntes" aria-label="Buscar apuntes">\n    <button type="submit">Ir</button>\n</form>`,
        '.buscador{position:relative;max-width:400px}.buscador input{width:100%;padding:14px 70px 14px 18px;border:2px solid #cbd5e1;border-radius:30px}.buscador button{position:absolute;right:6px;top:6px;bottom:6px;padding:0 18px;border:0;border-radius:24px;background:#0f172a;color:white;font-weight:bold}');
    F('etiquetas a la izquierda', 'Con grid de dos columnas, las etiquetas quedan a la izquierda alineadas a la derecha y los campos a su lado.',
        `<form class="formulario lado" action="#">\n    <label for="la1">Nombre</label>\n    <input class="control" id="la1">\n    <label for="la2">Correo electrónico</label>\n    <input class="control" id="la2" type="email">\n    <label for="la3">Teléfono</label>\n    <input class="control" id="la3" type="tel">\n    <span></span>\n    ${enviar('Guardar')}\n</form>`,
        '.lado{max-width:520px;display:grid;grid-template-columns:max-content 1fr;gap:12px 16px;align-items:center}.lado label{text-align:right}.lado .enviar{justify-self:start}');
    F('casillas como etiquetas', 'Casillas ocultas visualmente con aspecto de etiquetas que se rellenan al marcarlas.',
        form(`<p><strong>Intereses</strong></p>\n<div class="chips">\n    <label><input type="checkbox" checked><span>Diseño</span></label>\n    <label><input type="checkbox"><span>Fotografía</span></label>\n    <label><input type="checkbox" checked><span>Música</span></label>\n    <label><input type="checkbox"><span>Viajes</span></label>\n</div>`),
        '.chips{display:flex;flex-wrap:wrap;gap:8px}.chips input{position:absolute;opacity:0}.chips span{display:block;padding:8px 16px;border:2px solid #cbd5e1;border-radius:20px;font-weight:normal;cursor:pointer}.chips input:checked + span{background:#2563eb;border-color:#2563eb;color:white}.chips input:focus-visible + span{outline:3px solid #f59e0b}');
    F('radios como botones', 'Radios ocultos y unidos en una barra: la opción elegida se pinta como botón activo.',
        form(`<p><strong>Talla</strong></p>\n<div class="segmentos">\n    <label><input type="radio" name="talla"><span>S</span></label>\n    <label><input type="radio" name="talla" checked><span>M</span></label>\n    <label><input type="radio" name="talla"><span>L</span></label>\n    <label><input type="radio" name="talla"><span>XL</span></label>\n</div>`),
        '.segmentos{display:inline-flex;border:2px solid #2563eb;border-radius:10px;overflow:hidden}.segmentos input{position:absolute;opacity:0}.segmentos span{display:block;padding:10px 18px;color:#2563eb;cursor:pointer}.segmentos label + label span{border-left:2px solid #2563eb}.segmentos input:checked + span{background:#2563eb;color:white}.segmentos input:focus-visible + span{outline:3px solid #f59e0b;outline-offset:-3px}');
    F('selector de color con radios', 'Cada radio es un círculo de color; el elegido muestra un anillo con box-shadow.',
        form(`<fieldset class="colores">\n    <legend>Color de la funda</legend>\n    <input type="radio" name="color" aria-label="Azul" checked>\n    <input type="radio" name="color" aria-label="Verde">\n    <input type="radio" name="color" aria-label="Rosa">\n    <input type="radio" name="color" aria-label="Negro">\n</fieldset>`),
        '.colores{display:flex;gap:12px;border:0;padding:0}.colores legend{font-weight:bold;margin-bottom:10px}.colores input{appearance:none;width:34px;height:34px;margin:0;border-radius:50%;cursor:pointer}.colores input:nth-of-type(1){background:#2563eb}.colores input:nth-of-type(2){background:#16a34a}.colores input:nth-of-type(3){background:#db2777}.colores input:nth-of-type(4){background:#0f172a}.colores input:checked{box-shadow:0 0 0 3px white,0 0 0 6px #1e293b}.colores input:focus-visible{outline:3px dashed #f59e0b;outline-offset:6px}');
    F('tarjetas de plan seleccionables', 'Cada plan es un label con un radio dentro; :has(:checked) destaca el plan elegido.',
        `<form class="planes" action="#">\n    <label class="plan"><input type="radio" name="plan"><strong>Básico</strong><span>Gratis</span></label>\n    <label class="plan"><input type="radio" name="plan" checked><strong>Estudiante</strong><span>3 € al mes</span></label>\n    <label class="plan"><input type="radio" name="plan"><strong>Equipo</strong><span>9 € al mes</span></label>\n</form>`,
        '.planes{display:flex;gap:12px;flex-wrap:wrap}.plan{position:relative;width:150px;padding:18px;display:grid;gap:6px;background:white;border:2px solid #e2e8f0;border-radius:14px;cursor:pointer}.plan input{position:absolute;top:12px;right:12px;accent-color:#2563eb}.plan span{font-weight:normal;color:#64748b}.plan:has(:checked){border-color:#2563eb;box-shadow:0 8px 20px rgba(37,99,235,.15)}');
    F('formulario oscuro', 'Colores oscuros para fondo, campos y bordes; color-scheme: dark adapta también calendarios y barras.',
        `<form class="oscuro" action="#">\n    ${campo('os1', 'Usuario', '<input class="control" id="os1">').replace(/\n/g, '\n    ')}\n    ${campo('os2', 'Fecha', '<input class="control" id="os2" type="date">').replace(/\n/g, '\n    ')}\n    ${enviar('Guardar')}\n</form>`,
        '.oscuro{color-scheme:dark;max-width:400px;padding:24px;background:#0f172a;color:#e2e8f0;border-radius:14px}.oscuro .control{background:#1e293b;color:#e2e8f0;border-color:#334155}.oscuro .control:focus{outline:2px solid #60a5fa;border-color:#60a5fa}.oscuro .enviar{background:#60a5fa;color:#0f172a}');
    F('textarea que crece solo', 'field-sizing: content hace que el textarea crezca con el texto (Chrome y Edge). En otros navegadores se queda con su altura.',
        form(campo('fz', 'Notas', '<textarea class="control" id="fz" rows="2">Escribe varias líneas y verás cómo crece el campo.</textarea>')),
        '.control{field-sizing:content;min-height:3lh;max-height:12lh;resize:none}');
}
