---
tags:
  - programacion
  - java
  - examen
  - arrays
  - casting
  - joptionpane
estado: pendiente
tipo: apuntes-y-preguntas
fuente: Transcripción de clase de Carlos Ramírez
---
# Repaso — Vectores, casting y JOptionPane

> [!info] Alcance
> Resumen de la transcripción facilitada. La numeración oficial del tema no se indica en este fragmento. Los ejemplos de código se han reconstruido con fines didácticos; los detalles adicionales se identifican como ampliaciones. Las preguntas no son preguntas oficiales de examen.

## 1. Vectores (arrays)

Un vector agrupa elementos de un mismo tipo bajo un nombre. Los corchetes `[]` identifican el array y las llaves delimitan los valores iniciales.

```java
String[] pizzas = {"Queso", "Pepperoni", "Salchicha", "Verano"};
```

Java deduce el tamaño a partir de los cuatro elementos. Otra forma de declarar un array es indicar su tamaño explícitamente:

```java
String[] pizzas = new String[4];
```

> [!important] Examen
> No es necesario indicar el tamaño si se proporcionan los valores iniciales.

**Ampliación:** los índices empiezan en cero; `pizzas.length` devuelve 4 en ambos ejemplos.

## 2. Casting o conversión explícita

Sintaxis: `(tipo) expresion`. El profesor explica la necesidad de convertir explícitamente una referencia `Object` a `String` en una variante de `showInputDialog`.

```java
Object objeto = "Pepperoni";
String pizza = (String) objeto;
```

Sin el casting, `String pizza = objeto;` no compila: `Object cannot be converted to String`.

> [!note] Aclaración técnica complementaria
> Object es la clase raíz de la jerarquía de clases de Java. El casting de referencias no convierte arbitrariamente un objeto en texto: comprueba que la referencia sea compatible con el tipo solicitado. Si no lo es, puede producirse ClassCastException en ejecución.

## 3. JOptionPane

Clase de Swing que permite interactuar con el usuario mediante cuadros de diálogo.

```java
import javax.swing.JOptionPane;
```

### Entrada de texto

```java
String nombre = JOptionPane.showInputDialog("Introduce tu nombre");
```

Esta variante devuelve `String`.

### Entrada mediante desplegable

```java
String[] pizzas = {"Queso", "Pepperoni", "Salchicha", "Verano"};
String seleccion = (String) JOptionPane.showInputDialog(
    null, "Selecciona una pizza", "Pizzería",
    JOptionPane.QUESTION_MESSAGE, null, pizzas, pizzas[0]
);
```

Esta sobrecarga devuelve `Object`, lo que explica el casting a `String`. Los valores disponibles proceden del vector.

**Ampliación:** si el usuario cancela, devuelve `null`. Conviene comprobarlo antes de utilizar la selección.

| Parámetro | Finalidad |
|---|---|
| `null` | Componente padre |
| Mensaje | Texto de la pregunta |
| Título | Título de la ventana |
| `QUESTION_MESSAGE` | Tipo de icono |
| `null` | Sin icono personalizado |
| `pizzas` | Opciones disponibles |
| `pizzas[0]` | Selección inicial |

## 4. Constantes de JOptionPane

El profesor recomienda consultar la API, no memorizar todas las constantes. Los nombres exactos siguientes son una ampliación de las categorías descritas en clase.

| Tipo de mensaje | Significado |
|---|---|
| `ERROR_MESSAGE` | Error |
| `INFORMATION_MESSAGE` | Información |
| `WARNING_MESSAGE` | Advertencia |
| `QUESTION_MESSAGE` | Pregunta |
| `PLAIN_MESSAGE` | Sin icono predeterminado |

| Tipo de opción | Botones habituales |
|---|---|
| `DEFAULT_OPTION` | Aceptar |
| `YES_NO_OPTION` | Sí / No |
| `YES_NO_CANCEL_OPTION` | Sí / No / Cancelar |
| `OK_CANCEL_OPTION` | Aceptar / Cancelar |

**Ejemplo complementario:**

```java
int respuesta = JOptionPane.showConfirmDialog(
    null, "¿Continuar?", "Confirmación", JOptionPane.YES_NO_OPTION
);
if (respuesta == JOptionPane.YES_OPTION) {
    System.out.println("Continuar");
}
```

## 5. Preguntas de autoevaluación

> [!question]- ¿Qué significan los corchetes en String[]?
> Indican que se trata de un array de referencias de tipo String.

> [!question]- ¿Por qué no se especifica el tamaño al inicializar un vector con cuatro valores?
> Java deduce el tamaño de los valores iniciales.

> [!question]- ¿Qué es el casting?
> Una conversión explícita de tipo mediante la sintaxis `(tipo) expresion`.

> [!question]- ¿Por qué se necesita (String) en el desplegable?
> Porque la sobrecarga utilizada devuelve Object, no String.

> [!question]- ¿Todas las variantes de showInputDialog devuelven Object?
> No. Las variantes sencillas de entrada de texto devuelven String; la variante con opciones de selección devuelve Object.

> [!question]- ¿Qué diferencia hay entre el tipo de mensaje y el tipo de opción?
> El primero determina el icono; el segundo, los botones disponibles.

> [!question]- ¿Es necesario memorizar todas las constantes?
> No, según el profesor. Hay que saber consultar la documentación de la API.

## 6. Próximas clases

Se anuncia el repaso de clases, definición de clases propias, String y Random, así como simulaciones de dados, ruletas y bingo. No se desarrollan en esta transcripción.

## 7. Lista de repaso

- [ ] Declarar e inicializar arrays.
- [ ] Explicar cómo se determina su tamaño.
- [ ] Distinguir Object de String.
- [ ] Realizar un casting de referencias compatible.
- [ ] Distinguir las variantes de showInputDialog.
- [ ] Crear un desplegable con un array de opciones.
- [ ] Diferenciar iconos y tipos de botones.
- [ ] Consultar la documentación de JOptionPane.

**Relacionado:** [[Tema 01 - Introducción a la programación]] · [[Tema 02 - Introducción a la orientación a objetos]]
