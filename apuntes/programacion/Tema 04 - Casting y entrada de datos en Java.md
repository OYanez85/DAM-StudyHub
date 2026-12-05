---
tags:
  - programacion
  - java
  - examen
  - casting
  - scanner
  - swing
estado: parcial
tipo: apuntes-y-preguntas
fuente: Transcripción de clase facilitada por el estudiante
---
# Repaso — Casting y entrada de datos en Java

**Navegación:** [[Inicio - Programación]] · [[Repaso - Vectores, casting y JOptionPane]]

> [!info] Alcance
> La grabación concluye la explicación del casting e introduce Scanner, Swing y JOptionPane. Los ejemplos de código y las preguntas siguientes son ampliaciones didácticas, no ejercicios literales de la grabación. Clasificación provisional: Tema 03 (casting) y Tema 04 (utilización de objetos).

## 1. Conversión de tipos

El profesor explica que un entero puede asignarse a un `double` sin conversión explícita. La conversión inversa requiere un casting explícito.

```java
int numero = 25;
double decimal = numero; // 25.0
double valor = 25.75;
int entero = (int) valor; // 25
```

| Conversión | Tipo | Ejemplo |
|---|---|---|
| int a double | Implícita (widening) | `double d = 25;` |
| double a int | Explícita (narrowing) | `int n = (int) 25.75;` |

> [!important] Examen
> El casting de double a int trunca hacia cero en los ejemplos ordinarios: no redondea. Por ejemplo, `(int) -5.8` produce -5.

## 2. Entrada de datos

Hasta ahora se asignaban valores directamente en el código para realizar pruebas (por ejemplo, un DNI). La entrada de datos permite probar valores diferentes durante la ejecución sin editar ni recompilar el programa. Debe validarse la información proporcionada por el usuario.

```mermaid
flowchart TD
    A([Inicio]) --> B[/Solicitar dato/]
    B --> C{Dato válido}
    C -->|No| B
    C -->|Sí| D[Procesar dato]
    D --> E[/Mostrar resultado/]
    E --> F([Fin])
```

## 3. Scanner: entrada por consola

`Scanner` pertenece a `java.util`. El profesor destaca que es necesario crear una instancia, a diferencia del uso habitual de los métodos estáticos de Math.

```java
import java.util.Scanner;

public class EntradaDatos {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        System.out.print("Introduce tu edad: ");
        int edad = teclado.nextInt();
        System.out.println("Edad: " + edad);
        teclado.close();
    }
}
```

- `Scanner`: clase.
- `teclado`: variable de referencia.
- `new`: creación de una instancia.
- `Scanner(System.in)`: invocación del constructor con la entrada estándar.

### Ampliación: métodos habituales

| Método | Finalidad |
|---|---|
| `nextInt()` | Leer entero |
| `nextDouble()` | Leer decimal |
| `nextBoolean()` | Leer booleano |
| `next()` | Leer un token |
| `nextLine()` | Leer el resto de la línea |
| `hasNextInt()` | Comprobar si el siguiente token es un entero |

> [!warning] Errores frecuentes (ampliación)
> `nextInt()` puede lanzar InputMismatchException si el token no es un entero válido. Después de nextInt(), nextLine() puede leer solamente el resto de la línea pendiente. Cerrar el Scanner asociado a System.in también cierra esa entrada; en este ejemplo se hace al finalizar el programa.

## 4. Interfaces gráficas: AWT y Swing

| Tecnología | Paquete | Uso |
|---|---|---|
| Scanner | java.util | Entrada mediante consola |
| AWT (Abstract Window Toolkit) | java.awt | Componentes gráficos y gestión de eventos |
| Swing | javax.swing | Componentes gráficos, formularios y diálogos |

El profesor menciona también el diseñador gráfico de NetBeans y la relación con Desarrollo de Interfaces.

