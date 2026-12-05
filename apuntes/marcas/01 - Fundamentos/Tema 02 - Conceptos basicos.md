---
tags: [examen, tema-02, material-profesor]
estado: pendiente
fuente: Capturas de los apuntes aportadas el 21-11-2026
unidad: 1
---
# Tema 02 · Conceptos básicos

[[Inicio]] · [[Tema 01 - Tipos y caracteristicas de los lenguajes de marcas]] · [[Registro de errores]]

> [!info] Fuente y alcance
> Unidad 1, apartado 2 (A–D): etiquetas o marcas, elementos, atributos y metadatos. Preguntas orientativas derivadas de las siete capturas del material de clase. No son preguntas confirmadas de un examen real. Las reglas sobre omisión de etiquetas y mayúsculas se estudian en el contexto HTML indicado en los apuntes.

## A. Etiquetas o marcas

Las marcas son códigos añadidos al texto para establecer su formato de visualización, su impresión o su estructura. Se añaden al texto, pero no forman parte de su contenido textual. Cada lenguaje tiene su propia colección de marcas, clasificación y significado.

| Tipo de etiqueta | Inicio | Final | Ejemplo |
|---|---|---|---|
| Apertura | `<` | `>` | `<p>` |
| Cierre | `</` | `>` | `</p>` |
| Vacía (forma descrita en los apuntes) | `<` | `/>` | `<linea/>` |

```html
<p>Contenido del párrafo</p>
```

- `<p>`: etiqueta de apertura.
- `Contenido del párrafo`: contenido.
- `</p>`: etiqueta de cierre.
- Las marcas pueden ser **etiquetas o referencias a entidades**.
- Se pueden combinar marcas de diferentes lenguajes; la necesidad de una etiqueta de cierre depende del lenguaje.
- En HTML, el navegador interpreta igual `<HTML>` y `<html>`; se recomienda utilizar minúsculas.

## B. Elementos

Un elemento representa una estructura lógica completa o un comportamiento concreto. Ejemplos: párrafo, lista, tabla o imagen.

La estructura habitual de un elemento con contenido es: **etiqueta inicial + contenido + etiqueta final**.

```html
<ul>
    <li><p>Contenido 1 de la lista</p></li>
    <li><p>Contenido 2 de la lista</p></li>
</ul>
```

Ejemplo equivalente al de los apuntes, escribiendo también los cierres de `li` para visualizar el anidamiento. El original omite esos cierres.

- `ul` representa la lista; `li`, cada ítem; `p`, cada párrafo.
- Según el material, en HTML ciertas etiquetas de cierre, como las de `li` y `p`, pueden omitirse en determinados contextos. También pueden omitirse ciertas etiquetas iniciales, como `head` y `body`, cuando se cumplen las condiciones del lenguaje.
- Los apuntes relacionan la obligatoriedad de las etiquetas con la DTD (declaración de tipo de documento). Esta es la formulación del temario.
- Un elemento vacío, como `br`, no tiene contenido ni etiqueta final y representa un comportamiento concreto: salto de línea.

**Elementos vacíos enumerados en los apuntes:** `area`, `base`, `br`, `col`, `embed`, `hr`, `img`, `input`, `link`, `meta`, `param`, `source`, `track`, `wbr`.

> [!important] Diferencia esencial
> Una etiqueta es una marca concreta. Un elemento es la estructura lógica completa o el comportamiento que representa. No son sinónimos.

## C. Atributos

Los elementos pueden tener atributos con valores asignados por defecto o por el programador. Los apuntes presentan valores entre comillas dobles o simples.

- Se escriben dentro de las etiquetas de apertura o vacías, nunca en las etiquetas de cierre.
- Si existen varias parejas atributo/valor, se separan por espacios.
- El orden de los atributos es indiferente en los ejemplos del temario.

```html
<html lang="es">
<meta charset="utf-8">
<meta name="author" content="Nombre del autor" />
```

| Atributo | Valor del ejemplo | Significado |
|---|---|---|
| `lang` | `es` | Lengua: español |
| `charset` | `utf-8` | Codificación de caracteres |
| `name` | `author` | Identifica el tipo de metadato |
| `content` | `Nombre del autor` | Contiene la información del metadato |

## D. Metadatos

Los metadatos proporcionan información sobre los propios datos. En una página HTML pueden describir el tema, la descripción, la codificación o las palabras que describen la página.

Los buscadores los utilizan para conocer información de la página; según los apuntes, definirlos correctamente favorece su indexación.

