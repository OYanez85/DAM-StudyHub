---
tags:
  - examen
  - unidad-02
  - tema-03-1
  - html5
  - etiquetas
  - enlaces
  - imagenes
  - tablas
  - listas
  - material-profesor
estado: pendiente
tipo: apuntes-y-preguntas
fuente: Capturas aportadas el 23-11-2026 (material de clase y ejemplos de consulta, más preguntas de examen señaladas por el profesor)
---

# Unidad 02 · Tema 03.1 — Etiquetas HTML5, enlaces, imágenes, tablas y listas

> [!info] Alcance
> **Archivo independiente y actualizado** para complementar el Tema 03. **Incluye dos preguntas anunciadas para el examen por el profesor según lo indicado por el alumno.** Recoge las capturas de **B.1 Estructura básica**, **B.4 Tablas** y los ejemplos sobre las etiquetas `a`, `img`, `map`, `area`, `ul`, `ol` y `li`. Los ejemplos de consulta no son necesariamente ejercicios oficiales del profesor. Las preguntas son **orientativas para preparar el examen**, no preguntas oficiales.

**Navegación:** [[Inicio]] · [[Unidad 02 - Tema 02 - Estructura de un documento HTML5]] · [[Unidad 02 - Tema 03 - Identificacion de etiquetas y atributos de HTML5]]

## Índice

