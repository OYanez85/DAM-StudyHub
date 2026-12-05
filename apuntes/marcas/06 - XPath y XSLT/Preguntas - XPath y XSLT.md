---
tags: [examen, tema-06]
estado: pendiente
---

# Preguntas - XPath y XSLT

[[Inicio]] · [[Registro de errores]]

Responde sin desplegar la solución. Marca la casilla cuando puedas contestar correctamente sin ayuda.

## LM-06-01
- [ ] ¿Qué selecciona `/catalogo/libro`?

> [!success]- Ver respuesta
> Los elementos libro hijos del elemento raíz catalogo.

## LM-06-02
- [ ] ¿Qué selecciona `//libro`?

> [!success]- Ver respuesta
> Los elementos libro descendientes del documento, a cualquier profundidad.

## LM-06-03
- [ ] ¿Cómo se seleccionan atributos id de libros?

> [!success]- Ver respuesta
> `//libro/@id`.

## LM-06-04
- [ ] Selecciona libros con precio mayor que 20.

> [!success]- Ver respuesta
> `//libro[precio > 20]`, suponiendo un hijo precio con valor numérico.

## LM-06-05
- [ ] ¿Qué resultado da `count(/catalogo/libro)` si existen tres hijos libro?

> [!success]- Ver respuesta
> 3.

## LM-06-06
- [ ] ¿Qué selecciona `/catalogo/libro[1]`?

> [!success]- Ver respuesta
> El primer hijo libro de catalogo, si existe. XPath utiliza índices desde 1.

## LM-06-07
- [ ] ¿Para qué sirve XSLT?

> [!success]- Ver respuesta
> Transforma documentos XML en otros documentos como XML, HTML o texto.

## LM-06-08
- [ ] Diferencia entre `xsl:value-of` y `xsl:for-each`.

> [!success]- Ver respuesta
> El primero genera texto a partir de una expresión; el segundo procesa una secuencia de nodos o elementos según la versión de XSLT.

## LM-06-09
- [ ] ¿Qué hace `xsl:template match="/"`?

> [!success]- Ver respuesta
> Define una plantilla que coincide con el nodo documento (raíz del árbol).