El elemento HTML asociado es `meta`.

```html
<meta name="author" content="Nombre del autor" />
```

`name` identifica que la información es la autoría y `content` proporciona el nombre del autor.

## Banco de preguntas

Responde sin abrir la solución y marca la casilla cuando domines cada pregunta.

### Preguntas tipo test (22)

#### LM-02-MP-01
- [ ] ¿Para qué se añaden las marcas al texto?

  - A) Para sustituir todo el contenido
  - B) Para establecer visualización, impresión o estructura
  - C) Para cifrar obligatoriamente el texto
  - D) Para eliminar su estructura

> [!success]- Ver respuesta
> **B.** Permiten establecer el formato de visualización, la impresión o la estructura.

#### LM-02-MP-02
- [ ] Según los apuntes, ¿cuáles son los dos tipos de marcas?

  - A) Elementos y atributos
  - B) Atributos y metadatos
  - C) Etiquetas y referencias a entidades
  - D) Listas y párrafos

> [!success]- Ver respuesta
> **C.** Etiquetas y referencias a entidades.

#### LM-02-MP-03
- [ ] ¿Cuál es una etiqueta de apertura?

  - A) `</p>`
  - B) `<linea/>`
  - C) `p>`
  - D) `<p>`

> [!success]- Ver respuesta
> **D.** `<p>` empieza con `<` y termina con `>`.

#### LM-02-MP-04
- [ ] ¿Cuál es una etiqueta de cierre?

  - A) `</p>`
  - B) `<p>`
  - C) `<linea/>`
  - D) `<p/>`

> [!success]- Ver respuesta
> **A.** `</p>` empieza con `</` y termina con `>`.

#### LM-02-MP-05
- [ ] ¿Cuál representa una etiqueta vacía en la sintaxis descrita en el apartado A?

  - A) `</linea>`
  - B) `<linea/>`
  - C) `<linea>`
  - D) `linea`

> [!success]- Ver respuesta
> **B.** `<linea/>` termina en `/>`.

#### LM-02-MP-06
- [ ] En `<p>Hola</p>`, ¿qué constituye el contenido?

  - A) `<p>`
  - B) `</p>`
  - C) `Hola`
  - D) Las dos etiquetas

> [!success]- Ver respuesta
> **C.** `Hola` es el contenido delimitado por las marcas.

#### LM-02-MP-07
- [ ] ¿Qué grafía se recomienda para las etiquetas HTML en estos apuntes?

  - A) Solo mayúsculas
  - B) Alternar mayúsculas y minúsculas
  - C) Usar números
  - D) Minúsculas

> [!success]- Ver respuesta
> **D.** Se recomienda utilizar minúsculas.

#### LM-02-MP-08
- [ ] ¿Qué representa un elemento?

  - A) Una estructura lógica completa o un comportamiento concreto
  - B) Exclusivamente un atributo
  - C) Solo una etiqueta de cierre
  - D) Únicamente texto sin marcas

> [!success]- Ver respuesta
> **A.** Es una estructura lógica completa o un comportamiento concreto.

#### LM-02-MP-09
- [ ] ¿Cuál es la estructura habitual de un elemento con contenido?

  - A) Atributo + etiqueta final
  - B) Etiqueta inicial + contenido + etiqueta final
  - C) Contenido + atributo exclusivamente
  - D) Dos etiquetas finales

> [!success]- Ver respuesta
> **B.** Etiqueta inicial, contenido y etiqueta final.

#### LM-02-MP-10
- [ ] ¿Qué etiqueta de cierre se omite en el ejemplo de lista de los apuntes?

  - A) `</ul>`
  - B) `</html>`
  - C) `</li>`
  - D) `</p>`

> [!success]- Ver respuesta
> **C.** El ejemplo original omite `</li>`, aunque escribe los cierres de `p`.

#### LM-02-MP-11
- [ ] ¿Qué pareja incluye elementos cuyas etiquetas iniciales pueden omitirse en determinados casos de HTML?

  - A) `img` y `br`
  - B) `meta` y `link`
  - C) `input` y `hr`
  - D) `head` y `body`

> [!success]- Ver respuesta
> **D.** `head` y `body`, según las condiciones del lenguaje.

#### LM-02-MP-12
- [ ] ¿Qué comportamiento representa `br`?

  - A) Salto de línea
  - B) Creación de una lista
  - C) Definición de autor
  - D) Cambio de idioma