> [!note] Aclaración técnica
> Swing es una biblioteca, no una clase única. Se construye sobre AWT; AWT en su conjunto no está deprecated. Swing incorpora componentes como JFrame, JButton y JOptionPane.

## 5. Deprecated

Un elemento de la API marcado como deprecated tiene su uso desaconsejado. Puede seguir funcionando y generar advertencias; no implica necesariamente que sea más lento ni que haya sido eliminado. Debe consultarse la documentación para conocer alternativas.

```java
@Deprecated
public void metodoAntiguo() {
    // Implementación antigua
}
```

## 6. JOptionPane: entrada gráfica

Clase de `javax.swing` que proporciona métodos estáticos para crear cuadros de diálogo. El profesor corrige el nombre durante la grabación: JOptionPane, no JInputPane.

```java
import javax.swing.JOptionPane;

public class EntradaGrafica {
    public static void main(String[] args) {
        String nombre = JOptionPane.showInputDialog("Introduce tu nombre");
        if (nombre != null) {
            JOptionPane.showMessageDialog(null, "Hola, " + nombre);
        }
    }
}
```

La comprobación de null es una ampliación: cancelar el diálogo de entrada puede devolver null.

Véase [[Repaso - Vectores, casting y JOptionPane]] para desplegables y casting de Object a String.

## 7. Comparación de clases

| Clase | Paquete | Uso habitual |
|---|---|---|
| Math | java.lang | Métodos estáticos |
| String | java.lang | Objetos y literales |
| Scanner | java.util | Crear instancia para leer datos |
| JOptionPane | javax.swing | Métodos estáticos de diálogo |
| Random | java.util | Crear instancia para generar valores pseudoaleatorios |

## 8. Preguntas de examen propuestas

> [!question]- 1. ¿Es necesario realizar casting de int a double?
> No. Java permite esta conversión implícitamente.

> [!question]- 2. ¿Qué devuelve `(int) 7.9`?
> 7. El casting trunca hacia cero.

> [!question]- 3. ¿Por qué utilizar entrada de datos en lugar de valores fijos?
> Permite probar diferentes datos durante la ejecución sin modificar ni recompilar el código.

> [!question]- 4. ¿Cómo se crea un Scanner para leer desde la consola?
> `Scanner teclado = new Scanner(System.in);` tras importar `java.util.Scanner`.

> [!question]- 5. ¿Qué diferencia hay entre Scanner y JOptionPane?
> Scanner permite leer datos de la consola; JOptionPane ofrece diálogos gráficos.

> [!question]- 6. ¿Qué significa deprecated?
> Que el uso del elemento está desaconsejado; no necesariamente que haya dejado de funcionar.

> [!question]- 7. ¿Swing es una clase?
> No. Es una biblioteca de componentes gráficos, cuyo paquete principal es javax.swing.

> [!question]- 8. ¿Qué diferencia existe entre Math.sqrt(25) y new Scanner(System.in)?
> La primera expresión llama a un método estático; la segunda crea una instancia de Scanner.

## 9. Checklist de preparación

- [ ] Diferenciar casting implícito y explícito.
- [ ] Predecir el resultado de conversiones numéricas sencillas.
- [ ] Explicar las ventajas de la entrada dinámica de datos.
- [ ] Importar Scanner y crear una instancia.
- [ ] Diferenciar consola e interfaz gráfica.
- [ ] Identificar el paquete de JOptionPane.
- [ ] Explicar qué significa deprecated.
- [ ] Diferenciar métodos estáticos y métodos de instancia.

## 10. Pendiente de próximas clases

El profesor anuncia el estudio detallado de Scanner y los diálogos gráficos, las clases propias, String y Random. No se desarrollan en profundidad en esta transcripción.

> [!info] Fuentes y límites
> Fuente principal: transcripción facilitada. Ejemplos, aclaraciones técnicas, tabla de métodos y preguntas añadidos como material complementario. La clasificación temática debe confirmarse con los PDF oficiales del campus. Las preguntas no han sido confirmadas por el profesor.
