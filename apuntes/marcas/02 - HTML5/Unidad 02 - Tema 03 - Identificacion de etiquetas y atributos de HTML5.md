---
tags:
  - examen
  - unidad-02
  - tema-03
  - html5
  - atributos
  - material-profesor
estado: pendiente
fuente: Capturas del material de clase aportadas el 23-11-2026 (etiquetas, atributos, eventos, foco, elementos, B.2/B.3, ejemplos 2 y 3)
tipo: apuntes-y-preguntas
---

# Unidad 02 · Tema 03 — Identificación de etiquetas y atributos de HTML5

> [!info] Fuente y alcance
> Nota elaborada **a partir de las capturas aportadas** del apartado **3. Identificación de etiquetas y atributos de HTML5**, incluidos los apartados A.1, A.2, A.3 (eventos y foco), B.1 (estructura), B.2 (formato del texto) y B.3 (listas), además de los ejemplos de formato y listas y del ejemplo complementario de JavaScript. Las preguntas son **posibles preguntas de examen para practicar**, no preguntas oficiales confirmadas. Las tablas de eventos proceden de las nuevas capturas del material `UD2_Atributos_eventos_HTML.pdf`.

**Navegación:** [[Inicio]] · [[Unidad 02 - Tema 01 - Introduccion, estandares web y versiones]] · [[Unidad 02 - Tema 02 - Estructura de un documento HTML5]]

## Índice