- [[#1. B.1 Estructura básica de un documento HTML|1. Estructura HTML]]
- [[#2. B.4 Elementos de tablas|2. Tablas]]
- [[#2.1. Ejemplo de tabla cabecera y dos filas de datos|2.1. Ejemplo de tabla]]
- [[#2.2. La etiqueta th y sus atributos scope y abbr|2.2. scope y abbr]]
- [[#2.3. La diferencia entre scope colspan rowspan y headers|2.3. colspan, rowspan y headers]]
- [[#2.4. Preguntas de examen anunciadas por el profesor|2.4. Preguntas anunciadas en clase]]
- [[#3. Hipervínculos con a|3. Enlaces con a]]
- [[#4. Imágenes con img|4. Imágenes]]
- [[#5. Imágenes que funcionan como enlaces|5. Imagen enlazada]]
- [[#6. Mapas de imagen con map y area|6. Mapas de imagen]]
- [[#7. Listas desordenadas con ul y li|7. Listas ul]]
- [[#8. Listas ordenadas con ol y li|8. Listas ol]]
- [[#8.1. Numeración avanzada type start y reversed|8.1. Numeración avanzada]]
- [[#9. Comparativa de listas y repaso|9. Comparativa]]
- [[#10. Práctica integradora para WebStorm|10. Práctica]]
- [[#11. Banco de preguntas tipo test|11. Preguntas test]]
- [[#12. Verdadero o falso|12. Verdadero o falso]]
- [[#13. Preguntas de desarrollo|13. Desarrollo]]
- [[#14. Ejercicios prácticos propuestos|14. Ejercicios]]
- [[#15. Seguimiento del estudio|15. Seguimiento]]

---

## 1. B.1 Estructura básica de un documento HTML

El material de clase identifica tres elementos básicos del documento:

| Elemento | Descripción |
|---|---|
| `html` | Elemento raíz que delimita el documento HTML. La declaración `<!DOCTYPE html>` se escribe antes del elemento raíz. |
| `head` | Cabecera con metadatos, referencias a recursos y el título de la pestaña del navegador. Su contenido no se muestra como cuerpo de la página. |
| `body` | Cuerpo con los elementos que el navegador presenta como contenido de la página. |

**Ejemplo 1 — estructura básica:**

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Mi documento HTML5</title>
</head>
<body>
    <h1>Hola, mundo</h1>
    <p>Contenido visible.</p>
</body>
</html>
```

> [!tip] Para memorizar
> **`head` no es lo mismo que `header`.** `head` contiene metadatos; `header` es un encabezado visible dentro del cuerpo del documento. El texto de `title` suele aparecer en la pestaña del navegador.

## 2. B.4 Elementos de tablas

La tabla del profesor presenta los siguientes elementos:

| Elemento | Función |
|---|---|
| `table` | Delimita el contenido de la tabla. |
| `tr` | Define una fila de la tabla. |
| `td` | Define una celda de datos dentro de una fila. |
| `th` | Define una celda de encabezado. |
| `thead` | Agrupa las filas de cabecera de la tabla. |
| `tbody` | Agrupa las filas del cuerpo de la tabla. |
| `tfoot` | Agrupa las filas del pie de la tabla. |
| `colgroup` | Permite agrupar columnas. |

**Jerarquía habitual:** `table` → `thead` / `tbody` / `tfoot` → `tr` → `th` o `td`.

```html
<table>
    <thead>
        <tr>
            <th>Asignatura</th>
            <th>Nota</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Lenguajes de Marcas</td>
            <td>8</td>
        </tr>
        <tr>
            <td>Programación</td>
            <td>9</td>
        </tr>
    </tbody>
    <tfoot>
        <tr>
            <th>Promedio</th>
            <td>8,5</td>
        </tr>
    </tfoot>
</table>
```

**Diferencia crucial:** `tr` = fila; `th` = cabecera de una celda; `td` = celda normal.


### 2.1. Ejemplo de tabla: cabecera y dos filas de datos

Las capturas muestran una tabla con **tres columnas**: una fila de cabecera (`th`) y dos filas de datos (`td`). `table` agrupa el conjunto; cada `tr` representa **una fila**.

```html
<table>
    <!-- Fila de la cabecera -->
    <tr>
        <th>Título columna 1</th>
        <th>Título columna 2</th>
        <th>Título columna 3</th>
    </tr>

    <!-- Primera fila -->
    <tr>
        <td>Celda 1x1</td>
        <td>Celda 2x1</td>
        <td>Celda 3x1</td>
    </tr>

    <!-- Segunda fila -->
    <tr>
        <td>Celda 1x2</td>
        <td>Celda 2x2</td>
        <td>Celda 3x2</td>
    </tr>
</table>
```

**Cómo se interpreta el ejemplo:**

| Elemento | Para qué sirve en este ejemplo |
|---|---|
| `table` | Contiene las tres filas de la tabla. |
| `tr` | Crea una nueva fila. Hay tres filas: cabecera y dos de datos. |
| `th` | Crea celdas de encabezado. La primera fila tiene tres. |
| `td` | Crea celdas de datos. Cada una de las otras dos filas tiene tres. |
| `<!-- ... -->` | Es un comentario de código; no se representa como contenido visible. |

> [!tip] Pregunta muy probable
> **¿Qué diferencia hay entre `tr`, `th` y `td`?** `tr` define una fila, `th` una celda de encabezado y `td` una celda de datos.

### 2.2. La etiqueta `th` y sus atributos `scope` y `abbr`

`th` sirve para definir **celdas de encabezado**. Los materiales nuevos explican dos atributos:

| Atributo | Descripción en los apuntes |
|---|---|
| `scope` | Indica a qué celdas se aplica el encabezado. |
| `abbr` | Ofrece una abreviatura o información alternativa breve para el encabezado. |

**Valores de `scope` del material:**

| Valor | Interpretación para estudiar |
|---|---|
| `row` | Encabezado de una fila. |
| `col` | Encabezado de una columna. |
| `rowgroup` | Encabezado que se aplica a un **grupo de filas**. |
| `colgroup` | Encabezado que se aplica a un **grupo de columnas**. |
| `auto` | El navegador determina automáticamente la asociación. Es el valor predeterminado. |

> [!note] Precisión técnica
> En la tabla de la captura, `rowgroup` y `colgroup` se describen de manera simplificada. Para interpretar HTML semántico, recuerda que hacen referencia a **grupos de filas** y **grupos de columnas**, no solo a las celdas restantes de una única fila o columna. En el ejemplo de grupos siguiente se usa `tbody` para delimitar cada grupo de filas.

**Ejemplo de cabeceras de columna, con `scope` y `abbr`:**

```html
<table>
    <tr>
        <th scope="col">Animal</th>
        <th scope="col" abbr="Característica">Característica principal</th>
        <th scope="col" abbr="Probabilidad">Probabilidad de dominar el mundo</th>
    </tr>
    <tr>
        <th scope="row">Siamés</th>
        <td>Elegante</td>
        <td>Alta</td>
    </tr>
    <tr>
        <th scope="row">Persa</th>
        <td>Le gusta ser adorado</td>
        <td>Alta</td>
    </tr>
</table>
```

**Ejemplo adaptado del esquema «Gatos / Perros» de la captura** para mostrar un encabezado de grupo de filas de forma completa:

```html
<table>
    <thead>
        <tr>
            <th scope="col">Animal</th>
            <th scope="col">Característica principal</th>
            <th scope="col">Probabilidad</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th scope="rowgroup" rowspan="2">Gatos</th>
            <td>Elegantes</td>
            <td>Alta</td>
        </tr>
        <tr>
            <td>Les gusta ser adorados</td>
            <td>Alta</td>
        </tr>
    </tbody>
    <tbody>
        <tr>
            <th scope="rowgroup" rowspan="2">Perros</th>
            <td>Sociables</td>
            <td>Media</td>
        </tr>
        <tr>
            <td>Leales</td>
            <td>Media</td>
        </tr>
    </tbody>
</table>
```

Aquí `rowspan="2"` hace que la celda de encabezado ocupe dos filas, mientras que `scope="rowgroup"` indica que **encabeza el grupo**. En la captura el ejemplo original aparece como un fragmento con puntos suspensivos; este código es una **adaptación completa para practicar**, no una transcripción literal.

> [!warning] No confundir
> - `scope="row"`: encabezado de **fila**.
> - `scope="col"`: encabezado de **columna**.
> - `scope="rowgroup"`: encabezado de **grupo de filas**.
> - `scope="colgroup"`: encabezado de **grupo de columnas**.
> - `abbr`: **abreviatura** descriptiva de una cabecera, no sustituye su texto visible.


### 2.3. La diferencia entre `scope`, `colspan`, `rowspan` y `headers`

Las nuevas capturas del profesor continúan el ejemplo de **Gatos y Perros**: al asignar `scope="rowgroup"` a un encabezado, se indica **qué grupo de filas identifica**. Se añade semántica y accesibilidad, **no un efecto visual por sí mismo**.

> [!important] Concepto de examen — No confundir
> - `scope`: **relaciona semánticamente** una cabecera `th` con filas, columnas o sus grupos; por sí solo **no combina celdas**.
> - `rowspan`: hace que una celda ocupe **varias filas**. Puede utilizarse tanto en `td` como en `th`.
> - `colspan`: hace que una celda ocupe **varias columnas**. Puede utilizarse tanto en `td` como en `th`.
> - `headers`: indica uno o varios **identificadores `id` de celdas de cabecera `th`** relacionadas con una celda (separados por espacios si hay más de uno).

| Atributo | Qué significa | Ejemplo |
|---|---|---|
| `colspan` | Número de **columnas** que abarca una celda. | `<th colspan="3">Horario</th>` |
| `rowspan` | Número de **filas** que abarca una celda. | `<td rowspan="2">Lunes</td>` |
| `headers` | ID o IDs de los encabezados `th` asociados a la celda. | `<td headers="h-nombre">Ana</td>` |
| `scope` | Ámbito semántico del encabezado `th`. | `<th scope="col">Nombre</th>` |

**Ejemplo completo de combinación de celdas:**

```html
<table>
    <tr>
        <th colspan="3">Horario de clases</th>
    </tr>
    <tr>
        <th>Día</th>
        <th>Asignatura</th>
        <th>Aula</th>
    </tr>
    <tr>
        <td rowspan="2">Lunes</td>
        <td>Lenguajes de Marcas</td>
        <td>1</td>
    </tr>
    <tr>
        <td>Programación</td>
        <td>2</td>
    </tr>
</table>
```

**Cómo leerlo:**

- `colspan="3"` une tres columnas en una cabecera titulada *Horario de clases*.
- `rowspan="2"` hace que la celda *Lunes* abarque las dos filas de asignaturas.
- `scope="rowgroup"` en el ejemplo del apartado 2.2 comunica una relación **semántica** con su grupo de filas; el **espacio combinado** procede de `rowspan`, no de `scope`.

**Ejemplo de `headers` vinculado al identificador de una cabecera:**

```html
<table>
    <tr>
        <th id="h-nombre" scope="col">Nombre</th>
        <th id="h-nota" scope="col">Nota</th>
    </tr>
    <tr>
        <td headers="h-nombre">Ana</td>
        <td headers="h-nota">9</td>
    </tr>
</table>
```

> [!note] Precisión técnica
> `headers` no escribe un título visible ni sustituye a `th`: **asocia celdas con cabeceras existentes**. `scope` y `headers` son útiles para expresar las relaciones de la tabla, especialmente en tecnologías de asistencia.

### 2.4. Preguntas de examen anunciadas por el profesor

> [!warning] Prioridad máxima — Preguntas señaladas en clase
> Según lo que has indicado, **el profesor ha anunciado expresamente estos dos enunciados para el examen**. Se distinguen de las preguntas de práctica elaboradas para estudiar.

**PREGUNTA DEL PROFESOR 1. ¿Cuál es la etiqueta para definir una tabla?**

> [!success]- Mostrar respuesta
> La tabla se define con **`<table>`** y se cierra con **`</table>`**.

**PREGUNTA DEL PROFESOR 2. ¿Cómo queda definida una `row` (fila) o una celda dentro de una tabla?**

> [!success]- Mostrar respuesta
> Una **fila** se define con **`<tr> ... </tr>`** (*table row*). Una **celda de datos** se define con **`<td> ... </td>`** y una **celda de encabezado** con **`<th> ... </th>`**. Las celdas van dentro de una fila `tr`.

**Ejemplo mínimo para responder a ambas preguntas:**

```html
<table>
    <tr>
        <th>Asignatura</th>
        <th>Nota</th>
    </tr>
    <tr>
        <td>Lenguajes de Marcas</td>
        <td>9</td>
    </tr>
</table>
```

**Regla de memorización:** `table` = tabla · `tr` = fila · `td` = dato · `th` = encabezado.


## 3. Hipervínculos con `a`

El elemento `a` (de *anchor*, ancla) permite crear enlaces a páginas web, archivos, partes del mismo documento y otros recursos.

**Enlace externo:**

```html
<a href="https://ejemplo.com">Visitar ejemplo.com</a>
```

**Enlace a una sección del mismo documento:**

```html
<a href="#contacto">Ir a contacto</a>

<!-- Más abajo, en el mismo documento -->
<section id="contacto">
    <h2>Contacto</h2>
    <p>Datos de contacto.</p>
</section>
```

`href="#contacto"` busca en **esa página** el elemento que tenga el atributo `id="contacto"`.

| Atributo o fragmento | Significado |
|---|---|
| `href` | Destino del enlace. |
| `#contacto` | Referencia a un identificador dentro del documento. |
| `id="contacto"` | Identificador único del elemento de destino. |
| `target="_blank"` | Abre el destino en un nuevo contexto de navegación, normalmente una pestaña. |

> [!warning] Error habitual
> Un enlace con `href="#contacto"` no funcionará como se espera si el elemento de destino no tiene `id="contacto"`. La coincidencia entre ambos textos debe ser exacta.

## 4. Imágenes con `img`

La etiqueta `img` incorpora una imagen al documento. Es un **elemento vacío**, sin etiqueta de cierre.

```html
<img src="foto.jpg" alt="Descripción de la fotografía">
```

| Atributo | Utilidad |
|---|---|
| `src` | Ruta local o URL de la imagen. |
| `alt` | Texto alternativo que describe la imagen o su función, según el contexto. |
| `width` | Anchura de presentación. |
| `height` | Altura de presentación. |

- Si `foto.jpg` está en la misma carpeta que el HTML, basta `src="foto.jpg"`.
- Si está en una subcarpeta `imagenes`, se escribe `src="imagenes/foto.jpg"`.
- En imágenes decorativas sin información, se puede usar `alt=""`.
- En HTML5 es válida la sintaxis `<img ...>`; la barra final de `<img ... />` es opcional.

> [!tip] Accesibilidad
> El atributo `alt` no sustituye al texto visible de la página: ofrece una alternativa textual para lectores de pantalla o cuando la imagen no puede cargarse.

## 5. Imágenes que funcionan como enlaces

Para convertir una imagen en un enlace, se coloca `img` **dentro de** `a`.

```html
<a href="https://ejemplo.com">
    <img src="foto.jpg" alt="Ir al sitio de ejemplo">
</a>
```

Al pulsar la imagen, el navegador accede al destino de `href`.

**Para el examen:** `a` establece el enlace; `img` muestra la imagen; `href` determina el destino; `src` indica qué imagen cargar.

## 6. Mapas de imagen con `map` y `area`

Un mapa de imagen permite que **distintas zonas de una misma imagen** conduzcan a destinos diferentes.

| Elemento o atributo | Función |
|---|---|
| `map` | Declara el mapa con zonas seleccionables. |
| `area` | Define una zona de enlace dentro del mapa. |
| `usemap="#mapa-escritorio"` | Vincula la imagen con el mapa. |
| `name="mapa-escritorio"` | Asigna el nombre del mapa. |
| `shape="rect"` | Zona rectangular. |
| `shape="circle"` | Zona circular. |
| `shape="poly"` | Zona poligonal. |
| `coords` | Coordenadas de cada zona en la imagen. |

El siguiente ejemplo adapta las formas y coordenadas vistas en la captura. Para probarlo necesitarás una imagen real llamada `escritorio.jpg` y páginas de destino existentes:

```html
<img src="escritorio.jpg"
     alt="Objetos de trabajo"
     usemap="#mapa-escritorio">

<map name="mapa-escritorio">
    <area shape="rect" coords="34,44,270,350"
          href="portatil.html" alt="Portátil">

    <area shape="circle" coords="337,300,44"
          href="cafe.html" alt="Taza de café">

    <area shape="poly" coords="140,121,181,116,204,160,152,185"
          href="movil.html" alt="Móvil">
</map>
```

**Coordenadas:**

- `rect`: `x1,y1,x2,y2` (esquinas opuestas).
- `circle`: `x,y,radio` (centro y radio).
- `poly`: secuencia de pares `x,y` (vértices).

> [!note] Comprobación de la práctica
> Las coordenadas deben adaptarse a las dimensiones reales de tu imagen. El código puede ser válido y, aun así, las áreas estar mal situadas si se utiliza una fotografía diferente.

## 7. Listas desordenadas con `ul` y `li`

Se usa **`ul` como contenedor** y **`li` para cada elemento**. Normalmente se muestran viñetas.

```html
<ul>
    <li>Primer elemento</li>
    <li>Segundo elemento</li>
    <li>Tercer elemento</li>
</ul>
```

### Cambiar el tipo de viñeta con CSS

En los ejemplos consultados aparecen estos valores de `list-style-type`:

| Valor CSS | Resultado habitual |
|---|---|
| `disc` | Punto negro relleno (por defecto en el primer nivel, según el navegador). |
| `circle` | Círculo sin relleno. |
| `square` | Cuadrado relleno. |
| `none` | Sin marcador visible. |

```html
<ul style="list-style-type: square;">
    <li>HTML5</li>
    <li>CSS3</li>
</ul>
```

> [!important] Actualización técnica
> En HTML antiguo se usaba `type` en `ul` para modificar las viñetas. En HTML5 se recomienda hacerlo mediante CSS: `list-style-type`.

### Sublistas anidadas

Una nueva lista `ul` se coloca **dentro de un `li` existente**:

```html
<ul>
    <li>Frutas
        <ul>
            <li>Manzana</li>
            <li>Plátano</li>
        </ul>
    </li>
    <li>Verduras</li>
</ul>
```

No se debe colocar una lista anidada como hija directa de `ul` sin estar dentro de un `li`.

## 8. Listas ordenadas con `ol` y `li`

Las listas **ordenadas** usan `ol` como contenedor y `li` para cada elemento. Normalmente se numeran a partir de 1.

```html
<ol>
    <li>Contestar correos</li>
    <li>Hacer la compra</li>
    <li>Ordenar papeles</li>
</ol>
```

### Atributos principales

| Atributo | Efecto | Ejemplo |
|---|---|---|
| `type="1"` | Números (1, 2, 3). | `<ol type="1">` |
| `type="A"` | Letras mayúsculas (A, B, C). | `<ol type="A">` |
| `type="a"` | Letras minúsculas (a, b, c). | `<ol type="a">` |
| `type="I"` | Romanos en mayúsculas. | `<ol type="I">` |
| `type="i"` | Romanos en minúsculas. | `<ol type="i">` |
| `start="4"` | Empieza por el cuarto ordinal. | `<ol start="4">` |

```html
<ol type="A" start="3">
    <li>Repasar HTML</li>
    <li>Practicar CSS</li>
</ol>
```

**Resultado esperado:** C. Repasar HTML; D. Practicar CSS.


### 8.1. Numeración avanzada: `type`, `start` y `reversed`

Las nuevas capturas amplían la lista de atributos propios de `ol`:

| Atributo | Valores o efecto | Ejemplo |
|---|---|---|
| `type="1"` | Numeración decimal: 1, 2, 3... (predeterminado). | `<ol type="1">` |
| `type="A"` | Letras mayúsculas: A, B, C... | `<ol type="A">` |
| `type="a"` | Letras minúsculas: a, b, c... | `<ol type="a">` |
| `type="I"` | Números romanos en mayúsculas: I, II, III... | `<ol type="I">` |
| `type="i"` | Números romanos en minúsculas: i, ii, iii... | `<ol type="i">` |
| `start="5"` | Cambia el ordinal de inicio a 5. | `<ol start="5">` |
| `reversed` | Invierte la dirección de la numeración (cuenta atrás). | `<ol reversed>` |

**Lista ordenada básica:**

```html
<ol>
    <li>Primer paso</li>
    <li>Segundo paso</li>
    <li>Tercer paso</li>
</ol>
```

**Ejemplo de los apuntes: atributos combinados.** `type="I"` y `start="3"` producen los marcadores **III, IV, V**:

```html
<ol type="I" start="3">
    <li>Capítulo tres</li>
    <li>Capítulo cuatro</li>
    <li>Capítulo cinco</li>
</ol>
```

**Lista descendente:**

```html
<ol reversed>
    <li>Tercer puesto</li>
    <li>Segundo puesto</li>
    <li>Primer puesto</li>
</ol>
```

En este caso se verá **3, 2, 1** si hay tres elementos. `reversed` es un **atributo booleano**, por lo que puede escribirse sin `="true"`.

**Combinar `start` y `reversed`:**

```html
<ol start="7" reversed>
    <li>Puesto siete</li>
    <li>Puesto seis</li>
    <li>Puesto cinco</li>
</ol>
```

Resultado: **7, 6, 5**.

> [!important] Para el examen
> En listas `ol`, `type` define el **tipo de marcador**, `start` el **valor inicial** y `reversed` el **sentido descendente**. `start` es un número incluso cuando los marcadores se muestran con letras o números romanos.

### Diferencia con las listas de descripción

En el material anterior aparecen `dl`, `dt` y `dd` para relaciones **término–descripción**, no para listas con números o viñetas:

```html
<dl>
    <dt>HTML</dt>
    <dd>Lenguaje de marcas.</dd>
</dl>
```

## 9. Comparativa de listas y repaso

| Tipo | Contenedor | Elemento hijo | Apariencia habitual |
|---|---|---|---|
| Desordenada | `ul` | `li` | Viñetas. |
| Ordenada | `ol` | `li` | Números o letras. |
| De descripción | `dl` | `dt` y `dd` | Términos y descripciones. |

**Reglas para memorizar:**

1. Un `li` se utiliza dentro de `ul` u `ol`.
2. `ul` no implica orden o prioridad; `ol` sí expresa una secuencia.
3. El formato de la viñeta de `ul` se cambia con `list-style-type`.
4. `start` sirve para cambiar la numeración inicial de `ol`.
5. `reversed` invierte el orden de numeración de `ol`.
6. Las sublistas deben anidarse dentro de un `li`.
7. `a` crea hipervínculos; `img` muestra imágenes; `map` y `area` crean zonas enlazables.
8. En tablas, `scope` relaciona encabezados con filas o columnas; `abbr` abrevia encabezados.

## 10. Práctica integradora para WebStorm

Crea un archivo `index.html` en un proyecto nuevo de WebStorm y pega este documento. No requiere JavaScript ni instalar paquetes:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Ejercicio de etiquetas y listas</title>
</head>
<body>
    <h1>Práctica HTML5</h1>

    <a href="#listas">Ir a las listas</a>

    <h2>Tabla de asignaturas</h2>
    <table>
        <thead>
            <tr><th>Asignatura</th><th>Estado</th></tr>
        </thead>
        <tbody>
            <tr><td>Lenguajes de Marcas</td><td>En curso</td></tr>
            <tr><td>Programación</td><td>En curso</td></tr>
        </tbody>
    </table>

    <h2 id="listas">Listas</h2>
    <h3>Temario</h3>
    <ul>
        <li>HTML
            <ul>
                <li>Etiquetas</li>
                <li>Atributos</li>
            </ul>
        </li>
        <li>CSS</li>
    </ul>

    <h3>Prioridades</h3>
    <ol type="A" start="2">
        <li>Estudiar las tablas</li>
        <li>Practicar los enlaces</li>
    </ol>

    <p><a href="https://ejemplo.com">Enlace externo</a></p>
</body>
</html>
```

> [!success]- Qué debería suceder
> La página muestra una tabla, una lista con sublista y una lista ordenada que empieza por **B**. El enlace «Ir a las listas» salta a la sección cuyo `id` es `listas`.

---

## 11. Banco de preguntas tipo test

> [!note] Cómo utilizarlo
> Marca **Revisada** cuando hayas contestado. Despliega **Mostrar respuesta** para comprobar la solución.

### T01 · ¿Qué elemento contiene la información visible de un documento HTML?

- [ ] Revisada

- **A)** `head`
- **B)** `body`
- **C)** `meta`
- **D)** `title`

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) `body`**. `body` agrupa el contenido mostrado de la página.

### T02 · ¿Qué declaración se coloca al principio de un documento HTML5?

- [ ] Revisada

- **A)** `<html>`
- **B)** `<head>`
- **C)** `<!DOCTYPE html>`
- **D)** `<body>`

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) `<!DOCTYPE html>`**. `<!DOCTYPE html>` indica el tipo de documento.

### T03 · ¿Qué elemento contiene los metadatos y referencias a recursos?

- [ ] Revisada

- **A)** `head`
- **B)** `header`
- **C)** `p`
- **D)** `table`

> [!success]- Mostrar respuesta
> **Respuesta correcta: A) `head`**. `head` contiene metadatos; `header` es un encabezado del contenido.

### T04 · ¿Qué etiqueta delimita una tabla?

- [ ] Revisada

- **A)** `tr`
- **B)** `table`
- **C)** `td`
- **D)** `colgroup`

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) `table`**. El elemento `table` contiene la tabla.

### T05 · ¿Cuál es la etiqueta de una fila de tabla?

- [ ] Revisada

- **A)** `tr`
- **B)** `th`
- **C)** `td`
- **D)** `tfoot`

> [!success]- Mostrar respuesta
> **Respuesta correcta: A) `tr`**. `tr` viene de *table row*.

### T06 · ¿Qué elemento crea una celda normal?

- [ ] Revisada

- **A)** `th`
- **B)** `thead`
- **C)** `td`
- **D)** `tr`

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) `td`**. `td` define una celda de datos.

### T07 · ¿Qué elemento define una celda de encabezado?

- [ ] Revisada

- **A)** `tbody`
- **B)** `th`
- **C)** `colgroup`
- **D)** `td`

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) `th`**. `th` se utiliza para celdas de encabezado.

### T08 · ¿Qué elemento agrupa el cuerpo de filas de una tabla?

- [ ] Revisada

- **A)** `tfoot`
- **B)** `thead`
- **C)** `tbody`
- **D)** `body`

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) `tbody`**. `tbody` agrupa las filas de datos de la tabla.

### T09 · ¿Para qué se utiliza `colgroup`?

- [ ] Revisada

- **A)** Agrupar columnas
- **B)** Crear un enlace
- **C)** Definir la fila pie
- **D)** Crear un párrafo

> [!success]- Mostrar respuesta
> **Respuesta correcta: A) Agrupar columnas**. `colgroup` sirve para agrupar columnas.

### T10 · ¿Qué etiqueta se utiliza para crear hipervínculos?

- [ ] Revisada

- **A)** `link`
- **B)** `img`
- **C)** `a`
- **D)** `map`

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) `a`**. `a` permite enlazar a un destino.

### T11 · ¿Qué atributo define el destino de un enlace?

- [ ] Revisada

- **A)** `src`
- **B)** `href`
- **C)** `alt`
- **D)** `name`

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) `href`**. `href` contiene el destino del enlace.

### T12 · ¿Qué debe existir para que `href="#contacto"` salte a la sección correcta?

- [ ] Revisada

- **A)** `name="web"`
- **B)** `class="contacto"`
- **C)** `id="contacto"`
- **D)** `src="contacto"`

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) `id="contacto"`**. Los enlaces con `#` buscan el identificador correspondiente.

### T13 · ¿Qué atributo indica el archivo que muestra una imagen?

- [ ] Revisada

- **A)** `src`
- **B)** `href`
- **C)** `target`
- **D)** `start`

> [!success]- Mostrar respuesta
> **Respuesta correcta: A) `src`**. `src` contiene la ruta o URL de la imagen.

### T14 · ¿Qué atributo aporta una alternativa textual a una imagen?

- [ ] Revisada

- **A)** `id`
- **B)** `width`
- **C)** `alt`
- **D)** `coords`

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) `alt`**. `alt` permite ofrecer una alternativa a la información o función de la imagen.

### T15 · ¿Cómo se construye una imagen que funciona como enlace?

- [ ] Revisada

- **A)** `a` dentro de `img`
- **B)** `img` dentro de `a`
- **C)** `ol` dentro de `img`
- **D)** `map` dentro de `head`

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) `img` dentro de `a`**. La imagen debe estar contenida dentro del enlace `a`.

### T16 · ¿Qué atributo vincula una imagen con un mapa?

- [ ] Revisada

- **A)** `usemap`
- **B)** `srcmap`
- **C)** `href`
- **D)** `tabindex`

> [!success]- Mostrar respuesta
> **Respuesta correcta: A) `usemap`**. `usemap` apunta al nombre de un elemento `map`.

### T17 · ¿Qué elemento define una zona dentro de un mapa de imagen?

- [ ] Revisada

- **A)** `picture`
- **B)** `section`
- **C)** `area`
- **D)** `tr`

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) `area`**. Cada `area` define una zona de interacción.

### T18 · ¿Qué valor de `shape` define una zona circular?

- [ ] Revisada

- **A)** `rect`
- **B)** `circle`
- **C)** `poly`
- **D)** `square`

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) `circle`**. `circle` indica la forma circular.

### T19 · ¿Qué contenedor crea una lista de viñetas?

- [ ] Revisada

- **A)** `ol`
- **B)** `dl`
- **C)** `ul`
- **D)** `li`

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) `ul`**. `ul` es una lista sin orden.

### T20 · ¿Qué elemento representa cada ítem de `ul` u `ol`?

- [ ] Revisada

- **A)** `li`
- **B)** `dt`
- **C)** `dd`
- **D)** `tr`

> [!success]- Mostrar respuesta
> **Respuesta correcta: A) `li`**. `li` representa un elemento de lista.

