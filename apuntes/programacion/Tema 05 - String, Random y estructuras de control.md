---
asignatura: Programación
curso: 1º DAM
tipo: repaso
estado: parcial
temas: [1, 4, 5, 7, 11]
tags: [DAM, Java, examen, String, Random, estructuras-de-control]
---
# Repaso - String, Random y estructuras de control

> [!NOTE] Alcance
> La grabación es principalmente un avance de próximas sesiones. Los ejemplos, métodos y preguntas siguientes son ampliaciones didácticas, no explicaciones literales del profesor. La asignación a temas es provisional.

## 1. Ideas principales de la grabación
- NetBeans y Maven: se resolvió un problema de configuración eliminando una línea de `pom.xml`, cuya identidad no consta en la transcripción.
- `String`: preparación del ejercicio 2 de validación de correo con reglas específicas; las expresiones regulares son una opción permitida.
- Aleatoriedad: se anuncian `Math.random()` y la clase `Random`, con especial atención a esta última. Ejercicios: dados, secuencias numéricas y letras A-Z.
- Próximos contenidos: condicionales, bucles, vectores, matrices y ficheros.
- IA: utilizarla como apoyo, comprobando que sus resultados cumplen los requisitos.

## 2. Maven y NetBeans
`pom.xml` configura un proyecto Maven: identificación, dependencias, plugins y compilación. No eliminar líneas sin conocer su función. La causa exacta de la incompatibilidad no se puede determinar a partir de la grabación.

## 3. String (ampliación)
| Método | Función |
|---|---|
| `length()` | Longitud |
| `charAt(i)` | Carácter en índice i |
| `indexOf()` | Primera aparición, -1 si no existe |
| `lastIndexOf()` | Última aparición |
| `substring()` | Subcadena |
| `equals()` | Comparación de contenido |
| `contains()` | Comprueba presencia |
| `split()` | Divide según una expresión regular |
| `matches()` | Comprueba coincidencia completa con un patrón |
| `toLowerCase()` / `toUpperCase()` | Cambia mayúsculas/minúsculas |

```java
String texto = "Java";
System.out.println(texto.length()); // 4
System.out.println(texto.charAt(0)); // J
System.out.println(texto.substring(1)); // ava
```
> [!IMPORTANT] Examen
> Los índices empiezan en cero. Usar `equals()` para comparar contenido, no `==`.

## 4. Expresiones regulares (ampliación)
Una regex describe un patrón. `[A-Za-z]+` acepta una o más letras ASCII. `+` significa una o más; `*`, cero o más; `^` y `$`, inicio y final. Un punto literal se escribe `\\.` dentro de una cadena Java.

```java
boolean valido = "Carlos".matches("[A-Za-z]+"); // true
```
El ejercicio del correo debe cumplir las reglas particulares del enunciado; la grabación no enumera todas ellas.

## 5. Aleatoriedad (ampliación)
| Concepto | Math.random() | Random |
|---|---|---|
| Uso | Método estático | Instancia habitual |
| Paquete | java.lang | java.util |
| Resultado | double en [0,1) | Depende del método |

```java
int dado = (int) (Math.random() * 6) + 1;
```
```java
import java.util.Random;
// Dentro de un método:
Random azar = new Random();
int dado = azar.nextInt(6) + 1;
char letra = (char) ('A' + azar.nextInt(26));
```
`nextInt(6)` devuelve 0..5; al sumar 1 devuelve 1..6. Las letras A-Z corresponden a valores 65..90. Math.random() no está obsoleto; la preferencia del profesor por Random no implica que el método esté deprecated.

## 6. Estructuras de control (avance)
### Condicionales
Permiten ejecutar código según una condición.
```java
if (edad >= 18) {
    System.out.println("Mayor de edad");
} else {
    System.out.println("Menor de edad");
}
```
```mermaid
flowchart TD
 A([Inicio]) --> B{Condición}
 B -->|Verdadera| C[Ejecutar bloque if]
 B -->|Falsa| D[Ejecutar bloque else]
 C --> E([Continuar])
 D --> E
```
### Bucles
Permiten repetir una secuencia. Ejemplo complementario:
```java
for (int i = 0; i < 6; i++) {
    System.out.println(i);
}
```
Imprime 0..5. El profesor anuncia su aplicación al recorrido de cadenas y vectores.

## 7. Próximos contenidos
Vectores (arrays unidimensionales), matrices (arrays de arrays en Java) y ficheros (lectura/escritura). Todavía no se desarrollan en esta grabación.

## 8. Preguntas de autoevaluación
> [!question]- ¿Qué fichero configura Maven?
> `pom.xml`.

> [!question]- ¿Qué devuelve `"Java".charAt(0)`?
> `J`.

> [!question]- ¿Qué devuelve `Math.random()`?
> Un double pseudoaleatorio en [0,1).

> [!question]- ¿Qué intervalo produce `nextInt(6)`?
> 0 a 5 inclusive.

> [!question]- ¿Cómo simular un dado con Random?
> `azar.nextInt(6) + 1`.

> [!question]- ¿Qué diferencia hay entre una condición y un bucle?
> La condición selecciona un camino; el bucle repite instrucciones mientras se satisfacen sus criterios de continuación.

> [!question]- ¿Qué es una regex?
> Un patrón para comprobar o localizar texto.

> [!question]- ¿Se debe aceptar automáticamente código generado por IA?
> No. Hay que verificarlo mediante razonamiento, compilación y pruebas.

## 9. Checklist de examen
- [ ] Identificar el propósito de pom.xml.
- [ ] Interpretar métodos básicos de String.
- [ ] Comprender patrones regex básicos.
- [ ] Distinguir Math.random() de Random.
- [ ] Calcular los límites de un intervalo aleatorio.
- [ ] Comprender el casting a char.
- [ ] Diferenciar condicionales y bucles.
- [ ] Revisar el enunciado oficial de validación de correo.

## 10. Enlaces internos
- [[Inicio - Programación]]
- [[Repaso - Casting y entrada de datos en Java]]
- [[Repaso - Vectores, casting y JOptionPane]]

Fuente: transcripción facilitada por el estudiante. Ejemplos y autoevaluación añadidos como preparación; no constituyen preguntas oficiales de examen.
