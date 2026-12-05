---
tags:
  - programacion
  - dam
  - tema-02
  - java
  - operadores
  - examen
estado: parcial
fuente: Transcripción de la clase de Carlos Ramírez
tipo: apuntes-y-preguntas
---

# Tema 02 — Introducción a la orientación a objetos

> [!info] Alcance de los apuntes
> Este fragmento de la clase trata principalmente la precedencia de operadores aritméticos, los paréntesis y la aplicación de expresiones matemáticas a una ecuación de segundo grado. Aunque pertenece al Tema 02 según la clasificación facilitada, no desarrolla todavía clases, objetos, atributos ni métodos de instancia. Estos contenidos quedan pendientes.

**Navegación:** [[Tema 01 - Introducción a la programación]] · [[Tema 03 - Identificación de los elementos de un programa informático]]

## 1. Operadores y operandos

Un **operador** indica la operación que debe realizarse. Un **operando** es el valor sobre el que actúa el operador.

En `2 + 3 * 4`, los operandos son `2`, `3` y `4`; los operadores son `+` y `*`.

## 2. Precedencia de operadores

La precedencia determina cómo se agrupan las operaciones de una expresión cuando intervienen operadores de distinta prioridad.

| Prioridad (de mayor a menor) | Elementos | Significado |
|---|---|---|
| 1 | `( )` | Agrupación explícita de expresiones |
| 2 | `*`, `/`, `%` | Multiplicación, división y resto |
| 3 | `+`, `-` | Suma y resta |

Los operadores de multiplicación, división y resto tienen la misma precedencia y se agrupan de izquierda a derecha. Lo mismo sucede con la suma y la resta binarias.

> [!important] Para el examen
> La multiplicación, la división y el resto tienen prioridad sobre la suma y la resta. Los paréntesis permiten modificar la agrupación habitual.

### Ejemplo explicado por el profesor

```java
int resultado = 2 + 3 * 4;
System.out.println(resultado); // 14
```

1. `3 * 4 = 12`.
2. `2 + 12 = 14`.

Si queremos sumar primero:

```java
int resultado = (2 + 3) * 4;
System.out.println(resultado); // 20
```

### Diagrama de la expresión

```mermaid
flowchart TD
    A[2 + 3 * 4] --> B[Multiplicar 3 por 4]
    B --> C[Sumar 2 y 12]
    C --> D[Resultado: 14]
```

## 3. Uso de paréntesis

Los paréntesis permiten expresar la agrupación que exige el problema. En expresiones complejas es imprescindible comprobar que cada paréntesis de apertura tiene su cierre correspondiente y que la agrupación es correcta.

El profesor plantea un ejemplo de clientes: si hay 2 clientes de octubre y 3 de noviembre, y cada cliente aporta 4 puntos, la expresión correcta es `(2 + 3) * 4`, cuyo resultado es 20 puntos.

> [!warning] Error frecuente
> Una expresión puede compilar y, sin embargo, ofrecer un resultado matemático incorrecto si los paréntesis están mal colocados.

## 4. Potencias y raíces en Java

El profesor explica que Java dispone de una clase matemática para realizar estas operaciones, a diferencia de otros lenguajes que utilizan operadores específicos.

> [!note] Aclaración técnica complementaria
> En Java, `**` no es un operador de potencia y `^` representa XOR (OR exclusivo), no una potencia ni una raíz. Las funciones matemáticas se encuentran en `java.lang.Math`. Las llamadas a `Math.pow()` y `Math.sqrt()` forman expresiones; no constituyen un nivel especial de precedencia aritmética. Los paréntesis delimitan sus argumentos.

```java
double potencia = Math.pow(2, 4); // 16.0
double raiz = Math.sqrt(25);      // 5.0
```

| Método | Función |
|---|---|
| `Math.pow(a, b)` | Calcula a elevado a b |
| `Math.sqrt(a)` | Calcula la raíz cuadrada de a |