### T21 · ¿Qué propiedad CSS permite cambiar las viñetas?

- [ ] Revisada

- **A)** `font-size`
- **B)** `list-style-type`
- **C)** `text-align`
- **D)** `border-style`

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) `list-style-type`**. `list-style-type` controla el marcador de la lista.

### T22 · ¿Cómo se anida correctamente una sublista?

- [ ] Revisada

- **A)** `ul` como hermano de `li`
- **B)** `ul` dentro de un `li`
- **C)** `ol` dentro de `head`
- **D)** `li` dentro de `img`

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) `ul` dentro de un `li`**. La sublista debe ir dentro del ítem principal.

### T23 · ¿Qué contenedor se utiliza para una lista numerada?

- [ ] Revisada

- **A)** `ul`
- **B)** `map`
- **C)** `ol`
- **D)** `table`

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) `ol`**. `ol` representa una lista ordenada.

### T24 · ¿Qué muestra `<ol type="A" start="3">` como primer marcador?

- [ ] Revisada

- **A)** A
- **B)** B
- **C)** C
- **D)** 3

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) C**. `type="A"` indica letras mayúsculas y `start="3"` empieza por C.

---

### Nuevas preguntas del apartado de numeración y tablas

### T25 · ¿Qué contenedor HTML crea una lista numerada?

