---
tags:
  - examen
  - unidad-03
  - tema-01
  - css3
  - material-profesor
estado: pendiente
fuente: Capturas del apartado «5. Hojas de estilo CSS», facilitadas el 27 y el 28-11-2026
tipo: apuntes-y-preguntas
---

# Unidad 03 · Tema 01 — Hojas de estilo CSS

> [!info] Alcance del tema
> Apuntes de **Unidad 03, Tema 01**, elaborados a partir de las capturas del apartado «5. Hojas de estilo CSS», aportadas el 27 y 28 de noviembre de 2026. Se cubren la introducción, compatibilidad entre navegadores, maneras de aplicar CSS, vinculación a archivos externos, reglas CSS, reglas `@`, unidades de medida y el inicio de **D. Propiedades de CSS (D.1 Color y fondo)**. La tabla D.1 se muestra solo parcialmente en la última captura; sus filas posteriores quedan pendientes. Las preguntas propuestas **no están confirmadas por el profesor**.

**Navegación:** [[Inicio]] · [[Apuntes - CSS3]] · [[Preguntas - CSS3]]

## Índice

- [[#1. Qué es CSS|1. Qué es CSS]]
- [[#2. Ventajas de utilizar hojas de estilo|2. Ventajas]]
- [[#3. CSS3 y sus capacidades|3. CSS3]]
- [[#4. A. Soporte de CSS en los navegadores|4. Compatibilidad]]
- [[#5. B. Cómo incluir CSS en un documento HTML5|5. Incluir CSS]]
- [[#6. Ejemplo 2 del profesor estilos CSS internos|6. Ejemplo de clase]]
- [[#B. Ampliación del estilo CSS externo|B. Estilo externo ampliado]]
- [[#C. Sintaxis CSS|C. Sintaxis CSS]]
  - [[#C.1 Reglas arroba|Reglas @]]
  - [[#C.2 Reglas CSS ordinarias|Selectores y declaraciones]]
  - [[#C.3 Unidades de medida|Unidades de medida]]
- [[#D. Propiedades de CSS|D. Propiedades CSS]]
  - [[#D.1 Propiedades de color y fondo|D.1 Color y fondo]]
- [[#7. Comparativa de las tres modalidades|7. Comparativa]]
- [[#8. Resumen de examen|8. Resumen]]
- [[#9. Preguntas tipo test|9. Tipo test]]
- [[#10. Verdadero o falso|10. Verdadero o falso]]
- [[#11. Preguntas de desarrollo|11. Desarrollo]]
- [[#12. Ejercicios prácticos|12. Prácticas]]
- [[#13. Seguimiento|13. Seguimiento]]

---

## 1. Qué es CSS

**CSS** (*Cascading Style Sheets*, hojas de estilo en cascada) permite definir el **aspecto visual** de un documento. Según el material de clase, las hojas de estilo pueden utilizarse con documentos **HTML / HTML5** y también en contextos **XML**.

El **W3C** (*World Wide Web Consortium*) es el organismo que publica recomendaciones para las hojas de estilo web que sirven de referencia a los navegadores.

> [!important] Idea de examen
> **HTML proporciona estructura; CSS define la presentación.** Es posible reutilizar una hoja CSS para modificar el aspecto de varias páginas.

## 2. Ventajas de utilizar hojas de estilo

En las capturas se enumeran **cinco ventajas**:

1. **Control centralizado:** una hoja de estilo puede cambiar el aspecto de todas las páginas de un sitio, simplificando las actualizaciones.
2. **Accesibilidad:** el usuario puede configurar o aplicar su propia hoja de estilo si el navegador y la página lo permiten.
3. **Presentaciones alternativas:** una misma página puede vincularse a estilos diferentes en función de las necesidades.
4. **Código HTML más sencillo:** al separar la presentación, se reduce la cantidad de código de estilo repetido en HTML.
5. **Reutilización:** la misma hoja de estilo puede utilizarse en varias páginas o sitios web.

## 3. CSS3 y sus capacidades

El material presenta **CSS3** e incluye entre sus posibilidades:

- Selectores adicionales y pseudoclases.
- Sombras.
- Esquinas redondeadas.
- Múltiples fondos.
- Animaciones.
- Transparencias.

> [!note] Terminología del material
> Los apuntes hablan de CSS3 como una «versión actual». Se conserva esa denominación por fidelidad al temario; no debes interpretar esta frase como una comprobación del estado actual de todas las especificaciones CSS.

## 4. A. Soporte de CSS en los navegadores

Los navegadores no siempre implementan las mismas características de CSS con el mismo grado de compatibilidad. Cada navegador utiliza un **motor de renderizado** para interpretar el código y presentar las páginas. El material insiste en comprobar que el diseño funciona con el navegador usado por el destinatario.

### 4.1. Tabla reproducida de los apuntes

| Navegador | Motor indicado en las capturas | Soporte de CSS3 descrito en clase |
|---|---|---|
| Google Chrome | WebKit | Selectores, pseudoclases y muchas propiedades |
| Microsoft Edge | WebView2 | Selectores, pseudoclases y muchas propiedades |
| Firefox | Gecko | Selectores, pseudoclases y muchas propiedades |
| Safari | WebKit | Selectores, pseudoclases y muchas propiedades |
| Opera | Presto | Selectores, pseudoclases y muchas propiedades |

> [!warning] Tabla histórica del profesor
> Los nombres de motor de esta tabla se han transcrito **tal como aparecen en las capturas**. Algunas asociaciones son históricas o están simplificadas. Úsala para identificar **qué dice el material**, no como inventario actualizado de los motores actuales.

### 4.2. Herramienta «Can I use»

Los apuntes recomiendan **[Can I use](https://caniuse.com/)**, una herramienta que permite consultar:

- Si una propiedad o característica web está soportada por un navegador.
- Las versiones del navegador en las que se admite.
- Si el soporte es parcial o completo.
- Datos agregados de compatibilidad y uso.

**Pregunta frecuente:** ¿Para qué sirve *Can I use*? → Para **consultar la compatibilidad** de características web entre navegadores y versiones.

## 5. B. Cómo incluir CSS en un documento HTML5

Según los apuntes existen **tres formas**:

1. **Estilo en línea**: atributo `style` dentro del elemento HTML.
2. **Estilo interno**: elemento `<style>` situado habitualmente en el `<head>`.
3. **Estilo externo**: un fichero `.css` enlazado desde el HTML.

### 5.1. Estilo en línea

Se aplica directamente a un elemento mediante `style`.

```html
<p style="color: blue;">Esta es mi página</p>
```

**Resultado esperado:** el texto del párrafo se muestra en azul.

- Ventaja: útil para una modificación puntual.
- Limitación: es poco conveniente repetir el mismo estilo en muchos elementos.
- Referencia del material: `UN02_AP05_ejemplo_1.html` (archivo mencionado, no aportado).

### 5.2. Estilo CSS interno

Se escribe CSS dentro de la etiqueta `<style>` del `<head>`. Las reglas pueden aplicarse a todos los elementos seleccionados de la misma página.

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Ejemplo de CSS interno</title>
    <style>
        body {
            background-color: black;
            color: blue;
        }
        p {
            color: #ff0000;
        }
    </style>
</head>
<body>
    <h2>Este encabezado es azul.</h2>
    <p>Este párrafo es rojo.</p>
</body>
</html>
```

**Interpretación:**

- `background-color: black` establece un **fondo negro**.
- `color: blue` en `body` establece el color de texto heredable **azul** por defecto.
- `p { color: #ff0000; }` aplica el color **rojo** a los párrafos y prevalece sobre el color heredado de `body`.

### 5.3. Estilo CSS externo

Se crea un archivo de extensión **`.css`** que puede compartirse entre varias páginas. El HTML lo enlaza mediante `<link>` en la cabecera.

**`index.html`**

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>CSS externo</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>
    <h1>Bienvenidos</h1>
    <p>Esta es mi página.</p>
</body>
</html>
```

**`estilos.css`**

```css
body {
    background-color: white;
    color: blue;
}

p {
    color: red;
}
```

**Importante:** ambos archivos deben estar en la misma carpeta para que `href="estilos.css"` funcione tal como se muestra. Si el CSS está en una subcarpeta, la ruta deberá ajustarse.

## 6. Ejemplo 2 del profesor: estilos CSS internos

La quinta captura muestra el código fuente de `UN02_AP05_ejemplo_2.htm`. Esta es su estructura y comportamiento, con formato legible:

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8" />
    <title>Atributos CSS de color y fondo</title>
    <style type="text/css">
        body { background-color: black; color: blue; }
        p { color: #ff0000; }
    </style>
</head>
<body>
    <h2>El fondo es negro, el título y cualquier otro elemento que no sea un párrafo es azul</h2>
    <p>El texto del párrafo es rojo.</p>
</body>
</html>
```

| Selector / propiedad | Qué modifica | Efecto |
|---|---|---|
| `body` + `background-color` | Fondo de la página | Negro |
| `body` + `color` | Color de texto heredable | Azul |
| `p` + `color` | Color de los párrafos | Rojo (`#ff0000`) |

> [!tip] Detalle de sintaxis
> Una regla CSS sigue la estructura `selector { propiedad: valor; }`. El atributo `type="text/css"` del ejemplo es válido, pero en HTML5 normalmente se omite porque CSS es el tipo de estilo predeterminado.

## B. Ampliación del estilo CSS externo

Las nuevas capturas continúan el apartado B de los apuntes. En una **hoja externa** el estilo se almacena en un archivo independiente con extensión `.css`, que puede utilizarse desde distintas páginas HTML. Esto separa **estructura/contenido (HTML)** y **presentación (CSS)**.

### Enlazar CSS externo desde `head`

El profesor muestra el siguiente ejemplo de cabecera. Se normalizan las comillas de `charset` para que el código sea válido:

**Archivo `index.html`** (fragmento de la cabecera):

```html
<head>
    <meta charset="utf-8">
    <title>Mi página de prueba</title>
    <link rel="stylesheet" href="estilos.css">
</head>
```

**Archivo `estilos.css`:**

```css
p {
    color: blue;
}
```

El efecto es que **todos los párrafos** seleccionados por `p` aparecen en azul (salvo que otras reglas prevalezcan). El archivo `estilos.css` debe estar en la ruta indicada por `href`.

### Atributos de la etiqueta `link`

| Atributo | Significado en los apuntes | Ejemplo |
|---|---|---|
| `rel` | Relación entre el recurso enlazado y el documento HTML. | `rel="stylesheet"` identifica una hoja de estilo. |
| `href` | Dirección URL absoluta o relativa del recurso externo. | `href="estilos.css"` |
| `type` | Tipo MIME del recurso enlazado. En HTML5 no es necesario para CSS, porque CSS es el tipo por defecto de las hojas de estilo. | `type="text/css"` (opcional) |

**Ejemplo completo opcional:**

```html
<link rel="stylesheet" type="text/css" href="estilos.css">
```

> [!important] Para el examen
> **¿Qué etiqueta vincula una hoja CSS externa?** `link`. **¿En qué sección?** `head`. **¿Qué hace `rel="stylesheet"`?** Declara la relación de hoja de estilos. **¿Qué contiene `href`?** La ruta al archivo CSS.

---

## C. Sintaxis CSS

Según el material, una hoja de estilo está formada por **reglas**. Los apuntes distinguen dos grupos: **reglas arroba** (at-rules) y **reglas ordinarias**, que contienen selectores y declaraciones.

### C.1 Reglas arroba

Una regla arroba empieza por el signo `@` y una palabra identificadora. La captura utiliza `@import`:

```css
@import url("estilo.css");
```

**Partes de este ejemplo:**

| Fragmento | Función |
|---|---|
| `@` | Indica que es una regla arroba. |
| `import` | Identificador de la regla. |
| `url("estilo.css")` | Ruta del archivo CSS que se importa. |
| `;` | Finaliza esta regla `@import`. |

La regla `@import` permite cargar una hoja de estilos desde otra. Según los apuntes, debe aparecer al principio del CSS, antes de las reglas normales.

> [!note] Precisión sobre las reglas `@`
> No **todas** las reglas arroba terminan en `;`: algunas, como `@media`, emplean un bloque `{ ... }`. La explicación del profesor sobre el punto y coma se aplica al ejemplo de `@import`. Tampoco toda regla `@` provoca una petición de red: una importación externa puede originarla, según la caché y otras condiciones.

**Comparación:**

```css
/* Importación de otro archivo: termina en punto y coma */
@import url("estilo.css");

/* Regla con bloque: termina con llave de cierre */
@media (max-width: 600px) {
    p { font-size: 14px; }
}
```

> [!tip] Organización del archivo
> Sitúa `@import` al principio de la hoja, antes de las reglas de estilo ordinarias (con las excepciones previstas para otras reglas iniciales). Un uso excesivo de importaciones puede perjudicar el rendimiento de carga.

### C.2 Reglas CSS ordinarias

Una **regla ordinaria** contiene un **selector** y un **bloque entre llaves** con una o más **declaraciones**:

```css
selector {
    propiedad: valor;
}
```

| Parte | Función |
|---|---|
| `selector` | Indica a qué elemento o conjunto de elementos se aplica la regla. |
| `{` y `}` | Abren y cierran el bloque de declaraciones. |
| `propiedad` | Aspecto o característica que se desea modificar. |
| `:` | Separa una propiedad de su valor. |
| `valor` | Establece el valor de la propiedad. |
| `;` | Separa/finaliza declaraciones. |

**Ejemplo de los apuntes:**

```css
p {
    color: blue;
}
```

- **Selector:** `p` (párrafos).
- **Declaración:** `color: blue;`.
- **Propiedad:** `color`.
- **Valor:** `blue`.
- **Llaves:** `{` y `}` delimitan la regla.

**Ejemplo con dos selectores y varias declaraciones (figura del profesor):**

```css
h1 {
    color: white;
    background-color: black;
}

p {
    color: red;
    background-color: lightyellow;
}
```

| Selector | Color de texto | Color de fondo |
|---|---|---|
| `h1` | Blanco | Negro |
| `p` | Rojo | Amarillo claro |

> [!important] Signos que debes recordar
> Las **llaves** `{}` delimitan el bloque, los **dos puntos** `:` separan la propiedad y su valor, y el **punto y coma** `;` separa las declaraciones. El temario recomienda no repetir selectores innecesariamente para evitar confusión.

### C.3 Unidades de medida

La tabla de los apuntes divide las unidades en **absolutas** y **relativas**:

| Categoría del material | Unidad | Abreviatura | Interpretación de los apuntes |
|---|---|---|---|
| Absoluta | Milímetros | `mm` | Unidad de longitud. |
| Absoluta | Centímetros | `cm` | 1 cm = 10 mm. |
| Absoluta | Puntos | `pt` | 1 punto = 1/72 pulgada. |
| Absoluta | Pulgadas | `in` | 1 pulgada = 2,54 cm. |
| Relativa | Em | `em` | Relacionada con el tamaño tipográfico. |
| Relativa, según la tabla del profesor | Píxeles | `px` | El material los vincula a la resolución de la pantalla. |

**Ejemplos CSS:**

```css
h1 { font-size: 24pt; }
p  { margin-left: 2cm; }
article { padding: 1em; }
small { font-size: 12px; }
```

> [!warning] Diferencia entre la clasificación del temario y CSS técnico
> La tabla del profesor incluye `px` entre las unidades **relativas**. En la clasificación técnica de CSS, `px` es una **unidad absoluta** (relativa al píxel de referencia, no necesariamente a un píxel físico del monitor). `em` sí es relativa al tamaño de fuente calculado; no equivale universalmente a un número fijo de puntos. **Para recordar el examen, conoce la clasificación literal del material y esta precisión.**

**Conversiones mencionadas en clase:**

- `1 cm = 10 mm`.
- `1 in = 2,54 cm`.
- `1 pt = 1/72 in`.

> [!tip] Ejercicio de identificación
> En `p { font-size: 1.5em; margin: 12px; }` el selector es `p`, las propiedades son `font-size` y `margin`, y sus valores son `1.5em` y `12px`.

---

## D. Propiedades de CSS

Los apuntes comienzan la clasificación de las **propiedades CSS** en distintos grupos. La primera categoría que aparece es **D.1 Propiedades de color y fondo**.

### D.1 Propiedades de color y fondo

La captura muestra el principio de una tabla de propiedades y sus valores:

| Propiedad | Descripción según el profesor | Valores citados |
|---|---|---|
| `color` | Define el **color del texto**; lo admiten casi todas las etiquetas HTML. | Nombre de color o valor RGB. |
| `background-color` | Define el **color de fondo** de un elemento. | Nombre de color, valor RGB o palabra `transparent`. |
| `background-image` | Coloca **una o varias imágenes de fondo** para un elemento. | Referencia a la imagen mediante una ruta absoluta o relativa. |

> [!important] Diferencia que debes memorizar
> **`color` cambia el texto; `background-color` cambia el fondo; `background-image` utiliza una imagen como fondo.**

**Ejemplo didáctico para practicar en WebStorm** (añadido para aplicar los conceptos, no transcrito de la captura):

```css
h1 {
    color: blue;
    background-color: transparent;
}

body {
    background-image: url("fondo.jpg");
}
```

- `blue`: nombre de color utilizado como valor de `color`.
- `transparent`: deja transparente el fondo del elemento.
- `url("fondo.jpg")`: hace referencia a una imagen mediante una ruta relativa. Para ver el fondo, el archivo `fondo.jpg` debe existir en la ubicación correspondiente.

> [!note] Alcance de la captura
> La imagen **corta la tabla después del comienzo de `background-image`**. No se añaden otras propiedades de color o fondo hasta que se aporte el resto del material.

---

## 7. Comparativa de las tres modalidades

| Modalidad | Dónde se escribe | Ejemplo | Uso típico |
|---|---|---|---|
| En línea | En el atributo `style` de un elemento | `<p style="color: blue;">` | Cambio puntual |
| Interna | En `<style>` dentro de `<head>` | `<style>p { color: red; }</style>` | Estilos para una sola página |
| Externa | En un archivo `.css` enlazado mediante `<link>` | `<link rel="stylesheet" href="estilos.css">` | Reutilizar estilos en varias páginas |

## 8. Resumen de examen

| Pregunta | Respuesta breve |
|---|---|
| ¿Qué significa CSS? | *Cascading Style Sheets* (hojas de estilo en cascada). |
| ¿Qué organismo publica recomendaciones sobre CSS? | W3C. |
| ¿Cuáles son las tres formas de incluir CSS? | En línea, interna y externa. |
| ¿Qué atributo se usa para CSS en línea? | `style`. |
| ¿Qué etiqueta contiene CSS interno? | `<style>` (normalmente en `<head>`). |
| ¿Qué etiqueta enlaza CSS externo? | `<link rel="stylesheet" href="...">`. |
| ¿Qué extensión tiene un archivo CSS? | `.css`. |
| ¿Qué propiedad controla el color del texto? | `color`. |
| ¿Qué propiedad controla el color del fondo? | `background-color`. |
| ¿Qué propiedad coloca imágenes de fondo? | `background-image`. |
| ¿Qué valor citado permite un fondo transparente? | `transparent` en `background-color`. |
| ¿Cómo se referencia una imagen de fondo? | Con una ruta absoluta o relativa. |
| ¿Para qué sirve Can I use? | Comprobar compatibilidad de características web. |
| ¿Para qué sirve `rel="stylesheet"`? | Para identificar el enlace como hoja de estilos. |
| ¿Qué valor contiene `href`? | La URL o ruta del archivo externo. |
| ¿Qué hace `@import`? | Importa otra hoja CSS; en el ejemplo termina en `;`. |
| ¿Qué partes tiene una regla CSS? | Selector, llaves y declaraciones `propiedad: valor;`. |
| ¿Cómo se separan propiedad y valor? | Con dos puntos `:`. |
| ¿Cómo se separan las declaraciones? | Con punto y coma `;`. |
| ¿Qué unidades absolutas cita el profesor? | `mm`, `cm`, `pt` e `in`. |
| ¿Qué unidades aparecen como relativas en su tabla? | `em` y `px` (esta última difiere de la clasificación técnica de CSS). |

---

## 9. Preguntas tipo test

Marca tu respuesta antes de desplegar la solución. Todas son **orientativas** (no preguntas confirmadas del examen).

### T01. ¿Qué significan las siglas CSS?

- [ ] Revisada

- **A)** Computer Style Syntax
- **B)** Cascading Style Sheets
- **C)** Common Structure System
- **D)** Coded Site Styles

> [!success]- Mostrar respuesta
> **B) Cascading Style Sheets**. CSS significa *Cascading Style Sheets*.

### T02. ¿Cuál es la finalidad principal de CSS?

- [ ] Revisada

- **A)** Almacenar datos
- **B)** Estructurar una base de datos
- **C)** Definir la presentación visual de documentos
- **D)** Reemplazar HTML

> [!success]- Mostrar respuesta
> **C) Definir la presentación visual de documentos**. CSS se utiliza para definir estilos y presentación.

### T03. ¿Qué organismo publica recomendaciones para CSS?

- [ ] Revisada

- **A)** IETF
- **B)** W3C
- **C)** ISO 9001
- **D)** ECMA

> [!success]- Mostrar respuesta
> **B) W3C**. Los apuntes identifican el W3C.

### T04. ¿Cuál es una ventaja de utilizar hojas de estilo externas?

- [ ] Revisada

- **A)** Obligan a duplicar todo el código
- **B)** Permiten reutilizar estilos en varias páginas
- **C)** Suprimen el elemento `body`
- **D)** Impiden la accesibilidad

> [!success]- Mostrar respuesta
> **B) Permiten reutilizar estilos en varias páginas**. Un mismo archivo CSS puede aplicarse a distintas páginas.

### T05. ¿Qué herramienta sirve para consultar compatibilidad entre navegadores?

- [ ] Revisada

- **A)** Can I use
- **B)** Bloc de notas
- **C)** Paint
- **D)** Administrador de tareas

> [!success]- Mostrar respuesta
> **A) Can I use**. Can I use permite consultar soporte por navegador y versión.

### T06. ¿Qué atributo se usa para definir estilos en línea?

- [ ] Revisada

- **A)** href
- **B)** target
- **C)** style
- **D)** src

> [!success]- Mostrar respuesta
> **C) style**. El atributo `style` contiene declaraciones CSS de un elemento.

### T07. ¿Dónde se coloca habitualmente el elemento `<style>`?

- [ ] Revisada

- **A)** Dentro de `<head>`
- **B)** Antes de `<!DOCTYPE html>`
- **C)** Después de `</html>`
- **D)** Dentro de cada atributo `href`

> [!success]- Mostrar respuesta
> **A) Dentro de `<head>`**. El estilo interno se define en `<style>` en la cabecera.

### T08. ¿Qué etiqueta permite enlazar una hoja CSS externa?

- [ ] Revisada

- **A)** `<script>`
- **B)** `<link>`
- **C)** `<img>`
- **D)** `<meta>`

> [!success]- Mostrar respuesta
> **B) `<link>`**. `<link rel="stylesheet" href="estilos.css">` enlaza CSS externo.

### T09. ¿Qué extensión tiene normalmente un fichero CSS?

- [ ] Revisada

- **A)** `.html`
- **B)** `.xml`
- **C)** `.js`
- **D)** `.css`

