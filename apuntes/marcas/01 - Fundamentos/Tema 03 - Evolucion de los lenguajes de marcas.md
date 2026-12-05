---
tags: [examen, tema-03, material-profesor]
estado: pendiente
fuente: Capturas de los apuntes aportadas el 21-11-2026
unidad: 1
---

# Tema 03 · Evolución de los lenguajes de marcas

[[Inicio]] · [[Tema 02 - Conceptos basicos]] · [[Registro de errores]]

> [!info] Fuente y alcance
> Unidad 1, apartado 3 (A–E). Versión ampliada con las seis nuevas capturas. Preguntas orientativas, no preguntas confirmadas de examen. Se conserva la terminología del material; las simplificaciones técnicas se señalan expresamente.

## A. SGML

**SGML (Standard Generalized Markup Language)** es un estándar de lenguaje de marcado generalizado. Surgió en **1986**, como mejora y ampliación de GML, siguiendo la norma **ISO 8879**.

> [!important] Concepto clave de examen
> SGML es un **metalenguaje**: permite definir otros lenguajes de marcas específicos.

### Características

- Estándar internacional y no propietario.
- Facilita la gestión, publicación e intercambio de documentos digitales.
- Independiente del hardware y del software empleados.
- Permite transferir documentación entre diferentes sistemas operativos, programas de edición y presentación y soportes físicos, sin pérdida de información.
- No incluye instrucciones que determinen por sí mismas cómo se verá el documento en pantalla o impreso: requiere información de estilo adicional.
- Es un marco general abierto que no impone un conjunto concreto de etiquetas.
- Su potencia y flexibilidad van acompañadas de complejidad, lo que explica su desuso general según los apuntes.
- Ha servido de base histórica a lenguajes como HTML, XML y HTML5, según el material.

### Tres propiedades fundamentales

1. Codificación descriptiva.
2. Introducción del concepto de tipo de documento.
3. Independencia del sistema que representa el documento.

### Objetos SGML

| Objeto | Función | Declaración |
|---|---|---|
| Elementos | Etiquetas y atributos locales | `<!ELEMENT ...>` |
| Referencias a entidades | Unidades de contenido; conjuntos de caracteres referibles como una unidad | `<!ENTITY ...>` |

### Componentes de un documento SGML

| Componente | Función |
|---|---|
| Declaración SGML | Define los caracteres, delimitadores, sintaxis y normativa aplicable. Si no se explicita, se recurre a la configuración por defecto descrita en el material. |
| Declaración de tipo de documento (DTD) | Establece la gramática: los nombres de las marcas, el contenido permitido y la estructura. Debe respetar la declaración SGML. |
| Instancia del documento | Documento concreto con texto y marcado, organizado conforme a la DTD. |

La DTD suele estar en un archivo separado con extensión `.dtd`, referenciado desde el documento. Según los apuntes, el parser comprueba las reglas, interpreta etiquetas, resuelve referencias a archivos y ejecuta instrucciones de procesamiento. Si una DTD exige un título y el documento carece de él, no se valida.

### Ejemplo DocBook del material

```sgml
<!DOCTYPE book PUBLIC "-//OASIS//DTD DocBook V3.1//EN" []>
```

- `book`: tipo de documento.
- `PUBLIC`: identificación pública de la DTD DocBook.
- La DTD establece la gramática que se debe respetar.

> [!note] Precisión terminológica
> Los apuntes presentan este ejemplo en la explicación de la declaración SGML. La construcción mostrada es una declaración de tipo de documento (`DOCTYPE`), que no es lo mismo que la declaración SGML propiamente dicha. El ejemplo largo de DocBook muestra una instancia que referencia una DTD, no el contenido de la DTD.

Ejemplo abreviado de instancia, adaptado del código mostrado:

```sgml
<!DOCTYPE book PUBLIC "-//OASIS//DTD DocBook V4.1//EN">
<book lang="es">
  <bookinfo>
    <date>Abril 2021</date>
    <title>Lenguaje de marcas</title>
    <author>
      <firstname>Nombre</firstname>
      <surname>Apellido1 Apellido2</surname>
    </author>
  </bookinfo>
  <chapter id="capitulo1">
    <title>Evolución de los lenguajes de marcas</title>
    <para>Texto...</para>
    <sect1 id="seccion1">
      <title>SGML</title>
      <para>Introducción</para>
    </sect1>
  </chapter>
</book>
```

Para distribuir un documento en varios archivos, el material muestra la declaración de una entidad externa dentro del `DOCTYPE`:

```sgml
<!DOCTYPE book PUBLIC "-//OASIS//DTD DocBook V4.1//EN" [
  <!ENTITY capitulo2.sgml SYSTEM "capitulo2.sgml">
]>
```

La entidad identifica el archivo externo `capitulo2.sgml`; su declaración no inserta por sí sola el contenido. Los apuntes enumeran Vim, Emacs, Bloc de notas, Notepad++, Gedit y Visual Studio Code como editores posibles, y recomiendan VS Code.