- [[#1. Etiquetas y atributos de HTML5|1. Etiquetas y atributos]]
- [[#2. Anatomía de un elemento HTML|2. Anatomía de un elemento]]
- [[#3. Sintaxis de los atributos|3. Sintaxis]]
- [[#4. Clasificación de los atributos según su funcionalidad|4. Clasificación]]
- [[#5. A.1 Atributos básicos|5. Atributos básicos]]
- [[#6. A.2 Atributos de internacionalización (i18n)|6. Internacionalización]]
- [[#7. A.3 Atributos de eventos y de foco|7. Eventos y foco]]
- [[#8. B. Elementos HTML5|8. Elementos HTML5]]
  - [[#8.3. B.2 Elementos que dan formato al texto|B.2 Formato de texto]]
  - [[#8.4. B.3 Elementos de listas|B.3 Listas]]
- [[#9. Ejemplo complementario de código: onclick|9. Ejemplo con JavaScript]]
- [[#10. Esquema de memorización|10. Repaso rápido]]
- [[#11. Preguntas tipo test|11. Test]]
- [[#12. Verdadero o falso|12. Verdadero o falso]]
- [[#13. Preguntas de desarrollo|13. Desarrollo]]
- [[#14. Ejercicios prácticos|14. Prácticas]]
- [[#15. Seguimiento|15. Seguimiento]]

---

## 1. Etiquetas y atributos de HTML5

El apartado explica cómo se representa el **contenido real** de un documento HTML5. Sus componentes básicos son **etiquetas** y **atributos**.

- Las **etiquetas** indican qué elemento del documento se está creando: un texto, una imagen, una tabla, un enlace, etc. Permiten **organizar** el contenido.
- Los **atributos** proporcionan información **adicional** para precisar o complementar un elemento HTML. Se colocan en la **etiqueta de apertura**.
- Habitualmente se representan etiquetas de **apertura** (`<a>`) y de **cierre** (`</a>`), aunque existen elementos que no necesitan etiqueta de cierre.
- Según los apuntes, las **etiquetas y atributos HTML están predefinidos por el lenguaje**, mientras que con **XML** se pueden definir etiquetas propias para representar información.

> [!important] Pregunta típica
> **¿Qué diferencia existe entre etiqueta y atributo?** La **etiqueta** define el elemento; el **atributo** añade información sobre él (por ejemplo, la dirección de destino de un enlace).

## 2. Anatomía de un elemento HTML

El esquema del profesor muestra un enlace como ejemplo:

```html
<a href="http://www.google.com/">Ir a Google</a>
```

| Fragmento | Cómo se llama | Significado |
|---|---|---|
| `<a href="http://www.google.com/">` | **Etiqueta de apertura** | Inicia el enlace e incorpora el atributo. |
| `a` | **Nombre de la etiqueta** | Define un enlace HTML. |
| `href` | **Atributo** | Especifica el destino del enlace. |
| `http://www.google.com/` | **Valor del atributo** | Dirección URL del destino. |
| `Ir a Google` | **Contenido** | Texto visible del enlace. |
| `</a>` | **Etiqueta de cierre** | Finaliza el enlace. |
| Todo el conjunto | **Elemento** | Estructura completa: apertura, contenido y cierre. |

Un enlace también puede apuntar a un archivo o a una dirección de correo, no solo a una página web.

## 3. Sintaxis de los atributos

Según el material, los atributos suelen escribirse como pares **nombre=valor**, dentro de la etiqueta de apertura y después del nombre del elemento. Sus valores pueden aparecer entre **comillas dobles** o **simples**.

```html
<etiqueta atributo1="valor1" atributo2="valor2">contenido</etiqueta>
```

Ejemplo de los apuntes, expresado con un enlace a un destino externo:

```html
<a href="http://www.lmsgi.com" target="_blank">Ejemplo de enlace</a>
```

- `<a>` y `</a>`: apertura y cierre del enlace.
- `href`: atributo con la URL de destino.
- `target`: atributo que establece dónde se abrirá el enlace.
- `_blank`: valor de `target` que solicita abrir el enlace en una nueva pestaña o ventana.
- `Ejemplo de enlace`: contenido visible del elemento.

> [!note] Según los apuntes
> El material indica que, cuando el valor de un atributo no es válido, el navegador lo ignora. **En la práctica el comportamiento depende del atributo y del navegador**; para el examen memoriza la formulación del material de clase.

## 4. Clasificación de los atributos según su funcionalidad

El profesor clasifica los atributos comunes en **cuatro grupos**:

1. **Atributos básicos**.
2. **Atributos de internacionalización**.
3. **Atributos de eventos**.
4. **Atributos de foco**.

Cada elemento HTML5 puede tener atributos propios, pero también existen atributos comunes utilizables en diferentes etiquetas.

## 5. A.1 Atributos básicos

En los apuntes aparecen estos **cuatro atributos básicos**:

| Atributo | Descripción en el material | Ejemplo |
|---|---|---|
| `title="texto"` | Establece un título o información asociada al elemento; el navegador puede mostrarla al pasar el cursor. | `<p title="Ayuda">Texto</p>` |
| `id="texto"` | Asigna un **identificador único** al elemento. | `<section id="inicio">...</section>` |
| `style="texto"` | Aplica un **estilo CSS en línea** al elemento. | `<p style="color: blue;">Hola</p>` |
| `class="texto"` | Asigna una **clase CSS** que permite aplicar estilos. | `<p class="destacado">Hola</p>` |

### Ejemplo que reúne los cuatro

```html
<p id="mensaje" class="destacado" title="Mensaje de bienvenida" style="color: blue;">
  Bienvenido a mi página
</p>
```

- **`id`** identifica un elemento concreto; cada valor de `id` debe ser único dentro de la página.
- **`class`** permite agrupar elementos para aplicarles los mismos estilos CSS.
- **`style`** contiene declaraciones CSS en la propia etiqueta HTML.
- **`title`** aporta información complementaria del elemento, que puede presentarse como ayuda emergente.

> [!tip] Distinción clave
> `id` = identificador **único**; `class` = clase **reutilizable**; `style` = CSS **directo**; `title` = texto **informativo** del elemento. No confundas el **atributo** `title` con el **elemento** `<title>` de la cabecera.

## 6. A.2 Atributos de internacionalización (i18n)

Los atributos de internacionalización se usan cuando un contenido aparece en **varios idiomas** o se desea indicar el idioma empleado.

El atributo mostrado en la tabla del profesor es:

| Atributo | Función | Ejemplo |
|---|---|---|
| `lang="codigo"` | Indica el **idioma del elemento**. | `lang="es"` |

```html
<html lang="es">
  <head>
    <meta charset="UTF-8">
    <title>Ejemplo en español</title>
  </head>
  <body>
    <p>Este texto está en español.</p>
    <p lang="en">This text is in English.</p>
  </body>
</html>
```

Los apuntes mencionan **RFC 1766** y enlazan a la **IETF** como referencia sobre códigos para Internet. Para el examen es importante recordar que `lang` **indica el idioma del contenido**.

## 7. A.3 Atributos de eventos y de foco

En los apuntes se relacionan los **atributos de eventos** con acciones dinámicas ejecutadas mediante **JavaScript**. Suelen comenzar por `on`, por ejemplo, `onclick` y `onload`. El profesor los agrupa según los elementos o contextos en los que pueden utilizarse.

### 7.1. Eventos del ratón: utilizables por todos los elementos según los apuntes

| Atributo | Descripción de los apuntes |
|---|---|
| `onclick` | Ejecuta la acción cuando se hace **clic** sobre el elemento. |
| `ondblclick` | Ejecuta la acción cuando se hace **doble clic**. |
| `onmousedown` | Ejecuta la acción cuando se detecta que el **botón del ratón está pulsado**. |
| `onmouseup` | Ejecuta la acción cuando se detecta que se ha **soltado** el botón del ratón. |
| `onmousemove` | Ejecuta la acción cuando el ratón **se mueve sobre** el elemento. |
| `onmouseout` | Ejecuta la acción cuando el ratón **abandona** el elemento. |
| `onmouseover` | Ejecuta la acción cuando el ratón **se sitúa sobre** el elemento. |

> [!tip] Memorización
> `down` = pulsar; `up` = soltar; `move` = mover; `over` = situarse encima; `out` = salir; `dblclick` = doble clic.

### 7.2. Eventos del documento: utilizados en `<body>` según el material

| Atributo | Cuándo se ejecuta |
|---|---|
| `onload` | Cuando se **carga** el documento. |
| `onunload` | Cuando se **abandona** el documento. |
| `onresize` | Cuando se **modifica el tamaño** de la ventana del navegador. |

### 7.3. Eventos de teclado: formularios y `<body>` según el material

| Atributo | Cuándo se ejecuta |
|---|---|
| `onkeydown` | Al detectar que una tecla está **pulsada**. |
| `onkeyup` | Al detectar que una tecla se ha **soltado**. |
| `onkeypress` | Cuando se **pulsa una tecla** (denominación de los apuntes). |

### 7.4. Eventos asociados a controles y formularios

| Atributo | Acción | Elementos indicados en la tabla del profesor |
|---|---|---|
| `onblur` | Al **perder el foco**. | `button`, `input`, `label`, `select`, `textarea`, `body` |
| `onfocus` | Al **obtener el foco**. | `button`, `input`, `label`, `select`, `textarea`, `body` |
| `onchange` | Cuando **se modifica el valor** de un control. | `input`, `select`, `textarea` |
| `onreset` | Cuando se **restablecen los valores por defecto** del formulario. | `form` |
| `onselect` | Cuando el usuario **selecciona texto** en un campo. | `input`, `textarea` |
| `onsubmit` | Cuando el formulario **se envía**. | `form` |

### 7.5. Atributos de foco

Se llama **foco** (*focus*) al estado en el que un control o elemento del documento ha sido seleccionado. Cuando ese elemento deja de estar seleccionado, **pierde el foco** y puede recibirlo otro elemento.

| Atributo | Función indicada en los apuntes |
|---|---|
| `accesskey="letra"` | Establece una **tecla de acceso rápido** a un elemento HTML. |
| `tabindex="numero"` | Establece la posición del elemento en el **orden de tabulación** de la página; el material indica el intervalo 0 a 32.767. |
| `onfocus` | Ejecuta una acción de JavaScript cuando el elemento **obtiene** el foco. |
| `onblur` | Ejecuta una acción de JavaScript cuando el elemento **pierde** el foco. |

**Ejemplo de práctica:**

```html
<label for="nombre">Nombre</label>
<input id="nombre" type="text" tabindex="1"
       onfocus="this.style.backgroundColor='lightyellow'"
       onblur="this.style.backgroundColor='white'">
```

> [!note] Precisiones técnicas fuera del texto de examen
> Los apuntes incluyen `onkeypress` y `onunload`; hoy su uso está desaconsejado por cuestiones de compatibilidad y fiabilidad. También existen valores negativos de `tabindex` en HTML moderno. Estas observaciones **no sustituyen las definiciones de las tablas del profesor**.

## 8. B. Elementos HTML5

Los apuntes emplean la palabra **elemento** para referirse a cada parte que compone un documento HTML. En general, un elemento consta de:

1. **Etiqueta de apertura**.
2. **Cero o más atributos**.
3. **Contenido**, que puede ser texto u otros elementos; no todos los elementos admiten contenido.
4. **Etiqueta de cierre**, cuando corresponde (no siempre es necesaria).

```html
<p class="aviso">Texto del párrafo</p>
```

En este ejemplo: `<p class="aviso">` es la apertura con atributo, `Texto del párrafo` es el contenido y `</p>` es el cierre.

### 8.1. Elementos en línea (*inline*) y en bloque (*block-level*)

| Tipo descrito en clase | Comportamiento general | Ejemplos del material |
|---|---|---|
| **En línea** | Ocupan el espacio necesario para mostrar su contenido; se colocan a continuación de otros elementos en la misma línea. | Enlaces, contenido resaltado y otros elementos en línea. |
| **En bloque** | Definen bloques coherentes de contenido; normalmente comienzan en una línea nueva y separan bloques. | Encabezados, párrafos, listas y divisiones. |

Según el temario:

- `<span>` se usa generalmente para **agrupar o aplicar estilo a contenido en línea**.
- `<div>` se usa generalmente para **agrupar contenido en bloques**, a menudo para organizar la página y aplicar estilos con CSS.

```html
<div class="tarjeta">
    <p>Este es un <span class="destacado">texto destacado</span>.</p>
    <p>Segundo párrafo dentro del mismo bloque.</p>
</div>
```

> [!note] Matiz de HTML/CSS
> La distinción «en línea / en bloque» describe principalmente el **comportamiento visual inicial**. CSS puede modificarlo. El material cita las imágenes entre los ejemplos al explicar los bloques, aunque `<img>` **se comporta en línea de manera predeterminada**.

### 8.2. B.1 Elementos de la estructura básica del documento

La tabla del profesor recoge tres elementos fundamentales:

| Elemento | Función |
|---|---|
| `<html>` | Elemento **raíz**: delimita el documento HTML. La declaración `<!DOCTYPE html>` se coloca antes. |
| `<head>` | **Cabecera**: contiene información y metadatos del documento; el título puede mostrarse en la pestaña del navegador. |
| `<body>` | **Cuerpo**: delimita el contenido que se muestra en la página. |

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Mi página de prueba</title>
</head>
<body>
    <div>
        <p>Esta es mi <span>página</span>.</p>
    </div>
</body>
</html>
```

**Relación con la Unidad 2, Tema 2:** el prólogo es el `DOCTYPE`; el documento o «ejemplar» está delimitado por `<html>` y contiene **cabecera** (`head`) y **cuerpo** (`body`).


### 8.3. B.2 Elementos que dan formato al texto

Las nuevas capturas contienen la **tabla 2.5: Elementos que dan formato al texto**, junto a un ejemplo práctico. Conservamos los nombres y funciones del temario:

| Elemento o sintaxis | Descripción de los apuntes |
|---|---|
| `<p>` | Delimita un párrafo. |
| `<h1>` a `<h6>` (en la tabla, `hi`) | Encabezados de nivel 1 a 6; en general, los de número menor destacan más. |
| `<br>` | Introduce un salto de línea. |
| `<b>` | Muestra texto en negrita. |
| `<i>` / `<em>` | Texto en cursiva; el material recomienda `<em>`. |
| `<u>` | Texto subrayado. |
| `<sup>` | Superíndice. |
| `<sub>` | Subíndice. |
| `<center>` | Centra el texto, según la tabla del material. |
| `<strong>` | Da importancia o resalta texto; normalmente se muestra en negrita. |
| `<blockquote>` | Presenta una cita textual, habitualmente con sangría. |
| `<hr>` | Separación horizontal; en los apuntes se describe como una línea. |
| `<!-- comentario -->` | Añade un comentario que no se muestra como contenido visible. |

> [!important] Para memorizar
> - `p` = párrafo; `br` = salto de línea; `hr` = separación horizontal.
> - `h1` = encabezado de mayor nivel; `h6` = de menor nivel.
> - `sup` = superíndice; `sub` = subíndice.
> - `strong` = importancia; `blockquote` = cita.
> - `<!-- ... -->` = comentario HTML no visible.

#### Ejemplo 2: elementos de formato del texto

El material muestra una página titulada **«Ejemplo 2: elementos de formato»**, con negrita, cursiva, subrayado, cita, línea horizontal, superíndices y subíndices. Este código **reproduce su finalidad didáctica**, sin pretender copiar el archivo de ejemplo original `UN02_AP03_ejemplo_2.html`:

```html
<!DOCTYPE HTML>
<html>
<head>
    <title>Ejemplo elementos que dan formato al texto</title>
    <meta charset="utf-8">
</head>
<body>
    <h1>Ejemplo 2: elementos de formato</h1>

    <p>
        Muestra un texto en <strong>negrita</strong>, <em>cursiva</em>
        y <u>subrayado</u>.
    </p>

    <blockquote>
        Un ejemplo de nota, al cual se le añade un sangrado o margen por la izquierda.
    </blockquote>

    <hr/>

    <!-- Este texto es un comentario que no se verá en el navegador!! -->

    <h2>Otro encabezado</h2>

    <p>
        Ejemplo con superíndices (E=mc<sup>2</sup>) y subíndices (CO<sub>2</sub>).
    </p>
</body>
</html>
```

> [!example] Código del ejemplo 2 del profesor
> Esta versión reproduce el **código visible en la nueva captura** del ejemplo de formato, en lugar del ejemplo equivalente simplificado que tenía la nota. El archivo citado por el temario es `UN02_AP03_ejemplo_2.html`. La representación final del navegador también aparece en el material.

**Interpretación:** `<sup>2</sup>` coloca el 2 en superíndice en la fórmula; `<sub>2</sub>` lo coloca en subíndice en CO₂.

#### `<hgroup>`, `<header>` y `<head>`

Los apuntes presentan `<hgroup>` como un elemento para **agrupar encabezados**, dentro de un `<header>`:

```html
<header>
    <hgroup>
        <h2>Título de la página web</h2>
        <h2>Subtítulo</h2>
    </hgroup>
</header>
```

Distinción fundamental que aparece expresamente en la captura:

- `<head>`: contiene **metadatos y recursos** del documento, no el encabezado visual principal.
- `<header>`: agrupa **contenido de encabezado visible**, por ejemplo logotipo, título o navegación; se utiliza dentro de `<body>`.
- `<hgroup>`: agrupa un encabezado con contenido relacionado, tal como se ejemplifica en la fuente.

> [!note] Precisión técnica adicional (no sustituye el temario)
> `<center>` es **obsoleto** en HTML moderno; para centrar se prefiere CSS (`text-align: center`). `<hr>` representa una **ruptura temática**, aunque su aspecto habitual sea una línea. Un comentario HTML **no es un elemento**. `<em>` indica énfasis, mientras `<i>` representa texto diferenciado por su voz/estilo, y `<strong>` importancia. La especificación moderna de `<hgroup>` tiene matices en su contenido permitido; para los exámenes respeta el ejemplo que facilita el profesor, pero comprueba la validez cuando programes.

### 8.4. B.3 Elementos de listas

En HTML5, según el material de clase, existen **tres tipos de listas**: **ordenadas**, **desordenadas** y **de descripción**.

#### Tabla 2.6. Elementos de listas

| Elemento | Descripción del profesor |
|---|---|
| `<ul>` | Delimita los elementos que forman una **lista desordenada**. Anida elementos `<li>`. |
| `<ol>` | Delimita una **lista numérica u ordenada**. Anida elementos `<li>`. |
| `<li>` | Indica cada uno de los **elementos** de una lista. |
| `<dl>` | Delimita los elementos que forman una **lista de descripción**. |
| `<dt>` | Define cada uno de los **términos** de una lista de descripción. |
| `<dd>` | Define cada una de las **descripciones o definiciones** de una lista de descripción. |

> [!important] Pregunta de examen
> **¿Qué diferencia existe entre `dl`, `dt` y `dd`?** `dl` contiene la lista de descripción, `dt` indica el término o concepto y `dd` explica su definición o descripción.

#### Listas ordenadas: atributos `type` y `start`

- En las listas ordenadas `<ol>`, la numeración predeterminada **comienza en 1**.
- El atributo **`type`** permite indicar **otro estilo de numeración**.
- El atributo **`start`** permite indicar **el primer número** de la lista; por defecto es **1**.

```html
<ol start="3">
    <li>Contestar correos</li>
    <li>Hacer la compra</li>
    <li>Ordenar papeles</li>
</ol>
```

**Resultado esperado:** las entradas aparecen numeradas **3, 4 y 5**. Este bloque es un ejemplo práctico añadido para estudiar `start`, no una transcripción del archivo del profesor.

#### Ejemplo 3 del material: tres tipos de listas

El material menciona el archivo `UN02_AP03_ejemplo_3.html` y muestra su resultado en Firefox. A partir del contenido visible de la captura, este código reproduce los tres tipos de lista:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Ejemplo 3: elementos de listas</title>
</head>
<body>
    <h2>Ejemplo de lista desordenada: Tareas pendientes</h2>
    <ul>
        <li>Hacer la compra</li>
        <li>Ordenar papeles</li>
        <li>Contestar correos</li>
    </ul>

    <h2>Ejemplo de lista ordenada: Prioridades</h2>
    <ol>
        <li>Contestar correos</li>
        <li>Hacer la compra</li>
        <li>Ordenar papeles</li>
    </ol>

    <h2>Ejemplo de lista de descripción: Detalles</h2>
    <dl>
        <dt>Contestar correos</dt>
        <dd>Importante el correo pendiente al tutor</dd>
        <dt>Hacer la compra</dt>
        <dd>No queda leche, huevos y pan</dd>
        <dt>Ordenar papeles</dt>
        <dd>Los apuntes de Lenguaje de marcas</dd>
    </dl>
</body>
</html>
```

> [!note] Alcance de las capturas
> Las imágenes enseñan **la representación del Ejemplo 3 en Firefox**, pero no el código fuente de `UN02_AP03_ejemplo_3.html`. El código anterior es una **reconstrucción funcional** del resultado visible, no una copia literal del archivo original.

#### Diferencias que conviene recordar

| Lista | Contenedor | Elementos internos | Visualización habitual |
|---|---|---|---|
| Desordenada | `<ul>` | `<li>` | Viñetas |
| Ordenada | `<ol>` | `<li>` | Números |
| Descripción | `<dl>` | `<dt>` y `<dd>` | Concepto y descripción |

> [!tip] Para estudiar
> `ul` = *unordered list*; `ol` = *ordered list*; `li` = *list item*; `dl` = *description list*; `dt` = *description term*; `dd` = *description details*. Memoriza **qué etiquetas se anidan** dentro de cada tipo de lista.

## 9. Ejemplo complementario de código: `onclick`

La última imagen muestra en un editor un botón con `onclick="saludar()"` y una función JavaScript que abre un mensaje mediante `alert()`.

Código de ejemplo equivalente, con la estructura HTML5 completa:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ejemplo de onclick</title>
</head>
<body>
    <button onclick="saludar()">Haz clic aquí</button>

    <script>
        function saludar() {
            alert('¡Hola! Has hecho clic en el botón.');
        }
    </script>
</body>
</html>
```

**Interpretación paso a paso:**

1. `<button>` crea un botón interactivo.
2. `onclick="saludar()"` es un **atributo de evento**.
3. Al pulsar el botón se invoca la función JavaScript `saludar()`.
4. `alert(...)` muestra una ventana con el mensaje.

Este ejemplo es una **práctica complementaria** incluida entre las capturas. No debe confundirse con la lista completa de atributos de eventos, que el profesor facilita en otro PDF.

## 10. Esquema de memorización

| Concepto | Recuerda |
|---|---|
| Etiqueta | Define el tipo de elemento. |
| Atributo | Añade información a la etiqueta de apertura. |
| Elemento | Apertura + contenido + cierre, cuando procede. |
| `href` | URL o destino de un enlace. |
| `target="_blank"` | Abrir el enlace en otra pestaña o ventana. |
| `title` | Información adicional / ayuda emergente. |
| `id` | Identificador único. |
| `style` | Estilo CSS directo. |
| `class` | Clase CSS. |
| `lang` | Idioma del contenido. |
| Evento | Interacción que puede activar JavaScript. |
| Foco | Elemento o control seleccionado para interactuar. |
| HTML / XML | HTML utiliza vocabulario definido; XML permite crear etiquetas propias. |
| `onclick` / `ondblclick` | Un clic / doble clic. |
| `onmousedown` / `onmouseup` | Pulsar / soltar botón del ratón. |
| `onmouseover` / `onmouseout` | El ratón entra / sale del elemento. |
| `onload` / `onunload` / `onresize` | Cargar / abandonar / redimensionar documento o ventana. |
| `onkeydown` / `onkeyup` | Pulsar / soltar tecla. |
| `onfocus` / `onblur` | Obtener / perder el foco. |
| `onchange` / `onreset` / `onsubmit` | Cambiar valor / restablecer / enviar formulario. |
| `accesskey` / `tabindex` | Acceso rápido / orden de tabulación. |
| `<span>` / `<div>` | Agrupación en línea / agrupación en bloque. |
| `<html>` / `<head>` / `<body>` | Raíz / cabecera / contenido visible. |
| `<p>` / `<br>` / `<hr>` | Párrafo / salto de línea / separación temática. |
| `<h1>` … `<h6>` | Niveles de encabezado. |
| `<b>` / `<em>` / `<u>` | Negrita / énfasis / subrayado. |
| `<sup>` / `<sub>` | Superíndice / subíndice. |
| `<strong>` / `<blockquote>` | Importancia / cita con sangría habitual. |
| `<head>` / `<header>` | Metadatos / encabezado visible. |
| `<ul>` / `<ol>` / `<li>` | Lista desordenada / ordenada / ítem. |
| `<dl>` / `<dt>` / `<dd>` | Lista de descripción / término / descripción. |
| `<ol type>` / `<ol start>` | Estilo de numeración / número inicial (1 por defecto). |

---

## 11. Preguntas tipo test

Marca cada pregunta cuando la hayas trabajado. Despliega la solución **solo después de responder**.

### T01 · ¿Cuáles son los elementos básicos de un documento HTML según el apartado?

- [ ] Revisada

- **A)** Etiquetas y atributos
- **B)** Bases de datos y consultas
- **C)** Únicamente CSS
- **D)** Solo funciones JavaScript

> [!success]- Mostrar respuesta
> **A) Etiquetas y atributos**. El texto destaca las etiquetas y sus atributos como componentes básicos del HTML.

### T02 · ¿Para qué sirve una etiqueta HTML?

- [ ] Revisada

- **A)** Para establecer siempre una URL
- **B)** Para definir y organizar elementos del contenido
- **C)** Para sustituir a JavaScript
- **D)** Para asignar contraseñas

> [!success]- Mostrar respuesta
> **B) Para definir y organizar elementos del contenido**. Permite identificar elementos como textos, imágenes, tablas y enlaces.

### T03 · ¿Dónde se colocan los atributos en los ejemplos del temario?

- [ ] Revisada

- **A)** En la etiqueta de cierre
- **B)** Fuera del documento
- **C)** En la etiqueta de apertura
- **D)** Antes del DOCTYPE

> [!success]- Mostrar respuesta
> **C) En la etiqueta de apertura**. Se escriben en la apertura, tras el nombre de la etiqueta.

### T04 · ¿Qué forma general presenta un atributo con valor?

- [ ] Revisada

- **A)** nombre=valor
- **B)** valor:nombre
- **C)** nombre/valor
- **D)** `<valor nombre>`

> [!success]- Mostrar respuesta
> **A) nombre=valor**. El material presenta pares nombre=valor.

### T05 · ¿Qué etiqueta se utiliza para los enlaces HTML?

- [ ] Revisada

- **A)** `<link>`
- **B)** `<a>`
- **C)** `<url>`
- **D)** `<href>`

> [!success]- Mostrar respuesta
> **B) `<a>`**. La etiqueta `a` representa un hipervínculo.

### T06 · ¿Qué atributo especifica la URL de destino de un enlace?

- [ ] Revisada

- **A)** style
- **B)** lang
- **C)** href
- **D)** title

> [!success]- Mostrar respuesta
> **C) href**. href indica la dirección o destino del enlace.

### T07 · ¿Qué valor de target abre el enlace en otra pestaña o ventana?

- [ ] Revisada

- **A)** _self
- **B)** _parent
- **C)** _top
- **D)** _blank

> [!success]- Mostrar respuesta
> **D) _blank**. El ejemplo de clase emplea target="_blank".

### T08 · En el enlace `<a href="destino">Texto</a>`, ¿cuál es el contenido visible?

- [ ] Revisada

- **A)** a
- **B)** href
- **C)** Texto
- **D)** destino

> [!success]- Mostrar respuesta
> **C) Texto**. Texto es el contenido del elemento entre las etiquetas.

### T09 · ¿Cuál de las siguientes parejas identifica los dos atributos del ejemplo del profesor?

- [ ] Revisada

- **A)** href y target
- **B)** id y title
- **C)** lang y class
- **D)** style y title

> [!success]- Mostrar respuesta
> **A) href y target**. La etiqueta de enlace del ejemplo incluye href y target.

### T10 · Según los apuntes, ¿qué diferencia existe entre HTML y XML?

- [ ] Revisada

- **A)** HTML permite crear cualquier etiqueta y XML no
- **B)** HTML usa etiquetas predefinidas y XML permite definir etiquetas propias
- **C)** Son exactamente iguales
- **D)** XML solo permite CSS

> [!success]- Mostrar respuesta
> **B) HTML usa etiquetas predefinidas y XML permite definir etiquetas propias**. El material contrapone el vocabulario definido de HTML a la flexibilidad de XML.

### T11 · ¿Cuál de los siguientes es un atributo básico de la tabla?

- [ ] Revisada

- **A)** onclick
- **B)** lang
- **C)** class
- **D)** charset

> [!success]- Mostrar respuesta
> **C) class**. La tabla de atributos básicos contiene title, id, style y class.

### T12 · ¿Qué atributo asigna un identificador único al elemento?

- [ ] Revisada

- **A)** id
- **B)** class
- **C)** style
- **D)** href

> [!success]- Mostrar respuesta
> **A) id**. id identifica de manera única un elemento dentro del documento.

### T13 · ¿Qué atributo permite aplicar directamente reglas CSS a una etiqueta?

- [ ] Revisada

- **A)** lang
- **B)** style
- **C)** id
- **D)** target

> [!success]- Mostrar respuesta
> **B) style**. style declara estilos en línea.

### T14 · ¿Qué atributo permite asignar una clase para utilizar estilos CSS?

- [ ] Revisada

- **A)** class
- **B)** title
- **C)** href
- **D)** target

> [!success]- Mostrar respuesta
> **A) class**. class indica la clase o clases del elemento.

### T15 · ¿Qué atributo suele mostrar información al situar el ratón sobre un elemento?

- [ ] Revisada

- **A)** lang
- **B)** onclick
- **C)** title
- **D)** id

> [!success]- Mostrar respuesta
> **C) title**. El material atribuye esa función al atributo title.

### T16 · ¿En cuál de los cuatro grupos se encuentra lang?

- [ ] Revisada

- **A)** Eventos
- **B)** Internacionalización
- **C)** Foco
- **D)** Atributos de enlace

> [!success]- Mostrar respuesta
> **B) Internacionalización**. lang es el atributo de internacionalización mostrado en la tabla.

### T17 · ¿Qué expresa `lang="es"`?

- [ ] Revisada

- **A)** Una hoja de estilos
- **B)** Un destino web
- **C)** El idioma español
- **D)** Una función JavaScript

> [!success]- Mostrar respuesta
> **C) El idioma español**. es identifica el idioma español.

### T18 · ¿Cuál de estos grupos aparece en la clasificación del profesor?

- [ ] Revisada

- **A)** Atributos de foco
- **B)** Atributos de bases de datos
- **C)** Atributos de compilación
- **D)** Atributos de servidor

> [!success]- Mostrar respuesta
> **A) Atributos de foco**. Los grupos son básicos, internacionalización, eventos y foco.

### T19 · ¿Para qué se utilizan los atributos de eventos?

- [ ] Revisada

- **A)** Para definir el DOCTYPE
- **B)** Para ejecutar acciones dinámicas normalmente asociadas a JavaScript
- **C)** Para crear tablas SQL
- **D)** Para renombrar el archivo HTML

> [!success]- Mostrar respuesta
> **B) Para ejecutar acciones dinámicas normalmente asociadas a JavaScript**. El material relaciona eventos con acciones dinámicas mediante JavaScript.

### T20 · ¿Qué significa que un control tenga el foco (*focus*)?

- [ ] Revisada

- **A)** Que está oculto
- **B)** Que se ha eliminado
- **C)** Que está seleccionado para interactuar
- **D)** Que tiene estilo azul

> [!success]- Mostrar respuesta
> **C) Que está seleccionado para interactuar**. El profesor define foco como un control o elemento seleccionado.

### T21 · En el ejemplo final, ¿qué atributo del botón invoca la función?

- [ ] Revisada

- **A)** href
- **B)** onclick
- **C)** class
- **D)** lang

> [!success]- Mostrar respuesta
> **B) onclick**. onclick="saludar()" llama a la función al hacer clic.

### T22 · ¿Qué instrucción muestra la ventana emergente en el ejemplo?

- [ ] Revisada

- **A)** alert(...) 
- **B)** print(...)
- **C)** console.table(...) 
- **D)** return false

> [!success]- Mostrar respuesta
> **A) alert(...) **. La función usa alert(...) para mostrar el mensaje.



### T23 · ¿Qué atributo de evento corresponde a un doble clic?

- [ ] Revisada

- **A)** onclick
- **B)** ondblclick
- **C)** onload
- **D)** onreset

> [!success]- Mostrar respuesta
> **B) ondblclick**. `ondblclick` se ejecuta al hacer doble clic.

### T24 · ¿Qué evento del ratón detecta que su botón está pulsado?

- [ ] Revisada

- **A)** onmousedown
- **B)** onmouseup
- **C)** onmouseover
- **D)** onblur

> [!success]- Mostrar respuesta
> **A) onmousedown**. `onmousedown` corresponde al botón pulsado.

### T25 · ¿Qué evento se produce al soltar el botón del ratón?

- [ ] Revisada

- **A)** onmousemove
- **B)** onmouseout
- **C)** onmouseup
- **D)** onclick

> [!success]- Mostrar respuesta
> **C) onmouseup**. `onmouseup` se activa al soltar el botón.

### T26 · ¿Qué atributo responde al movimiento del ratón sobre un elemento?

- [ ] Revisada

- **A)** onload
- **B)** onmousemove
- **C)** onfocus
- **D)** onselect

> [!success]- Mostrar respuesta
> **B) onmousemove**. `onmousemove` detecta el movimiento sobre el elemento.

### T27 · ¿Cuál se ejecuta cuando el puntero abandona el elemento?

- [ ] Revisada

- **A)** onmouseover
- **B)** onmouseout
- **C)** onkeyup
- **D)** onload

> [!success]- Mostrar respuesta
> **B) onmouseout**. `onmouseout` indica la salida del puntero.

### T28 · ¿Cuál se ejecuta cuando el ratón se sitúa sobre un elemento?

- [ ] Revisada

- **A)** onmouseover
- **B)** onmouseup
- **C)** onresize
- **D)** onchange

> [!success]- Mostrar respuesta
> **A) onmouseover**. `onmouseover` corresponde a entrar o situarse sobre el elemento.

### T29 · ¿Qué atributo permite ejecutar una acción cuando se carga el documento?

- [ ] Revisada

- **A)** onunload
- **B)** onload
- **C)** onsubmit
- **D)** onblur

> [!success]- Mostrar respuesta
> **B) onload**. `onload` se utiliza al cargar el documento.

### T30 · ¿Qué evento se asocia al cambio de tamaño de ventana?

- [ ] Revisada

- **A)** onkeydown
- **B)** onmousemove
- **C)** onresize
- **D)** onreset

> [!success]- Mostrar respuesta
> **C) onresize**. `onresize` se asocia a modificar el tamaño de la ventana.

### T31 · ¿Cuál se ejecuta cuando se detecta una tecla pulsada?

- [ ] Revisada

- **A)** onkeyup
- **B)** onkeydown
- **C)** onblur
- **D)** onchange

> [!success]- Mostrar respuesta
> **B) onkeydown**. `onkeydown` ocurre al pulsar la tecla.

### T32 · ¿Qué evento se ejecuta al soltar una tecla?

- [ ] Revisada

- **A)** onkeyup
- **B)** onkeydown
- **C)** onkeypress
- **D)** onclick

> [!success]- Mostrar respuesta
> **A) onkeyup**. `onkeyup` ocurre al soltarla.

### T33 · ¿Qué atributo aparece en la tabla de eventos de teclado del material?

- [ ] Revisada

- **A)** onselect
- **B)** onreset
- **C)** onkeypress
- **D)** onunload

> [!success]- Mostrar respuesta
> **C) onkeypress**. El profesor incluye `onkeypress` en los eventos de teclado.

### T34 · ¿Qué evento se ejecuta cuando un elemento obtiene el foco?

- [ ] Revisada

- **A)** onblur
- **B)** onfocus
- **C)** onresize
- **D)** onreset

> [!success]- Mostrar respuesta
> **B) onfocus**. `onfocus` corresponde a la recepción del foco.

### T35 · ¿Qué evento se ejecuta cuando un elemento pierde el foco?

- [ ] Revisada

- **A)** onload
- **B)** onclick
- **C)** onblur
- **D)** onselect

> [!success]- Mostrar respuesta
> **C) onblur**. `onblur` corresponde a perder el foco.

### T36 · ¿Qué evento se relaciona con la modificación del valor de un control?

- [ ] Revisada

- **A)** onchange
- **B)** onreset
- **C)** onselect
- **D)** ondblclick

> [!success]- Mostrar respuesta
> **A) onchange**. `onchange` responde a un valor modificado.

### T37 · ¿Qué atributo se utiliza al restablecer un formulario?

- [ ] Revisada

- **A)** onsubmit
- **B)** onreset
- **C)** onload
- **D)** onmouseout

> [!success]- Mostrar respuesta
> **B) onreset**. `onreset` está relacionado con restaurar los valores del formulario.

### T38 · ¿Qué atributo se ejecuta cuando se envía un formulario?

- [ ] Revisada

- **A)** onkeypress
- **B)** onselect
- **C)** onchange
- **D)** onsubmit

> [!success]- Mostrar respuesta
> **D) onsubmit**. `onsubmit` corresponde al envío del formulario.

### T39 · ¿Qué atributo se asocia a la selección de texto en un campo?

- [ ] Revisada

- **A)** onselect
- **B)** onfocus
- **C)** onload
- **D)** onresize

> [!success]- Mostrar respuesta
> **A) onselect**. `onselect` responde a la selección de texto.

### T40 · ¿Qué atributo establece una tecla de acceso rápido?

- [ ] Revisada

- **A)** tabindex
- **B)** accesskey
- **C)** href
- **D)** title

> [!success]- Mostrar respuesta
> **B) accesskey**. `accesskey` proporciona una tecla de acceso rápido.

### T41 · ¿Qué atributo determina el orden de tabulación?

- [ ] Revisada

- **A)** tabindex
- **B)** class
- **C)** style
- **D)** onblur

> [!success]- Mostrar respuesta
> **A) tabindex**. `tabindex` establece el orden de tabulación.

### T42 · ¿Cuál es la pareja de elementos que el temario asocia con línea y bloque?

- [ ] Revisada

- **A)** div y span
- **B)** span y div
- **C)** head y body
- **D)** a y html

> [!success]- Mostrar respuesta
> **B) span y div**. El temario utiliza `<span>` para línea y `<div>` para bloque.


### T43 · ¿Qué elemento delimita un párrafo HTML?

- [ ] Revisada

A) `<p>`  
B) `<br>`  
C) `<hr>`  
D) `<sub>`  

> [!success]- Mostrar respuesta
> **A.** `<p>` indica un párrafo.

### T44 · ¿Qué etiqueta representa el encabezado de nivel más alto?

- [ ] Revisada

A) `<h6>`  
B) `<h1>`  
C) `<head>`  
D) `<header>`  

> [!success]- Mostrar respuesta
> **B.** `<h1>` corresponde al encabezado principal.

### T45 · ¿Qué elemento introduce un salto de línea?

- [ ] Revisada

A) `<hr>`  
B) `<p>`  
C) `<br>`  
D) `<blockquote>`  

> [!success]- Mostrar respuesta
> **C.** `<br>` crea un salto de línea.

### T46 · ¿Cuál corresponde a texto en negrita según la tabla?

- [ ] Revisada

A) `<b>`  
B) `<i>`  
C) `<sub>`  
D) `<ol>`  

> [!success]- Mostrar respuesta
> **A.** `<b>` se muestra habitualmente en negrita.

### T47 · ¿Qué elemento recomienda el material al hablar de cursiva o énfasis?

- [ ] Revisada

A) `<hr>`  
B) `<em>`  
C) `<ul>`  
D) `<sup>`  

> [!success]- Mostrar respuesta
> **B.** La tabla menciona `i/em` y recomienda `em`.

### T48 · ¿Qué etiqueta se utiliza para subrayar?

- [ ] Revisada

A) `<u>`  
B) `<b>`  
C) `<p>`  
D) `<h1>`  

> [!success]- Mostrar respuesta
> **A.** `<u>` corresponde al subrayado.

### T49 · ¿Qué elemento crea un superíndice?

- [ ] Revisada

A) `<sub>`  
B) `<sup>`  
C) `<blockquote>`  
D) `<strong>`  

> [!success]- Mostrar respuesta
> **B.** `<sup>` muestra superíndice.

### T50 · ¿Qué etiqueta se emplea para el 2 de CO₂?

- [ ] Revisada

A) `<sup>`  
B) `<h2>`  
C) `<sub>`  
D) `<hr>`  

> [!success]- Mostrar respuesta
> **C.** `<sub>` coloca el 2 como subíndice.

### T51 · ¿Qué etiqueta representa una cita extensa o en bloque?

- [ ] Revisada

A) `<blockquote>`  
B) `<quote>`  
C) `<center>`  
D) `<strong>`  

> [!success]- Mostrar respuesta
> **A.** `<blockquote>` identifica una cita en bloque.

### T52 · Según la tabla del profesor, ¿qué elemento se usa para centrar texto?

- [ ] Revisada

A) `<span>`  
B) `<header>`  
C) `<center>`  
D) `<meta>`  

> [!success]- Mostrar respuesta
> **C.** El material incluye `<center>`; hoy se considera obsoleto y se recomienda CSS.

### T53 · ¿Qué etiqueta se representa habitualmente como una línea horizontal?

- [ ] Revisada

A) `<hr>`  
B) `<br>`  
C) `<u>`  
D) `<ol>`  

> [!success]- Mostrar respuesta
> **A.** `<hr>` representa una ruptura temática que suele mostrarse como línea.

### T54 · ¿Cuál es la sintaxis de un comentario HTML?

- [ ] Revisada

A) `// comentario`  
B) `<!-- comentario -->`  
C) `/* comentario */`  
D) `<comment>comentario</comment>`  

> [!success]- Mostrar respuesta
> **B.** Los comentarios HTML utilizan `<!--` y `-->`.

### T55 · ¿Qué elemento agrupa encabezados en el ejemplo del material?

- [ ] Revisada

A) `<hgroup>`  
B) `<head>`  
C) `<body>`  
D) `<title>`  

> [!success]- Mostrar respuesta
> **A.** El ejemplo usa `<hgroup>` dentro de `<header>`.

### T56 · ¿Cuál es la diferencia principal entre head y header?

- [ ] Revisada

A) Ambos son sinónimos  
B) `head` metadatos; `header` encabezado del contenido  
C) `header` solo va en CSS  
D) `head` siempre es visible en el cuerpo  

> [!success]- Mostrar respuesta
> **B.** `head` guarda metadatos; `header` es contenido visible en el cuerpo.

### T57 · ¿Qué etiqueta abre una lista desordenada?

- [ ] Revisada

A) `<ol>`  
B) `<li>`  
C) `<ul>`  
D) `<p>`  

> [!success]- Mostrar respuesta
> **C.** `<ul>` delimita una lista desordenada.

### T58 · ¿Qué etiqueta delimita una lista numerada?

- [ ] Revisada

A) `<li>`  
B) `<ol>`  
C) `<ul>`  
D) `<dl>`  

> [!success]- Mostrar respuesta
> **B.** `<ol>` delimita una lista ordenada.

### T59 · ¿Qué etiqueta representa cada entrada de una lista?

- [ ] Revisada

A) `<li>`  
B) `<item>`  
C) `<ul>`  
D) `<list>`  

> [!success]- Mostrar respuesta
> **A.** Los elementos de lista se marcan con `<li>`.

### T60 · ¿Cuántos tipos de listas enumera el material?

- [ ] Revisada

A) Dos  
B) Tres  
C) Cuatro  
D) Cinco  

> [!success]- Mostrar respuesta
> **B.** Los apuntes enumeran ordenadas, desordenadas y de descripción.

### T61 · ¿Qué elemento delimita una lista de descripción?

- [ ] Revisada

A) `<li>`  
B) `<dl>`  
C) `<dd>`  
D) `<ol>`  

> [!success]- Mostrar respuesta
> **B.** `<dl>` agrupa una lista de descripción.

### T62 · ¿Qué etiqueta marca cada término de una lista de descripción?

- [ ] Revisada

A) `<dt>`  
B) `<dd>`  
C) `<ul>`  
D) `<li>`  