> [!success]- Mostrar respuesta
> **D) `.css`**. La hoja externa se guarda con extensión `.css`.

### T10. ¿Qué propiedad CSS controla el color de las letras?

- [ ] Revisada

- **A)** font-size
- **B)** background-color
- **C)** color
- **D)** border

> [!success]- Mostrar respuesta
> **C) color**. `color` establece el color del texto.

### T11. ¿Qué propiedad CSS establece el color de fondo?

- [ ] Revisada

- **A)** background-color
- **B)** font-family
- **C)** margin
- **D)** text-align

> [!success]- Mostrar respuesta
> **A) background-color**. Se utiliza `background-color`.

### T12. ¿Qué efecto produce `p { color: #ff0000; }`?

- [ ] Revisada

- **A)** Fondo rojo para el documento
- **B)** Párrafos rojos
- **C)** Todos los títulos rojos
- **D)** Párrafos ocultos

> [!success]- Mostrar respuesta
> **B) Párrafos rojos**. `#ff0000` es rojo y el selector `p` apunta a párrafos.

### T13. En el ejemplo del profesor, ¿de qué color es el fondo?

- [ ] Revisada

- **A)** Blanco
- **B)** Azul
- **C)** Negro
- **D)** Rojo

> [!success]- Mostrar respuesta
> **C) Negro**. `body { background-color: black; }`.