### Jerarquía según los apuntes

```mermaid
graph TD
    GML -->|1986 · ISO 8879| SGML
    SGML --> HTML
    SGML --> XML
    XML --> XHTML
```

La figura original coloca a HTML y XML como ramas de SGML, y a XHTML bajo XML. Se añade GML para representar el antecedente indicado en el texto.

## B. HTML

**HTML (HyperText Markup Language)**: lenguaje de marcas hipertextual. En su origen histórico sigue el estándar SGML, tal como se explica en los apuntes.

- La World Wide Web (WWW) fue un proyecto desarrollado por **Tim Berners-Lee** a principios de los años noventa.
- Su objetivo era enlazar grandes volúmenes de información ubicados en distintos sistemas.
- En entornos científicos se buscaba compartir datos, noticias y documentación.
- Para describir esos documentos se creó HTML.
### Dos estándares de partida

- **ASCII**: representación binaria de caracteres del alfabeto latino, caracteres de control y símbolos; facilita el intercambio de texto entre ordenadores.
- **SGML**: aporta la estructura documental.

HTML es más sencillo que SGML porque incorpora los elementos imprescindibles, lo que favoreció su uso en páginas web.

### Inconvenientes según el material

- Conjunto limitado de etiquetas.
- El documento reúne estructura y diseño.
- Limitaciones históricas para mostrar contenido dinámico; las versiones posteriores empiezan a incorporarlo, según el texto.
- Mantenimiento costoso de páginas.
- Adecuado para presentar información, menos orientado a su procesamiento o almacenamiento.

> [!note] Nota de clase
> El material recomienda Visual Studio Code como editor. La explicación de HTML corresponde a su origen histórico; no debe extrapolarse automáticamente a todas sus versiones.

## C. XML

**XML (Extensible Markup Language)**, lenguaje de marcas extensible, aparece en **1996 según los apuntes**. Deriva de SGML y es un metalenguaje que permite definir lenguajes adaptados a diferentes usos. Contiene un subconjunto de la funcionalidad de SGML, con menor complejidad.

Es descriptivo o semántico. Su objetivo es estructurar la información mediante etiquetas propias y una gramática que puede determinar la jerarquía mediante una DTD. El material cita MathML (fórmulas matemáticas), XSL (hojas de estilo) y RDF (descripción de recursos).

### Siete características de XML

1. Permite definir etiquetas propias y asignarles atributos.
2. Los metadatos integrados favorecen la descripción e indexación de información, según el material.
3. Separa la estructura del documento y su diseño.
4. Facilita la exportación a otros formatos, como HTML, PDF y RTF. La figura incluye también DOCX, XLSX y PPTX.
5. Permite compartir documentos entre sistemas operativos y plataformas, incluidas aplicaciones web y bases de datos.
6. Permite utilizar distintos juegos de caracteres, favoreciendo la internacionalización.
7. Es un estándar abierto, de uso libre según los apuntes.

Las recomendaciones XML están disponibles en el W3C (World Wide Web Consortium).

## D. Comparativa XML y HTML

| XML | HTML |
|---|---|
| Metalenguaje | Lenguaje de marcas |
| Subconjunto funcional de SGML | Derivado históricamente de SGML |
| No es un lenguaje de presentación | Orientado a la presentación |
| Describe información | Da formato y muestra información |
| Dinámico, destinado a transferir datos | Estático, destinado a mostrar datos (según la tabla) |
| Permite nuevas marcas | Marcas predefinidas en su estándar |
| Obliga a cerrar etiquetas | Algunas etiquetas pueden omitirse |
| Conserva espacios en blanco según la tabla | Normalmente no conserva todos los espacios al presentar texto |
| Navegador como plataforma de aplicaciones según la tabla | Navegador para mostrar información según la tabla |
| Exige orden estructural | Más tolerante en el procesamiento |
| Interoperabilidad con SGML y HTML | Facilita transferencia de información web |
| **Almacenar y transferir datos** | **Presentar datos** |

> [!warning] Para el examen y para la práctica
> Esta tabla reproduce el enfoque didáctico del profesor. No significa que HTML moderno sea necesariamente estático, que acepte cualquier desorden, ni que XML sea dinámico por sí mismo. Tampoco todos los espacios se conservan en todas las operaciones XML. La separación de estructura y estilo también es posible en HTML moderno. Se distingue la fecha de aparición que indican los apuntes de la fecha de recomendación formal; aquí se pregunta la primera. Un elemento vacío XML puede escribirse como `<elemento/>`.

## E. Comparativa XML y SGML

| XML | SGML |
|---|---|
| Subconjunto funcional de SGML, más sencillo | Muy complejo |
| Documento bien formado sin requerir validación | Requiere validación según el material |
| Uso extendido en diferentes áreas | Uso restringido por su complejidad |
| Compatible con HTML según los apuntes | Sin compatibilidad específica con HTML según la tabla |
| Formato y estilo relativamente fáciles de aplicar | Formato y estilo relativamente difíciles de aplicar |