Estos métodos son estáticos: pueden invocarse mediante el nombre de la clase, sin crear un objeto `Math`.

## 5. Aplicación práctica: ecuación de segundo grado

En la clase se menciona una actividad que recibe tres coeficientes y calcula el resultado de una ecuación. El profesor recomienda contrastar los cálculos paso a paso con la herramienta de referencia y propone probar valores que no produzcan una raíz cuadrada negativa.

### Desarrollo complementario para estudiar

La transcripción no proporciona la fórmula completa ni el código de la actividad. El siguiente ejemplo es una ampliación didáctica, no una reproducción del ejercicio oficial.

Para una ecuación $ax^2+bx+c=0$, con $a\ne0$:

$$\Delta=b^2-4ac$$

$$x_{1,2}=\frac{-b\pm\sqrt{\Delta}}{2a}$$

| Discriminante | Soluciones reales |
|---|---|
| Mayor que 0 | Dos soluciones distintas |
| Igual a 0 | Una solución doble |
| Menor que 0 | Ninguna solución real |

Ejemplo con coeficientes 1, -5 y 6 (elegidos para estos apuntes):

```java
public class Ecuacion {
    public static void main(String[] args) {
        double a = 1, b = -5, c = 6;
        double discriminante = Math.pow(b, 2) - 4 * a * c;
        double x1 = (-b + Math.sqrt(discriminante)) / (2 * a);
        double x2 = (-b - Math.sqrt(discriminante)) / (2 * a);
        System.out.println(x1); // 3.0
        System.out.println(x2); // 2.0
    }
}
```

> [!warning] Limitación del ejemplo
> Este código ilustra la precedencia y los paréntesis con valores válidos. Una calculadora completa debe comprobar que `a` no es cero y que el discriminante no es negativo antes de calcular raíces reales. En Java, `Math.sqrt()` de un número negativo devuelve `NaN`.

## 6. Ejercicios de autoevaluación

Preguntas propuestas para repasar; no confirmadas como preguntas oficiales de examen.

> [!question]- ¿Cuál es el resultado de `2 + 3 * 4`?
> 14. La multiplicación tiene prioridad sobre la suma.

> [!question]- ¿Cuál es el resultado de `(2 + 3) * 4`?
> 20. Los paréntesis agrupan la suma.

> [!question]- ¿Cuál es el resultado de `24 / 3 * 2`?
> 16. Ambos operadores tienen la misma precedencia y se agrupan de izquierda a derecha.

> [!question]- ¿Qué devuelve `17 % 5`?
> 2, el resto de la división entera.

> [!question]- ¿Cómo se calcula 2 elevado a 4 en Java?
> `Math.pow(2, 4)`, que devuelve `16.0`.

> [!question]- ¿Por qué se necesitan los paréntesis en `(-b + Math.sqrt(discriminante)) / (2 * a)`?
> Para que todo el numerador se divida entre todo el denominador.

## 7. Resumen imprescindible

- La precedencia determina la agrupación de operaciones.
- `*`, `/` y `%` tienen prioridad sobre `+` y `-`.
- Los operadores aritméticos binarios del mismo nivel indicados se agrupan de izquierda a derecha.
- Los paréntesis permiten modificar la agrupación.
- Java utiliza `Math.pow()` y `Math.sqrt()` para potencias y raíces.
- Conviene comprobar las expresiones complejas mediante resultados intermedios.

## 8. Seguimiento del tema

- [ ] Comprender la diferencia entre operador y operando.
- [ ] Resolver expresiones sin paréntesis.
- [ ] Resolver expresiones con paréntesis.
- [ ] Practicar con `Math.pow()` y `Math.sqrt()`.
- [ ] Revisar el enunciado oficial de la ecuación de segundo grado.
- [ ] Revisar el ejercicio de NIF cuando se disponga del enunciado.
- [ ] Ampliar el tema con los fundamentos de orientación a objetos cuando se facilite el material correspondiente.