### T14. En el ejemplo del profesor, ¿qué selector cambia los párrafos a rojo?

- [ ] Revisada

- **A)** body
- **B)** p
- **C)** h2
- **D)** head

> [!success]- Mostrar respuesta
> **B) p**. La regla `p` tiene `color: #ff0000`.

### T15. ¿Cuántas formas de incluir CSS en HTML5 describe el material?

- [ ] Revisada

- **A)** Dos
- **B)** Tres
- **C)** Cuatro
- **D)** Cinco

> [!success]- Mostrar respuesta
> **B) Tres**. En línea, interna y externa.

### T16. ¿Qué sintaxis CSS es correcta?

- [ ] Revisada

- **A)** `p (color = blue)`
- **B)** `p: color blue`
- **C)** `p { color: blue; }`
- **D)** `<p css="blue">`

> [!success]- Mostrar respuesta
> **C) `p { color: blue; }`**. Una regla se escribe `selector { propiedad: valor; }`.

### T17. ¿Cuál de estas capacidades se atribuye a CSS3 en los apuntes?

- [ ] Revisada

- **A)** Animaciones y sombras
- **B)** Instalar un sistema operativo
- **C)** Crear bases de datos SQL
- **D)** Compilar Java

> [!success]- Mostrar respuesta
> **A) Animaciones y sombras**. Entre las capacidades indicadas están animaciones, sombras y esquinas redondeadas.