> [!success]- Mostrar respuesta
> **A.** `<dt>` indica el término que se describe.

### T63 · ¿Qué etiqueta marca la descripción de un término?

- [ ] Revisada

A) `<ol>`  
B) `<dl>`  
C) `<li>`  
D) `<dd>`  

> [!success]- Mostrar respuesta
> **D.** `<dd>` contiene la descripción o definición del término.

### T64 · ¿Cuál es el par de elementos empleado dentro de una lista `<dl>`?

- [ ] Revisada

A) `<li> y <ol>`  
B) `<dt> y <dd>`  
C) `<ul> y <li>`  
D) `<p> y <br>`  

> [!success]- Mostrar respuesta
> **B.** `dt` marca términos y `dd` sus descripciones.

### T65 · ¿Con qué elemento se crea una lista desordenada?

- [ ] Revisada

A) `<ol>`  
B) `<dl>`  
C) `<ul>`  
D) `<dt>`  

> [!success]- Mostrar respuesta
> **C.** La etiqueta `<ul>` delimita una lista desordenada.

### T66 · ¿Con qué etiqueta se marca un elemento de una lista ordenada?

- [ ] Revisada

A) `<li>`  
B) `<dt>`  
C) `<dd>`  
D) `<ol>`  

> [!success]- Mostrar respuesta
> **A.** Cada entrada de una lista `<ol>` se escribe con `<li>`.

