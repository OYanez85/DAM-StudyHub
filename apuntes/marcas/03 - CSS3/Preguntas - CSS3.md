---
tags: [examen, tema-03]
estado: pendiente
---

# Preguntas - CSS3

[[Inicio]] · [[Registro de errores]]

Responde sin desplegar la solución. Marca la casilla cuando puedas contestar correctamente sin ayuda.

## LM-03-01
- [ ] ¿Cuál es un selector de clase? A) #menu B) .menu C) menu D) @menu

> [!success]- Ver respuesta
> B. `.menu` selecciona elementos con esa clase.

## LM-03-02
- [ ] ¿Qué regla gana si coinciden `p {color:red}` y `.aviso {color:blue}` en `<p class="aviso">`, con mismo origen, capa e importancia?

> [!success]- Ver respuesta
> Azul; el selector de clase tiene mayor especificidad.

## LM-03-03
- [ ] Diferencia entre margin y padding.

> [!success]- Ver respuesta
> Margin es espacio exterior al borde; padding es espacio interior entre contenido y borde.

## LM-03-04
- [ ] ¿Cuál es el ancho exterior sin margen de una caja de 100px, padding 10px a cada lado y borde 2px a cada lado con content-box?

> [!success]- Ver respuesta
> 124px: 100 + 20 + 4.

## LM-03-05
- [ ] ¿Qué cambia `box-sizing: border-box`?

> [!success]- Ver respuesta
> El ancho y alto declarados incluyen padding y borde, no margin.

## LM-03-06
- [ ] ¿Cómo centrar elementos horizontal y verticalmente con Flexbox, con dirección por defecto?

> [!success]- Ver respuesta
> ```css
> .contenedor { display: flex; justify-content: center; align-items: center; }
> ```

## LM-03-07
- [ ] ¿Qué diferencia existe entre Flexbox y Grid?

> [!success]- Ver respuesta
> Flexbox organiza principalmente un eje; Grid permite organizar filas y columnas conjuntamente.

## LM-03-08
- [ ] Escribe una media query que aplique fondo gris hasta 600px.

> [!success]- Ver respuesta
> ```css
> @media (max-width: 600px) { body { background: gray; } }
> ```

## LM-03-09
- [ ] ¿Qué diferencia hay entre `display: none` y `visibility: hidden`?

> [!success]- Ver respuesta
> El primero elimina la caja del layout; el segundo oculta el elemento pero conserva normalmente su espacio.
