---
tags:
  - examen
  - unidad-02
  - tema-02
  - html5
  - material-profesor
estado: pendiente
fuente: Capturas del material de clase y ejercicios Caso práctico 2 / Ponte a prueba 2 (23-11-2026)
tipo: apuntes-y-preguntas
---

# Unidad 02 · Tema 02 — Estructura de un documento HTML5

> [!info] Fuente y alcance
> Nota elaborada a partir de las capturas de **Unidad 2, apartado 2: Estructura de un documento HTML5**, incluidos **2.1 Prólogo** y **2.2 Ejemplar (cabecera y cuerpo)**. Las preguntas son **orientativas**, no preguntas reales de examen confirmadas. Incorpora el **Caso práctico 2: Mi página de prueba — las etiquetas** y **Ponte a prueba 2: Creación de una cabecera HTML**. La última captura presenta el inicio del **apartado 3**, que se estudiará en otra nota.

**Navegación:** [[Inicio]] · [[Unidad 02 - Tema 01 - Introduccion, estandares web y versiones]]

## Índice
- [[#1. Las tres tecnologías de una página web|HTML5, CSS y JavaScript]]
- [[#2. Prólogo y ejemplar|Prólogo y ejemplar]]
- [[#3. Cabecera (`head`)|Cabecera]]
- [[#4. Cuerpo (`body`)|Cuerpo]]
- [[#4.1. Enlaces internos: `id` y `href`|Enlaces dentro de la página]]
- [[#5. Plantilla de documento completo|Plantilla completa]]
- [[#6. Esquema para memorizar|Esquema]]
- [[#7. Preguntas tipo test|Preguntas tipo test]]
- [[#8. Verdadero o falso|Verdadero o falso]]
- [[#9. Preguntas de desarrollo|Preguntas de desarrollo]]
- [[#10. Ejercicios prácticos|Ejercicios prácticos]]
  - [[#P09 · Caso práctico 2 — Mi página de prueba: las etiquetas|Caso práctico 2: enlaces internos]]
  - [[#P10 · Ponte a prueba 2 — Creación de una cabecera HTML|Ponte a prueba 2: cabecera HTML]]
- [[#11. Repaso final|Repaso final]]

---

## 1. Las tres tecnologías de una página web

Según el material de clase, una página web básica utiliza tres tipos de código:

| Tecnología | Función | Palabra clave |
|---|---|---|
| **HTML5** | Aporta los **elementos estructurales**. | Estructura |
| **CSS** | Aplica **estilos** a los elementos. | Presentación |
| **JavaScript** | Posibilita la **interacción dinámica** de los elementos. | Interacción |

> [!important] Fórmula que conviene memorizar
> **Página web = Estructura HTML5 + Estilo CSS + Interacción JavaScript**

En esta unidad se estudian HTML5 y CSS3. JavaScript y su integración con HTML se desarrollarán en una unidad posterior.

## 2. Prólogo y ejemplar

Los apuntes dividen una página HTML5 en **prólogo** y **ejemplar** (el propio documento).

### 2.1. Prólogo: declaración del tipo de documento

El prólogo presenta la declaración:

```html
<!DOCTYPE html>
```

- Declara que el documento es de tipo **HTML**.
- **Activa el modo estándar** del navegador web.
- El navegador interpreta las características de HTML5 que soporta y puede ignorar las que no reconoce.
- **No es una etiqueta HTML ni aparece visualmente** como contenido de la página.

### 2.2. Ejemplar: elemento raíz y secciones

El **ejemplar** es el documento HTML5 propiamente dicho. Está delimitado por las marcas de apertura y cierre:

```html
<html lang="es">
  <!-- Contenido del documento -->
</html>
```

- `<html>` es el **elemento raíz** (o **nodo raíz**).
- El atributo `lang="es"` indica que el contenido está en **español**.
- En los apuntes se indica que `lang` **no es obligatorio** en HTML5, aunque resulta recomendable declararlo.
- El ejemplar contiene **dos grandes secciones**: **cabecera** (`head`) y **cuerpo** (`body`).

> [!warning] Precisión técnica útil
> Los apuntes afirman que el prólogo y el ejemplar hacen que el documento HTML5 sea compatible con cualquier documento XML. **No debe confundirse HTML5 con XML:** un documento HTML5 no es necesariamente XML bien formado. Para el examen, recuerda la división «prólogo + ejemplar» tal como aparece en clase.

## 3. Cabecera (`head`)

La **cabecera** contiene información sobre el documento: título, descripción, autor, codificación y referencias a recursos externos (hojas de estilo o scripts). **No es el contenido principal visible de la página**, aunque el título suele mostrarse en la pestaña del navegador.

Ejemplo adaptado del material:

```html
<head>
  <meta charset="utf-8" />
  <title>TEXTO</title>
  <link rel="stylesheet" type="text/css" href="style-original.css" />
</head>
```

### Elementos que pueden aparecer en la cabecera

| Elemento | Función | Ejemplo |
|---|---|---|
| `<meta>` | Indica **metadatos**; por ejemplo, el conjunto de caracteres. | `<meta charset="utf-8">` |
| `<style>` | Define **CSS dentro del documento**. | `<style>p { color: blue; }</style>` |
| `<title>` | Establece el **título** que aparece en la pestaña del navegador. | `<title>Mi página de prueba</title>` |
| `<link>` | Vincula **recursos externos**, en especial una hoja CSS. | `<link rel="stylesheet" href="estilos.css">` |
| `<script>` | Incorpora **JavaScript**, desde un archivo o escrito directamente. | `<script src="archivo.js"></script>` |

#### A. `<meta>`: codificación y metadatos

```html
<meta charset="utf-8" />
```

El atributo `charset` especifica la codificación. Con **UTF-8** se representan correctamente caracteres como **á, ñ, é**. Los metadatos también pueden describir una página y aportar información usada por buscadores; **no garantizan el posicionamiento** de una web.

#### Descripción para los buscadores (`name` y `content`)

El ejercicio **Ponte a prueba 2** pide escribir el texto que podría aparecer debajo del título en los resultados de búsqueda. En HTML se puede proponer con:

```html
<meta name="description" content="Esta es mi página de prueba para aprender HTML5.">
```

- `name="description"` identifica la clase de metadato.
- `content="..."` contiene el texto descriptivo.
- El buscador **puede utilizar o sustituir** ese texto; no se garantiza que lo muestre literalmente.


#### B. `<style>`: CSS interno

```html
<style type="text/css">
  p { color: blue; }
</style>
```

Los apuntes muestran `type="text/css"`, aunque en HTML5 **no es necesario** para este uso.

#### C. `<title>`: título del documento

```html
<title>Mi página de prueba</title>
```

Identifica el documento; su texto suele aparecer en la **pestaña o título de la ventana**, no como un encabezado visible dentro del cuerpo.

#### D. `<link>`: hoja de estilos externa

```html
<link rel="stylesheet" href="estilos.css" />
```

- `rel="stylesheet"`: indica que el recurso enlazado es una **hoja de estilos**.
- `href="estilos.css"`: indica **dónde está** ese archivo CSS.

> [!tip] No confundir
> Para enlazar una hoja **CSS**, se utiliza `<link>`; para cargar un archivo **JavaScript**, se utiliza normalmente `<script src="...">`. La captura menciona recursos externos diversos al hablar de `<link>`, pero no conviene tratarlo como la forma habitual de ejecutar archivos JS.

#### E. `<script>`: JavaScript externo o integrado

**Opción 1 — Script de archivo externo (según los apuntes):**

```html
<script src="archivo.js" type="text/javascript"></script>
```

**Opción 2 — Script escrito en el documento:**

```html
<script type="text/javascript">
  console.log("Hola");
</script>
```

- `src` indica la **ruta** al archivo JavaScript externo.
- `type` indica el **tipo MIME**; en HTML5, para JavaScript clásico, `type="text/javascript"` **es opcional**.
- Según el material, el atributo `type` tampoco es necesario en `<style>` en HTML5.

## 4. Cuerpo (`body`)

Contiene la **información visible de la página** en el navegador. Está delimitado por:

```html
<body>
  <h1>Bienvenido</h1>
  <p>Contenido visible de mi página.</p>
</body>
```

Los apuntes indican que los elementos concretos del cuerpo se estudiarán en el apartado siguiente.

### 4.1. Enlaces internos: `id` y `href`

Según el **Caso práctico 2 — Mi página de prueba: las etiquetas**, un enlace puede llevar a un punto concreto **del mismo documento**. Para lograrlo se utilizan:

1. Un **identificador** `id="punto1"` en el destino.
2. Un enlace con `href="#punto1"` que apunte a ese identificador.

Ejemplo reproducido del ejercicio:

```html
<a id="punto1">Punto1</a>
<a href="#punto1">Ir a punto1</a>
```

El símbolo `#` indica que el enlace busca el identificador `punto1` **dentro de la página actual**. El valor del `id` y el indicado en `href` deben coincidir. En un ejemplo real, coloca el destino más abajo para observar el desplazamiento.

> [!tip] Etiquetas simples o vacías y barra final
> En los apuntes se señala que en HTML5 **no es necesario escribir `/` antes de `>` en las etiquetas vacías**, aunque se muestra como convención de compatibilidad. Por ejemplo, `<meta charset="UTF-8">` y `<meta charset="UTF-8" />` son aceptables en HTML5. **No implica** que puedas autocerrar elementos normales como `<a>` o `<script>`.


## 5. Plantilla de documento completo

Este ejemplo reúne los componentes tratados en las capturas:

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Mi página de prueba</title>
  <link rel="stylesheet" href="estilos.css">
  <script src="archivo.js"></script>
</head>
<body>
  <h1>Hola, mundo</h1>
  <p>Este texto se muestra en el navegador.</p>
</body>
</html>
```

| Fragmento | ¿Qué hace? |
|---|---|
| `<!DOCTYPE html>` | Declara HTML y activa el modo estándar. |
| `<html lang="es">` | Inicia el documento e indica el idioma. |
| `<head>` | Abre la cabecera de metadatos y recursos. |
| `<meta charset="utf-8">` | Selecciona la codificación de caracteres. |
| `<title>…</title>` | Define el título de la pestaña. |
| `<link …>` | Relaciona una hoja CSS externa. |
| `<script src="…"></script>` | Incluye un archivo JavaScript. |
| `<body>` | Inicia el contenido visible. |
| `</html>` | Cierra el elemento raíz. |

## 6. Esquema para memorizar

```text
PÁGINA WEB
├── HTML5 (estructura)
├── CSS (estilo)
└── JavaScript (interacción dinámica)

DOCUMENTO HTML5
├── PRÓLOGO: <!DOCTYPE html>
└── EJEMPLAR: <html lang="es"> ... </html>
    ├── CABECERA: <head> ... </head>
    │   ├── <meta>     → metadatos / codificación
    │   ├── <style>    → CSS interno
    │   ├── <title>    → título de pestaña
    │   ├── <link>     → CSS externo
    │   └── <script>   → JavaScript
    └── CUERPO: <body> ... </body>
        └── Contenido de la página
```

**Trampas de examen:** `head` ≠ `body`; `title` ≠ encabezado del cuerpo; `href` ≠ `src`; `link` ≠ `script`; DOCTYPE ≠ etiqueta visible; `lang` ≠ `charset`.

---
## 7. Preguntas tipo test

**Instrucciones:** selecciona A, B, C o D; abre la solución solo después de responder.

### T01 · ¿Qué tecnología aporta los elementos estructurales de una página web?

- [ ] Respondida y revisada

**A)** CSS  
**B)** HTML5  
**C)** JavaScript  
**D)** SQL  

> [!success]- Ver respuesta T01
> **B) HTML5**. HTML5 define la estructura del documento.

### T02 · ¿Cuál es la función principal de CSS?

- [ ] Respondida y revisada

**A)** Validar XML  
**B)** Almacenar bases de datos  
**C)** Aplicar estilo  
**D)** Ejecutar scripts  

> [!success]- Ver respuesta T02
> **C) Aplicar estilo**. CSS determina la presentación de los elementos.

### T03 · ¿Qué tecnología permite la interacción dinámica?

- [ ] Respondida y revisada

**A)** JavaScript  
**B)** HTML5  
**C)** XML  
**D)** DTD  

> [!success]- Ver respuesta T03
> **A) JavaScript**. JavaScript permite añadir comportamiento e interacción.

### T04 · ¿Qué combinación resume una página web básica según los apuntes?

- [ ] Respondida y revisada

**A)** XML + DTD + SGML  
**B)** PHP + Java + SQL  
**C)** HTML5 + CSS + JavaScript  
**D)** HTML5 + XML + JSON  

> [!success]- Ver respuesta T04
> **C) HTML5 + CSS + JavaScript**. Estructura HTML5, estilo CSS e interacción JavaScript.

### T05 · ¿Cuál es la declaración de tipo de documento que aparece en el prólogo de HTML5?

- [ ] Respondida y revisada

**A)** `<doctype html>`  
**B)** `<!DOCTYPE html>`  
**C)** `<html5>`  
**D)** `<DOCTYPE>`  

> [!success]- Ver respuesta T05
> **B) <!DOCTYPE html>**. En los apuntes aparece <!DOCTYPE html>.

### T06 · ¿Qué activa la declaración de tipo de documento de HTML5?

- [ ] Respondida y revisada

**A)** El modo estándar del navegador  
**B)** El modo de depuración de JavaScript  
**C)** El archivo CSS  
**D)** El servidor web  

> [!success]- Ver respuesta T06
> **A) El modo estándar del navegador**. El DOCTYPE indica el tipo de documento y permite activar el modo estándar.

### T07 · ¿Qué representa el ejemplar de un documento HTML5?

- [ ] Respondida y revisada

**A)** Una hoja CSS externa  
**B)** La declaración de codificación  
**C)** El propio documento HTML5  
**D)** Un script de JavaScript  

> [!success]- Ver respuesta T07
> **C) El propio documento HTML5**. Los apuntes denominan ejemplar al documento delimitado por html.

### T08 · ¿Cuál es el elemento raíz de un documento HTML5?

- [ ] Respondida y revisada

**A)** `<head>`  
**B)** `<body>`  
**C)** `<title>`  
**D)** `<html>`  

> [!success]- Ver respuesta T08
> **D) <html>**. <html> es el elemento raíz o nodo raíz.

### T09 · ¿Qué significa lang="es" en <html lang="es">?

- [ ] Respondida y revisada

**A)** Que se usa codificación española  
**B)** Que el idioma es español  
**C)** Que los estilos son externos  
**D)** Que se usa JavaScript  

> [!success]- Ver respuesta T09
> **B) Que el idioma es español**. lang identifica el idioma del contenido.

### T10 · ¿Cuáles son las dos secciones principales del ejemplar?

- [ ] Respondida y revisada

**A)** head y body  
**B)** title y meta  
**C)** css y script  
**D)** html y doctype  

> [!success]- Ver respuesta T10
> **A) head y body**. El documento se organiza en cabecera y cuerpo.

### T11 · ¿Qué elemento agrupa los metadatos de la página?

- [ ] Respondida y revisada

**A)** `<body>`  
**B)** `<head>`  
**C)** `<footer>`  
**D)** `<p>`  

> [!success]- Ver respuesta T11
> **B) <head>**. La cabecera es head.

### T12 · ¿Qué etiqueta establece el título que suele aparecer en la pestaña del navegador?

- [ ] Respondida y revisada

**A)** `<h1>`  
**B)** `<header>`  
**C)** `<meta>`  
**D)** `<title>`  

> [!success]- Ver respuesta T12
> **D) <title>**. title establece el título del documento.

### T13 · ¿Qué atributo de <meta> indica la codificación?

- [ ] Respondida y revisada

**A)** lang  
**B)** rel  
**C)** charset  
**D)** src  

> [!success]- Ver respuesta T13
> **C) charset**. charset especifica el conjunto de caracteres.

### T14 · ¿Qué valor se utiliza en el ejemplo para la codificación?

- [ ] Respondida y revisada

**A)** ISO-8879  
**B)** utf-8  
**C)** UTF-16LE  
**D)** ASCII-7  

> [!success]- Ver respuesta T14
> **B) utf-8**. El ejemplo usa utf-8.

### T15 · ¿Qué etiqueta permite definir reglas CSS dentro del documento?

- [ ] Respondida y revisada

**A)** `<style>`  
**B)** `<link>`  
**C)** `<script>`  
**D)** `<title>`  

> [!success]- Ver respuesta T15
> **A) <style>**. style contiene CSS interno.

### T16 · ¿Qué elemento se usa para enlazar un archivo CSS externo?

- [ ] Respondida y revisada

**A)** `<script>`  
**B)** `<meta>`  
**C)** `<link>`  
**D)** `<body>`  

> [!success]- Ver respuesta T16
> **C) <link>**. link con rel=stylesheet y href enlaza la hoja de estilos.

### T17 · En <link rel="stylesheet" ...>, ¿qué indica rel?

- [ ] Respondida y revisada

**A)** El idioma  
**B)** La relación: hoja de estilo  
**C)** El autor  
**D)** La ruta  

> [!success]- Ver respuesta T17
> **B) La relación: hoja de estilo**. rel=stylesheet identifica el tipo de recurso enlazado.

### T18 · ¿Qué atributo indica la ubicación de una hoja CSS enlazada mediante <link>?

- [ ] Respondida y revisada

**A)** href  
**B)** lang  
**C)** type  
**D)** charset  

> [!success]- Ver respuesta T18
> **A) href**. href contiene la ruta del recurso CSS.

### T19 · ¿Qué etiqueta permite insertar JavaScript en el documento?

- [ ] Respondida y revisada

**A)** `<meta>`  
**B)** `<style>`  
**C)** `<script>`  
**D)** `<title>`  

> [!success]- Ver respuesta T19
> **C) <script>**. script permite código integrado o recurso externo.

### T20 · ¿Qué atributo se utiliza en <script> para señalar un archivo JS externo?

- [ ] Respondida y revisada

**A)** href  
**B)** src  
**C)** rel  
**D)** charset  

> [!success]- Ver respuesta T20
> **B) src**. src indica la ubicación del archivo JS.

### T21 · En el ejemplo de <script>, ¿qué expresa type="text/javascript"?

- [ ] Respondida y revisada

**A)** El tipo MIME del script  
**B)** El idioma español  
**C)** La codificación UTF-8  
**D)** Una hoja de estilos  

> [!success]- Ver respuesta T21
> **A) El tipo MIME del script**. El atributo type indica un tipo MIME.

### T22 · ¿Es obligatorio escribir type="text/javascript" para un script clásico en HTML5?

- [ ] Respondida y revisada

**A)** Sí, siempre  
**B)** Solo si hay CSS  
**C)** No  
**D)** Solo para UTF-8  

> [!success]- Ver respuesta T22
> **C) No**. El material señala que este atributo no es necesario en HTML5.

### T23 · ¿En qué sección se coloca el contenido principal visible de la página?

- [ ] Respondida y revisada

**A)** head  
**B)** title  
**C)** meta  
**D)** body  

> [!success]- Ver respuesta T23
> **D) body**. El cuerpo contiene el contenido visible del documento.

### T24 · ¿Cuál de estos fragmentos enlaza correctamente una hoja CSS llamada estilos.css?

- [ ] Respondida y revisada

**A)** `<script href="estilos.css"></script>`  
**B)** `<link rel="stylesheet" href="estilos.css">`  
**C)** `<style src="estilos.css"></style>`  
**D)** `<meta src="estilos.css">`  

> [!success]- Ver respuesta T24
> **B) <link rel="stylesheet" href="estilos.css">**. link rel=stylesheet con href apunta a la hoja externa.

### T25 · ¿Qué atributo identifica el punto de destino de un enlace interno?

- [ ] Respondida y revisada

**A)** `src`  
**B)** `id`  
**C)** `rel`  
**D)** `charset`

> [!success]- Ver respuesta T25
> **B) `id`**. El ejemplo del profesor utiliza `id="punto1"` para identificar el destino.

### T26 · ¿Qué valor de `href` apunta al elemento con `id="punto1"` en la misma página?

- [ ] Respondida y revisada

**A)** `href="punto1"`  
**B)** `href="@punto1"`  
**C)** `href="#punto1"`  
**D)** `href="/punto1"`

> [!success]- Ver respuesta T26
> **C) `href="#punto1"`**. La almohadilla `#` precede al identificador del destino.

### T27 · ¿Qué elemento se utiliza para proponer una descripción de la página a los buscadores?

- [ ] Respondida y revisada

**A)** `<meta name="description" content="...">`  
**B)** `<h1>`  
**C)** `<link rel="stylesheet">`  
**D)** `<script>`

> [!success]- Ver respuesta T27
> **A)**. El atributo `name` identifica el metadato y `content` contiene la descripción.

### T28 · En HTML5, ¿cuál de estas afirmaciones sobre las etiquetas vacías es correcta?

- [ ] Respondida y revisada

**A)** Todas las etiquetas deben terminar siempre en `/>`.  
**B)** Ninguna etiqueta HTML puede contener `/`.  
**C)** La barra antes de `>` es opcional para elementos vacíos.  
**D)** `<script />` sirve para cerrar cualquier script.

> [!success]- Ver respuesta T28
> **C)**. En HTML5 las etiquetas vacías pueden escribirse sin barra final.

---

## 8. Verdadero o falso

Marca V o F antes de desplegar la respuesta.

### VF01 · HTML5 define la estructura, CSS la presentación y JavaScript la interacción dinámica.

- [ ] Respondida y revisada

> [!success]- Ver respuesta VF01
> **Verdadero.** Es la fórmula central de los apuntes.

### VF02 · <!DOCTYPE html> forma parte del contenido que se visualiza dentro de la página.

- [ ] Respondida y revisada

> [!success]- Ver respuesta VF02
> **Falso.** Es una declaración del tipo de documento, no texto visible.

### VF03 · El elemento raíz de un documento HTML5 es <html>.

- [ ] Respondida y revisada

> [!success]- Ver respuesta VF03
> **Verdadero.** html delimita el ejemplar.

### VF04 · lang="es" especifica la codificación UTF-8.

- [ ] Respondida y revisada

> [!success]- Ver respuesta VF04
> **Falso.** lang especifica idioma; charset indica codificación.

### VF05 · La cabecera head contiene información del documento y referencias a recursos externos.

- [ ] Respondida y revisada

> [!success]- Ver respuesta VF05
> **Verdadero.** Incluye metadatos, título, estilos y scripts.

### VF06 · El texto de <title> es normalmente un párrafo visible en el cuerpo.

- [ ] Respondida y revisada

> [!success]- Ver respuesta VF06
> **Falso.** Suele aparecer en la pestaña del navegador.

### VF07 · <style> permite escribir CSS dentro del documento.

- [ ] Respondida y revisada

> [!success]- Ver respuesta VF07
> **Verdadero.** Para CSS interno se usa style.

### VF08 · Para cargar un archivo JS externo en <script> se usa el atributo href.

- [ ] Respondida y revisada

> [!success]- Ver respuesta VF08
> **Falso.** Se usa src, no href.

### VF09 · En HTML5 es imprescindible declarar type="text/javascript" para scripts clásicos.

- [ ] Respondida y revisada

> [!success]- Ver respuesta VF09
> **Falso.** Para JavaScript clásico no es necesario.

### VF10 · El contenido principal de la página se incluye entre <body> y </body>.

- [ ] Respondida y revisada

> [!success]- Ver respuesta VF10
> **Verdadero.** El body contiene el contenido visible.

### VF11 · Un enlace `href="#punto1"` permite navegar al elemento de la página cuyo `id` sea `punto1`.

- [ ] Respondida y revisada

> [!success]- Ver respuesta VF11
> **Verdadero.** Se emplea una referencia a un fragmento del documento.

### VF12 · Los buscadores están obligados a mostrar literalmente el texto de `<meta name="description">`.

- [ ] Respondida y revisada

> [!success]- Ver respuesta VF12
> **Falso.** La descripción puede utilizarse en el resultado de búsqueda, pero el buscador puede elegir otro fragmento.

---

## 9. Preguntas de desarrollo

Intenta contestar sin consultar los apuntes.

### D01 · Explica las funciones de HTML5, CSS y JavaScript en una página web.

- [ ] Respondida y revisada

> [!success]- Ver respuesta D01
> HTML5 proporciona la estructura; CSS aplica los estilos; JavaScript posibilita la interacción dinámica. Fórmula: estructura + estilo + interacción.

### D02 · Define qué es el prólogo de un documento HTML5 y para qué sirve.

- [ ] Respondida y revisada

> [!success]- Ver respuesta D02
> Es la declaración <!DOCTYPE html>. Indica que el documento es HTML y activa el modo estándar del navegador.

### D03 · ¿Qué es el ejemplar y cuál es el elemento raíz?

- [ ] Respondida y revisada

> [!success]- Ver respuesta D03
> El ejemplar es el documento HTML5 propiamente dicho, delimitado por <html> y </html>. Su elemento raíz es html, al que se puede añadir lang="es".

### D04 · Diferencia las secciones head y body.

- [ ] Respondida y revisada

> [!success]- Ver respuesta D04
> head recoge metadatos, título y referencias a recursos, mientras que body contiene el contenido principal que se ve en la página.

### D05 · Explica qué información aportan meta y title.

- [ ] Respondida y revisada

> [!success]- Ver respuesta D05
> meta incorpora metadatos, como charset="utf-8"; title asigna el título del documento que suele aparecer en la pestaña del navegador.

### D06 · Diferencia las hojas de estilo internas y externas y escribe las etiquetas correspondientes.

- [ ] Respondida y revisada

> [!success]- Ver respuesta D06
> Interna: <style> p { color: blue; } </style>. Externa: <link rel="stylesheet" href="estilos.css">.

### D07 · Explica las dos formas de introducir JavaScript presentadas en los apuntes.

- [ ] Respondida y revisada

> [!success]- Ver respuesta D07
> Con archivo externo mediante <script src="archivo.js"></script>, o insertándolo entre <script> y </script>. En HTML5, type="text/javascript" no es obligatorio para JS clásico.

### D08 · Explica para qué sirven rel, href, src, charset y lang, aportando un ejemplo.

- [ ] Respondida y revisada

> [!success]- Ver respuesta D08
> rel: relación del recurso (stylesheet); href: ruta del CSS (estilos.css); src: ruta de JS (archivo.js); charset: codificación (utf-8); lang: idioma (es).

### D09 · Explica cómo crear un enlace a un punto específico del mismo documento HTML.

- [ ] Respondida y revisada

> [!success]- Ver respuesta D09
> Se define un destino con un identificador, por ejemplo `<a id="punto1">Punto1</a>`, y un enlace con `href="#punto1"`, por ejemplo `<a href="#punto1">Ir a punto1</a>`. El valor tras `#` debe coincidir con el `id`.

### D10 · ¿Qué elementos y atributos debe contener una cabecera HTML para cumplir «Ponte a prueba 2»?

- [ ] Respondida y revisada

> [!success]- Ver respuesta D10
> La sección `<head>` debe contener una codificación (`<meta charset="UTF-8">`), un título (`<title>...</title>`), una descripción (`<meta name="description" content="...">`) y la referencia a una hoja CSS (`<link rel="stylesheet" href="estilos.css">`).

---

## 10. Ejercicios prácticos

Escribe el código en un editor antes de mirar las soluciones.

### P01 · Escribe un documento HTML5 mínimo con DOCTYPE, idioma español, cabecera y cuerpo.

- [ ] Resuelto y revisado

> [!success]- Ver solución P01
> ```html
> <!DOCTYPE html>
> <html lang="es">
> <head>
>   <meta charset="utf-8">
>   <title>Mi primera web</title>
> </head>
> <body>
>   <p>Hola</p>
> </body>
> </html>
> ```

### P02 · Añade una hoja de estilos externa denominada estilos.css a la cabecera.

- [ ] Resuelto y revisado

> [!success]- Ver solución P02
> ```html
> <link rel="stylesheet" href="estilos.css">
> ```
> Se inserta dentro de `<head>`.

### P03 · Inserta un script externo llamado app.js.

- [ ] Resuelto y revisado

> [!success]- Ver solución P03
> ```html
> <script src="app.js"></script>
> ```
> En HTML5 clásico no hace falta `type="text/javascript"`.

### P04 · Escribe un bloque CSS interno para que todos los párrafos se vean en azul.

- [ ] Resuelto y revisado

> [!success]- Ver solución P04
> ```html
> <style>
>   p { color: blue; }
> </style>
> ```
> Se puede colocar dentro de `<head>`.

### P05 · Corrige este código: <link rel="stylesheet" src="estilos.css">.

- [ ] Resuelto y revisado

> [!success]- Ver solución P05
> ```html
> <link rel="stylesheet" href="estilos.css">
> ```
> En `<link>` la ruta se especifica con **href**, no con `src`.

### P06 · Corrige este código: <script href="archivo.js"></script>.

- [ ] Resuelto y revisado

> [!success]- Ver solución P06
> ```html
> <script src="archivo.js"></script>
> ```
> Para recursos externos en `<script>` se usa **src**.

### P07 · En el siguiente fragmento, identifica el título, la codificación y la hoja CSS: <head><meta charset="utf-8"><title>Tienda</title><link rel="stylesheet" href="tienda.css"></head>.

- [ ] Resuelto y revisado

> [!success]- Ver solución P07
> Título: **Tienda**. Codificación: **UTF-8**. Hoja externa: **tienda.css**.

### P08 · Compara estos dos fragmentos: <title>Mi web</title> y <h1>Mi web</h1>. ¿Dónde se muestra cada uno?

- [ ] Resuelto y revisado

> [!success]- Ver solución P08
> `title` define el nombre de la pestaña o ventana; `h1` es un encabezado que forma parte del contenido visible del `body`.

### P09 · Caso práctico 2 — Mi página de prueba: las etiquetas

**Enunciado de clase:** «En HTML5, en las etiquetas simples no es necesario cerrarlas con una `/` al final, pero es una recomendación seguir utilizándola por compatibilidad con versiones anteriores. Crea un enlace para acceder a un punto concreto del documento actual».

El material propone el destino `<a id="punto1">Punto1</a>` y el enlace `<a href="#punto1">Ir a punto1</a>`.

- [ ] Resuelto en WebStorm y revisado

**Pasos sugeridos:**
1. Abre tu `index.html` del caso práctico anterior.
2. Añade un enlace al principio del `<body>` y el destino `punto1` más abajo.
3. Guarda, abre en el navegador y pulsa «Ir a punto1».

> [!success]- Ver solución P09
> ```html
> <!DOCTYPE html>
> <html lang="es">
> <head>
>   <meta charset="UTF-8">
>   <title>Mi página de prueba</title>
>   <link rel="stylesheet" href="estilos.css">
> </head>
> <body>
>   <p>Esta es mi página</p>
>   <a href="#punto1">Ir a punto1</a>
>   <div style="height: 100vh;"></div>
>   <a id="punto1">Punto1</a>
> </body>
> </html>
> ```
> La separación con `height: 100vh` sirve **solo para apreciar el salto** al pulsar el enlace. La clave del ejercicio es la coincidencia entre `href="#punto1"` e `id="punto1"`.

### P10 · Ponte a prueba 2 — Creación de una cabecera HTML

**Enunciado de clase:** crea una cabecera `<head>` con **título**, **codificación de caracteres**, **título que se mostrará en buscadores**, **texto que se mostrará debajo de ese título** y **enlace a una hoja de estilos externa**. El material recuerda el uso de `meta`, `name` y `content`.

- [ ] Resuelto en WebStorm y revisado

**Antes de desplegar la solución:** escribe solo la sección `<head>`, reutilizando el proyecto del caso práctico anterior.

> [!success]- Ver solución P10
> ```html
> <head>
>   <meta charset="UTF-8">
>   <title>Mi página de prueba</title>
>   <meta name="description" content="Aprende la estructura básica de una página HTML5.">
>   <link rel="stylesheet" href="estilos.css">
> </head>
> ```
> - `<title>` identifica el documento y suele ser un candidato al título de los resultados de búsqueda.
> - `<meta name="description" content="...">` propone una descripción que puede aparecer debajo del título en buscadores.
> - `<meta charset="UTF-8">` define el juego de caracteres.
> - `<link rel="stylesheet" href="estilos.css">` vincula la hoja de estilos externa.
> - El buscador decide si muestra estos textos literalmente o los sustituye.

---

## 11. Repaso final

### Lista de control

- [ ] Distingo la función de HTML5, CSS y JavaScript.
- [ ] Sé escribir `<!DOCTYPE html>` y explicar el modo estándar.
- [ ] Identifico `<html>` como elemento raíz y entiendo `lang="es"`.
- [ ] Distingo claramente `<head>` y `<body>`.
- [ ] Sé la finalidad de `meta`, `style`, `title`, `link` y `script`.
- [ ] Distingo los atributos `charset`, `rel`, `href`, `src` y `type`.
- [ ] Sé enlazar un CSS externo y un archivo JavaScript.
- [ ] Puedo construir de memoria una página HTML5 completa.
- [ ] Recuerdo que `type="text/javascript"` no es obligatorio para JS clásico en HTML5.
- [ ] Creo un enlace interno usando `id` y `href="#id"`.
- [ ] Construyo una cabecera con `title`, `charset`, `meta name="description"` y `link`.
- [ ] Distingo las etiquetas vacías de los elementos que requieren cierre.

### Resultado del autoexamen

| Bloque | Total | Aciertos | Errores |
|---|---:|---:|---:|
| Tipo test | 28 |  |  |
| Verdadero/falso | 12 |  |  |
| Desarrollo | 10 |  |  |
| Prácticos | 10 |  |  |
| **Total** | **60** |  |  |

**Observaciones / errores a revisar:**

- 
- 
- 

> [!note] Alcance
> Esta nota contiene **2. Estructura de un documento HTML5** y sus dos ejercicios complementarios (**Caso práctico 2** y **Ponte a prueba 2**). La tercera captura empieza **3. Identificación de etiquetas y atributos de HTML5**, que corresponde a **Unidad 2 · Tema 3**, no a esta nota.