### T67 · Según los apuntes, ¿cuál es la numeración predeterminada de `<ol>`?

- [ ] Revisada

A) Empieza en 0  
B) Empieza en 1  
C) Empieza en 2  
D) No se numera  

> [!success]- Mostrar respuesta
> **B.** El material indica que una lista ordenada comienza en 1 por defecto.

### T68 · ¿Qué atributo permite cambiar el número inicial de una lista ordenada?

- [ ] Revisada

A) `type`  
B) `id`  
C) `start`  
D) `value`  

> [!success]- Mostrar respuesta
> **C.** `start` señala el primer número de la lista.

### T69 · ¿Qué atributo de `<ol>` permite cambiar el estilo de numeración?

- [ ] Revisada

A) `type`  
B) `start`  
C) lang  
D) href  

> [!success]- Mostrar respuesta
> **A.** El atributo `type` permite modificar el estilo de numeración.

### T70 · ¿Qué números muestran tres `<li>` dentro de `<ol start="3">`?

- [ ] Revisada

A) 1, 2, 3  
B) 2, 3, 4  
C) 3, 4, 5  
D) 3, 3, 3  

> [!success]- Mostrar respuesta
> **C.** Con `start="3"` la numeración empieza en 3.

### T71 · ¿Qué tipo de lista utiliza pares concepto-descripción?

