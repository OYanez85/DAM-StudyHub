---
title: "RCS y control de versiones local"
asignatura: Entornos de Desarrollo
curso: "1.º DAM"
tema: 3
tags:
  - DAM
  - entornos-de-desarrollo
  - control-de-versiones
  - RCS
  - Linux
---

# Tema 3 — RCS y control de versiones local

> [!abstract] Resumen
> RCS permite conservar revisiones de archivos, consultar su historial, recuperar contenidos anteriores y comparar modificaciones. La tutoría se centra en `rlog`, `co -p` y `rcsdiff`.

## 1. Revisiones y almacenamiento

RCS (Revision Control System) es un sistema de control de versiones local que conserva el historial de archivos individuales. Cada revisión tiene un identificador, como `1.1`, `1.2` o `1.3`, y puede incluir fecha, autor y comentario de check-in.

El archivo de historial suele tener el sufijo `,v`, por ejemplo `fichero.md,v`. RCS almacena las revisiones de forma eficiente mediante diferencias entre contenidos.

> [!note] Ampliación técnica
> En el tronco principal de RCS se conserva normalmente la revisión más reciente completa y diferencias inversas para reconstruir las anteriores. No es necesario guardar una copia completa independiente por cada revisión.

## 2. Archivos log

Un log registra eventos o actividades. En administración de sistemas permite investigar fallos de servicios, reinicios, problemas de conectividad y otros incidentes. Windows y Linux ofrecen herramientas para consultar estos registros.

En RCS, el historial está centrado en las revisiones del archivo, no en los eventos generales del sistema.

```bash
rlog fichero.md
```

La salida permite consultar la cabecera del archivo RCS, las revisiones, sus fechas, autores y comentarios.

## 3. Consultar una revisión concreta

```bash
co -p1.1 fichero.md,v
co -p1.2 fichero.md,v
```

- `co`: check-out.
- `-p`: imprime el contenido de la revisión en la salida estándar.
- `1.1`: identificador de revisión solicitado, unido a `-p`.

> [!important] Examen
> `co -p1.1 fichero.md,v` permite consultar el contenido de la revisión 1.1 sin sustituir el archivo de trabajo.

El profesor observa que al solicitar una revisión superior a las existentes obtiene la última disponible. No debe interpretarse como una regla universal para cualquier identificador inexistente: conviene consultar `rlog` para conocer las revisiones reales.

## 4. Comparar revisiones

```bash
rcsdiff -r1.1 -r1.2 fichero.md
```

El parámetro `-r` selecciona una revisión. El comando anterior compara dos revisiones del archivo.

> [!note] Ampliación práctica
> `diff` compara archivos, mientras que `rcsdiff` permite comparar revisiones almacenadas en RCS. Se puede utilizar `rcsdiff -u -r1.1 -r1.2 fichero.md` para obtener un formato unificado de diferencias.

## 5. Rutas y ayuda en Linux

| Expresión | Significado |
|---|---|
| `.` | Directorio actual |
| `./fichero.md` | Archivo del directorio actual |
| `fichero.md` | Ruta relativa equivalente en este contexto |
| `clear` | Limpia la pantalla de la terminal |
| `man rcsdiff` | Consulta el manual del comando |
| `man co` | Consulta las opciones de check-out |

Para salir del visor habitual de páginas de manual (`less`), se pulsa `q`.

## 6. Resumen de comandos

| Comando | Finalidad |
|---|---|
| `rlog fichero.md` | Consultar historial |
| `co -p1.1 fichero.md,v` | Mostrar revisión 1.1 |
| `rcsdiff -r1.1 -r1.2 fichero.md` | Comparar revisiones |
| `diff archivo1.md archivo2.md` | Comparar dos archivos |
| `man rcsdiff` | Consultar documentación |

```mermaid
flowchart TD
    A[Archivo de trabajo] --> B[Check-in: registrar cambios]
    B --> C[Historial RCS: fichero.md,v]
    C --> D[rlog: historial]
    C --> E[co -p: consultar revision]
    C --> F[rcsdiff: comparar revisiones]
```

## 7. Ejercicio complementario: crear un historial RCS

