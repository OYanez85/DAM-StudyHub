---
title: "Bytecode, JVM y portabilidad"
asignatura: Entornos de Desarrollo
curso: 1.º DAM
tema: 1
unidad: Desarrollo de software
tipo: apuntes
tags:
  - DAM
  - entornos-de-desarrollo
  - java
  - JVM
  - bytecode
  - portabilidad
---

# Tema 1 — Bytecode, JVM y portabilidad

> [!abstract] Resumen
> Java compila el código fuente a bytecode, que puede ejecutarse mediante una JVM compatible en diferentes plataformas. El empaquetado permite distribuir los componentes de una aplicación en un archivo JAR.

## 1. Del código fuente a la ejecución

El profesor explica que el resultado de la compilación de Java no es directamente código máquina nativo del procesador, sino un código intermedio que entiende la máquina virtual de Java.

```mermaid
flowchart TD
    A[Codigo fuente .java] --> B[Compilador javac]
    B --> C[Bytecode .class]
    C --> D[Empaquetado .jar]
    C --> E[JVM compatible]
    D --> E
    E --> F[Ejecucion en el sistema operativo]
```

### 1.1. Bytecode

- Es el código intermedio generado por el compilador Java.
- Se almacena en archivos `.class`.
- No es texto fuente legible ni código máquina nativo de una arquitectura concreta.
- La JVM lo ejecuta.

Durante la demostración, el profesor abre un archivo `.class` con el Bloc de notas y observa caracteres ilegibles. Esto sucede porque se trata de un archivo binario, no de un documento de texto.

> [!note] Precisión técnica complementaria
> La JVM puede interpretar bytecode y compilarlo a código máquina durante la ejecución mediante JIT. Para inspeccionar bytecode se puede utilizar `javap -c`, en lugar de un editor de texto.

## 2. Java Virtual Machine (JVM)

La **JVM** es el entorno de ejecución del bytecode Java. Existen implementaciones compatibles con sistemas como Windows, Linux y macOS.

```mermaid
flowchart TD
    A[Mismo bytecode Java] --> B[JVM Windows]
    A --> C[JVM Linux]
    A --> D[JVM macOS]
    B --> E[Windows]
    C --> F[Linux]
    D --> G[macOS]
```

> [!important] Concepto de examen
> El bytecode puede ser independiente de la plataforma, mientras que la implementación de la JVM debe ser compatible con el sistema operativo y la arquitectura del equipo.

La portabilidad requiere una versión compatible de Java, las dependencias necesarias y que el programa no dependa de características exclusivas de una plataforma.

## 3. Archivos Java y empaquetado

| Extensión | Contenido | Finalidad |
|---|---|---|
| `.java` | Código fuente | Escribir y modificar el programa |
| `.class` | Bytecode compilado | Ejecución mediante la JVM |
| `.jar` | Archivo que agrupa clases, recursos y metadatos | Distribución de aplicaciones o bibliotecas |

**Packaging** significa empaquetado. Un JAR (Java Archive) facilita la distribución de los componentes de un proyecto.

> [!warning] No confundir
> Un `.class` contiene bytecode. Un `.jar` es un contenedor de archivos, que puede incluir múltiples clases. No todos los JAR son ejecutables por sí mismos.

En la demostración, el profesor buscó un JAR, pero finalmente inspeccionó un archivo `.class`. La grabación no confirma que se generase efectivamente el JAR.

## 4. Estructura de un proyecto Maven

En la demostración aparecen las carpetas `src` (source, fuente) y `target` (destino de compilación).

Ejemplo complementario de estructura habitual:

```text
MiProyecto/
├── pom.xml
├── src/
│   └── main/
│       └── java/
│           └── HolaMundo.java
└── target/
    ├── classes/
    │   └── HolaMundo.class
    └── MiProyecto.jar
```

| Elemento | Función |
|---|---|
| `src` | Archivos fuente del proyecto |
| `target` | Resultados generados durante la construcción |
| `pom.xml` | Configuración del proyecto Maven |
| `target/classes` | Clases compiladas |

### Ejemplo práctico complementario

```java
public class HolaMundo {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}
```

Compilación y ejecución desde el directorio que contiene el archivo:

```bash
javac HolaMundo.java
java HolaMundo
```

Inspección del bytecode:

```bash
javap -c HolaMundo
```

En un proyecto Maven configurado para generar un JAR:

```bash
mvn package
```

Para ejecutar un JAR con punto de entrada configurado y dependencias disponibles:

```bash
java -jar MiProyecto.jar
```

El nombre real del JAR depende de la configuración del proyecto. Ejecutar el programa desde un IDE no implica necesariamente que se haya realizado la fase de empaquetado.

## 5. Portabilidad y multiplataforma

**Portabilidad:** capacidad de trasladar software entre entornos con pocos cambios o ninguno, según el caso.

**Multiplataforma:** capacidad de funcionar en distintas plataformas.

El profesor distingue dos situaciones:

| Situación | Ejemplo | Característica |
|---|---|---|
| Versiones específicas | Microsoft Office para Windows y macOS | Distribuciones adaptadas a cada plataforma |
| Artefacto común | Un JAR compatible | El mismo archivo puede ejecutarse mediante una JVM adecuada |