- [ ] Revisada

A) Una lista desordenada  
B) Una lista ordenada  
C) Una lista de descripción  
D) Un conjunto de párrafos  

> [!success]- Mostrar respuesta
> **C.** La lista de descripción asocia términos y descripciones.

### T72 · ¿Cómo aparece normalmente el contenido de `<ul>`?

- [ ] Revisada

A) Con viñetas  
B) Con números romanos siempre  
C) Con formulario  
D) Sin elementos `<li>`  

> [!success]- Mostrar respuesta
> **A.** La representación habitual de `<ul>` utiliza viñetas.

### T73 · En el ejemplo 3, ¿cuál es el primer elemento de las prioridades?

- [ ] Revisada

A) Ordenar papeles  
B) Hacer la compra  
C) Contestar correos  
D) No queda leche  

> [!success]- Mostrar respuesta
> **C.** En la lista ordenada del ejemplo, «Contestar correos» es el primero.

### T74 · En el ejemplo 3, ¿qué tarea va primero en la lista de tareas pendientes?

- [ ] Revisada

A) Contestar correos  
B) Hacer la compra  
C) Ordenar papeles  
D) Estudiar HTML  

> [!success]- Mostrar respuesta
> **B.** La lista desordenada del ejemplo comienza por «Hacer la compra».