### T18. ¿Qué modalidad facilita reutilizar la misma hoja en páginas distintas?

- [ ] Revisada

- **A)** En línea
- **B)** Solo atributo `id`
- **C)** Hoja externa
- **D)** Solo comentarios HTML

> [!success]- Mostrar respuesta
> **C) Hoja externa**. Las hojas externas son reutilizables.

### T19. ¿Qué atributo de `<link>` indica que el recurso es una hoja de estilos?

- [ ] Revisada

- **A)** `href`
- **B)** `rel="stylesheet"`
- **C)** `src`
- **D)** `alt`

> [!success]- Mostrar respuesta
> **B) `rel="stylesheet"`**. `rel="stylesheet"` indica la relación de hoja de estilos.

### T20. ¿Qué atributo de `<link>` señala la URL o ruta del CSS externo?

- [ ] Revisada

- **A)** `href`
- **B)** `id`
- **C)** `lang`
- **D)** `scope`

> [!success]- Mostrar respuesta
> **A) `href`**. `href` proporciona la dirección del recurso enlazado.

### T21. ¿En qué sección se coloca normalmente el enlace a `estilos.css`?

- [ ] Revisada

- **A)** `<body>`
- **B)** `<footer>`
- **C)** `<head>`
- **D)** `<table>`