> [!important] Bien formado no equivale a válido
> Según la comparación, XML introduce la posibilidad de un documento bien formado sin requerir validación. Estar bien formado se refiere a respetar la sintaxis; validar significa comprobar que además se respeta la gramática correspondiente. La afirmación de compatibilidad con HTML en la tabla no implica que cualquier documento HTML sea un documento XML bien formado.

El material utiliza «marca» y «etiqueta» indistintamente a lo largo de las unidades.

## Resumen para memorizar

| Concepto | Dato clave |
|---|---|
| GML | Antecedente de SGML |
| SGML | Metalenguaje, 1986 |
| ISO 8879 | Norma asociada a SGML |
| SGML y presentación | Requiere información de estilo adicional |
| SGML y etiquetas | No impone un conjunto concreto |
| HTML | HyperText Markup Language |
| WWW | World Wide Web |
| Tim Berners-Lee | Desarrollo del proyecto WWW |
| XML y HTML | Ramas de SGML en la figura |
| XHTML | Aparece bajo XML en la figura |
| Tres propiedades SGML | Codificación descriptiva, tipo de documento, independencia del sistema |
| Tres componentes SGML | Declaración SGML, DTD, instancia |
| `<!ELEMENT` / `<!ENTITY` | Declaraciones de elementos / entidades |
| Parser | Comprueba reglas, interpreta etiquetas y resuelve referencias |
| HTML: bases | ASCII y SGML |
| XML | Extensible Markup Language; 1996 según los apuntes |
| XML: tipo | Metalenguaje descriptivo o semántico |
| W3C | World Wide Web Consortium |
| XML vs HTML | Almacenar y transferir / presentar |
| XML vs SGML | Menor complejidad; bien formado sin validación obligatoria |

## Banco de preguntas

Responde antes de desplegar las soluciones. Marca la casilla cuando domines la pregunta.

### Preguntas tipo test (46)

#### LM-03-MP-01
- [ ] ¿En qué año apareció SGML según los apuntes?

  - A) 1980
  - B) 1986
  - C) 1990
  - D) 1996

> [!success]- Ver respuesta
> **B.** En 1986, como mejora y ampliación de GML.

#### LM-03-MP-02
- [ ] ¿Qué norma se asocia a SGML?

  - A) ISO 9001
  - B) ISO 27001
  - C) ISO 8879
  - D) ISO 8601

> [!success]- Ver respuesta
> **C.** ISO 8879.

#### LM-03-MP-03
- [ ] ¿Qué lenguaje fue mejorado y ampliado para dar lugar a SGML?

  - A) GML
  - B) HTML
  - C) XML
  - D) XHTML

> [!success]- Ver respuesta
> **A.** GML.

#### LM-03-MP-04
- [ ] ¿Qué significan las siglas SGML?

  - A) Simple General Markup Language
  - B) Standard Generalized Machine Language
  - C) Structured General Markup Language
  - D) Standard Generalized Markup Language

> [!success]- Ver respuesta
> **D.** Standard Generalized Markup Language.

#### LM-03-MP-05
- [ ] ¿Cómo se define SGML con mayor precisión en el material?

  - A) Un sistema operativo
  - B) Un metalenguaje
  - C) Un editor de texto
  - D) Un lenguaje de programación

> [!success]- Ver respuesta
> **B.** Un metalenguaje que permite definir otros lenguajes de marcas.

#### LM-03-MP-06
- [ ] ¿Cuál es un objetivo común de los lenguajes definidos mediante SGML?

  - A) Impedir el intercambio de documentos
  - B) Depender de un fabricante
  - C) Facilitar la gestión, publicación e intercambio documental
  - D) Obligar al uso de un sistema operativo

> [!success]- Ver respuesta
> **C.** Facilitar la gestión, publicación y el intercambio de documentos digitales.

#### LM-03-MP-07
- [ ] ¿Qué caracteriza a SGML como estándar?

  - A) Internacional y no propietario
  - B) Propietario y exclusivo de un fabricante
  - C) Dependiente de un único sistema operativo
  - D) Exclusivo de impresoras

> [!success]- Ver respuesta
> **A.** Es internacional y no propietario.

#### LM-03-MP-08
- [ ] ¿Qué permite el sistema de codificación de SGML?

  - A) Transferir solo imágenes
  - B) Transferir solo dentro del mismo sistema operativo
  - C) Transferir documentos perdiendo información
  - D) Transferir documentación entre distintos sistemas sin pérdida de información

> [!success]- Ver respuesta
> **D.** Permite intercambiar documentación con diferentes sistemas, software y soportes.