- [ ] Revisada

- **A)** `ul`
- **B)** `ol`
- **C)** `li`
- **D)** `dl`

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) `ol`**. `ol` representa una lista ordenada y cada entrada se escribe mediante `li`.

### T26 · ¿Qué valor de `type` produce letras minúsculas?

- [ ] Revisada

- **A)** `"1"`
- **B)** `"A"`
- **C)** `"a"`
- **D)** `"I"`

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) `"a"`**. `type="a"` representa la secuencia a, b, c...

### T27 · ¿Qué valor de `type` representa números romanos en minúsculas?

- [ ] Revisada

- **A)** `"I"`
- **B)** `"i"`
- **C)** `"a"`
- **D)** `"1"`

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) `"i"`**. `type="i"` muestra i, ii, iii...

### T28 · ¿Qué hace `start="5"` en `ol`?

- [ ] Revisada

- **A)** Establece cinco columnas
- **B)** Empieza la lista en el ordinal cinco
- **C)** Invierte el orden
- **D)** Crea cinco listas

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) Empieza la lista en el ordinal cinco**. `start` define el valor inicial del contador.

### T29 · ¿Cuál es el propósito de `reversed`?

- [ ] Revisada

- **A)** Alinear el texto
- **B)** Mostrar viñetas
- **C)** Invertir la dirección de numeración
- **D)** Resaltar encabezados

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) Invertir la dirección de numeración**. Es un atributo booleano que hace descender los valores de la lista.