> [!success]- Mostrar respuesta
> **C) `<head>`**. La hoja externa se vincula mediante `<link>` en `<head>`.

### T22. ¿Qué atributo de `<link>` se puede omitir en HTML5 al enlazar CSS?

- [ ] Revisada

- **A)** `rel`
- **B)** `href`
- **C)** `type="text/css"`
- **D)** `class`

> [!success]- Mostrar respuesta
> **C) `type="text/css"`**. Para una hoja CSS, `type="text/css"` es opcional.

### T23. ¿Cuál de estas reglas importa otra hoja CSS?

- [ ] Revisada

- **A)** `@import url("estilo.css");`
- **B)** `import = "estilo.css";`
- **C)** `<import href="estilo.css">`
- **D)** `p: import;`

> [!success]- Mostrar respuesta
> **A) `@import url("estilo.css");`**. La sintaxis mostrada por el profesor es `@import url("estilo.css");`.

### T24. ¿Qué carácter inicia una regla arroba CSS?

- [ ] Revisada

- **A)** `#`
- **B)** `.`
- **C)** `@`
- **D)** `$`

> [!success]- Mostrar respuesta
> **C) `@`**. Las reglas arroba comienzan por `@`.

### T25. ¿Qué componente indica a qué elementos HTML se aplica la regla?

- [ ] Revisada

- **A)** El valor
- **B)** El selector
- **C)** La llave de cierre
- **D)** El punto y coma