### T75 · ¿Cuál es la descripción asociada a «Ordenar papeles» en el ejemplo 3?

- [ ] Revisada

A) Importante el correo pendiente al tutor  
B) No queda leche, huevos y pan  
C) Los apuntes de Lenguaje de marcas  
D) Salir a pasear  

> [!success]- Mostrar respuesta
> **C.** El ejemplo asocia «Ordenar papeles» a «Los apuntes de Lenguaje de marcas».

### T76 · ¿Qué elemento se utilizó para dar énfasis en el código capturado del ejemplo 2?

- [ ] Revisada

A) `<em>`  
B) `<center>`  
C) `<sub>`  
D) `<dt>`  

> [!success]- Mostrar respuesta
> **A.** En la captura aparece `<em>cursiva</em>`.

### T77 · ¿Qué etiqueta marca el texto en negrita en el código capturado del ejemplo 2?

- [ ] Revisada

A) `<i>`  
B) `<strong>`  
C) `<blockquote>`  
D) `<dl>`  

> [!success]- Mostrar respuesta
> **B.** El código mostrado incluye `<strong>negrita</strong>`.

### T78 · ¿Cuál de estas expresiones crea un subíndice en HTML?

- [ ] Revisada

A) `<sup>2</sup>`  
B) `<sub>2</sub>`  
C) `<h2>2</h2>`  
D) `<dt>2</dt>`  

> [!success]- Mostrar respuesta
> **B.** `<sub>` coloca el 2 como subíndice, como en CO₂.

---

## 12. Verdadero o falso

### V01 · En HTML se pueden definir libremente todas las etiquetas igual que en XML.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** Según el esquema docente, HTML tiene un vocabulario predefinido; XML permite vocabularios propios.

### V02 · Un atributo puede añadir información a un elemento HTML.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Los atributos complementan las etiquetas.

### V03 · El atributo href identifica el enlace de destino.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** href especifica la URL o el destino del enlace.

### V04 · target="_blank" indica que el destino se abra en otra pestaña o ventana.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Así lo muestra el ejemplo de clase.

### V05 · id se usa para aplicar el mismo identificador a todos los elementos de la página.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** Los valores de id deben ser únicos en el documento.

### V06 · style permite escribir directamente reglas de estilo CSS en una etiqueta.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Es el atributo básico de estilo en línea.

### V07 · lang="es" indica que el contenido está en inglés.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** es indica español.

### V08 · Los atributos de eventos se relacionan con la ejecución de acciones dinámicas.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Pueden ejecutar JavaScript frente a una interacción.

### V09 · En el material el foco se define como un elemento o control seleccionado.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Es la definición del apartado A.3.

### V10 · Las capturas muestran la tabla íntegra de atributos de eventos y foco.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** La tabla completa se remite a otro documento PDF del profesor.



### V11 · `ondblclick` se ejecuta al hacer doble clic.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** La tabla indica que responde a un doble clic.

### V12 · `onmouseup` se ejecuta cuando se presiona el botón del ratón.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** Se ejecuta al soltarlo; al presionar corresponde `onmousedown`.

### V13 · `onmouseout` detecta que el ratón abandona el elemento.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** La salida del puntero es `onmouseout`.

### V14 · `onload` se utiliza cuando se carga el documento.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Así aparece en la tabla de eventos de `body`.

### V15 · `onresize` responde a cambios de tamaño de la ventana.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Es el evento de redimensionamiento.

### V16 · `onkeydown` se ejecuta cuando se suelta la tecla.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** Al pulsarla es `onkeydown`; al soltarla, `onkeyup`.

### V17 · `onchange` se relaciona con un cambio de valor en un control.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Así lo recoge la tabla de formularios.

### V18 · `onblur` se ejecuta cuando un elemento obtiene el foco.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** `onblur` significa perder foco y `onfocus` obtenerlo.

### V19 · Según el material, `<div>` agrupa normalmente contenido en bloque.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** `<div>` corresponde a agrupación en bloque.

### V20 · El contenido visible de la página se coloca en `<head>`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** El contenido visible está en `<body>`; `<head>` contiene metadatos.


### V21 · `<p>` sirve para delimitar párrafos.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Es la función de `p`.

### V22 · `<h6>` es un encabezado de nivel más alto que `<h1>`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** `h1` representa un nivel más alto.

### V23 · `<sup>` produce subíndices y `<sub>` superíndices.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** Sus funciones son al revés.

### V24 · El contenido de `<!-- comentario -->` se muestra como texto de la página.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** Un comentario HTML no se representa como contenido visible.

### V25 · `<head>` y `<header>` desempeñan la misma función.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** `head` contiene metadatos; `header` es contenido de encabezado dentro del cuerpo.

### V26 · `<ul>` representa una lista desordenada.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** La tabla lo indica expresamente.

### V27 · `<li>` puede formar parte de una lista `ol` o `ul`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Ambos tipos contienen ítems `li`.

### V28 · La tabla de listas visible describe también los elementos de las listas de descripción.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** Se mencionan esas listas, pero la tabla visible solo incluye `ul`, `ol` y `li`.

### V29 · `<dl>` delimita una lista de descripción.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** `dl` es el contenedor de los términos y sus descripciones.

### V30 · `<dd>` representa un término y `<dt>` su definición.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** Es al revés: `dt` designa el término; `dd` aporta la descripción.

### V31 · La numeración de una lista `<ol>` empieza en 1 por defecto.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** El material señala expresamente el 1 como valor predeterminado.

### V32 · `start` permite definir el número inicial de una lista ordenada.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Se utiliza en `<ol>` para señalar el primer número.

### V33 · `type` cambia el contenido textual de cada `<li>`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** `type` modifica el estilo de numeración de la lista ordenada, no el texto de sus entradas.

### V34 · Una lista de descripción usa elementos `<li>` para las descripciones.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** Utiliza los elementos `dt` y `dd` dentro de `dl`.

### V35 · En el ejemplo 3, la lista ordenada comienza por «Contestar correos».

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Ese es el primer elemento de la lista «Prioridades».

### V36 · En el ejemplo 2, el código capturado utiliza `<strong>` para negrita y `<em>` para cursiva.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Ambos elementos se ven en el código del profesor.

---

## 13. Preguntas de desarrollo

### D01 · Explica la diferencia entre etiqueta, atributo y elemento HTML.

- [ ] Realizada

> [!success]- Orientación para corregir
> Una etiqueta delimita o define la clase de contenido (por ejemplo, `<a>`); un atributo añade información a la etiqueta de apertura (`href`); el elemento es la estructura completa, incluyendo apertura, contenido y cierre cuando corresponde.

### D02 · Descompón el código `<a href="https://example.org" target="_blank">Visitar</a>`.

- [ ] Realizada

> [!success]- Orientación para corregir
> Etiqueta de apertura: `<a ...>`; nombre: `a`; atributos: `href` y `target`; valores: `https://example.org` y `_blank`; contenido: `Visitar`; cierre: `</a>`.

### D03 · ¿Cuáles son los cuatro grupos de atributos comunes de los apuntes?

- [ ] Realizada

> [!success]- Orientación para corregir
> Básicos, internacionalización, eventos y foco.

### D04 · Describe las funciones de title, id, style y class.

- [ ] Realizada

> [!success]- Orientación para corregir
> `title`: información complementaria; `id`: identificador único; `style`: CSS en línea; `class`: clase CSS para aplicar estilos.