### T30 · ¿Con qué numeración empieza `<ol type="I" start="3">`?

- [ ] Revisada

- **A)** I
- **B)** III
- **C)** 3.ª letra
- **D)** V

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) III**. `start="3"` señala el tercer ordinal y `type="I"` lo muestra como III.

### T31 · ¿Qué etiquetas crean las celdas de cabecera de una tabla?

- [ ] Revisada

- **A)** `td`
- **B)** `table`
- **C)** `th`
- **D)** `tr`

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) `th`**. `th` define una celda con función de encabezado.

### T32 · ¿Para qué se utiliza el atributo `scope` en `th`?

- [ ] Revisada

- **A)** Seleccionar una imagen
- **B)** Asociar cabecera a filas o columnas
- **C)** Dar anchura a la tabla
- **D)** Asignar un enlace

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) Asociar cabecera a filas o columnas**. `scope` indica el conjunto de celdas al que corresponde un encabezado.

### T33 · ¿Qué valor de `scope` identifica un encabezado de columna?

- [ ] Revisada

- **A)** `row`
- **B)** `rowgroup`
- **C)** `col`
- **D)** `auto`

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) `col`**. `scope="col"` corresponde a una columna.

### T34 · ¿Qué valor de `scope` corresponde a un grupo de filas?

