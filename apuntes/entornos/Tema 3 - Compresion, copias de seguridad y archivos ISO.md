---
title: "Compresión, copias de seguridad y archivos ISO"
asignatura: Entornos de Desarrollo
curso: "1.º DAM"
tema: 3
tipo: apuntes
fuente: Transcripción de clase
tags:
  - DAM
  - entornos-de-desarrollo
  - tema-3
  - linux
  - backups
  - control-de-versiones
aliases:
  - Compresión y backups
---

# T3 — Compresión, copias de seguridad y archivos ISO

> [!abstract] Resumen
> La clase introduce la compresión y el archivado de ficheros, las copias de seguridad en cintas magnéticas y las imágenes ISO. Finalmente, anticipa el estudio de los sistemas de control de versiones RCS, Git y GitHub.

## 1. Compresión de archivos

La compresión permite representar información utilizando menos espacio de almacenamiento. El profesor destaca que los archivos de texto suelen comprimirse bien y que los archivos multimedia pueden requerir herramientas específicas.

### Aclaración técnica complementaria

| Tipo de archivo | Comportamiento habitual |
|---|---|
| Texto (.txt, .java, .xml) | Suele comprimirse bien por sus patrones repetitivos |
| Binario (.class, .exe) | También puede comprimirse; depende de su contenido |
| Imagen JPEG o PNG | Suele estar ya comprimida; el ahorro adicional puede ser pequeño |
| Vídeo MP4 o MKV | Depende del códec y de los parámetros de codificación |
| ZIP, GZ, RAR | Volver a comprimirlos suele aportar poco ahorro |

> [!important]
> No es cierto que los archivos binarios no puedan comprimirse. La eficacia depende de la redundancia de los datos y de si ya están comprimidos.

### Compresión frente a conversión multimedia

- **Sin pérdida:** permite recuperar exactamente los datos originales.
- **Con pérdida:** descarta información para reducir el tamaño, como al recodificar un vídeo con menor resolución o bitrate.
- **Conversión de formato:** cambia la representación o el contenedor; no garantiza una reducción del tamaño.

MKV (Matroska) y MP4 son contenedores multimedia. MKV no implica necesariamente resolución Ultra HD. Cambiar de MKV a MP4 no reduce por sí solo el tamaño.

## 2. Herramientas de compresión en Linux

El profesor presenta **gzip** y **tar** y comenta la disponibilidad de RAR mediante herramientas de línea de comandos en Linux.

| Herramienta | Función | Extensión habitual |
|---|---|---|
| gzip | Comprimir un flujo de datos o fichero | `.gz` |
| tar | Agrupar archivos y directorios | `.tar` |
| tar + gzip | Archivar y comprimir | `.tar.gz`, `.tgz` |
| ZIP | Archivar y comprimir | `.zip` |
| RAR | Archivar y comprimir | `.rar` |
| 7-Zip | Archivar y comprimir | `.7z` |

### TAR: Tape Archive

El nombre procede del uso histórico de cintas magnéticas para archivar información. TAR agrupa archivos y conserva metadatos; por sí solo no comprime.

### Ejemplos prácticos complementarios (Bash)

```bash
# Comprimir conservando el original
gzip -k Prueba.java

# Descomprimir conservando el archivo comprimido
gzip -dk Prueba.java.gz

# Crear un archivo TAR comprimido con gzip
tar -czf proyecto.tar.gz proyecto/

# Listar su contenido sin extraerlo
tar -tzf proyecto.tar.gz

# Extraer en una carpeta de destino existente
mkdir -p restauracion
tar -xzf proyecto.tar.gz -C restauracion/
```

| Opción TAR | Significado |
|---|---|
| `-c` | Crear archivo |
| `-x` | Extraer |
| `-t` | Listar contenido |
| `-z` | Utilizar gzip |
| `-f` | Especificar el archivo |
| `-C` | Cambiar al directorio indicado |

```mermaid
flowchart TD
    A[Archivos del proyecto] --> B[tar: agrupación]
    B --> C[proyecto.tar]
    C --> D[gzip: compresión]
    D --> E[proyecto.tar.gz]
```

## 3. Copias de seguridad en cintas magnéticas

Las cintas magnéticas se han utilizado tradicionalmente para almacenar grandes volúmenes de copias de seguridad. Su característica principal es el **acceso secuencial**: para llegar a una posición puede ser necesario recorrer la cinta.

| Acceso secuencial | Acceso directo o aleatorio |
|---|---|
| Cintas magnéticas | SSD y discos duros |
| Se recorre el soporte hasta la posición deseada | Se accede a bloques sin recorrer todos los anteriores |
| Adecuado para archivado masivo | Adecuado para consultas frecuentes |

## 4. Tipos de copias de seguridad

El profesor menciona tres modalidades y deja pendiente precisar la diferencia entre incremental y diferencial. La siguiente tabla constituye una aclaración complementaria.

| Tipo | Qué copia | Qué se necesita para restaurar |
|---|---|---|
| Completa | Todos los datos seleccionados | La copia completa |
| Incremental | Cambios desde la última copia de la cadena, completa o incremental | Completa y todos los incrementales posteriores necesarios |
| Diferencial | Cambios desde la última copia completa | Completa y último diferencial necesario |

### Ejemplo semanal

Supongamos una copia completa el domingo y cambios A, B y C en los tres días siguientes, sin cambios adicionales.

| Día | Incremental | Diferencial |
|---|---|---|
| Domingo | Completa | Completa |
| Lunes | A | A |
| Martes | B | A + B |
| Miércoles | C | A + B + C |