### D05 · ¿Para qué se utiliza el atributo lang? Escribe un ejemplo.

- [ ] Realizada

> [!success]- Orientación para corregir
> Indica el idioma del elemento. Ejemplo: `<html lang="es">`.

### D06 · Explica el uso de href y target en un enlace.

- [ ] Realizada

> [!success]- Orientación para corregir
> `href` determina el destino del enlace, mientras que `target` indica dónde abrir ese destino; por ejemplo, `_blank` solicita una nueva pestaña o ventana.

### D07 · Según el material, ¿cómo se diferencian HTML y XML respecto a las etiquetas?

- [ ] Realizada

> [!success]- Orientación para corregir
> En HTML las etiquetas forman parte del vocabulario predefinido; con XML se pueden definir etiquetas propias para representar datos.

### D08 · Define atributos de eventos y foco a partir de lo explicado por el profesor.

- [ ] Realizada

> [!success]- Orientación para corregir
> Los atributos de eventos se utilizan para activar acciones dinámicas, normalmente con JavaScript. El foco es el estado en que un control o elemento ha sido seleccionado para interactuar. Las capturas no aportan el inventario completo de esos atributos.



### D09 · Clasifica los eventos del material en cuatro grupos y da dos ejemplos por grupo.

- [ ] Realizada

> [!success]- Respuesta orientativa
> Ratón: `onclick`, `onmousemove`; documento/body: `onload`, `onresize`; teclado: `onkeydown`, `onkeyup`; formularios/controles: `onchange`, `onsubmit`. También existe `onunload` o `onreset` según la agrupación.

### D10 · Explica qué es el foco y compara accesskey, tabindex, onfocus y onblur.

- [ ] Realizada

> [!success]- Respuesta orientativa
> Foco = elemento seleccionado para interactuar. `accesskey`: acceso rápido; `tabindex`: orden de tabulación; `onfocus`: al obtener el foco; `onblur`: al perderlo.

### D11 · Enumera las cuatro partes generales de un elemento HTML.

- [ ] Realizada

> [!success]- Respuesta orientativa
> Etiqueta de apertura, cero o más atributos, contenido (si lo admite) y etiqueta de cierre cuando sea necesaria.

### D12 · Diferencia un elemento en línea de uno en bloque, con ejemplos.

- [ ] Realizada

> [!success]- Respuesta orientativa
> En línea: ocupa el espacio necesario y puede continuar en la misma línea (`span`, enlaces). En bloque: delimita contenido que suele comenzar en nueva línea (`div`, `p`, encabezados).

### D13 · Explica para qué sirven html, head y body.

- [ ] Realizada

> [!success]- Respuesta orientativa
> `html`: raíz del documento; `head`: metadatos y título de la pestaña; `body`: contenido visible.

### D14 · ¿En qué se distinguen onmousedown, onmouseup, onmouseover y onmouseout?

- [ ] Realizada

> [!success]- Respuesta orientativa
> `onmousedown`: pulsar botón; `onmouseup`: soltarlo; `onmouseover`: el puntero se sitúa sobre el elemento; `onmouseout`: el puntero lo abandona.


### D15 · Enumera los elementos de formato de texto de la tabla 2.5 y explica sus funciones.

- [ ] Resuelta sin consultar

> [!success]- Respuesta orientativa
> `p`: párrafo; `h1`–`h6`: encabezados; `br`: salto; `b`: negrita; `i`/`em`: cursiva o énfasis; `u`: subrayado; `sup`: superíndice; `sub`: subíndice; `center`: centrado (obsoleto); `strong`: importancia; `blockquote`: cita; `hr`: separación; comentarios HTML: anotaciones no visibles.

### D16 · Explica con dos ejemplos la diferencia entre sup y sub.

- [ ] Resuelta sin consultar

> [!success]- Respuesta orientativa
> `E=mc<sup>2</sup>` muestra el 2 elevado; `CO<sub>2</sub>` muestra el 2 en subíndice.

### D17 · Diferencia los elementos head, header y hgroup según el ejemplo de clase.

- [ ] Resuelta sin consultar

> [!success]- Respuesta orientativa
> `head` proporciona metadatos; `header` es un encabezado de contenido visible en `body`; `hgroup` agrupa elementos asociados a un encabezado en el ejemplo del temario.

### D18 · ¿Qué tres clases de listas HTML5 menciona el material y qué etiquetas se ven en la tabla?

- [ ] Resuelta sin consultar

> [!success]- Respuesta orientativa
> Ordenadas, desordenadas y de descripción. Las filas visibles explican `ol`, `ul` y `li`. No aparece desarrollada la estructura de listas de descripción en las capturas.

### D19 · Explica qué contienen las etiquetas ul, ol y li.

- [ ] Resuelta sin consultar

> [!success]- Respuesta orientativa
> `ul` delimita una lista desordenada; `ol` una ordenada; `li` identifica cada elemento de esas listas.

### D20 · ¿Qué diferencia hay entre br y hr?

- [ ] Resuelta sin consultar

> [!success]- Respuesta orientativa
> `br` introduce un salto de línea dentro del contenido; `hr` separa temáticamente secciones y suele aparecer como una línea horizontal.

### D21 · Explica la función de los seis elementos `ul`, `ol`, `li`, `dl`, `dt` y `dd`.

- [ ] Resuelta sin consultar

> [!success]- Mostrar respuesta
> `ul`: lista desordenada; `ol`: ordenada; `li`: entrada de ambas; `dl`: lista de descripción; `dt`: término; `dd`: descripción.

### D22 · Diferencia una lista ordenada, desordenada y de descripción.

- [ ] Resuelta sin consultar

> [!success]- Mostrar respuesta
> Ordenada: `ol` con `li` y numeración. Desordenada: `ul` con `li` y viñetas. Descripción: `dl` con términos `dt` y descripciones `dd`.

### D23 · ¿Para qué sirven `type` y `start` en una lista `<ol>`?

- [ ] Resuelta sin consultar

> [!success]- Mostrar respuesta
> `type` cambia el estilo de numeración; `start` cambia el primer número, que por defecto es 1.

### D24 · Explica la estructura de una lista de descripción con tres términos.

- [ ] Resuelta sin consultar

> [!success]- Mostrar respuesta
> Se abre `dl`; cada término se escribe en `dt`, seguido de su texto descriptivo en `dd`; se cierra `dl`.

### D25 · Describe el orden de las tareas en las dos primeras listas del ejemplo 3.

- [ ] Resuelta sin consultar

> [!success]- Mostrar respuesta
> Desordenada: Hacer la compra, Ordenar papeles, Contestar correos. Ordenada: Contestar correos, Hacer la compra, Ordenar papeles.

### D26 · Identifica cinco etiquetas de formato que se ven en el código capturado del ejemplo 2.

- [ ] Resuelta sin consultar

> [!success]- Mostrar respuesta
> Entre otras: `h1`, `p`, `strong`, `em`, `u`, `blockquote`, `hr`, `h2`, `sup`, `sub`. Explica qué muestra cada una.

---

## 14. Ejercicios prácticos

### P01 · Identifica todas las partes del elemento HTML

- [ ] Completado en WebStorm

Señala etiqueta de apertura, atributos, valores, contenido y cierre en este código:

```html
<a href="https://example.org" target="_blank">Ver página</a>
```

> [!success]- Mostrar solución propuesta
> Apertura: `<a href=... target=...>`; atributos `href` y `target`; valores `https://example.org` y `_blank`; contenido `Ver página`; cierre `</a>`.

### P02 · Crea un enlace a una página externa

- [ ] Completado en WebStorm

Escribe un enlace cuyo texto sea **Visitar ejemplo** y cuya dirección sea `https://example.org`.

> [!success]- Mostrar solución propuesta
> ```html
> <a href="https://example.org">Visitar ejemplo</a>
> ```

### P03 · Escribe un párrafo con los cuatro atributos básicos

- [ ] Completado en WebStorm

Crea un párrafo con `title`, `id`, `style` y `class`; su texto debe ser `Bienvenido`.

> [!success]- Mostrar solución propuesta
> ```html
> <p title="Mensaje" id="saludo" style="color: blue;" class="destacado">Bienvenido</p>
> ```

### P04 · Marca el idioma del documento

- [ ] Completado en WebStorm

Escribe la etiqueta raíz de una página en español y un párrafo en inglés.

> [!success]- Mostrar solución propuesta
> ```html
> <html lang="es">
>   <body>
>     <p lang="en">Hello!</p>
>   </body>
> </html>
> ```

### P05 · Diferencia id y class

- [ ] Completado en WebStorm

Construye dos párrafos con la misma clase CSS, pero con identificadores diferentes.

> [!success]- Mostrar solución propuesta
> ```html
> <p id="primero" class="aviso">Uno</p>
> <p id="segundo" class="aviso">Dos</p>
> ```

### P06 · Programa un botón con onclick

- [ ] Completado en WebStorm

Reproduce en WebStorm un botón **Haz clic aquí** que invoque `saludar()` y muestre un mensaje con `alert()`.

> [!success]- Mostrar solución propuesta
> ```html
> <!DOCTYPE html>
> <html lang="es">
> <head>
>   <meta charset="UTF-8">
>   <title>Eventos HTML</title>
> </head>
> <body>
>   <button onclick="saludar()">Haz clic aquí</button>
>   <script>
>     function saludar() {
>       alert('¡Hola! Has hecho clic en el botón.');
>     }
>   </script>
> </body>
> </html>
> ```


### P07 · Haz que un botón muestre un aviso cuando se haga doble clic.

- [ ] Completado en WebStorm

> [!success]- Solución orientativa
> El evento de doble clic es `ondblclick`.
>
> ```html
> <button ondblclick="alert('Doble clic detectado')">Doble clic</button>
> ```