> [!note] Matización terminológica
> Ambas situaciones pueden describirse como software multiplataforma. El profesor destaca particularmente la portabilidad binaria: reutilizar el mismo artefacto compilado en distintos sistemas.

La expresión habitual asociada a Java es *Write once, run anywhere* (escribir una vez, ejecutar en cualquier lugar), siempre que se cumplan los requisitos de compatibilidad.

## 6. Virtualización de sistemas operativos

El profesor menciona herramientas que permiten probar sistemas operativos en máquinas virtuales sin instalarlos directamente como sistema principal del equipo:

- VMware.
- VirtualBox.
- Hyper-V, de Microsoft.

| JVM | Virtualización de sistemas |
|---|---|
| Ejecuta bytecode Java | Permite ejecutar sistemas operativos invitados |
| Entorno de ejecución de aplicaciones | Entorno virtualizado para un sistema completo |
| Ejemplo: ejecutar un `.class` | Ejemplo: ejecutar Ubuntu dentro de una máquina virtual |

> [!important] No confundir
> La máquina virtual Java y una máquina virtual de VirtualBox o VMware cumplen funciones diferentes.

## 7. Plataforma .NET

El profesor menciona .NET como otra plataforma tecnológica relacionada con la ejecución y portabilidad del software, sin desarrollar su funcionamiento en esta grabación.

> [!info] Ampliación complementaria
> En .NET, lenguajes como C# pueden compilarse a código intermedio CIL, ejecutado mediante el entorno de ejecución de .NET. La portabilidad depende del runtime y de las API utilizadas.

## 8. Conceptos clave para el examen

| Concepto | Definición breve |
|---|---|
| Código fuente | Instrucciones escritas por el programador |
| Compilador | Herramienta que traduce código a otra representación |
| Bytecode | Código intermedio ejecutable mediante una máquina virtual compatible |
| JVM | Máquina virtual que ejecuta bytecode Java |
| JAR | Contenedor para distribuir clases y recursos Java |
| Packaging | Proceso de empaquetado |
| Portabilidad | Capacidad de trasladar software entre entornos |
| Multiplataforma | Capacidad de funcionar en diferentes plataformas |
| Virtualización | Creación de entornos informáticos virtuales |

## 9. Autoevaluación

> [!question]- 1. ¿Qué genera el compilador Java a partir de un archivo `.java`?
> Bytecode almacenado en uno o varios archivos `.class`.

> [!question]- 2. ¿Qué significa JVM?
> Java Virtual Machine, o máquina virtual de Java.

> [!question]- 3. ¿El bytecode es código máquina nativo?
> No. Es una representación intermedia que ejecuta una JVM compatible.

> [!question]- 4. ¿Qué diferencia existe entre `.class` y `.jar`?
> El primero contiene bytecode de una clase; el segundo agrupa archivos y recursos.

> [!question]- 5. ¿Por qué un programa Java puede ejecutarse en Windows y Linux?
> Porque ambos pueden disponer de una JVM compatible con el mismo bytecode, siempre que se satisfagan las dependencias y demás requisitos.

> [!question]- 6. ¿Qué significa packaging?
> Empaquetado de los componentes de una aplicación para su distribución.

> [!question]- 7. ¿Qué contiene la carpeta `target` de Maven?
> Los resultados generados durante la construcción, como las clases compiladas y, cuando procede, el JAR.

> [!question]- 8. ¿Todos los JAR pueden ejecutarse con `java -jar`?
> No. Deben estar configurados como ejecutables y disponer de las dependencias necesarias.

> [!question]- 9. ¿Es lo mismo la JVM que VirtualBox?
> No. La JVM ejecuta bytecode Java; VirtualBox permite virtualizar sistemas operativos completos.

> [!question]- 10. ¿Qué diferencia hay entre distribuir versiones específicas y distribuir un mismo artefacto portable?
> Las versiones específicas se adaptan a cada plataforma; un artefacto portable puede reutilizarse en distintos entornos compatibles.

## 10. Apuntes relacionados

- [[ED - T1 - Lenguajes informaticos, YAML y Netplan]]
- [[ED - T1 - Paradigmas de programacion y arquitectura cliente-servidor]]

## 11. Conclusiones

La compilación a bytecode y la JVM son elementos fundamentales de la portabilidad de Java. Los archivos `.class` representan el código compilado y los `.jar` permiten empaquetar aplicaciones o bibliotecas. La virtualización de sistemas constituye un concepto distinto de la ejecución mediante una JVM.

> [!note] Criterio de elaboración
> Apuntes basados en la transcripción facilitada, clasificados en el Tema 1 por continuidad temática. Se han normalizado los términos reconocidos incorrectamente (.jar, .class, JVM, VMware, Hyper-V), eliminado las digresiones y señalado las precisiones y ejemplos complementarios. No se reproduce la afirmación incidental sobre la implementación de LibreOffice y OpenOffice porque no resulta necesaria para el objetivo de la clase. La mención de Android se omite como ejemplo directo de JVM convencional para evitar confundir su entorno de ejecución con el de Java de escritorio.
