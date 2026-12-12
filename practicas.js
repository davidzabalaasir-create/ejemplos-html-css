// Las fichas se incorporan al mismo índice que los ejemplos originales.
(() => {
    const normalizeText = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const escape = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    function add(category, name, tip, source, answer, task, language, preview, xml = '') {
        const orden = CATALOG.length + 1;
        CATALOG.push({orden, folder:'practica-' + orden, category, name, tip, html:source, body:source, css:'', nuevo:true,
            hover:source.includes(':hover'), inline:true, answer, task, language, xml,
            preview:preview || '<h2>Resultado esperado</h2><pre>' + escape(answer) + '</pre>',
            search:normalizeText([category,name,tip,source].join(' '))});
    }
    const sets = [
        ['Biblioteca','libro','titulo',['Dune','Solaris','Neuromante'],'paginas',[412,224,271]],
        ['Inventario','producto','nombre',['Teclado','Monitor','Ratón'],'precio',[35,180,25]],
        ['Aula','alumno','nombre',['Sara','Irene','Joel'],'nota',[8,9,6]],
        ['Excursiones','ruta','destino',['Toledo','Soria','León'],'distancia',[72,230,340]]
    ];
    for (const [theme,tag,key,values,metric,nums] of sets) {
        const xml = '<lista>\n' + values.map((v,i)=>'  <'+tag+' id="p'+(i+1)+'"><'+key+'>'+v+'</'+key+'><'+metric+'>'+nums[i]+'</'+metric+'></'+tag+'>').join('\n') + '\n</lista>';
        const base='/lista/'+tag;
        const cases=[
            ['Leer el primer valor','string('+base+'[1]/'+key+')',values[0],'[1] elige el primer elemento antes de leer su campo.','Prueba con la segunda posición.'],
            ['Leer el último valor','string('+base+'[last()]/'+key+')',values[2],'last() devuelve la última posición del grupo.','Añade una cuarta entrada y predice el resultado.'],
            ['Contar registros','count('+base+')','3','count() cuenta los nodos seleccionados.','Elimina un registro y repite la consulta.'],
            ['Sumar una columna','sum('+base+'/'+metric+')',String(nums.reduce((a,b)=>a+b)),'sum() convierte el contenido numérico de los nodos y lo suma.','Duplica el primer valor numérico y calcula el total.'],
            ['Buscar por identificador','string('+base+'[@id="p2"]/'+key+')',values[1],'El predicado filtra por el atributo id.','Busca el registro p3.'],
            ['Filtrar por umbral','count('+base+'['+metric+' > '+Math.min(...nums)+'])','2','La comparación numérica descarta el registro con el valor mínimo.','Cambia > por >= y explica la diferencia.'],
            ['Extraer un atributo','string('+base+'[2]/@id)','p2','@id selecciona el atributo del segundo registro.','Lee el id del último registro.'],
            ['Buscar por prefijo','string('+base+'[starts-with('+key+',"'+values[1][0]+'")]/'+key+')',values[1],'starts-with() comprueba el comienzo del texto.','Busca por la inicial del último registro.'],
            ['Concatenar campos','concat('+base+'[1]/'+key+', " / ", '+base+'[1]/'+metric+')',values[0]+' / '+nums[0],'concat() forma una etiqueta legible con dos campos.','Invierte el orden de los campos.'],
            ['Comprobar existencia','boolean('+base+'[@id="p4"])','false','boolean() devuelve falso si la selección está vacía.','Comprueba un id que sí exista.']
        ];
        for (const [name,xpath,result,tip,task] of cases) add('XPath',theme+' · '+name,tip,xpath,result,task,'XPath',null,xml);
        add('XML',theme+' · Documento con atributos','Un único elemento raíz agrupa registros. Los atributos identifican cada entrada.',xml,'Tres registros dentro de lista.','Añade un cuarto registro con un identificador nuevo.','XML');
        const dtd='<!ELEMENT lista ('+tag+'+)>\n<!ELEMENT '+tag+' ('+key+', '+metric+')>\n<!ATTLIST '+tag+' id ID #REQUIRED>\n<!ELEMENT '+key+' (#PCDATA)>\n<!ELEMENT '+metric+' (#PCDATA)>';
        add('DTD',theme+' · Orden y cardinalidad','El signo + exige al menos un registro. La coma fija el orden de los campos.',dtd,'El XML de entrada cumple esta DTD.','Intercambia los campos del primer registro y explica qué declaración incumple.','DTD',null,xml);
        const xsd='<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"><xs:element name="lista"><xs:complexType><xs:sequence><xs:element name="'+tag+'" maxOccurs="unbounded"><xs:complexType><xs:sequence><xs:element name="'+key+'" type="xs:string"/><xs:element name="'+metric+'" type="xs:nonNegativeInteger"/></xs:sequence><xs:attribute name="id" type="xs:ID" use="required"/></xs:complexType></xs:element></xs:sequence></xs:complexType></xs:element></xs:schema>';
        add('XSD',theme+' · Validar números','xs:nonNegativeInteger exige un entero mayor o igual que cero.',xsd,'El documento cumple el esquema.','Sustituye el primer número por -1 y localiza la restricción que se incumple.','XSD',null,xml);
        const xslt='<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"><xsl:output method="html"/><xsl:template match="/"><ul><xsl:for-each select="'+base+'"><li><xsl:value-of select="'+key+'"/></li></xsl:for-each></ul></xsl:template></xsl:stylesheet>';
        add('XSLT',theme+' · Transformar XML en lista','for-each recorre los registros y value-of extrae el texto del campo.',xslt,values.join(', '),'Cambia ul por ol para numerar los resultados.','XSLT','<ul>'+values.map(v=>'<li>'+v+'</li>').join('')+'</ul>',xml);
    }
    const web=[
      ['Centrar una caja','<main><article>Caja centrada</article></main>','main{min-height:180px;display:grid;place-items:center}article{padding:1rem;background:lavender}','place-items centra el elemento en ambos ejes.','Muévelo a la esquina inferior derecha con end.'],
      ['Cambiar color al pasar el ratón','<button>Probar color</button>','button{padding:1rem}button:hover,button:focus-visible{background:navy;color:white}','Combina :hover con :focus-visible para admitir teclado.','Añade una transición de color de 200 ms.'],
      ['Rejilla adaptable sin puntos de corte','<main><p>Uno</p><p>Dos</p><p>Tres</p></main>','main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr));gap:1rem}p{background:lavender;padding:1rem}','auto-fit ajusta las columnas al espacio disponible.','Aumenta el mínimo a 14rem.'],
      ['Abrir una pista sin JavaScript','<details><summary>Mostrar pista</summary><p>Usa una lista ordenada.</p></details>','summary{cursor:pointer;font-weight:bold}','summary activa el contenido de details con ratón o teclado.','Haz que la pista aparezca abierta al cargar.'],
      ['Relacionar etiqueta y campo','<label for="correo">Correo electrónico</label><input id="correo" type="email" required>','input{display:block;padding:.6rem}','El valor de for coincide con el id del campo.','Pulsa la etiqueta y observa adónde va el foco.'],
      ['Comparar valores en una tabla','<table><caption>Notas</caption><tr><th scope="col">Alumno</th><th scope="col">Nota</th></tr><tr><td>Ana</td><td>8</td></tr></table>','th,td{padding:.5rem;border:1px solid}table{border-collapse:collapse}','caption da un nombre a la tabla y scope identifica las columnas.','Añade una segunda fila de datos.'],
      ['Marcar el paso actual','<nav aria-label="Pasos"><ol><li>Datos</li><li aria-current="step">Revisión</li></ol></nav>','[aria-current]{font-weight:bold;text-decoration:underline}','aria-current identifica el paso activo.','Mueve el estado activo al primer paso.'],
      ['Limitar lectura de un párrafo','<article><h2>Lectura cómoda</h2><p>Una columna de texto flexible facilita seguir las líneas cuando cambia el tamaño de pantalla.</p></article>','article{max-width:45ch;margin-inline:auto;line-height:1.6}','ch aproxima el ancho de un carácter para limitar la longitud de línea.','Compara 25ch con 60ch.']
    ];
    for (const [name,body,css,tip,task] of web) {
        const source='<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+name+'</title><style>'+css+'</style><body>'+body+'</body></html>';
        add('Prácticas HTML y CSS',name,tip,source,name,task,'HTML',source);
    }
})();