> [!success]- Mostrar respuesta
> **B) El selector**. El selector identifica los elementos afectados.

### T26. En `p { color: blue; }`, ¿cuál es la declaración?

- [ ] Revisada

- **A)** `p`
- **B)** `{`
- **C)** `color: blue;`
- **D)** `}`

> [!success]- Mostrar respuesta
> **C) `color: blue;`**. La declaración completa es `color: blue;`.

### T27. En `p { color: blue; }`, ¿qué fragmento es la propiedad?

- [ ] Revisada

- **A)** `blue`
- **B)** `p`
- **C)** `color`
- **D)** `;`

> [!success]- Mostrar respuesta
> **C) `color`**. `color` es la propiedad y `blue` el valor.

### T28. ¿Qué signo separa una propiedad CSS de su valor?

- [ ] Revisada

- **A)** `=`
- **B)** `:`
- **C)** `,`
- **D)** `/`

> [!success]- Mostrar respuesta
> **B) `:`**. CSS utiliza dos puntos: `propiedad: valor`.

### T29. ¿Qué signos delimitan un bloque de declaraciones CSS?

- [ ] Revisada

- **A)** `< >`
- **B)** `[ ]`
- **C)** `( )`
- **D)** `{ }`

> [!success]- Mostrar respuesta
> **D) `{ }`**. Las llaves delimitan el bloque.

### T30. ¿Qué signo separa las declaraciones CSS?

- [ ] Revisada

- **A)** `;`
- **B)** `:`
- **C)** `?`
- **D)** `#`

> [!success]- Mostrar respuesta
> **A) `;`**. El punto y coma es el separador habitual de declaraciones.

### T31. ¿Qué selector de las capturas define texto blanco con fondo negro?

- [ ] Revisada

- **A)** `p`
- **B)** `h1`
- **C)** `body`
- **D)** `li`

> [!success]- Mostrar respuesta
> **B) `h1`**. En la figura, `h1 { color: white; background-color: black; }`.

### T32. ¿Qué unidad es una pulgada en CSS?

- [ ] Revisada

- **A)** `cm`
- **B)** `pt`
- **C)** `in`
- **D)** `em`

> [!success]- Mostrar respuesta
> **C) `in`**. `in` representa pulgadas.

### T33. ¿Cuántos milímetros contiene un centímetro?

- [ ] Revisada

- **A)** 2
- **B)** 10
- **C)** 12
- **D)** 72

> [!success]- Mostrar respuesta
> **B) 10**. 1 cm = 10 mm.

### T34. ¿Qué unidad equivale a 1/72 de pulgada?

- [ ] Revisada

- **A)** `pt`
- **B)** `em`
- **C)** `cm`
- **D)** `mm`

> [!success]- Mostrar respuesta
> **A) `pt`**. El punto (`pt`) se define como 1/72 de pulgada.

### T35. Según la tabla del profesor, ¿cuáles se enumeran como relativas?

- [ ] Revisada

- **A)** `mm` y `cm`
- **B)** `pt` e `in`
- **C)** `em` y `px`
- **D)** `cm` y `px`

> [!success]- Mostrar respuesta
> **C) `em` y `px`**. La tabla presenta `em` y `px` como relativas; técnicamente CSS clasifica `px` como absoluta.

### T36. ¿Cuál de estas unidades depende del tamaño tipográfico?

- [ ] Revisada

- **A)** `em`
- **B)** `in`
- **C)** `cm`
- **D)** `mm`

> [!success]- Mostrar respuesta
> **A) `em`**. `em` depende del tamaño de la fuente calculado.

### T37. ¿Qué propiedad CSS modifica el color del texto?

- [ ] Revisada

- **A)** `background-image`
- **B)** `color`
- **C)** `background-color`
- **D)** `href`

> [!success]- Mostrar respuesta
> **B) `color`**. Define el color del texto.

### T38. ¿Qué propiedad CSS define el color de fondo de un elemento?

- [ ] Revisada

- **A)** `color`
- **B)** `background-color`
- **C)** `src`
- **D)** `background-image`

> [!success]- Mostrar respuesta
> **B) `background-color`**. Define el color de fondo.

### T39. ¿Qué valor especial aparece en los apuntes para `background-color`?

- [ ] Revisada

- **A)** `transparent`
- **B)** `outline`
- **C)** `hidden-text`
- **D)** `no-color`

> [!success]- Mostrar respuesta
> **A) `transparent`**. El material lo cita como valor que puede utilizarse para el fondo.

### T40. ¿Para qué sirve `background-image`?

- [ ] Revisada

- **A)** Para definir el tamaño del texto
- **B)** Para definir el color del texto
- **C)** Para colocar una o varias imágenes como fondo de un elemento
- **D)** Para crear un enlace de navegación

> [!success]- Mostrar respuesta
> **C)** Para colocar imágenes de fondo en un elemento.

### T41. ¿Cómo puede referenciarse un archivo de imagen de fondo según el material?

- [ ] Revisada

- **A)** Solo por su extensión
- **B)** Mediante una ruta absoluta o relativa
- **C)** Únicamente con un atributo de HTML
- **D)** Solo mediante JavaScript

> [!success]- Mostrar respuesta
> **B)** Con una ruta absoluta o relativa.

---

## 10. Verdadero o falso

### VF01. CSS sirve para definir la presentación visual de documentos.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Verdadero.** Es la finalidad principal de CSS.

### VF02. El W3C se menciona en los apuntes como organismo de recomendaciones CSS.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Verdadero.** La fuente identifica al W3C.

### VF03. La misma hoja de estilo puede reutilizarse en más de una página.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Verdadero.** Es una ventaja de las hojas CSS externas.

### VF04. Todas las propiedades CSS tienen idéntico soporte en todos los navegadores.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Falso.** La compatibilidad puede variar entre navegadores y versiones.