- [ ] Revisada

- **A)** `rowgroup`
- **B)** `colgroup`
- **C)** `thead`
- **D)** `abbr`

> [!success]- Mostrar respuesta
> **Respuesta correcta: A) `rowgroup`**. `rowgroup` se refiere a un grupo de filas.

### T35 · ¿Cuál es el valor predeterminado de `scope` si no se indica?

- [ ] Revisada

- **A)** `row`
- **B)** `col`
- **C)** `auto`
- **D)** `none`

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) `auto`**. De acuerdo con los apuntes, el valor predeterminado es `auto`.

### T36 · ¿Qué hace `abbr` en una cabecera `th`?

- [ ] Revisada

- **A)** Ordena filas
- **B)** Proporciona una abreviatura de encabezado
- **C)** Borra la cabecera
- **D)** Crea un pie de tabla

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) Proporciona una abreviatura de encabezado**. `abbr` aporta un nombre abreviado o alternativa breve de encabezado.

### T37 · ¿Qué etiqueta define una fila de tres celdas?

- [ ] Revisada

- **A)** `tr`
- **B)** `td`
- **C)** `th`
- **D)** `ol`

> [!success]- Mostrar respuesta
> **Respuesta correcta: A) `tr`**. La fila se define con `tr`, y dentro se sitúan tres celdas `td` o `th`.

### T38 · ¿Qué atributo hace que una celda ocupe varias filas?

- [ ] Revisada

- **A)** `scope`
- **B)** `rowspan`
- **C)** `start`
- **D)** `reversed`

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) `rowspan`**. `rowspan` amplía una celda a varias filas; se emplea en la adaptación del ejemplo de grupos.

### T39 · ¿Cuál de estas combinaciones describe una cabecera de grupo de filas?

- [ ] Revisada

- **A)** `<td scope="auto">`
- **B)** `<th scope="col">`
- **C)** `<th scope="rowgroup">`
- **D)** `<tr abbr="X">`

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) `<th scope="rowgroup">`**. `th` declara el encabezado y `rowgroup` lo asocia al grupo de filas.

### T40 · ¿Qué forma de escribir un comentario HTML es correcta?

- [ ] Revisada

- **A)** `// texto`
- **B)** `<!-- texto -->`
- **C)** `# texto`
- **D)** `/* texto */`

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) `<!-- texto -->`**. La sintaxis de un comentario HTML es `<!-- ... -->`.

---


---

### Ampliación: combinaciones de celdas y preguntas del profesor

### T41 · ¿Cuál es la etiqueta para definir una tabla en HTML?

- [ ] Revisada

> [!important] Pregunta señalada por el profesor (según tus indicaciones)
> Memoriza especialmente esta definición.

- **A)** `<tr>`
- **B)** `<table>`
- **C)** `<td>`
- **D)** `<th>`

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) `<table>`**. `<table>` abre y `</table>` cierra una tabla HTML.

### T42 · ¿Con qué etiqueta se define una fila (`row`) de una tabla?

- [ ] Revisada

> [!important] Pregunta señalada por el profesor (según tus indicaciones)
> Memoriza especialmente esta definición.

- **A)** `<td>`
- **B)** `<row>`
- **C)** `<tr>`
- **D)** `<th>`

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) `<tr>`**. `tr` significa *table row*: define una fila que contendrá celdas.

### T43 · ¿Cómo se define una celda de datos y una de encabezado?

- [ ] Revisada

> [!important] Pregunta señalada por el profesor (según tus indicaciones)
> Memoriza especialmente esta definición.

- **A)** `<td>` y `<th>`
- **B)** `<tr>` y `<table>`
- **C)** `<li>` y `<ol>`
- **D)** `<head>` y `<body>`

> [!success]- Mostrar respuesta
> **Respuesta correcta: A) `<td>` y `<th>`**. `td` es una celda de datos y `th` es una celda de encabezado; ambas van dentro de `tr`.

### T44 · ¿Qué atributo une una celda a lo largo de varias columnas?

- [ ] Revisada

- **A)** `rowspan`
- **B)** `scope`
- **C)** `colspan`
- **D)** `headers`

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) `colspan`**. `colspan` indica la cantidad de columnas que ocupa la celda.

### T45 · ¿Qué atributo hace que una celda abarque varias filas?

- [ ] Revisada

- **A)** `rowspan`
- **B)** `colspan`
- **C)** `abbr`
- **D)** `id`

> [!success]- Mostrar respuesta
> **Respuesta correcta: A) `rowspan`**. `rowspan` especifica el número de filas que ocupa una misma celda.

### T46 · ¿Para qué sirve `headers` en una celda de tabla?

- [ ] Revisada

- **A)** Cambiar su color
- **B)** Indicar los `id` de las celdas de cabecera asociadas
- **C)** Numerar filas
- **D)** Combinar columnas

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) Indicar los `id` de las celdas de cabecera asociadas**. Vincula semánticamente la celda a las cabeceras `th` identificadas mediante `id`.

### T47 · ¿Qué efecto tiene por sí solo `scope="rowgroup"`?

- [ ] Revisada

- **A)** Une dos filas
- **B)** Pinta el grupo de fondo gris
- **C)** Asocia semánticamente el encabezado al grupo de filas
- **D)** Cambia el contenido de las celdas

> [!success]- Mostrar respuesta
> **Respuesta correcta: C) Asocia semánticamente el encabezado al grupo de filas**. `scope` expresa relaciones de encabezado, no cambia la apariencia ni une celdas.

### T48 · ¿Qué código crea una celda de encabezado que ocupa tres columnas?

- [ ] Revisada

- **A)** `<td rowspan="3">`
- **B)** `<th colspan="3">`
- **C)** `<tr colspan="3">`
- **D)** `<table scope="col">`

> [!success]- Mostrar respuesta
> **Respuesta correcta: B) `<th colspan="3">`**. `th` indica encabezado y `colspan="3"` lo extiende a tres columnas.



## 12. Verdadero o falso

### VF01 · La etiqueta `head` y la etiqueta `header` tienen exactamente la misma función.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** `head` contiene metadatos; `header` es un encabezado del contenido.

### VF02 · Un documento HTML puede contener una tabla con varias filas `tr`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Cada elemento `tr` representa una fila.

### VF03 · `td` y `th` son intercambiables semánticamente.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** `th` representa un encabezado y `td` una celda de datos.

### VF04 · `href="#inicio"` puede enlazar con un elemento `id="inicio"`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Es un enlace interno por identificador.