#### LM-03-MP-09
- [ ] ¿Qué necesita un documento SGML para especificar su aspecto visual?

  - A) Una contraseña
  - B) Información adicional relativa al estilo
  - C) Otro sistema operativo
  - D) Un conjunto obligatorio de imágenes

> [!success]- Ver respuesta
> **B.** SGML no determina por sí mismo la presentación.

#### LM-03-MP-10
- [ ] ¿Impone SGML un conjunto concreto de etiquetas?

  - A) Sí, siempre
  - B) Solo para imprimir
  - C) No
  - D) Solo para HTML

> [!success]- Ver respuesta
> **C.** Es un marco abierto que no obliga a utilizar etiquetas concretas.

#### LM-03-MP-11
- [ ] ¿Qué factor explica su desuso general según el texto?

  - A) Su complejidad
  - B) Su incapacidad de transmitir documentos
  - C) La falta de flexibilidad
  - D) Su carácter propietario

> [!success]- Ver respuesta
> **A.** Su carácter abierto aporta complejidad, a pesar de su potencia y flexibilidad.

#### LM-03-MP-12
- [ ] ¿Qué lenguajes aparecen directamente bajo SGML en la figura?

  - A) XHTML y GML
  - B) HTML y XHTML
  - C) GML y XML
  - D) HTML y XML

> [!success]- Ver respuesta
> **D.** HTML y XML.

#### LM-03-MP-13
- [ ] ¿Bajo qué lenguaje aparece XHTML en el esquema?

  - A) HTML
  - B) XML
  - C) GML
  - D) Ninguno

> [!success]- Ver respuesta
> **B.** La figura coloca XHTML bajo XML.

#### LM-03-MP-14
- [ ] ¿Qué significan las siglas HTML?

  - A) HyperText Machine Language
  - B) HyperTransfer Markup Language
  - C) HyperText Markup Language
  - D) HighText Markup Language

> [!success]- Ver respuesta
> **C.** HyperText Markup Language.

#### LM-03-MP-15
- [ ] ¿Quién desarrolló el proyecto WWW según los apuntes?

  - A) Tim Berners-Lee
  - B) Un fabricante de impresoras
  - C) El equipo de Visual Studio Code
  - D) No se identifica en el texto

> [!success]- Ver respuesta
> **A.** Tim Berners-Lee.

#### LM-03-MP-16
- [ ] ¿En qué periodo sitúan los apuntes el desarrollo del proyecto WWW?

  - A) Finales de los años setenta
  - B) Principios de los años ochenta
  - C) Finales de los años noventa
  - D) Principios de los años noventa

> [!success]- Ver respuesta
> **D.** A principios de los años noventa.

#### LM-03-MP-17
- [ ] ¿Cuál era el objetivo del proyecto WWW descrito?

  - A) Crear documentos independientes sin enlaces
  - B) Enlazar información de diferentes sistemas para compartirla
  - C) Diseñar exclusivamente documentos impresos
  - D) Sustituir los sistemas operativos

> [!success]- Ver respuesta
> **B.** Enlazar grandes volúmenes de información distribuidos en diferentes sistemas.

#### LM-03-MP-18
- [ ] ¿Qué editor recomienda el material?

  - A) Word
  - B) LibreOffice Writer
  - C) Visual Studio Code
  - D) Ningún editor

> [!success]- Ver respuesta
> **C.** Visual Studio Code.

#### LM-03-MP-19
- [ ] ¿Cuáles son las tres propiedades de SGML?

  - A) Codificación descriptiva, tipo de documento e independencia del sistema
  - B) Diseño fijo, código binario y dependencia del hardware
  - C) Etiquetas predefinidas, compilación y ejecución
  - D) Estilo, imágenes y bases de datos

> [!success]- Ver respuesta
> **A.** Son las tres enumeradas en el apartado A.

#### LM-03-MP-20
- [ ] ¿Qué declaración se utiliza para declarar un elemento SGML?

  - A) `<!ENTITY`
  - B) `<!DOCTYPE`
  - C) `<!ELEMENT`
  - D) `<meta>`

> [!success]- Ver respuesta
> **C.** `<!ELEMENT` declara un elemento.

#### LM-03-MP-21
- [ ] ¿Qué declaración se utiliza para declarar una entidad?

  - A) `<!ELEMENT`
  - B) `<!ENTITY`
  - C) `<body>`
  - D) `<html>`

> [!success]- Ver respuesta
> **B.** `<!ENTITY` declara una entidad.

#### LM-03-MP-22
- [ ] ¿Cuáles son los tres componentes de un documento SGML?

  - A) HTML, CSS y JavaScript
  - B) ASCII, XML y XHTML
  - C) Etiquetas, atributos y metadatos
  - D) Declaración SGML, DTD e instancia

> [!success]- Ver respuesta
> **D.** Son los tres componentes descritos.

#### LM-03-MP-23
- [ ] ¿Qué especifica la declaración SGML?

  - A) Caracteres, delimitadores y sintaxis
  - B) Solamente el título
  - C) Únicamente los colores
  - D) Solo el texto visible

