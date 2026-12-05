---
tags: [examen, tema-02]
estado: pendiente
---

# Preguntas - HTML5

[[Inicio]] · [[Registro de errores]]

Responde sin desplegar la solución. Marca la casilla cuando puedas contestar correctamente sin ayuda.

## LM-02-01
- [ ] ¿Qué función tiene `<!DOCTYPE html>`?

> [!success]- Ver respuesta
> Indica al navegador que debe usar el modo estándar de HTML moderno.

## LM-02-02
- [ ] ¿Dónde va el título de la pestaña? A) body B) title dentro de head C) h1 D) footer

> [!success]- Ver respuesta
> B. `title` pertenece a `head`.

## LM-02-03
- [ ] ¿Qué diferencia hay entre `div` y `section`?

> [!success]- Ver respuesta
> `div` es un contenedor genérico; `section` representa una sección temática, normalmente con encabezado.

## LM-02-04
- [ ] ¿Qué atributo proporciona texto alternativo a una imagen?

> [!success]- Ver respuesta
> `alt`. Una imagen puramente decorativa normalmente usa `alt=""`.

## LM-02-05
- [ ] Escribe un enlace a `https://example.com` con texto Visitar.

> [!success]- Ver respuesta
> ```html
> <a href="https://example.com">Visitar</a>
> ```

## LM-02-06
- [ ] ¿Qué diferencia existe entre `ul` y `ol`?

> [!success]- Ver respuesta
> `ul` representa una lista sin orden significativo y `ol` una lista ordenada; ambas contienen `li`.

## LM-02-07
- [ ] ¿Cómo vinculas una etiqueta a un campo de formulario?

> [!success]- Ver respuesta
> ```html
> <label for="correo">Correo</label>
> <input id="correo" name="correo" type="email">
> ```
> El valor de `for` coincide con `id`.

## LM-02-08
- [ ] ¿Qué diferencia hay entre GET y POST en un formulario?

> [!success]- Ver respuesta
> GET envía datos en la URL y se utiliza para operaciones de lectura; POST suele enviarlos en el cuerpo. POST no implica cifrado: se necesita HTTPS.

## LM-02-09
- [ ] ¿Qué hace `required` en un campo?

> [!success]- Ver respuesta
> Activa una restricción de validación del navegador; no sustituye la validación en el servidor.

## LM-02-10
- [ ] ¿Qué etiquetas representan una tabla, una fila y una celda de encabezado?

> [!success]- Ver respuesta
> `table`, `tr` y `th`, respectivamente.