### VF05 · La etiqueta `img` necesita una etiqueta `</img>` para cerrarse.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** `img` es un elemento vacío.

### VF06 · Una imagen puede actuar como enlace si se coloca dentro de `a`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** El `href` del `a` determina el destino.

### VF07 · En un mapa de imagen, `shape="rect"` sirve para crear un círculo.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** `rect` indica rectángulo y `circle` indica círculo.

### VF08 · Una lista `ul` normalmente utiliza viñetas.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Es la presentación habitual de una lista desordenada.

### VF09 · Una sublista debe colocarse dentro de un elemento `li`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Así se mantiene una estructura válida de lista.

### VF10 · El atributo `start` permite cambiar el valor inicial de una lista `ol`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Por ejemplo, `start="4"` empieza en el cuarto marcador.

---

### Nuevas preguntas: listas ordenadas y tablas

### VF11 · El atributo `reversed` de `ol` puede escribirse sin asignarle un valor.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero**. `reversed` es booleano.

### VF12 · `<ol type="A" start="3">` comienza con el marcador C.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero**. `start=3` es el tercer ordinal, mostrado con letras mayúsculas.

### VF13 · `scope="rowgroup"` designa únicamente las celdas que quedan en una sola fila.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso**. Se refiere a un **grupo de filas**; la descripción simplificada de una captura no debe confundirse con el uso semántico.

### VF14 · `abbr` permite añadir una abreviatura a una celda de encabezado.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero**. Es un atributo aplicable a `th`.

### VF15 · `td` es una celda normal de datos y `tr` es una fila.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero**. Los elementos tienen funciones diferentes.

### VF16 · `scope="auto"` es un valor admitido de `scope`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero**. Los apuntes incluyen `auto` como valor predeterminado.

### VF17 · `reversed` convierte automáticamente una lista `ol` en lista `ul`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso**. Sigue siendo una lista ordenada; solo invierte la dirección de los marcadores.

---


---

### Ampliación: celdas y semántica

### VF18 · `colspan="2"` hace que una celda abarque dos columnas.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** `colspan` afecta al número de columnas ocupadas por esa celda.

### VF19 · `scope="rowgroup"` combina visualmente todas las filas de una categoría.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Falso.** `scope` añade una relación semántica; para que una celda abarque varias filas se utiliza `rowspan`.

### VF20 · `headers` puede hacer referencia al identificador `id` de una celda de encabezado `th`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Por ejemplo, `<td headers="h-nota">9</td>` puede vincularse con `<th id="h-nota">Nota</th>`.

### VF21 · Una fila `tr` puede contener celdas de datos `td` y celdas de cabecera `th`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> **Verdadero.** Ambas son celdas que se colocan dentro de una fila definida con `tr`.


## 13. Preguntas de desarrollo

### D01 · Explica las diferencias entre `html`, `head` y `body`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> `html` es la raíz; `head` alberga metadatos y recursos; `body` contiene el contenido de la página.

### D02 · Describe para qué sirven `table`, `tr`, `th` y `td`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> `table` delimita la tabla, `tr` crea una fila, `th` una celda de encabezado y `td` una celda de datos.

### D03 · Diferencia `thead`, `tbody`, `tfoot` y `colgroup`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> Los tres primeros agrupan filas de cabecera, cuerpo y pie; `colgroup` agrupa columnas.

### D04 · Explica cómo funciona un enlace interno con `href` e `id`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> Se escribe un enlace `href="#destino"` y un elemento de destino con `id="destino"`.

### D05 · Diferencia `src` y `alt` en una imagen HTML.

- [ ] Revisada

> [!success]- Mostrar respuesta
> `src` localiza el recurso gráfico y `alt` ofrece un texto alternativo acorde con su función.

### D06 · Explica la relación entre `img`, `map`, `area`, `usemap` y `name`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> `img` tiene `usemap="#nombre"`, `map` lleva `name="nombre"` y sus hijos `area` establecen zonas con enlaces.

### D07 · Compara `ul`, `ol` y `dl`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> `ul` presenta listas desordenadas; `ol` listas ordenadas; `dl` términos `dt` con descripciones `dd`.

### D08 · ¿Cómo se construye una lista anidada y cómo cambia su viñeta?

- [ ] Revisada

> [!success]- Mostrar respuesta
> Se coloca una sublista `ul` dentro de un `li`; la apariencia se controla con CSS `list-style-type`.

---

### Nuevas preguntas de desarrollo

### D09 · Explica las diferencias entre `type`, `start` y `reversed` en `ol`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> `type` elige la representación del marcador (decimal, letras o romanos); `start` indica el ordinal inicial; `reversed` hace que la numeración sea descendente.

### D10 · Enumera los cinco valores de `type` de `ol` e indica su representación.

- [ ] Revisada

> [!success]- Mostrar respuesta
> `1`: decimal; `A`: letras mayúsculas; `a`: letras minúsculas; `I`: romanos mayúsculos; `i`: romanos minúsculos.

### D11 · ¿Para qué sirve `scope`? Escribe todos sus posibles valores.

- [ ] Revisada

> [!success]- Mostrar respuesta
> Asocia un encabezado `th` con sus celdas: `row`, `col`, `rowgroup`, `colgroup` y `auto`.

### D12 · Compara `scope="row"` con `scope="rowgroup"`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> `row` relaciona el encabezado con una fila; `rowgroup` con un **grupo de filas**.

### D13 · ¿Qué diferencia hay entre `scope` y `abbr` en `th`?

- [ ] Revisada

> [!success]- Mostrar respuesta
> `scope` expresa a qué celdas corresponde el encabezado; `abbr` suministra una abreviatura o alternativa breve del texto de encabezado.

---


---

### Ampliación: preguntas de tablas

### D14 · Explica las diferencias entre `colspan` y `rowspan` e incluye un ejemplo.

- [ ] Revisada

> [!success]- Mostrar respuesta
> `colspan` extiende una celda a **varias columnas**, mientras que `rowspan` la extiende a **varias filas**. Ejemplos: `<th colspan="3">Horario</th>` y `<td rowspan="2">Lunes</td>`.

### D15 · ¿Qué diferencia hay entre `scope="rowgroup"` y `rowspan="2"`?

- [ ] Revisada

> [!success]- Mostrar respuesta
> `scope="rowgroup"` expresa que un encabezado `th` identifica un **grupo de filas**. `rowspan="2"` hace que una celda se **extienda visual y estructuralmente dos filas**. No son equivalentes.

### D16 · ¿Cómo se vincula una celda de datos con un encabezado mediante `headers`?

- [ ] Revisada

> [!success]- Mostrar respuesta
> Se asigna `id` a la celda de cabecera (`<th id="cabecera">Nombre</th>`) y en la celda de datos se indica `headers="cabecera"` (`<td headers="cabecera">Ana</td>`).


## 14. Ejercicios prácticos propuestos

### P01 · Crea el esqueleto mínimo de una página HTML5 en español.

- [ ] Revisada

> [!success]- Mostrar respuesta
> ```html
> <!DOCTYPE html>
> <html lang="es">
> <head><meta charset="UTF-8"><title>Ejercicio</title></head>
> <body><h1>Mi página</h1></body>
> </html>
> ```

