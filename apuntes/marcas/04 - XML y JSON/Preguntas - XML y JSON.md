---
tags: [examen, tema-04]
estado: pendiente
---

# Preguntas - XML y JSON

[[Inicio]] · [[Registro de errores]]

Responde sin desplegar la solución. Marca la casilla cuando puedas contestar correctamente sin ayuda.

## LM-04-01
- [ ] ¿Es correcto `<a><b></a></b>` en XML?

> [!success]- Ver respuesta
> No. El anidamiento debe cerrarse en orden inverso: `<a><b></b></a>`.

## LM-04-02
- [ ] ¿Cuántos elementos raíz puede tener un documento XML bien formado?

> [!success]- Ver respuesta
> Uno.

## LM-04-03
- [ ] ¿Son iguales `<Nombre>` y `<nombre>` en XML?

> [!success]- Ver respuesta
> No. XML distingue mayúsculas y minúsculas.

## LM-04-04
- [ ] Corrige `<producto id=5>Pan & leche</producto>`.

> [!success]- Ver respuesta
> ```xml
> <producto id="5">Pan &amp; leche</producto>
> ```

## LM-04-05
- [ ] ¿Qué diferencia hay entre bien formado y válido?

> [!success]- Ver respuesta
> Bien formado cumple la sintaxis XML; válido cumple, además, las restricciones de una DTD o esquema aplicable.

## LM-04-06
- [ ] ¿Para qué sirven los namespaces XML?

> [!success]- Ver respuesta
> Distinguen vocabularios que pueden tener nombres locales iguales, usando identificadores de espacio de nombres.

## LM-04-07
- [ ] ¿Es JSON un lenguaje de marcas?

> [!success]- Ver respuesta
> No en sentido estricto: es un formato textual de intercambio de datos sin etiquetas de marcado.

## LM-04-08
- [ ] ¿Es JSON válido `{"edad": 20,}`?

> [!success]- Ver respuesta
> No. JSON estándar no admite coma final.

## LM-04-09
- [ ] ¿Qué tipos de valores admite JSON?

> [!success]- Ver respuesta
> Objeto, array, cadena, número, booleano y null.

## LM-04-10
- [ ] Convierte `<persona><nombre>Ana</nombre></persona>` a una representación JSON equivalente.

> [!success]- Ver respuesta
> ```json
> {"persona": {"nombre": "Ana"}}
> ```
> Es una posible convención; no existe una única conversión universal.