> [!success]- Ver respuesta
> **A.** Salto de línea; no tiene contenido ni etiqueta final.

#### LM-02-MP-13
- [ ] ¿Qué grupo está formado solo por elementos vacíos enumerados en los apuntes?

  - A) `p`, `ul`, `li`
  - B) `img`, `br`, `meta`
  - C) `head`, `body`, `p`
  - D) `ul`, `img`, `li`

> [!success]- Ver respuesta
> **B.** `img`, `br` y `meta` figuran en el listado de elementos vacíos.

#### LM-02-MP-14
- [ ] ¿Dónde pueden incluirse atributos?

  - A) Solo en etiquetas de cierre
  - B) Fuera de los delimitadores
  - C) En etiquetas de apertura y vacías
  - D) Únicamente dentro del texto visible

> [!success]- Ver respuesta
> **C.** En etiquetas de apertura y vacías, no de cierre.

#### LM-02-MP-15
- [ ] ¿Cómo se separan varias parejas atributo/valor?

  - A) Con una coma obligatoria
  - B) Con punto y coma
  - C) Con una barra inclinada
  - D) Con un espacio en blanco

> [!success]- Ver respuesta
> **D.** Con espacios en blanco.

#### LM-02-MP-16
- [ ] ¿Qué importancia tiene el orden de los atributos en los ejemplos del temario?

  - A) Es indiferente
  - B) Siempre debe ser alfabético
  - C) `content` debe aparecer primero
  - D) `lang` debe ir al final

> [!success]- Ver respuesta
> **A.** El orden es indiferente.

#### LM-02-MP-17
- [ ] ¿Qué indica `lang="es"`?

  - A) La codificación UTF-8
  - B) La lengua española
  - C) El autor de la página
  - D) El nombre del archivo

> [!success]- Ver respuesta
> **B.** `lang` indica la lengua, `es` corresponde al español.

#### LM-02-MP-18
- [ ] ¿Qué indica `charset="utf-8"`?

  - A) El idioma del autor
  - B) Los derechos de autor
  - C) La codificación de caracteres
  - D) El título de la página

> [!success]- Ver respuesta
> **C.** La codificación de caracteres UTF-8.

#### LM-02-MP-19
- [ ] ¿Qué son los metadatos?

  - A) Etiquetas de cierre obligatorias
  - B) Datos que sustituyen al contenido
  - C) Únicamente el texto de los párrafos
  - D) Información sobre los propios datos

> [!success]- Ver respuesta
> **D.** Proporcionan información sobre los propios datos.

#### LM-02-MP-20
- [ ] ¿Qué elemento HTML está asociado a los metadatos en los apuntes?

  - A) `meta`
  - B) `p`
  - C) `li`
  - D) `br`

> [!success]- Ver respuesta
> **A.** El elemento `meta`.

#### LM-02-MP-21
- [ ] En `<meta name="author" content="Ana" />`, ¿qué atributo contiene el nombre del autor?

  - A) `name`
  - B) `content`
  - C) `charset`
  - D) `lang`

> [!success]- Ver respuesta
> **B.** `content` contiene `Ana`; `name` identifica el tipo de metadato.

#### LM-02-MP-22
- [ ] Según los apuntes, ¿para qué utilizan los buscadores los metadatos?

  - A) Para cerrar las etiquetas HTML
  - B) Para cambiar la codificación automáticamente
  - C) Para conocer información principal de la página y favorecer su indexación
  - D) Para eliminar el contenido

> [!success]- Ver respuesta
> **C.** Para identificar información como la temática y descripción de la página y favorecer su indexación.

### Preguntas de desarrollo breve (8)

#### LM-02-MP-23
- [ ] Define qué es una marca.

> [!success]- Ver respuesta
> Código añadido al texto para establecer su formato de visualización, impresión o estructura, sin formar parte del contenido textual.

#### LM-02-MP-24
- [ ] Enumera los tres tipos de etiquetas con un ejemplo de cada una.

> [!success]- Ver respuesta
> Apertura: `<p>`; cierre: `</p>`; vacía: `<linea/>`.

#### LM-02-MP-25
- [ ] Explica la diferencia entre etiqueta y elemento.

> [!success]- Ver respuesta
> Una etiqueta es una marca; un elemento representa la estructura lógica completa o un comportamiento concreto.

#### LM-02-MP-26
- [ ] Explica cuándo puede omitirse una etiqueta en HTML según el material y cita ejemplos.

