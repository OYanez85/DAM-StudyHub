---
titulo: Introducción a la programación
asignatura: Programación
curso: 1.º DAM
tema: 1
sesion: 1
estado: en-desarrollo
tags:
  - DAM/programacion
  - Java
  - algoritmos
---

# Tema 1. Introducción a la programación

> [!abstract] Resumen
> Programar consiste en utilizar un lenguaje de programación para resolver problemas mediante algoritmos. En esta asignatura se utilizará Java y Apache NetBeans como entorno de desarrollo.

## 1. Presentación de la asignatura

- Profesor: Carlos Ramírez.
- Lenguaje elegido: Java.
- Entorno de desarrollo: Apache NetBeans.
- Materiales: documentación complementaria del campus, diapositivas del profesor basadas en la formación oficial de Java, guiones de estudio, ejercicios y recursos de preparación del examen.
- Las tutorías permiten resolver dudas y repasar el contenido de las grabaciones.

## 2. ¿Qué es programar?

**Programar** consiste en utilizar un lenguaje de programación para resolver problemas.

Un **algoritmo** es una secuencia ordenada y finita de instrucciones destinadas a resolver un problema.

### 2.1. Elementos de un algoritmo

| Elemento | Función |
| --- | --- |
| Datos | Información sobre la que se opera. |
| Acciones | Operaciones realizadas sobre los datos. |
| Resultado | Solución obtenida tras ejecutar las operaciones. |

### 2.2. Representación de algoritmos

- **Lenguaje natural:** instrucciones expresadas con palabras.
- **Pseudocódigo:** descripción estructurada de las instrucciones, independiente de un lenguaje concreto.
- **Diagrama de flujo:** representación gráfica de las operaciones y decisiones.

### 2.3. Ejemplo: calcular la edad

Ejemplo didáctico complementario: calcular la edad a partir del año de nacimiento, el año actual y si ya se ha celebrado el cumpleaños.

```text
INICIO
    Leer añoNacimiento
    Leer añoActual
    Leer cumpleañosCelebrado
    edad ← añoActual - añoNacimiento
    SI NO cumpleañosCelebrado ENTONCES
        edad ← edad - 1
    FIN SI
    Mostrar edad
FIN
```

```mermaid
flowchart TD
    A([Inicio]) --> B[/Leer años y si ya ha cumplido años/]
    B --> C[Calcular diferencia de años]
    C --> D{¿Ya ha cumplido años?}
    D -->|Sí| F[/Mostrar edad/]
    D -->|No| E[Restar un año]
    E --> F
    F --> G([Fin])
```

Otro ejemplo mencionado en clase es la preparación de una tortilla de patatas: los ingredientes son los datos y los pasos de la receta son las acciones.

## 3. Lenguajes de programación

En la diapositiva se introducen distintas formas de clasificar los lenguajes: por generaciones, por orientación a objetos y por ejecución en cliente o servidor.

| Criterio | Ejemplos |
| --- | --- |
| Tercera generación (3GL) | C, Java |
| Cuarta generación (4GL) | SQL |
| Orientados a objetos (OOP) | Java, C++, C# |
| Programación procedimental | C |
| Cliente web | JavaScript |
| Servidor web | PHP, Java, ASP (tecnología) |

> [!note] Aclaración técnica complementaria
> HTML es un lenguaje de marcas, no un lenguaje de programación de propósito general. PHP admite programación orientada a objetos y JavaScript también puede ejecutarse en el servidor. Las categorías anteriores no son necesariamente excluyentes.

## 4. ¿Qué necesitamos para programar?

- Buenos manuales y documentación de referencia.
- Un editor de texto o un entorno de desarrollo.
- Las herramientas necesarias para compilar y ejecutar el código.

| Herramienta | Descripción |
| --- | --- |
| Notepad / Notepad++ | Editores de texto. |
| Visual Studio Code | Editor de código extensible. |
| Apache NetBeans | IDE utilizado en la asignatura. |
| IntelliJ IDEA | IDE para Java, entre otros lenguajes. |
| Atom | Editor mencionado en clase, actualmente descontinuado. |
| JDK | Kit de desarrollo de Java que incluye herramientas como `javac` y `java`. |

**IDE:** Integrated Development Environment (entorno de desarrollo integrado).

## 5. Primer programa en Java

Ejemplo de la captura de clase:

```java
public class Prueba {
    public static void main(String[] args) {
        System.out.println("Hello World!");
    }
}
```

Salida:

```text
Hello World!
```

### 5.1. Anatomía del programa

| Elemento | Significado |
| --- | --- |
| `public class Prueba` | Declaración de una clase pública llamada Prueba. |
| `public` | Modificador de acceso público. |
| `static` | El método pertenece a la clase y puede invocarse sin crear una instancia. |
| `void` | El método no devuelve un valor. |
| `main` | Punto de entrada convencional del programa. |
| `String[] args` | Argumentos de línea de comandos. |
| `System.out.println()` | Muestra información en la salida estándar y termina la línea. |
| `;` | Finaliza determinadas instrucciones. |
| `{ }` | Delimitan bloques de código. |