> [!success]- Ver respuesta
> **A.** Define el marco formal del documento.

#### LM-03-MP-24
- [ ] ¿Qué debe respetar la DTD en SGML?

  - A) El tamaño de la pantalla
  - B) La normalización de la declaración SGML
  - C) La versión del editor
  - D) La hoja de estilo exclusivamente

> [!success]- Ver respuesta
> **B.** La DTD debe ajustarse a la declaración SGML.

#### LM-03-MP-25
- [ ] ¿Qué establece la DTD?

  - A) La resolución de pantalla
  - B) El hardware obligatorio
  - C) La gramática del documento
  - D) La velocidad de red

> [!success]- Ver respuesta
> **C.** Define las marcas, contenidos y estructura permitidos.

#### LM-03-MP-26
- [ ] ¿Qué extensión suele tener el archivo separado de una DTD?

  - A) .css
  - B) .txt
  - C) .html
  - D) .dtd

> [!success]- Ver respuesta
> **D.** El material señala `.dtd`.

#### LM-03-MP-27
- [ ] ¿Cuál es la función del parser?

  - A) Comprobar reglas, interpretar etiquetas y resolver referencias
  - B) Diseñar únicamente el estilo
  - C) Crear una red física
  - D) Traducir el texto a otro idioma

> [!success]- Ver respuesta
> **A.** Es la herramienta de procesamiento y comprobación descrita.

#### LM-03-MP-28
- [ ] Si la DTD exige un título y el documento no lo contiene, ¿qué sucede?

  - A) Se valida siempre
  - B) No será validado
  - C) Se cambia automáticamente el idioma
  - D) Se ignora toda la DTD

> [!success]- Ver respuesta
> **B.** Incumple la gramática requerida.

#### LM-03-MP-29
- [ ] ¿Qué representa la instancia del documento?

  - A) El editor empleado
  - B) La norma ISO aislada
  - C) El documento concreto con marcado y texto
  - D) Una hoja de estilo

> [!success]- Ver respuesta
> **C.** Es el documento organizado según la estructura establecida.

#### LM-03-MP-30
- [ ] ¿Qué palabra aparece en el ejemplo de entidad externa de DocBook?

  - A) CLASS
  - B) STYLE
  - C) PRIVATE
  - D) SYSTEM

> [!success]- Ver respuesta
> **D.** `SYSTEM` identifica el archivo externo en la declaración mostrada.

#### LM-03-MP-31
- [ ] ¿En qué dos estándares se basó HTML según los apuntes?

  - A) ASCII y SGML
  - B) XML y XHTML
  - C) DTD y CSS
  - D) JSON y RDF

> [!success]- Ver respuesta
> **A.** ASCII representa caracteres y SGML aporta estructura.

#### LM-03-MP-32
- [ ] ¿Qué aporta ASCII en el origen de HTML?

  - A) Una gramática documental
  - B) Representación de caracteres y símbolos
  - C) Estilos de impresión
  - D) Etiquetas extensibles

> [!success]- Ver respuesta
> **B.** Permite representar caracteres e intercambiar texto.

#### LM-03-MP-33
- [ ] ¿Por qué se extendió HTML frente a SGML según el texto?

  - A) Porque era más complejo
  - B) Porque exigía software propietario
  - C) Porque era más sencillo e incorporaba elementos imprescindibles
  - D) Porque no permitía enlaces

> [!success]- Ver respuesta
> **C.** La sencillez favoreció su difusión.

#### LM-03-MP-34
- [ ] ¿Cuál es un inconveniente de HTML según el material?

  - A) Permite definir cualquier gramática propia
  - B) No puede mostrar texto
  - C) Es un metalenguaje
  - D) Tiene un conjunto limitado de etiquetas

> [!success]- Ver respuesta
> **D.** El texto destaca el conjunto limitado de marcas.

#### LM-03-MP-35
- [ ] ¿Qué significan las siglas XML?

  - A) Extensible Markup Language
  - B) Extended Machine Language
  - C) External Markup Link
  - D) Executable Markup Language

> [!success]- Ver respuesta
> **A.** Extensible Markup Language.

#### LM-03-MP-36
- [ ] ¿En qué año aparece XML según los apuntes?

  - A) 1986
  - B) 1996
  - C) 1990
  - D) 2006

> [!success]- Ver respuesta
> **B.** 1996 es la fecha indicada en el material.

#### LM-03-MP-37
- [ ] ¿Cuál es la relación entre XML y SGML?

  - A) Son idénticos en complejidad
  - B) XML no guarda relación con SGML
  - C) XML contiene un subconjunto de la funcionalidad de SGML
  - D) SGML deriva de XML

> [!success]- Ver respuesta
> **C.** XML conserva parte de sus capacidades con menor complejidad.

