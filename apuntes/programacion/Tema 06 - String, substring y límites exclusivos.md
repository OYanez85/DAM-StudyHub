---
asignatura: Programación
curso: 1º DAM
tema: 4
tipo: repaso
estado: parcial
tags:
  - java
  - string
  - substring
  - examen
---

# String, substring y límites exclusivos

[[Inicio - Programación]] | [[Repaso - String, Random y estructuras de control]]

> [!NOTE] Alcance
> Resumen de la transcripción del profesor. Se clasifica provisionalmente en el Tema 04 — Utilización de objetos. Los ejemplos concretos y las preguntas de autoevaluación son ampliaciones didácticas, no preguntas oficiales del examen.

## 1. Ideas fundamentales de la sesión

- `substring()` extrae una subcadena. En Java el índice inicial se incluye y el final se excluye.
- `Random.nextInt(limite)` excluye el límite superior; `Math.random()` excluye 1.0.
- Confundir un índice final con una longitud causa errores de una posición (*off-by-one*).
- Las convenciones varían entre lenguajes: consultar la documentación al migrar código.
- La generación de letras aleatorias y las estructuras condicionales se anuncian para sesiones posteriores.

## 2. Método substring()

```java
String texto = "Programacion";
System.out.println(texto.substring(1, 4)); // rog
System.out.println(texto.substring(5));    // amacion
```

| Variante | Función |
|---|---|
| `substring(inicio)` | Desde inicio hasta el final de la cadena |
| `substring(inicio, fin)` | Desde inicio incluido hasta fin excluido |

**Longitud de la subcadena = fin - inicio.**

| Índice | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Carácter | P | **r** | **o** | **g** | r | a | m | a | c | i | o | n |

> [!IMPORTANT] Examen
> En `substring(1, 4)` se extraen los índices 1, 2 y 3. El índice 4 es el primero que no se incluye. No es una longitud.

## 3. Límites exclusivos

| Expresión | Límite incluido | Límite excluido |
|---|---|---|
| `substring(1, 4)` | 1 | 4 |
| `azar.nextInt(6)` | 0 | 6 |
| `Math.random()` | 0.0 | 1.0 |

La notación `[a,b)` representa un intervalo cerrado por la izquierda y abierto por la derecha.

## 4. Errores frecuentes (ampliación)

```java
String texto = "Hola Mundo";
```

| Expresión | Resultado |
|---|---|
| `texto.substring(0, 4)` | `Hola` |
| `texto.substring(5, 10)` | `Mundo` |
| `texto.substring(5)` | `Mundo` |
| `texto.substring(0, 3)` | `Hol` |
| `texto.substring(4, 4)` | Cadena vacía |
| `texto.substring(6, 4)` | IndexOutOfBoundsException |
| `texto.substring(0, 11)` | IndexOutOfBoundsException |
| `texto.substring(-1, 4)` | IndexOutOfBoundsException |

Condición válida: `0 <= inicio <= fin <= texto.length()`.

> [!WARNING] Off-by-one
> Para extraer los ocho primeros caracteres de una cadena suficientemente larga, usar `substring(0, 8)`, no `substring(0, 7)`.

En Java los índices de String corresponden a unidades de código UTF-16, no necesariamente a caracteres visuales completos.

## 5. Comparación de lenguajes

Ejemplos didácticos con la cadena `Programacion`:

| Lenguaje | Expresión | Segundo parámetro | Resultado |
|---|---|---|---|
| Java | `texto.substring(1, 4)` | Final exclusivo | rog |
| Python | `texto[1:4]` | Final exclusivo | rog |
| JavaScript | `texto.substring(1, 4)` | Final exclusivo | rog |
| PHP | `substr($texto, 1, 4)` | Longitud | rogr |
| C# | `texto.Substring(1, 4)` | Longitud | rogr |
| C++ | `texto.substr(1, 4)` | Longitud | rogr |

Java rechaza un inicio mayor que el final; JavaScript `substring()` intercambia esos índices. No extrapolar este comportamiento a Java. La comparación se limita a estas operaciones, no a todos los métodos de cada lenguaje.

## 6. Aleatoriedad (adelanto y ampliación)

```java
import java.util.Random;

Random azar = new Random();
int dado = azar.nextInt(6) + 1;
char letra = (char) ('A' + azar.nextInt(26));
```

- Dado: valores de 1 a 6.
- Letra: A a Z, códigos 65 a 90.
- `nextInt(26)` devuelve de 0 a 25.

## 7. Condicionales (adelanto)

```java
if (condicion) {
    // condición verdadera
} else {
    // condición falsa
}
```

```mermaid
flowchart TD
    A[Comprobar condición] --> B{Verdadera?}
    B -->|Sí| C[Bloque if]
    B -->|No| D[Bloque else]
    C --> E[Continuar]
    D --> E
```

## 8. Preguntas de autoevaluación

> [!question]- 1. ¿Qué devuelve `"Programacion".substring(1, 4)`?
> `rog`.

> [!question]- 2. ¿Cuántas unidades extrae `substring(2, 7)`?
> Cinco: 7 - 2.

> [!question]- 3. ¿Qué devuelve `"Java".substring(1)`?
> `ava`.

> [!question]- 4. ¿Qué ocurre con `"Java".substring(3, 1)`?
> Se produce una excepción por índices inválidos.

> [!question]- 5. ¿Qué devuelve `"Java".substring(4, 4)`?
> Una cadena vacía.

> [!question]- 6. ¿Qué valores genera `nextInt(6)`?
> Enteros de 0 a 5.

> [!question]- 7. ¿Puede Math.random() devolver exactamente 1.0?
> No.

> [!question]- 8. ¿Cómo obtener los primeros ocho caracteres?
> `substring(0, 8)`, si la cadena tiene al menos ocho unidades de código.

> [!question]- 9. ¿Qué diferencia hay entre substring de Java y Substring de C#?
> El segundo parámetro es el final exclusivo en Java y la longitud en C#.

> [!question]- 10. ¿Cómo generar una letra inglesa mayúscula aleatoria?
> `(char) ('A' + azar.nextInt(26))`.

## 9. Checklist de examen

- [ ] Identificar índices inicial y final.
- [ ] Calcular la longitud de una subcadena.
- [ ] Predecir resultados de substring con uno o dos parámetros.
- [ ] Detectar índices inválidos y errores off-by-one.
- [ ] Comprender los límites de Random y Math.random().
- [ ] Diferenciar índice final de longitud.
- [ ] Comprender el casting numérico a char.

## 10. Fuentes y alcance

Fuente principal: transcripción facilitada de la clase de Programación. Los ejemplos, tabla comparativa y preguntas son material didáctico complementario. El profesor recomienda consultar la documentación y practicar; no confirma preguntas concretas de examen.