### P08 · Crea un campo que muestre qué tecla se ha soltado.

- [ ] Completado en WebStorm

> [!success]- Solución orientativa
> `onkeyup` actúa cuando se suelta una tecla.
>
> ```html
> <input onkeyup="document.getElementById('resultado').textContent = event.key"
>        placeholder="Pulsa una tecla">
> <p id="resultado"></p>
> ```

### P09 · Crea un selector que anuncie un cambio de valor.

- [ ] Completado en WebStorm

> [!success]- Solución orientativa
> `onchange` se relaciona con cambios de valor.
>
> ```html
> <select onchange="document.getElementById('eleccion').textContent = this.value">
>   <option value="">Elige</option>
>   <option value="HTML">HTML</option>
>   <option value="XML">XML</option>
> </select>
> <p id="eleccion"></p>
> ```

### P10 · Utiliza onfocus y onblur para resaltar temporalmente un campo.

- [ ] Completado en WebStorm

> [!success]- Solución orientativa
> `onfocus` cuando recibe el foco, `onblur` cuando lo pierde.
>
> ```html
> <input onfocus="this.style.backgroundColor='lightyellow'"
>        onblur="this.style.backgroundColor='white'"
>        placeholder="Escribe aquí">
> ```

### P11 · Crea una estructura con div y span que permita diferenciar bloque y línea.

- [ ] Completado en WebStorm

> [!success]- Solución orientativa
> `div` agrupa el bloque y `span` resalta una parte del texto.
>
> ```html
> <div style="border: 1px solid black; padding: 8px;">
>   <p>Aprendo <span style="color: blue;">HTML5</span>.</p>
> </div>
> ```

### P12 · Escribe un documento HTML5 completo con raíz, cabecera, cuerpo y un botón con onclick.

- [ ] Completado en WebStorm

> [!success]- Solución orientativa
> `html` es la raíz, `head` la cabecera y `body` el contenido visible.
>
> ```html
> <!DOCTYPE html>
> <html lang="es">
> <head>
>   <meta charset="UTF-8">
>   <title>Unidad 2 - Tema 3</title>
> </head>
> <body>
>   <p>Mi primera página interactiva</p>
>   <button onclick="alert('¡Bien hecho!')">Saludar</button>
> </body>
> </html>
> ```


### P13 · Crea un documento con dos encabezados y un párrafo, separados por un salto de línea.

- [ ] Completado en WebStorm

> [!success]- Solución orientativa
> ```html
> <!DOCTYPE html>
> <html lang="es">
> <head><meta charset="UTF-8"><title>Formato</title></head>
> <body>
>   <h1>Mi página</h1>
>   <h2>Segundo encabezado</h2>
>   <p>Primera línea<br>Segunda línea</p>
> </body>
> </html>
> ```

### P14 · Escribe la fórmula E = mc² y CO₂ utilizando etiquetas HTML.

- [ ] Completado en WebStorm

> [!success]- Solución orientativa
> ```html
> <p>E = mc<sup>2</sup></p>
> <p>CO<sub>2</sub></p>
> ```

### P15 · Construye un texto con negrita, énfasis, subrayado, cita y separación.

- [ ] Completado en WebStorm

> [!success]- Solución orientativa
> ```html
> <p><b>Negrita</b>, <em>énfasis</em> y <u>subrayado</u>.</p>
> <blockquote>Una cita presentada como bloque.</blockquote>
> <hr>
> <!-- Comentario no visible -->
> ```

### P16 · Crea una lista ordenada y otra desordenada con tres elementos cada una.

- [ ] Completado en WebStorm

> [!success]- Solución orientativa
> ```html
> <ol>
>   <li>Primero</li>
>   <li>Segundo</li>
>   <li>Tercero</li>
> </ol>
> <ul>
>   <li>HTML</li>
>   <li>CSS</li>
>   <li>JavaScript</li>
> </ul>
> ```

### P17 · Construye un encabezado visible y explica por qué no es lo mismo que head.

- [ ] Completado en WebStorm

> [!success]- Solución orientativa
> ```html
> <!DOCTYPE html>
> <html lang="es">
> <head><meta charset="UTF-8"><title>Página</title></head>
> <body>
>   <header>
>     <h1>Título visible</h1>
>     <p>Descripción de la página</p>
>   </header>
> </body>
> </html>
> ```
> 
> `head` contiene metadatos; `header` pertenece al contenido del `body`. El temario también presenta un ejemplo con `hgroup` dentro de `header`.

### P18 · Crea una lista de descripción con dos conceptos y sus definiciones.

- [ ] Completado en WebStorm

> [!success]- Solución orientativa
> ```html
> <dl>
>     <dt>HTML5</dt>
>     <dd>Lenguaje de marcas para estructurar una página web.</dd>
>     <dt>CSS</dt>
>     <dd>Lenguaje de hojas de estilo para su presentación.</dd>
> </dl>
> ```

### P19 · Haz una lista ordenada que comience en el número 5.

- [ ] Completado en WebStorm

> [!success]- Solución orientativa
> ```html
> <ol start="5">
>     <li>Contestar correos</li>
>     <li>Hacer la compra</li>
>     <li>Ordenar papeles</li>
> </ol>
> ```
> El navegador mostrará 5, 6 y 7.

### P20 · Reproduce las tres listas del Ejemplo 3 del material de clase.

- [ ] Completado en WebStorm

> [!success]- Solución orientativa
> ```html
> <h2>Tareas pendientes</h2>
> <ul><li>Hacer la compra</li><li>Ordenar papeles</li><li>Contestar correos</li></ul>
> <h2>Prioridades</h2>
> <ol><li>Contestar correos</li><li>Hacer la compra</li><li>Ordenar papeles</li></ol>
> <h2>Detalles</h2>
> <dl>
>   <dt>Contestar correos</dt><dd>Importante el correo pendiente al tutor</dd>
>   <dt>Hacer la compra</dt><dd>No queda leche, huevos y pan</dd>
>   <dt>Ordenar papeles</dt><dd>Los apuntes de Lenguaje de marcas</dd>
> </dl>
> ```
> Se trata de una reconstrucción del resultado visible del profesor.

### P21 · Completa correctamente el código de una lista de descripción.

- [ ] Completado en WebStorm

> [!success]- Solución orientativa
> Código incompleto: `<dl><dt>HTML</dt>_____ Lenguaje de marcas _____</dl>`
>
> Sustituye los huecos por `<dd>` y `</dd>`:
>
> ```html
> <dl>
>   <dt>HTML</dt>
>   <dd>Lenguaje de marcas</dd>
> </dl>
> ```

### P22 · Reproduce el ejemplo 2 de formato de texto con fórmulas y comentario.

- [ ] Completado en WebStorm

> [!success]- Solución orientativa
> Utiliza el **código íntegro del apartado 8.3** y comprueba en el navegador que funcionan `strong`, `em`, `u`, `blockquote`, `hr`, `h2`, `sup`, `sub`, y que el comentario no se muestra. Compara el resultado con la figura de clase.

---

## 15. Seguimiento

**Total de este archivo: 162 actividades** (78 tipo test + 36 verdadero/falso + 26 de desarrollo + 22 ejercicios prácticos).

| Tipo | Total | Aciertos | Errores | Pendientes de repetir |
|---|---:|---:|---:|---:|
| Tipo test | 78 |  |  |  |
| Verdadero/falso | 36 |  |  |  |
| Desarrollo | 26 |  |  |  |
| Prácticos | 22 |  |  |  |
| **Total** | **162** |  |  |  |

### Lista de repaso final

- [ ] Puedo distinguir una **etiqueta**, un **atributo** y un **elemento**.
- [ ] Identifico `href`, `target` y `_blank` en un enlace.
- [ ] Recuerdo la diferencia entre **HTML** y **XML** según los apuntes.
- [ ] Sé enumerar **los cuatro grupos** de atributos comunes.
- [ ] Distingo `title`, `id`, `style` y `class`.
- [ ] Sé utilizar `lang="es"`.
- [ ] Explico qué son **evento** y **foco**.
- [ ] Comprendo qué hace `onclick="saludar()"`.
- [ ] Reconozco los siete **eventos del ratón** de la tabla del profesor.
- [ ] Identifico `onload`, `onunload`, `onresize` y los eventos de teclado.
- [ ] Distingo `onfocus` y `onblur`, así como `accesskey` y `tabindex`.
- [ ] Sé diferenciar elementos en línea y en bloque, y usar `span` y `div`.
- [ ] Conozco las funciones de `html`, `head` y `body`.
- [ ] Identifico los elementos de formato: `p`, encabezados, `br`, `b`, `em`, `u`, `sup`, `sub`, `strong`, `blockquote` y `hr`.
- [ ] Distingo `sup` de `sub` y puedo reproducir las fórmulas del ejemplo.
- [ ] Distingo `head`, `header` y `hgroup` según el material.
- [ ] Conozco las tres clases de listas y los elementos `ul`, `ol`, `li`, `dl`, `dt` y `dd`.
- [ ] Sé utilizar `type` y `start` en una lista ordenada.
- [ ] Sé programar una lista ordenada, una desordenada y una de descripción en WebStorm.
- [ ] Puedo reproducir los ejemplos 2 y 3 del material de clase.

> [!tip] Siguiente paso
> Ampliación basada en las **cuatro capturas adicionales** del 23-11-2026: la tabla B.3 completa, los atributos `type` y `start`, el Ejemplo 3 de listas y el código fuente visible del Ejemplo 2. El Ejemplo 3 se reconstruye a partir del resultado mostrado por el profesor; las soluciones prácticas son orientativas, no plantillas oficiales.