#### LM-03-MP-38
- [ ] ¿Qué tipo de lenguaje es XML según el texto?

  - A) Exclusivamente de presentación
  - B) De programación binaria
  - C) Propietario
  - D) Descriptivo o semántico y metalenguaje

> [!success]- Ver respuesta
> **D.** Describe y estructura información y permite crear lenguajes propios.

#### LM-03-MP-39
- [ ] ¿Qué permite la extensibilidad de XML?

  - A) Crear etiquetas propias y asignarles atributos
  - B) Utilizar solamente etiquetas HTML
  - C) Eliminar todos los atributos
  - D) Impedir nuevas gramáticas

> [!success]- Ver respuesta
> **A.** Es una característica principal.

#### LM-03-MP-40
- [ ] ¿Qué relación existe entre estructura y diseño en XML?

  - A) Son siempre inseparables
  - B) Están separados
  - C) Solo existe diseño
  - D) XML no tiene estructura

> [!success]- Ver respuesta
> **B.** El material destaca su separación.

#### LM-03-MP-41
- [ ] ¿Qué organización publica recomendaciones sobre XML?

  - A) OASIS exclusivamente
  - B) ISO exclusivamente
  - C) W3C
  - D) IEEE exclusivamente

> [!success]- Ver respuesta
> **C.** World Wide Web Consortium.

#### LM-03-MP-42
- [ ] ¿A qué favorece la utilización de distintos juegos de caracteres?

  - A) La dependencia del hardware
  - B) La reducción del número de etiquetas
  - C) El bloqueo de exportaciones
  - D) La internacionalización

> [!success]- Ver respuesta
> **D.** Es una de las siete características indicadas.

#### LM-03-MP-43
- [ ] ¿Cuál es el objetivo principal de XML frente a HTML?

  - A) Almacenar y transferir datos
  - B) Diseñar físicamente la pantalla
  - C) Ejecutar sistemas operativos
  - D) Mostrar exclusivamente imágenes

> [!success]- Ver respuesta
> **A.** HTML se orienta a presentar datos según la comparación.

#### LM-03-MP-44
- [ ] ¿Qué distingue a XML respecto a la validación en la tabla frente a SGML?

  - A) Siempre obliga a validar para estar bien formado
  - B) Puede estar bien formado sin estar validado
  - C) No tiene reglas sintácticas
  - D) No admite documentos estructurados

> [!success]- Ver respuesta
> **B.** Bien formado y validado son conceptos distintos.

#### LM-03-MP-45
- [ ] ¿Cuál es más sencillo según la comparativa XML–SGML?

  - A) SGML
  - B) Ambos idénticos
  - C) XML
  - D) Ninguno

> [!success]- Ver respuesta
> **C.** XML reduce la complejidad de SGML.

#### LM-03-MP-46
- [ ] ¿Qué conjunto de ejemplos se cita en el apartado XML?

  - A) Vim, Emacs y Gedit
  - B) ASCII, ISO y GML
  - C) Word, LibreOffice y OnlyOffice
  - D) MathML, XSL y RDF

> [!success]- Ver respuesta
> **D.** Se mencionan fórmulas matemáticas, hojas de estilo y descripción de recursos.

### Preguntas de desarrollo (17)

#### LM-03-D-01
- [ ] Define SGML e indica su origen.

> [!success]- Ver respuesta
> SGML (Standard Generalized Markup Language) es un metalenguaje surgido en 1986 siguiendo ISO 8879, como mejora y ampliación de GML.

#### LM-03-D-02
- [ ] Explica por qué SGML es un metalenguaje.

> [!success]- Ver respuesta
> Porque permite definir otros lenguajes de marcas específicos.

#### LM-03-D-03
- [ ] Explica la independencia de SGML respecto al hardware y al software.

> [!success]- Ver respuesta
> Permite intercambiar documentación entre distintos sistemas operativos, programas y soportes sin pérdida de información.

#### LM-03-D-04
- [ ] ¿Cómo se determina la presentación de un documento SGML?

> [!success]- Ver respuesta
> Se añade información relativa al estilo, puesto que SGML no determina por sí mismo cómo se verá en pantalla o impreso.

#### LM-03-D-05
- [ ] Relaciona la flexibilidad y la complejidad de SGML.

> [!success]- Ver respuesta
> No impone un conjunto concreto de etiquetas, lo que le da potencia y flexibilidad, pero también complejidad. El texto vincula esta complejidad a su desuso general.

#### LM-03-D-06
- [ ] Describe el origen y objetivo de HTML según el fragmento visible.

> [!success]- Ver respuesta
> Tim Berners-Lee desarrolló el proyecto WWW a principios de los noventa para enlazar información de distintos sistemas y facilitar su intercambio. HTML permitió describir esos documentos.

#### LM-03-D-07
- [ ] Enumera y explica las tres propiedades fundamentales de SGML.