### VF05. Can I use permite consultar versiones y compatibilidad de una característica.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Verdadero.** Es la herramienta mencionada en el temario.

### VF06. El atributo `style` define estilos en línea.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Verdadero.** Se inserta en la etiqueta de apertura.

### VF07. Una hoja CSS externa debe insertarse dentro de `<body>` como texto visible.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Falso.** Se enlaza normalmente desde `<head>` mediante `<link>`.

### VF08. Un estilo CSS interno puede definirse en `<style>`.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Verdadero.** Habitualmente se sitúa en `<head>`.

### VF09. `background-color` cambia el color del texto.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Falso.** Cambia el fondo; el color del texto se define con `color`.

### VF10. En el ejemplo del profesor el párrafo se ve rojo.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Verdadero.** `p { color: #ff0000; }` aplica rojo.

### VF11. En CSS, `href` indica la ruta de la hoja externa.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Verdadero.** `href` contiene la URL o ruta de la hoja CSS.

### VF12. `type="text/css"` es obligatorio en el elemento `<link>` en HTML5.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Falso.** Para vincular CSS puede omitirse.

### VF13. La regla `@import url("estilo.css");` permite cargar otra hoja CSS.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Verdadero.** Es el ejemplo de regla arroba de las capturas.

### VF14. Todas las reglas arroba de CSS terminan necesariamente en punto y coma.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Falso.** Algunas reglas `@`, como `@media`, contienen un bloque entre llaves.

### VF15. El selector es la parte de la regla que indica qué elementos reciben el estilo.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Verdadero.** Es la definición del selector en el material.

### VF16. En `color: blue;`, `blue` es la propiedad y `color` es el valor.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Falso.** `color` es la propiedad; `blue` es el valor.

### VF17. Los dos puntos separan la propiedad CSS del valor.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Verdadero.** La sintaxis es `propiedad: valor;`.

### VF18. La tabla del profesor clasifica `px` como unidad relativa.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Verdadero.** Así aparece en las capturas; la clasificación técnica de CSS lo considera unidad absoluta.

### VF19. La propiedad `color` se emplea para definir el color del texto.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Verdadero.** Así figura en la tabla D.1 del profesor.

### VF20. `background-color` admite el valor `transparent` según los apuntes.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Verdadero.** Es uno de los valores enumerados en la captura.

### VF21. `background-image` sirve para cambiar el color de las letras.

- [ ] Revisada

- **A)** Verdadero
- **B)** Falso

> [!success]- Mostrar respuesta
> **Falso.** Permite colocar imágenes de fondo; `color` modifica el color del texto.

---

## 11. Preguntas de desarrollo

### D01. Explica qué es CSS y qué relación tiene con HTML.

- [ ] Revisada

> [!success]- Mostrar respuesta orientativa
> CSS define el aspecto visual; HTML aporta la estructura y el contenido.

### D02. Enumera las cinco ventajas de CSS que aparecen en el material.

- [ ] Revisada

> [!success]- Mostrar respuesta orientativa
> Control centralizado, accesibilidad mediante estilos personalizables, presentaciones alternativas, simplificación del HTML y reutilización de hojas de estilo.

### D03. Describe las tres formas de incorporar CSS en HTML5 e indica dónde se escribe cada una.

- [ ] Revisada

> [!success]- Mostrar respuesta orientativa
> En línea: atributo `style`; interna: etiqueta `<style>` en `<head>`; externa: archivo `.css` enlazado con `<link>`.

### D04. ¿Por qué debe comprobarse la compatibilidad de CSS con distintos navegadores?

- [ ] Revisada

> [!success]- Mostrar respuesta orientativa
> Los navegadores y sus versiones pueden admitir las propiedades y características CSS de forma diferente.

### D05. Explica qué es Can I use y qué información ofrece.

- [ ] Revisada

> [!success]- Mostrar respuesta orientativa
> Herramienta para consultar soporte de características web por navegador, versión y grado de compatibilidad.

### D06. Explica por qué el párrafo del ejemplo interno es rojo mientras el resto del texto se muestra azul.

- [ ] Revisada

> [!success]- Mostrar respuesta orientativa
> `body { color: blue; }` establece color heredable; `p { color: #ff0000; }` asigna directamente rojo a los párrafos.

### D07. Explica cómo se enlaza una hoja de estilos externa y qué hacen `rel`, `href` y `type`.

- [ ] Revisada

> [!success]- Mostrar respuesta orientativa
> En la cabecera se usa `<link rel="stylesheet" href="estilos.css">`. `rel` identifica el tipo de relación, `href` indica la ruta y `type="text/css"` señala el tipo MIME, pero es opcional en HTML5.

### D08. Define qué es una regla arroba y describe el ejemplo `@import`.

- [ ] Revisada

> [!success]- Mostrar respuesta orientativa
> Una regla arroba comienza por `@` y un identificador. `@import url("estilo.css");` incorpora otra hoja de estilos y, en este ejemplo, finaliza con punto y coma.

### D09. Identifica todos los componentes de `p { color: blue; }`.

- [ ] Revisada

> [!success]- Mostrar respuesta orientativa
> `p` es el selector; `{}` delimitan la regla; `color: blue;` es la declaración; `color` es la propiedad; `blue` es el valor; `:` y `;` forman parte de la sintaxis.

### D10. Explica qué separa los bloques, las propiedades y las declaraciones en CSS.

- [ ] Revisada

> [!success]- Mostrar respuesta orientativa
> Las llaves `{}` delimitan el bloque; los dos puntos `:` separan propiedad y valor; el punto y coma `;` separa las declaraciones.

### D11. Enumera las unidades de medida de los apuntes y distingue sus categorías.

- [ ] Revisada

> [!success]- Mostrar respuesta orientativa
> El material muestra absolutas (`mm`, `cm`, `pt`, `in`) y relativas (`em`, `px`). Aclaración técnica: en CSS, `px` es una unidad absoluta de longitud; `em` es relativa al tamaño de fuente.

