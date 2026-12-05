---
modulo: Programación
curso: 1º DAM
tema: 5
tipo: repaso
estado: parcial
tags:
  - java
  - dam/programacion
  - switch
  - examen
---
# Switch avanzado, agrupación de casos y clasificación de notas

[[Inicio - Programación]] · [[Tema 05 - Uso de estructuras de control]] · [[Repaso - Condicionales switch y caracteres aleatorios]]

> [!abstract] Resumen de la sesión
> El profesor consolida las estructuras condicionales, agrupa casos con comas, comenta la utilidad de `default` cuando todos los resultados de Random están cubiertos, compara Java con Python y anuncia los bucles.

## 1. Agrupación de casos

```java
switch (nota) {
    case 0:
    case 1:
    case 2:
    case 3:
    case 4:
        System.out.println("Insuficiente");
        break;
    case 5:
        System.out.println("Suficiente");
        break;
}
```

Sintaxis moderna (Java 14 en adelante como característica definitiva):

```java
switch (nota) {
    case 0, 1, 2, 3, 4 -> System.out.println("Insuficiente");
    case 5 -> System.out.println("Suficiente");
}
```

| Elemento | Tradicional | Moderno |
|---|---|---|
| Separador | `:` | `->` |
| Agrupación | Varios case | Comas |
| break | Habitualmente necesario | No necesario |
| Fall-through | Posible | No |

> [!important] Examen
> Una sintaxis más breve no garantiza mayor rendimiento ni claridad. Con flechas no se continúa al siguiente caso.

## 2. Clasificación de notas aleatorias

Ejemplo reconstruido: la transcripción no contiene el código completo ni todas las etiquetas de calificación.

```java
import java.util.Random;

public class ClasificarNotas {
    public static void main(String[] args) {
        Random azar = new Random();
        int nota = azar.nextInt(11);
        System.out.println("Nota: " + nota);
        switch (nota) {
            case 0, 1, 2, 3, 4 -> System.out.println("Insuficiente");
            case 5 -> System.out.println("Suficiente");
            case 6 -> System.out.println("Bien");
            case 7, 8 -> System.out.println("Notable");
            case 9, 10 -> System.out.println("Sobresaliente");
            default -> System.out.println("Nota no reconocida");
        }
    }
}
```

`nextInt(11)` genera enteros de 0 a 10. El límite superior es exclusivo. `nextInt(10)` excluiría el 10.

```mermaid
flowchart TD
    A([Inicio]) --> B[Generar nota 0 a 10]
    B --> C{switch nota}
    C -->|0 a 4| D[Insuficiente]
    C -->|5| E[Suficiente]
    C -->|6| F[Bien]
    C -->|7 u 8| G[Notable]
    C -->|9 o 10| H[Sobresaliente]
    C -.->|Otro valor no alcanzable| I[Default]
    D --> J([Fin])
    E --> J
    F --> J
    G --> J
    H --> J
    I --> J
```

## 3. Default

Se ejecuta si ningún caso coincide. Si todos los enteros de 0 a 10 están contemplados, `default` no se ejecutará con `nextInt(11)`. No es una cuestión de probabilidad: el contrato del método excluye el 11.

> [!note] Ampliación técnica
> En una sentencia switch ordinaria sobre un entero, default es opcional. Una expresión switch debe ser exhaustiva; en este ejemplo necesita default. Incluirlo puede ayudar si cambia el origen de los datos.

## 4. Errores frecuentes

- Olvidar las comillas dobles de un literal String.
- Duplicar o escribir mal la flecha `->`.
- Confundir `System.out.println()` con otras instrucciones.
- Confundir el límite exclusivo de `nextInt()`.
- Omitir break en un switch tradicional cuando no se desea fall-through.

NetBeans ofrece autocompletado y advertencias, pero el programador debe comprobar el código.

## 5. Comparación con Python

```python
match nota:
    case 0 | 1 | 2 | 3 | 4:
        print("Insuficiente")
    case 5:
        print("Suficiente")
    case _:
        print("Otra nota")
```

Python 3.10 introdujo match-case. La barra vertical expresa patrones alternativos; no equivale de forma general al operador lógico `||` de Java. La sintaxis varía, pero el fundamento de selección es transferible. Consultar el manual al cambiar de lenguaje.

## 6. Próximo bloque: bucles

El profesor anuncia los bucles y destaca su importancia. Como adelanto: `for`, `while` y `do-while` permiten repetir instrucciones. No se desarrollan en esta transcripción.

## 7. Preguntas de autoevaluación

> [!question]- 1. ¿Qué valores devuelve nextInt(11)?
> Enteros de 0 a 10, ambos incluidos.

> [!question]- 2. ¿Puede devolver 11?
> No, el límite superior es exclusivo.

> [!question]- 3. ¿Cómo se agrupan 7 y 8 en un switch moderno?
> `case 7, 8 ->` seguido de una instrucción, bloque o expresión según corresponda.

> [!question]- 4. ¿Qué función tiene default?
> Gestionar los valores que no coinciden con ningún case.

> [!question]- 5. ¿Se ejecuta default si todas las notas posibles están cubiertas?
> No, en el ejercicio descrito.

> [!question]- 6. ¿Se necesita break con flechas?
> No, no hay fall-through.

> [!question]- 7. ¿Qué sucede si se escribe System.out.println(Suficiente) sin declarar esa variable?
> Error de compilación. Para imprimir el literal se necesitan comillas dobles.

> [!question]- 8. ¿Qué símbolo agrupa patrones alternativos en Python match-case?
> La barra vertical `|`.

> [!question]- 9. ¿Qué diferencia hay entre sentencia switch y expresión switch?
> Una expresión produce un valor y debe ser exhaustiva; una sentencia ordinaria sobre un entero no necesariamente lo es.

> [!question]- 10. ¿Qué devuelve nextInt(10) como máximo?
> 9.

## 8. Checklist de examen

- [ ] Interpretar switch tradicional y moderno.
- [ ] Agrupar casos con comas.
- [ ] Comprender break y default.
- [ ] Calcular el intervalo de nextInt(n).
- [ ] Detectar errores de sintaxis.
- [ ] Resolver la clasificación de notas.
- [ ] Distinguir sentencia y expresión switch.
- [ ] Reconocer diferencias básicas con Python.

## 9. Fuentes y alcance

Fuente principal: transcripción facilitada del profesor Carlos Ramírez. Los ejemplos completos, las etiquetas de notas no explícitas, las precisiones de versiones y las preguntas son ampliaciones didácticas. La asignación al Tema 05 es provisional hasta revisar el PDF oficial. Las fechas y anécdotas se omiten por no ser relevantes para el examen.

Material oficial: [PDF Tema 5](https://www.campussinergiafp.es/mod/resource/view.php?id=77859) · [SCORM Tema 5](https://www.campussinergiafp.es/mod/scorm/view.php?id=77881)