```mermaid
flowchart TD
    F[Copia completa] --> I1[Incremental 1: A]
    I1 --> I2[Incremental 2: B]
    I2 --> I3[Incremental 3: C]
    F --> D1[Diferencial 1: A]
    F --> D2[Diferencial 2: A y B]
    F --> D3[Diferencial 3: A, B y C]
```

> [!tip] Para el examen
> Incremental = cambios desde la última copia de la cadena. Diferencial = cambios desde la última completa.

## 5. Imágenes ISO

Una imagen ISO es un archivo que representa el contenido y la estructura de un disco óptico. Puede contener un instalador de sistema operativo, software u otros datos.

- Se puede inspeccionar su contenido con herramientas compatibles, como WinRAR.
- Para instalar Ubuntu en una máquina virtual, se conecta la ISO como medio óptico virtual.
- No es necesario extraer sus archivos para arrancar desde ella.
- VMware, VirtualBox y Hyper-V permiten utilizar imágenes ISO como medios virtuales.

> [!warning]
> Una ISO no es necesariamente un archivo comprimido ni contiene necesariamente un sistema operativo. Extraer sus archivos no equivale a conservar un medio de arranque.

```mermaid
flowchart LR
    A[Imagen ISO de Ubuntu] --> B[Unidad óptica virtual]
    B --> C[Arranque de la máquina virtual]
    C --> D[Instalación en disco virtual]
```

## 6. Introducción al control de versiones

La siguiente sesión comenzará con RCS y continuará con los sistemas de versiones. El profesor menciona que algunos alumnos ya han avanzado hasta Git y GitHub.

### Ampliación conceptual

| Tecnología | Finalidad |
|---|---|
| RCS | Sistema de control de versiones habitualmente local y centrado en archivos |
| Git | Sistema distribuido de control de versiones |
| GitHub | Plataforma de alojamiento y colaboración sobre repositorios Git |

> [!note]
> Una copia de seguridad protege frente a la pérdida de datos. El control de versiones registra cambios y facilita la recuperación de revisiones del proyecto. Son herramientas complementarias, no equivalentes.

## 7. Conceptos clave para el examen

- **Compresión:** reducción de la representación de datos.
- **Archivado:** agrupación de archivos en un único fichero.
- **gzip:** herramienta de compresión.
- **TAR:** Tape Archive.
- **Backup:** copia de seguridad.
- **ISO:** imagen de disco.
- **RCS:** Revision Control System.
- **Git:** control de versiones distribuido.

## 8. Autoevaluación

> Las preguntas son material de estudio complementario, no preguntas confirmadas del examen.

<details>
<summary>1. ¿TAR comprime por sí solo?</summary>
No. Agrupa archivos; puede combinarse con gzip para comprimirlos.
</details>

<details>
<summary>2. ¿Se pueden comprimir archivos binarios?</summary>
Sí. La reducción depende del contenido y de la compresión previa.
</details>

<details>
<summary>3. ¿Qué extensión suele tener un TAR comprimido con gzip?</summary>
.tar.gz o .tgz.
</details>

<details>
<summary>4. ¿Qué caracteriza el acceso a una cinta magnética?</summary>
Es fundamentalmente secuencial.
</details>

<details>
<summary>5. ¿Qué contiene una copia completa?</summary>
Todos los datos seleccionados para la copia.
</details>

<details>
<summary>6. ¿Qué diferencia una copia incremental de una diferencial?</summary>
La incremental registra cambios desde la última copia de la cadena; la diferencial, desde la última completa.
</details>

<details>
<summary>7. ¿Qué se necesita para restaurar una cadena incremental?</summary>
La copia completa de referencia y los incrementales posteriores necesarios.
</details>

<details>
<summary>8. ¿Debe extraerse una ISO antes de instalar Ubuntu en una VM?</summary>
No. Se conecta directamente como medio óptico virtual.
</details>

<details>
<summary>9. ¿Git y GitHub son lo mismo?</summary>
No. Git controla versiones; GitHub aloja repositorios y facilita la colaboración.
</details>

<details>
<summary>10. ¿Convertir MKV a MP4 garantiza un archivo más pequeño?</summary>
No. El tamaño depende principalmente de la codificación, bitrate y duración.
</details>

## 9. Lista de comprobación práctica

- [ ] Diferenciar archivado y compresión.
- [ ] Crear un archivo `.tar.gz` de un proyecto Java.
- [ ] Listar su contenido sin extraerlo.
- [ ] Extraerlo en un directorio de pruebas.
- [ ] Diferenciar copias completas, incrementales y diferenciales.
- [ ] Identificar cómo conectar una ISO a una máquina virtual.
- [ ] Revisar RCS, Git y GitHub antes de la siguiente sesión.

## 10. Apuntes relacionados

- [[ED - T2 - Ubuntu Desktop y maquinas virtuales]]
- [[ED - T2 - Java en Linux, IDE, Docker y Kubernetes]]
- [[ED - T2 - Cortocircuito, simulacion de dados y exportacion de proyectos]]
- [[ED - T1 - Ciclo de vida del software y metodologias de desarrollo]]

## 11. Conclusiones e indicaciones del profesor

La clase prepara el estudio del control de versiones mediante conceptos de gestión de archivos. El profesor anima a avanzar de forma autónoma y a utilizar las tutorías para resolver dudas. RCS, Git y GitHub se mencionan, pero no se desarrollan en detalle en este fragmento.

> [!info] Criterio de elaboración
> La ubicación en el Tema 3 se infiere de la secuencia de clases y de la transición a los sistemas de versiones; no se indica el número exacto del apartado. Los comandos Bash, las tablas detalladas, los diagramas y la autoevaluación son ampliaciones didácticas. Se han señalado las precisiones sobre compresión binaria, contenedores multimedia, ISO y backups para evitar reproducir imprecisiones de la exposición oral.
