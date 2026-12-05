---
asignatura: Programación
curso: 1 DAM
tema: 5
tipo: repaso
estado: parcial
tags: [dam, java, programacion, switch, random, examen]
---
# Condicionales, switch y generación de caracteres aleatorios

[[Inicio - Programación]] · [[Repaso - String, Random y estructuras de control]]

> [!NOTE] Alcance
> La transcripción consolida las condicionales, comenta sugerencias de NetBeans y anticipa condiciones compuestas, caracteres aleatorios y bucles. Los ejemplos y preguntas siguientes son ampliaciones didácticas; no se dispone del código exacto mostrado en clase. Clasificación provisional: temas 03, 04 y principalmente 05.

## 1. Declaración e inicialización de variables

```java
int dia = 6; // declaración e inicialización
```
```java
int dia; // declaración
dia = 6; // asignación
```
Java no obliga a declarar todas las variables al principio del método. Conviene limitar su ámbito y favorecer la legibilidad. Las sugerencias del IDE no son necesariamente errores.

### Inferencia de tipos
Desde Java 10, `var` permite inferir el tipo de una variable local inicializada.

```java
var dia = 6; // int
var nombre = "Java"; // String
```
`var` no implica tipado dinámico. `var x;` no es una declaración local válida sin inicializador.

## 2. Estructura switch

Ejemplo reconstruido suponiendo lunes = 1 y domingo = 7:

```java
int dia = 6;
switch (dia) {
    case 1: case 2: case 3: case 4: case 5:
        System.out.println("Día laborable");
        break;
    case 6: case 7:
        System.out.println("Fin de semana");
        break;
    default:
        System.out.println("Día incorrecto");
}
```

| Elemento | Función |
|---|---|
| `switch` | Selecciona según una expresión |
| `case` | Alternativa |
| `break` | Sale del switch |
| `default` | Alternativa sin coincidencia |

> [!WARNING] Fall-through
> En la sintaxis tradicional, omitir `break` puede provocar que se ejecuten las instrucciones de casos posteriores. A veces es intencionado para agrupar casos.

### Sintaxis moderna (ampliación)
Disponible de forma definitiva desde Java 14:

```java
String resultado = switch (dia) {
    case 1, 2, 3, 4, 5 -> "Día laborable";
    case 6, 7 -> "Fin de semana";
    default -> "Día incorrecto";
};
System.out.println(resultado);
```
Los casos con flecha no tienen fall-through. Una expresión switch debe cubrir todos los valores posibles. Priorizar la claridad frente a la sofisticación.

```mermaid
flowchart TD
    A([Inicio]) --> B{Valor del día}
    B -->|1 a 5| C[Día laborable]
    B -->|6 o 7| D[Fin de semana]
    B -->|Otro| E[Día incorrecto]
    C --> F([Fin])
    D --> F
    E --> F
```

## 3. Condiciones compuestas (adelanto)

| Operador | Significado |
|---|---|
| `&&` | AND: ambas verdaderas |
| `\|\|` | OR: al menos una verdadera |
| `!` | NOT: negación |

| A | B | AND | OR |
|---|---|---|---|
| true | true | true | true |
| true | false | false | true |
| false | true | false | true |
| false | false | false | false |

```java
if (dia >= 1 && dia <= 5) {
    System.out.println("Día laborable");
}
if (dia == 6 || dia == 7) {
    System.out.println("Fin de semana");
}
```

## 4. Random y caracteres

No existe un método estándar `Random.nextChar()`. Las letras inglesas básicas tienen códigos consecutivos. ASCII significa American Standard Code for Information Interchange; Java usa unidades UTF-16, cuyos valores coinciden con ASCII para estas letras.

| Carácter | Código decimal |
|---|---:|
| A | 65 |
| Z | 90 |
| a | 97 |
| z | 122 |

```java
import java.util.Random;

public class LetraAleatoria {
    public static void main(String[] args) {
        Random azar = new Random();
        char letra = (char) ('A' + azar.nextInt(26));
        System.out.println(letra);
    }
}
```
- `nextInt(26)` devuelve 0 a 25.
- Sumar `'A'` produce un entero de 65 a 90.
- El casting a `char` obtiene la letra.

## 5. Próximos contenidos
Los operadores lógicos compuestos, los ejercicios de azar con letras y los bucles se anuncian para sesiones posteriores. `for`, `while` y `do-while` son estructuras repetitivas que se estudiarán más adelante.

## 6. Preguntas de autoevaluación

> [!QUESTION]- 1. ¿Qué distingue declaración de asignación?
> Declarar define tipo y nombre; asignar proporciona un valor.

> [!QUESTION]- 2. ¿Qué tipo infiere `var x = 6;`?
> int.

> [!QUESTION]- 3. ¿Es Java dinámicamente tipado al utilizar var?
> No. El tipo se determina en compilación.

> [!QUESTION]- 4. ¿Qué función tiene break en un switch tradicional?
> Salir del switch y evitar continuar por los casos posteriores.

> [!QUESTION]- 5. ¿Cuándo se ejecuta default?
> Cuando no coincide ningún case (en los ejemplos estudiados).

> [!QUESTION]- 6. ¿Qué operador exige dos condiciones verdaderas?
> &&.

> [!QUESTION]- 7. ¿Qué operador exige al menos una condición verdadera?
> ||.

> [!QUESTION]- 8. ¿Qué valores devuelve nextInt(26)?
> Enteros de 0 a 25.

> [!QUESTION]- 9. ¿Qué letra produce (char) (65 + 15)?
> P.

> [!QUESTION]- 10. ¿Cómo generar una letra entre A y Z?
> `char letra = (char) ('A' + azar.nextInt(26));`

## 7. Checklist de examen
- [ ] Diferenciar declaración, inicialización y asignación.
- [ ] Comprender la inferencia de tipos con var.
- [ ] Interpretar switch tradicional y moderno.
- [ ] Comprender case, break y default.
- [ ] Aplicar AND, OR y NOT.
- [ ] Interpretar límites exclusivos de Random.
- [ ] Convertir valores numéricos a caracteres.
- [ ] Explicar por qué no se utiliza nextChar().

> [!IMPORTANT] Prioridades propuestas
> Priorizar switch, interpretación de código y generación de letras. Las condiciones compuestas y los bucles son adelantos, no contenidos desarrollados íntegramente en esta grabación.