### P02 · Crea una tabla con las cabeceras «Tema» y «Estado» y una fila de datos.

- [ ] Revisada

> [!success]- Mostrar respuesta
> ```html
> <table>
>   <thead><tr><th>Tema</th><th>Estado</th></tr></thead>
>   <tbody><tr><td>HTML</td><td>Estudiado</td></tr></tbody>
> </table>
> ```

### P03 · Crea un enlace que salte a una sección de la misma página.

- [ ] Revisada

> [!success]- Mostrar respuesta
> ```html
> <a href="#resumen">Ver resumen</a>
> <section id="resumen"><h2>Resumen</h2></section>
> ```

### P04 · Muestra una imagen `logo.png` con un texto alternativo adecuado.

- [ ] Revisada

> [!success]- Mostrar respuesta
> ```html
> <img src="logo.png" alt="Logotipo de la empresa">
> ```

### P05 · Convierte la imagen `logo.png` en un enlace a `https://ejemplo.com`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> ```html
> <a href="https://ejemplo.com">
>   <img src="logo.png" alt="Ir al sitio de ejemplo">
> </a>
> ```

### P06 · Declara un mapa de imagen con una zona rectangular que abra `detalle.html`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> ```html
> <img src="plano.png" alt="Plano interactivo" usemap="#plano">
> <map name="plano">
>   <area shape="rect" coords="10,10,100,80"
>         href="detalle.html" alt="Abrir detalle">
> </map>
> ```

### P07 · Escribe una lista desordenada con una sublista y marcadores cuadrados.

- [ ] Revisada

> [!success]- Mostrar respuesta
> ```html
> <ul style="list-style-type: square;">
>   <li>Lenguajes
>     <ul><li>HTML</li><li>XML</li></ul>
>   </li>
>   <li>Programación</li>
> </ul>
> ```

### P08 · Crea una lista ordenada en números romanos mayúsculos que empiece por IV.

- [ ] Revisada

> [!success]- Mostrar respuesta
> ```html
> <ol type="I" start="4">
>   <li>Cuarto</li>
>   <li>Quinto</li>
> </ol>
> ```

---

### Nuevas prácticas: atributos de `ol` y cabeceras de tabla

### P09 · Crea una lista romana mayúscula que empiece por III y contenga tres capítulos.

- [ ] Revisada

> [!success]- Mostrar respuesta
> ```html
> <ol type="I" start="3">
>     <li>Capítulo tres</li>
>     <li>Capítulo cuatro</li>
>     <li>Capítulo cinco</li>
> </ol>
> ```

### P10 · Escribe una lista descendente desde 5 hasta 3 usando `reversed`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> ```html
> <ol start="5" reversed>
>     <li>Cinco</li>
>     <li>Cuatro</li>
>     <li>Tres</li>
> </ol>
> ```

### P11 · Construye una tabla de tres columnas, cabecera y dos filas de datos.

- [ ] Revisada

> [!success]- Mostrar respuesta
> ```html
> <table>
>     <tr><th>Producto</th><th>Precio</th><th>Stock</th></tr>
>     <tr><td>Teclado</td><td>20 €</td><td>5</td></tr>
>     <tr><td>Ratón</td><td>15 €</td><td>7</td></tr>
> </table>
> ```

### P12 · Añade `scope` y `abbr` a las cabeceras de una tabla de asignaturas.

- [ ] Revisada

> [!success]- Mostrar respuesta
> ```html
> <table>
>     <tr>
>         <th scope="col" abbr="Asig.">Asignatura</th>
>         <th scope="col" abbr="Nota">Calificación</th>
>     </tr>
>     <tr><th scope="row">HTML</th><td>9</td></tr>
>     <tr><th scope="row">CSS</th><td>8</td></tr>
> </table>
> ```

---


---

### Ampliación: ejercicios de tablas

### P13 · Escribe una tabla con dos cabeceras y una fila con dos celdas de datos.

- [ ] Revisada

> [!success]- Mostrar respuesta
> ```html
> <table>
>     <tr><th>Nombre</th><th>Nota</th></tr>
>     <tr><td>Ana</td><td>9</td></tr>
> </table>
> ```

### P14 · Crea una tabla en la que «Horario» ocupe tres columnas y «Lunes» ocupe dos filas.

- [ ] Revisada

> [!success]- Mostrar respuesta
> ```html
> <table>
>     <tr><th colspan="3">Horario</th></tr>
>     <tr><th>Día</th><th>Materia</th><th>Aula</th></tr>
>     <tr><td rowspan="2">Lunes</td><td>HTML</td><td>1</td></tr>
>     <tr><td>CSS</td><td>2</td></tr>
> </table>
> ```

### P15 · Asocia una celda de datos a su cabecera usando `headers`.

- [ ] Revisada

> [!success]- Mostrar respuesta
> ```html
> <table>
>     <tr><th id="h-nota">Nota</th></tr>
>     <tr><td headers="h-nota">9</td></tr>
> </table>
> ```


## 15. Seguimiento del estudio

| Tipo de actividad | Total | Aciertos | Pendientes de repaso |
|---|---:|---:|---:|
| Tipo test | 48 | | |
| Verdadero o falso | 21 | | |
| Desarrollo | 16 | | |
| Práctica | 15 | | |
| **Total** | **100** | | |

### Lista de control

- [ ] Diferencio los elementos básicos `html`, `head` y `body`.
- [ ] Conozco las ocho etiquetas de tablas del temario.
- [ ] Puedo crear enlaces normales e internos con `a`.
- [ ] Comprendo `img`, `src` y `alt`.
- [ ] Sé convertir una imagen en un enlace.
- [ ] Comprendo mapas de imagen y coordenadas `rect`, `circle`, `poly`.
- [ ] Sé crear listas `ul` y listas `ol`.
- [ ] Sé crear sublistas correctas.
- [ ] Distingo `list-style-type`, `type`, `start` y `reversed`.
- [ ] Puedo explicar `scope`, `abbr`, `row`, `col`, `rowgroup`, `colgroup` y `auto`.
- [ ] Distingo `colspan` (columnas), `rowspan` (filas) y `headers` (asociación con encabezados).
- [ ] He memorizado las dos preguntas anunciadas por el profesor: `table` y las filas/celdas (`tr`, `td`, `th`).
- [ ] Sé crear una tabla con cabeceras y dos filas de datos.
- [ ] Puedo ejecutar el ejercicio integrador en WebStorm.

> [!note] Observación sobre las fuentes
> La tabla de **estructura básica** y la de **tablas** proceden de las capturas del material de clase. Los ejemplos explicativos sobre enlaces, imágenes, mapas y listas proceden de capturas complementarias de consulta. La ampliación incorpora capturas sobre **listas ordenadas y cabeceras de tablas** y, finalmente, sobre **`colspan`, `rowspan` y `headers`**. Además se distinguen las **dos preguntas anunciadas para el examen según las indicaciones del estudiante**. Los ejemplos adaptados están identificados como tales. Se han unificado para estudiar, pero se conserva esa diferencia de procedencia.