> [!success]- Ver respuesta
> Depende del lenguaje y del contexto. El material cita cierres de `li` y `p`, y etiquetas iniciales de `head` y `body`.

#### LM-02-MP-27
- [ ] ¿Qué es un elemento vacío? Da tres ejemplos.

> [!success]- Ver respuesta
> Un elemento sin contenido ni etiqueta final, como `br`, `img` y `meta`.

#### LM-02-MP-28
- [ ] Resume las reglas de escritura de los atributos.

> [!success]- Ver respuesta
> Dentro de la etiqueta de apertura o vacía, con valores según la sintaxis del temario, separados por espacios; no en etiquetas de cierre. Su orden es indiferente.

#### LM-02-MP-29
- [ ] Define metadatos y explica su función en una página web.

> [!success]- Ver respuesta
> Información sobre los propios datos: tema, descripción, codificación, etc. Ayuda a describir la página y a los buscadores a conocerla e indexarla.

#### LM-02-MP-30
- [ ] Explica la diferencia entre los atributos `name` y `content` del ejemplo de autoría.

> [!success]- Ver respuesta
> `name="author"` identifica qué información se declara; `content` contiene el nombre del autor.

### Verdadero o falso (6)

#### LM-02-MP-31
- [ ] Las marcas añadidas forman parte del contenido textual.

> [!success]- Ver respuesta
> Falso. Se añaden al texto, pero se distinguen de su contenido.

#### LM-02-MP-32
- [ ] En HTML, `<HTML>` y `<html>` se interpretan igual según el material.

> [!success]- Ver respuesta
> Verdadero. Los apuntes recomiendan minúsculas.

#### LM-02-MP-33
- [ ] Todas las etiquetas HTML requieren obligatoriamente un cierre explícito.

> [!success]- Ver respuesta
> Falso. Algunas pueden omitirse en ciertos contextos y los elementos vacíos no tienen cierre.

#### LM-02-MP-34
- [ ] Los atributos pueden aparecer en una etiqueta de cierre.

> [!success]- Ver respuesta
> Falso. Solo en etiquetas de apertura o vacías.

#### LM-02-MP-35
- [ ] En los ejemplos del temario, cambiar el orden de los atributos modifica su significado.

> [!success]- Ver respuesta
> Falso. El orden es indiferente.

#### LM-02-MP-36
- [ ] El elemento `meta` es un elemento vacío.

> [!success]- Ver respuesta
> Verdadero. Está incluido en la lista de elementos vacíos.

### Ejercicios prácticos (6)

#### LM-02-MP-37
- [ ] Identifica apertura, contenido y cierre en `<p>Lenguajes de marcas</p>`.

> [!success]- Ver respuesta
> Apertura: `<p>`; contenido: `Lenguajes de marcas`; cierre: `</p>`. El conjunto constituye el elemento párrafo.

#### LM-02-MP-38
- [ ] Corrige la posición incorrecta del atributo: `<p>Hola</p lang="es">`.

> [!success]- Ver respuesta
> `<p lang="es">Hola</p>`. El atributo debe ir en la etiqueta de apertura.

#### LM-02-MP-39
- [ ] Escribe el elemento que declara la codificación UTF-8.

> [!success]- Ver respuesta
> `<meta charset="utf-8">`.

#### LM-02-MP-40
- [ ] Escribe el metadato de autoría para una autora llamada Ana.

> [!success]- Ver respuesta
> `<meta name="author" content="Ana" />`.

#### LM-02-MP-41
- [ ] Identifica los atributos y valores de `<meta content="Ana" name="author" />`. ¿Importa el orden?

> [!success]- Ver respuesta
> `content` = `Ana`; `name` = `author`. El orden es indiferente.

#### LM-02-MP-42
- [ ] Identifica las estructuras de `<ul><li><p>Uno</p></li><li><p>Dos</p></li></ul>`.

> [!success]- Ver respuesta
> Una lista `ul`, dos ítems `li` y dos párrafos `p`, anidados. Total: cinco elementos.

## Repaso final

- [ ] Distingo marca, etiqueta, elemento y atributo.
- [ ] Reconozco las tres formas de etiqueta.
- [ ] Identifico elementos vacíos y casos de omisión de etiquetas del ejemplo HTML.
- [ ] Sé escribir `lang`, `charset`, `name` y `content`.
- [ ] Puedo explicar qué son los metadatos y para qué sirven.

> [!tip] Revisión
> Registra las preguntas falladas en [[Registro de errores]] utilizando sus identificadores LM-02-MP.