### D12. Explica los efectos de las reglas para `h1` y `p` mostradas en la figura del profesor.

- [ ] Revisada

> [!success]- Mostrar respuesta orientativa
> `h1` recibe texto blanco y fondo negro; `p` recibe texto rojo y fondo amarillo claro (`lightyellow`).

### D13. Compara las propiedades `color`, `background-color` y `background-image`.

- [ ] Revisada

> [!success]- Mostrar respuesta orientativa
> `color` establece el color del texto; `background-color`, el color de fondo; `background-image`, una o varias imágenes de fondo.

### D14. ¿Qué tipos de valores aparecen para las propiedades de color y fondo en la tabla D.1?

- [ ] Revisada

> [!success]- Mostrar respuesta orientativa
> Para `color`, nombre del color o valor RGB; para `background-color`, nombre, RGB o `transparent`; para `background-image`, una imagen referenciada con ruta absoluta o relativa.

---

## 12. Ejercicios prácticos

### P01. Escribe un párrafo con el texto «Esta es mi página» de color azul usando CSS en línea.

- [ ] Revisada

> [!success]- Mostrar solución
> ```html
> <p style="color: blue;">Esta es mi página</p>
> ```

### P02. Crea una regla CSS interna que ponga el fondo negro y los párrafos rojos.

- [ ] Revisada

> [!success]- Mostrar solución
> ```html
> <style>
>   body { background-color: black; }
>   p { color: #ff0000; }
> </style>
> ```

### P03. Escribe la etiqueta HTML necesaria para enlazar el archivo `estilos.css`.

- [ ] Revisada

> [!success]- Mostrar solución
> ```html
> <link rel="stylesheet" href="estilos.css">
> ```

### P04. Escribe una regla CSS que dé a todos los encabezados `h2` un color azul.

- [ ] Revisada

> [!success]- Mostrar solución
> ```css
> h2 {
>     color: blue;
> }
> ```

### P05. Explica los tres colores del Ejemplo 2 del profesor: fondo, encabezado y párrafo.

- [ ] Revisada

> [!success]- Mostrar solución
> Fondo: **negro** (`background-color: black`). Encabezado `h2`: **azul** (heredado de `body`). Párrafo `p`: **rojo** (regla `p { color: #ff0000; }`).

### P06. Enlaza desde `head` una hoja CSS externa llamada `estilos.css` con `rel` y `href`.

- [ ] Revisada

> [!success]- Mostrar solución
> ```html
> <head>
>     <link rel="stylesheet" href="estilos.css">
> </head>
> ```

### P07. Escribe el contenido de `estilos.css` para que todos los párrafos aparezcan en azul.

- [ ] Revisada

> [!success]- Mostrar solución
> ```css
> p {
>     color: blue;
> }
> ```

### P08. Importa un archivo `colores.css` al comienzo de una hoja CSS.

- [ ] Revisada

> [!success]- Mostrar solución
> ```css
> @import url("colores.css");
> ```

### P09. Escribe dos reglas: encabezados `h1` con texto blanco/fondo negro y párrafos con texto rojo/fondo amarillo claro.

- [ ] Revisada

> [!success]- Mostrar solución
> ```css
> h1 { color: white; background-color: black; }
> p { color: red; background-color: lightyellow; }
> ```

### P10. Señala selector, propiedades, valores y signos en `div { margin: 2cm; padding: 1em; }`.

- [ ] Revisada

> [!success]- Mostrar solución
> El selector es `div`. Las propiedades son `margin` y `padding`; sus valores son `2cm` y `1em`. Las llaves delimitan el bloque, los dos puntos separan propiedad y valor y los puntos y coma separan declaraciones.

### P11. Escribe un ejemplo de una regla con dos propiedades, y explica las unidades `pt` y `em`.

- [ ] Revisada

> [!success]- Mostrar solución
> ```css
> p {
>     font-size: 12pt;
>     padding: 1em;
> }
> ```
> `pt` equivale a 1/72 pulgada; `em` depende del tamaño de fuente calculado.

### P12. Escribe una regla para mostrar los párrafos con texto azul y fondo transparente.

- [ ] Revisada

> [!success]- Mostrar solución
> ```css
> p {
>     color: blue;
>     background-color: transparent;
> }
> ```

### P13. Escribe una regla que aplique la imagen `fondo.jpg` como fondo del elemento `body`.

- [ ] Revisada

> [!success]- Mostrar solución
> ```css
> body {
>     background-image: url("fondo.jpg");
> }
> ```
> Es un ejemplo de ruta relativa para el archivo de imagen. Debe existir `fondo.jpg` en la ruta indicada.

---

## 13. Seguimiento

- [ ] He leído los apartados de teoría y ventajas.
- [ ] Sé diferenciar CSS en línea, interno y externo.
- [ ] He reproducido el ejemplo de estilo interno en WebStorm.
- [ ] He creado un `index.html` enlazado a `estilos.css`.
- [ ] Distingo `rel`, `href` y `type` en `<link>`.
- [ ] Reconozco `@import`, selector, propiedad, valor, llaves, dos puntos y punto y coma.
- [ ] Conozco las unidades del temario y la precisión sobre `px` y `em`.
- [ ] Distingo las propiedades `color`, `background-color` y `background-image` y sus valores mostrados en clase.
- [ ] He repasado las preguntas que he fallado.

**Resultados:**

| Fecha | Test correctas / 41 | V/F correctas / 21 | Desarrollo revisadas / 14 | Prácticas completadas / 13 |
|---|---:|---:|---:|---:|
| | | | | |

> [!note] Para próximas capturas
> La tabla de **D.1 Color y fondo** está incompleta en la última captura. Cuando se aporte su continuación, ampliaremos **esta nota** manteniendo las preguntas anteriores y la estructura de Obsidian.