> [!success]- Ver respuesta
> Codificación descriptiva; tipo de documento que establece una gramática; independencia del sistema empleado en la representación.

#### LM-03-D-08
- [ ] Diferencia declaración SGML, DTD e instancia.

> [!success]- Ver respuesta
> La declaración establece el marco formal y sintáctico; la DTD la gramática y estructura; la instancia contiene los datos y marcas concretos.

#### LM-03-D-09
- [ ] Explica la función de los elementos y las entidades, incluyendo sus declaraciones.

> [!success]- Ver respuesta
> Los elementos representan estructuras con etiquetas y atributos; se declaran con `<!ELEMENT ...>`. Las entidades representan unidades referibles de contenido y se declaran con `<!ENTITY ...>`.

#### LM-03-D-10
- [ ] Define parser y explica el ejemplo del título obligatorio.

> [!success]- Ver respuesta
> Comprueba reglas, interpreta marcas y resuelve referencias, entre otras funciones. Si la DTD requiere un título, una instancia sin él incumple la gramática.

#### LM-03-D-11
- [ ] Explica los dos estándares que sirvieron de base a HTML.

> [!success]- Ver respuesta
> ASCII representa caracteres; SGML aporta estructura documental.

#### LM-03-D-12
- [ ] Enumera cinco inconvenientes de HTML según los apuntes.

> [!success]- Ver respuesta
> Conjunto limitado de marcas, unión de estructura y diseño, limitaciones históricas de contenido dinámico, mantenimiento costoso y menor orientación al procesamiento o almacenamiento.

#### LM-03-D-13
- [ ] Define XML e indica su origen, naturaleza y finalidad.

> [!success]- Ver respuesta
> Extensible Markup Language; aparece en 1996 según el material; deriva de SGML; metalenguaje descriptivo o semántico para estructurar información con marcas propias.

#### LM-03-D-14
- [ ] Enumera las siete características principales de XML.

> [!success]- Ver respuesta
> Marcas y atributos propios; metadatos; separación estructura/diseño; exportación a otros formatos; intercambio entre sistemas y plataformas; internacionalización; estándar abierto.

#### LM-03-D-15
- [ ] Compara XML y HTML en cinco aspectos.

> [!success]- Ver respuesta
> XML es metalenguaje, extensible, descriptivo, exige cierre de elementos y se orienta a almacenar/transferir. HTML es lenguaje de marcas con vocabulario definido, orientado a mostrar información, admite omisiones de determinadas etiquetas y presenta datos.

#### LM-03-D-16
- [ ] Compara XML y SGML en cinco aspectos.

> [!success]- Ver respuesta
> XML es más sencillo, puede estar bien formado sin validación, tiene uso más extendido y, según la tabla, compatibilidad con HTML y aplicación de estilo más fácil. SGML es más complejo y de uso más restringido; la tabla destaca la validación.

#### LM-03-D-17
- [ ] Distingue un documento bien formado de uno validado.

> [!success]- Ver respuesta
> Bien formado significa que respeta la sintaxis; validado significa que se ha comprobado además su ajuste a la gramática correspondiente.

### Verdadero o falso (18)

#### LM-03-VF-01
- [ ] SGML es un estándar propietario.

> [!success]- Ver respuesta
> **Falso.** Es internacional y no propietario.

#### LM-03-VF-02
- [ ] SGML establece por sí mismo el aspecto visual final del documento.

> [!success]- Ver respuesta
> **Falso.** Requiere información de estilo adicional.

#### LM-03-VF-03
- [ ] SGML permite definir otros lenguajes de marcas.

> [!success]- Ver respuesta
> **Verdadero.** Es un metalenguaje.

#### LM-03-VF-04
- [ ] SGML obliga a utilizar un conjunto fijo de etiquetas.

> [!success]- Ver respuesta
> **Falso.** Es un marco abierto.

#### LM-03-VF-05
- [ ] El esquema sitúa XHTML bajo XML.

> [!success]- Ver respuesta
> **Verdadero.** Así aparece en la figura del material.

#### LM-03-VF-06
- [ ] El proyecto WWW buscaba facilitar el intercambio de información entre sistemas diferentes.

> [!success]- Ver respuesta
> **Verdadero.** Ese es el objetivo descrito en el texto.

#### LM-03-VF-07
- [ ] SGML incorpora tres componentes: declaración, DTD e instancia.

> [!success]- Ver respuesta
> Verdadero. Son los componentes enumerados.

#### LM-03-VF-08
- [ ] La declaración de una entidad se realiza mediante `<!ELEMENT`.

> [!success]- Ver respuesta
> Falso. Se usa `<!ENTITY`.

#### LM-03-VF-09
- [ ] La DTD establece la gramática del documento.

> [!success]- Ver respuesta
> Verdadero.

#### LM-03-VF-10
- [ ] El parser valida un documento sin título aunque su DTD lo exija.

> [!success]- Ver respuesta
> Falso. Incumple la DTD.