> [!example] Ampliación didáctica
> Estos comandos reconstruyen una práctica sencilla; no son una reproducción literal de la demostración, que comienza con un historial ya existente. Se presupone RCS instalado en Linux.

```bash
mkdir -p ~/practica-rcs
cd ~/practica-rcs
printf '# Proyecto\n' > fichero.md
ci -u -t-'Practica RCS' -m'Version inicial' fichero.md
co -l fichero.md
printf '\nNueva linea\n' >> fichero.md
ci -u -m'Segunda revision' fichero.md
rlog fichero.md
co -p1.1 fichero.md,v
rcsdiff -r1.1 -r1.2 fichero.md
```

`ci` registra una revisión; `-u` conserva una copia de trabajo desbloqueada, mientras que `co -l` obtiene una copia bloqueada para editarla. Utiliza un directorio nuevo para evitar interferir con historiales existentes.

## 8. Tipos de control de versiones

La tutoría anticipa los sistemas centralizados y distribuidos. Como ampliación introductoria:

| Modelo | Característica | Ejemplo |
|---|---|---|
| Local | Historial almacenado localmente | RCS |
| Centralizado | Repositorio central compartido | Subversion (SVN) |
| Distribuido | Cada clon ordinario conserva el historial del repositorio | Git |

## 9. Lista de comprobación de la práctica

- [ ] Preparar un entorno Linux con RCS.
- [ ] Crear un archivo y registrar al menos dos revisiones.
- [ ] Añadir comentarios descriptivos a cada check-in.
- [ ] Mostrar el historial mediante `rlog`.
- [ ] Consultar una revisión anterior mediante `co -p`.
- [ ] Comparar revisiones mediante `rcsdiff`.
- [ ] Demostrar también el funcionamiento de `diff`.
- [ ] Documentar los comandos y sus resultados con capturas o vídeo.
- [ ] Comprobar el límite de subida indicado por el profesor: 500 MB.

> [!warning] Entrega
> El profesor acepta capturas de pantalla o una grabación demostrativa. El objetivo es acreditar el funcionamiento de los comandos. La transcripción no contiene el enunciado completo de la actividad.

## 10. Autoevaluación

> [!question]- 1. ¿Qué significa RCS?
> Revision Control System.

> [!question]- 2. ¿Qué identifica la revisión 1.2?
> Una revisión concreta del historial del archivo.

> [!question]- 3. ¿Qué comando muestra el historial?
> `rlog fichero.md`.

> [!question]- 4. ¿Qué hace `co -p1.1 fichero.md,v`?
> Imprime el contenido de la revisión 1.1 en la salida estándar.

> [!question]- 5. ¿Cómo se comparan las revisiones 1.1 y 1.2?
> `rcsdiff -r1.1 -r1.2 fichero.md`.

> [!question]- 6. ¿Qué significa `-r` en rcsdiff?
> Selecciona una revisión.

> [!question]- 7. ¿Cuál es la diferencia entre diff y rcsdiff?
> diff compara archivos; rcsdiff permite comparar revisiones gestionadas por RCS.

> [!question]- 8. ¿Qué representa el sufijo ,v?
> El archivo de historial gestionado por RCS.

> [!question]- 9. ¿Para qué sirven los logs del sistema?
> Para registrar eventos y facilitar el diagnóstico de incidencias.

> [!question]- 10. ¿Qué modelos se estudiarán después del control local?
> El centralizado y el distribuido.

## 11. Apuntes relacionados

- [[ED - T3 - Compresion, copias de seguridad y archivos ISO]]
- [[ED - T2 - Java en Linux, IDE, Docker y Kubernetes]]

## 12. Conclusiones

RCS permite entender los principios básicos del control de versiones: registrar modificaciones, consultar el historial, recuperar revisiones y comparar cambios. El profesor recomienda practicar los comandos en Linux y advierte que su sintaxis puede aparecer en el examen tipo test.

**Criterio de elaboración:** se han corregido errores de reconocimiento de voz en los nombres de comandos. Las explicaciones adicionales sobre almacenamiento, check-in, bloqueo, manuales y modelos de control de versiones se incluyen como ampliación didáctica, no como reproducción literal de la clase. Los comandos del ejercicio complementario no se han ejecutado en esta sesión.
