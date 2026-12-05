---
tags: [examen, tema-07]
estado: pendiente
---

# Preguntas - JavaScript y DOM

[[Inicio]] · [[Registro de errores]]

Responde sin desplegar la solución. Marca la casilla cuando puedas contestar correctamente sin ayuda.

## LM-07-01
- [ ] ¿Qué es el DOM?

> [!success]- Ver respuesta
> Una representación en árbol de un documento que permite acceder a sus nodos y modificarlos mediante interfaces de programación.

## LM-07-02
- [ ] ¿Qué devuelve `document.querySelector(".aviso")`?

> [!success]- Ver respuesta
> El primer elemento que coincide con el selector, o null.

## LM-07-03
- [ ] ¿Qué diferencia existe entre `querySelector` y `querySelectorAll`?

> [!success]- Ver respuesta
> El primero devuelve un elemento o null; el segundo una NodeList estática de coincidencias.

## LM-07-04
- [ ] ¿Cómo cambias el texto de un elemento con id salida?

> [!success]- Ver respuesta
> ```javascript
> document.getElementById("salida").textContent = "Hola";
> ```
> Suponiendo que el elemento existe.

## LM-07-05
- [ ] ¿Cómo registras un evento click sobre un botón `btn`?

> [!success]- Ver respuesta
> ```javascript
> btn.addEventListener("click", () => console.log("Pulsado"));
> ```

## LM-07-06
- [ ] ¿Qué método crea un elemento sin insertarlo todavía en el DOM?

> [!success]- Ver respuesta
> `document.createElement()`.

## LM-07-07
- [ ] ¿Qué diferencia hay entre `textContent` e `innerHTML` al asignar texto?

> [!success]- Ver respuesta
> textContent inserta texto literal; innerHTML interpreta marcado HTML. Evita innerHTML con contenido no confiable.

## LM-07-08
- [ ] ¿Qué hace `element.classList.toggle("activo")`?

> [!success]- Ver respuesta
> Añade la clase si no existe y la elimina si existe, salvo que se especifique un segundo argumento.