> [!important] Para recordar
> En este ejemplo, el archivo debe llamarse `Prueba.java`, coincidiendo con el nombre de la clase pública. Java distingue mayúsculas y minúsculas.

Como práctica complementaria, se puede compilar y ejecutar desde una terminal con el JDK instalado:

```bash
javac Prueba.java
java Prueba
```

## 6. Documentación oficial de Java (API)

La clase muestra cómo consultar la documentación de Java SE 8, donde se describen paquetes, clases, campos y métodos.

- [Documentación Java SE 8](https://docs.oracle.com/javase/8/docs/api/)
- [Clase System](https://docs.oracle.com/javase/8/docs/api/java/lang/System.html)
- [Clase Math](https://docs.oracle.com/javase/8/docs/api/java/lang/Math.html)
- [Documentación Java SE 21](https://docs.oracle.com/en/java/javase/21/docs/api/)

### 6.1. Clase System

Pertenece al paquete `java.lang`.

| Campo | Función |
| --- | --- |
| `System.out` | Flujo de salida estándar (`PrintStream`). |
| `System.err` | Flujo de salida estándar de errores (`PrintStream`). |

```java
System.out.println("Mensaje normal");
System.err.println("Mensaje de error");
```

### 6.2. Clase Math

Pertenece al paquete `java.lang` y proporciona métodos estáticos para realizar operaciones matemáticas. No necesita una importación explícita.

| Método | Función | Ejemplo | Resultado |
| --- | --- | --- | --- |
| `Math.max(a, b)` | Mayor de dos valores | `Math.max(4, 9)` | `9` |
| `Math.min(a, b)` | Menor de dos valores | `Math.min(4, 9)` | `4` |
| `Math.pow(a, b)` | Potencia | `Math.pow(2, 3)` | `8.0` |
| `Math.sqrt(a)` | Raíz cuadrada | `Math.sqrt(25)` | `5.0` |
| `Math.random()` | Número pseudoaleatorio de tipo `double` | `Math.random()` | Desde 0.0 inclusive hasta 1.0 exclusive |

Otros métodos visibles en las capturas: `hypot`, `log`, `log10`, `log1p`, `incrementExact`, `multiplyExact`, `negateExact`, `getExponent`, `IEEEremainder`, `nextAfter`, `nextDown` y `nextUp`. No se profundiza en ellos en este resumen introductorio.

> [!example] Aplicación práctica complementaria: dado de seis caras
> `int dado = (int) (Math.random() * 6) + 1;`
>
> Genera un número entero entre 1 y 6. Relacionado con la práctica [[Simulador de dados]].

## 7. Preguntas de repaso

> [!question]- ¿Qué es programar?
> Utilizar un lenguaje de programación para resolver problemas.

> [!question]- ¿Qué es un algoritmo?
> Una secuencia ordenada y finita de instrucciones que permite resolver un problema.

> [!question]- ¿Cómo se puede representar un algoritmo?
> Mediante lenguaje natural, pseudocódigo o diagramas de flujo.

> [!question]- ¿Qué elementos necesita un algoritmo?
> Datos y acciones sobre esos datos.

> [!question]- ¿Qué lenguaje y qué IDE se utilizan en la asignatura?
> Java y Apache NetBeans.

> [!question]- ¿Qué diferencia existe entre System.out y System.err?
> El primero corresponde a la salida estándar y el segundo a la salida estándar de errores.

> [!question]- ¿Qué devuelve Math.random()?
> Un valor pseudoaleatorio double mayor o igual que 0.0 y menor que 1.0.

## 8. Temario del campus

La captura del campus muestra los siguientes once temas. Los enlaces son referencias internas previstas para desarrollar conforme avancemos en la asignatura.

1. Tema 1. Introducción a la programación (esta nota).
2. [[Tema 02 - Introducción a la orientación a objetos]]
3. [[Tema 03 - Identificación de los elementos de un programa informático]]
4. [[Tema 04 - Utilización de objetos]]
5. [[Tema 05 - Uso de estructuras de control]]
6. [[Tema 06 - Desarrollo de clases]]
7. [[Tema 07 - Aplicación de las estructuras de almacenamiento]]
8. [[Tema 08 - Utilización avanzada de clases]]
9. [[Tema 09 - Control y manejo de excepciones]]
10. [[Tema 10 - Colecciones de datos]]
11. [[Tema 11 - Lectura y escritura de información]]

## 9. Fuentes y alcance

- Transcripción de la primera sesión de Programación.
- Capturas de las diapositivas, primer programa Java, documentación de System y Math, e índice del campus.
- La transcripción termina al introducir la pregunta «¿Qué es programar?». Los contenidos técnicos posteriores proceden de las capturas; las explicaciones adicionales, ejemplos y preguntas de repaso se han elaborado como apoyo didáctico. La nota queda abierta a ampliación con las siguientes grabaciones.
