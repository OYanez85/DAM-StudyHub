# DAM StudyHub · Campus personal de aprendizaje

Proyecto web de HTML5, CSS3 y JavaScript inspirado en la estructura visual del campus docente. Es un espacio personal, no un sitio oficial del centro. Reúne las materias de DAM y otras formaciones, comenzando por Cisco CCST Networking.

## Abrir la web

Abre `index.html` en el navegador. También puedes probarla localmente desde la carpeta del proyecto con `python -m http.server 8090 --bind 127.0.0.1`. El servidor solo es opcional: el sitio no necesita backend, cuenta de Nextcloud, conexión a Tailscale ni JavaScript para navegar por los enlaces.

## Archivos

- `index.html`: portada con seis tarjetas, descripciones y enlaces HTML a las asignaturas.
- `estilos.css`: diseño adaptable, cuadrícula y estilos de lectura compartidos.
- `script.js`: buscador, filtros por formación y ordenación.
- `mis-apuntes.html`: enlace de compatibilidad para la navegación de las notas exportadas.
- `temario/`: índices y páginas HTML de las notas exportadas localmente, con `lectura.css` y las autoevaluaciones corregidas si se aplicó la reparación anterior.
- `apuntes/`: copias Markdown que las páginas del temario enlazan.
- `.nojekyll`: permite publicar los archivos estáticos en GitHub Pages sin transformación de Jekyll.

La portada muestra el inventario de 88 apuntes de la exportación del 5 de diciembre de 2026. Si se incorporan o eliminan notas, hay que actualizar los índices y las cifras `data-apuntes` y del pie de cada tarjeta en `index.html`. No se sincroniza automáticamente con Nextcloud: esta es una copia independiente.

## Publicación

Revisa los apuntes y sus copias Markdown antes de compartirlos. No publiques información privada, contraseñas, datos de red ni material docente sin autorización. La portada ya no utiliza imágenes ni logotipos del centro; los antiguos archivos `imagenes/` y `asignaturas/` no son necesarios para la nueva portada, pero si estaban en un commit previo, siguen formando parte del historial Git. Revisa ese historial antes del primer push público.

Para GitHub Pages utiliza la rama `main` y la carpeta raíz. Los enlaces son relativos para funcionar también bajo el subdirectorio del repositorio.