#### LM-03-VF-11
- [ ] HTML se basó en ASCII y SGML según el texto.

> [!success]- Ver respuesta
> Verdadero.

#### LM-03-VF-12
- [ ] XML obliga a utilizar solamente etiquetas predefinidas.

> [!success]- Ver respuesta
> Falso. Permite marcas propias.

#### LM-03-VF-13
- [ ] XML es más complejo que SGML según la comparación.

> [!success]- Ver respuesta
> Falso. Es un subconjunto funcional más sencillo.

#### LM-03-VF-14
- [ ] XML permite la internacionalización mediante distintos juegos de caracteres.

> [!success]- Ver respuesta
> Verdadero.

#### LM-03-VF-15
- [ ] Un documento XML bien formado necesita siempre haber sido validado.

> [!success]- Ver respuesta
> Falso. Son requisitos distintos.

#### LM-03-VF-16
- [ ] El objetivo principal de XML según la tabla es presentar datos.

> [!success]- Ver respuesta
> Falso. Almacenar y transferir datos.

#### LM-03-VF-17
- [ ] W3C significa World Wide Web Consortium.

> [!success]- Ver respuesta
> Verdadero.

#### LM-03-VF-18
- [ ] XML es un estándar abierto según los apuntes.

> [!success]- Ver respuesta
> Verdadero.

### Ejercicios de aplicación (9)

#### LM-03-P-01
- [ ] Completa la secuencia histórica: GML → ___ (año ___, norma ___).

> [!success]- Ver respuesta
> GML → SGML (1986, ISO 8879).

#### LM-03-P-02
- [ ] Reconstruye la jerarquía de SGML, HTML, XML y XHTML, siguiendo la figura.

> [!success]- Ver respuesta
> SGML tiene dos ramas: HTML y XML. De XML sale XHTML.

#### LM-03-P-03
- [ ] Un equipo necesita intercambiar documentos entre sistemas diferentes, manteniendo la información y definiendo el estilo por separado. ¿Qué estándar de estas capturas encaja y por qué?

> [!success]- Ver respuesta
> SGML: permite la transferencia independiente del software y hardware sin pérdida de información y separa la información de estilo.

#### LM-03-P-04
- [ ] Identifica el tipo de documento y la referencia a la DTD en `<!DOCTYPE book PUBLIC "-//OASIS//DTD DocBook V3.1//EN" []>`.

> [!success]- Ver respuesta
> El tipo es `book`; el identificador público de la DTD es `-//OASIS//DTD DocBook V3.1//EN`.

#### LM-03-P-05
- [ ] Una DTD establece que todo libro debe incluir un título. La instancia omite ese elemento. ¿Cuál es el resultado esperado?

> [!success]- Ver respuesta
> El parser detectará el incumplimiento cuando valide el documento contra la DTD.

#### LM-03-P-06
- [ ] Identifica la entidad y el archivo externo en `<!ENTITY capitulo2.sgml SYSTEM "capitulo2.sgml">`.

> [!success]- Ver respuesta
> La entidad se llama `capitulo2.sgml` y hace referencia al archivo externo del mismo nombre.

#### LM-03-P-07
- [ ] Se requiere intercambiar información entre una página web y una base de datos utilizando nombres de etiquetas propios. ¿XML o HTML? Justifica.

> [!success]- Ver respuesta
> XML, porque permite etiquetas propias, estructura de datos e intercambio entre plataformas.

#### LM-03-P-08
- [ ] Un sistema necesita presentar información al usuario en una página web. ¿Cuál es la opción de la tabla XML–HTML?

> [!success]- Ver respuesta
> HTML, por su objetivo de presentar datos.

#### LM-03-P-09
- [ ] Relaciona MathML, XSL y RDF con sus funciones.

> [!success]- Ver respuesta
> MathML: fórmulas matemáticas; XSL: hojas de estilo; RDF: descripción de recursos.

## Trampas de examen

- [ ] No confundir GML con SGML.
- [ ] Recordar 1986 e ISO 8879.
- [ ] Distinguir metalenguaje de lenguaje de marcas específico.
- [ ] No confundir estructura documental y presentación.
- [ ] Recordar la jerarquía de la figura.

- [ ] Memorizar las tres propiedades y los tres componentes de SGML.
- [ ] Distinguir `<!ELEMENT`, `<!ENTITY` y `DOCTYPE`.
- [ ] Recordar ASCII y SGML como bases de HTML.
- [ ] Recordar 1996 como fecha indicada para XML en los apuntes.
- [ ] No confundir documento bien formado y documento validado.
- [ ] Aprender las dos tablas comparativas sin extrapolar sus simplificaciones a todas las tecnologías modernas.

## Repaso final

- [ ] A. SGML
- [ ] B. HTML
- [ ] C. XML
- [ ] D. Comparativa XML y HTML
- [ ] E. Comparativa XML y SGML

