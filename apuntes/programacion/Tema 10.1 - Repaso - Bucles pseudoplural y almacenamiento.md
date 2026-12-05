---
modulo: Programación
curso: 1.º DAM
tema: 5
estado: repaso
tags:
  - DAM/programacion
  - java
  - bucles
  - examen
---
# Bucles, pseudoplural y almacenamiento de información

[[Inicio - Programación]] · [[Tema 05 - Uso de estructuras de control]]

## 1. Resumen de la sesión

El profesor propone ejercicios de autoevaluación, no entregas obligatorias, para consolidar bucles y condicionales. El ejercicio central consiste en recorrer una frase carácter a carácter y aplicar reglas simplificadas de pluralización. Anuncia después vectores, matrices, ficheros y acceso a datos.

| Tema oficial | Relación |
|---|---|
| 04. Utilización de objetos | String |
| 05. Uso de estructuras de control | Bucles y condicionales |
| 07. Aplicación de las estructuras de almacenamiento | Arrays y matrices |
| 11. Lectura y escritura de información | Ficheros |

## 2. Recorrer cadenas

Ejemplo complementario:

```java
String frase = "Hola Java";
for (int i = 0; i < frase.length(); i++) {
    System.out.println(frase.charAt(i));
}
```

> [!important]
> El último índice válido es `length() - 1`. Los bucles y las condiciones permiten tratar la información almacenada.

## 3. Ejercicio de pseudoplural

Reglas propuestas por el profesor:

| Terminación | Acción | Ejemplo |
|---|---|---|
| a, e, i, o, u (sin tilde) | Añadir s | casa → casas |
| n | Añadir es | tren → trenes |
| Otra | Mantener | reloj → reloj |

No es un algoritmo de pluralización gramatical completa. El reto es identificar el final de cada palabra. Para el ejemplo siguiente se asumen minúsculas, ausencia de tildes y puntuación, y separación por espacios.

```mermaid
flowchart TD
 A([Inicio]) --> B[Recorrer caracteres]
 B --> C[Copiar carácter]
 C --> D{¿Final de palabra?}
 D -->|Sí| E{¿Vocal?}
 D -->|No| H{¿Quedan caracteres?}
 E -->|Sí| F[Añadir s]
 E -->|No| G{¿Es n?}
 G -->|Sí| I[Añadir es]
 G -->|No| H
 F --> H
 I --> H
 H -->|Sí| B
 H -->|No| J([Mostrar resultado])
```

### Solución complementaria reconstruida

```java
public class Pseudoplural {
    public static void main(String[] args) {
        String frase = "casa tren perro reloj";
        String frasePlural = "";
        for (int i = 0; i < frase.length(); i++) {
            char letra = frase.charAt(i);
            frasePlural += letra;
            boolean finPalabra = letra != ' ' &&
                (i == frase.length() - 1 || frase.charAt(i + 1) == ' ');
            if (finPalabra) {
                if ("aeiou".indexOf(letra) != -1) {
                    frasePlural += "s";
                } else if (letra == 'n') {
                    frasePlural += "es";
                }
            }
        }
        System.out.println(frasePlural);
    }
}
```

Resultado: `casas trenes perros reloj`.

### Cortocircuito (ampliación)

`||` no evalúa su segundo operando si el primero es verdadero. Comprobar primero `i == frase.length() - 1` evita acceder a una posición inexistente con `charAt(i + 1)`. `&&` no evalúa su segundo operando si el primero es falso.

## 4. Adelanto: vectores y matrices

```java
int[] vector = {10, 20, 30, 40};
int[][] matriz = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
System.out.println(vector[0]); // 10
System.out.println(matriz[1][2]); // 6
```

| Tipo | Dimensiones |
|---|---|
| int[] | Una |
| int[][] | Dos |
| int[][][] | Tres |

En Java los arrays multidimensionales son arrays de arrays; sus filas pueden tener distintas longitudes. Los ejemplos son ampliaciones, no código mostrado en la grabación.

## 5. Adelanto: ficheros

| Texto | Binarios |
|---|---|
| TXT, XML, JAVA | PDF, GIF, BMP, JPG, MP3, MP4, MKV |
| Caracteres y líneas | Bytes y estructura del formato |
| BufferedReader (ampliación) | FileInputStream (ampliación) |

Los ficheros pueden leerse, analizarse y modificarse. Para interpretar formatos binarios hay que conocer sus especificaciones.

> [!note] Aclaración técnica
> Un PDF no es necesariamente una imagen y puede contener texto, gráficos, fuentes y otros objetos. No existe una cabecera universal para todos los formatos binarios.

## 6. Adelanto: acceso a datos

JDBC (Java Database Connectivity) es una API Java de acceso a bases de datos mediante controladores. ODBC significa Open Database Connectivity. JDBC permite realizar consultas y operaciones sobre bases de datos como MySQL, PostgreSQL y Oracle. Es un adelanto de formación posterior, no un tema independiente del índice de Programación facilitado.

```mermaid
flowchart TD
 A[Aplicación Java] --> B[API JDBC] --> C[Controlador JDBC] --> D[Base de datos]
```

## 7. Preguntas de autoevaluación

> [!question]- 1. ¿Cuál es el último índice válido de una cadena no vacía?
> `length() - 1`.

> [!question]- 2. ¿Qué método obtiene el carácter de una posición?
> `charAt(i)`.

> [!question]- 3. ¿Qué resultado produce el pseudoplural de casa?
> casas.

> [!question]- 4. ¿Qué resultado produce el pseudoplural de tren?
> trenes.

> [!question]- 5. ¿Qué sucede con reloj?
> Permanece igual según las reglas propuestas.

> [!question]- 6. ¿Por qué se comprueba el último índice antes de consultar el siguiente carácter?
> Para evitar un acceso fuera de los límites gracias al cortocircuito de `||`.

> [!question]- 7. ¿Qué diferencia hay entre un vector y una matriz bidimensional?
> El vector utiliza un índice; la matriz utiliza dos.

> [!question]- 8. ¿Qué devuelve matriz[1][2] en el ejemplo?
> 6.

> [!question]- 9. ¿Qué diferencia hay entre leer texto y leer un fichero binario?
> El texto se interpreta mediante una codificación de caracteres; el binario requiere interpretar bytes según su formato.

> [!question]- 10. ¿Qué significa JDBC?
> Java Database Connectivity.

## 8. Checklist de examen

- [ ] Recorrer una cadena con for.
- [ ] Identificar el final de una palabra.
- [ ] Combinar if, else if y bucles.
- [ ] Comprender length(), charAt() e indexOf().
- [ ] Evitar errores de límites y comprender el cortocircuito.
- [ ] Resolver el pseudoplural sin consultar la solución.
- [ ] Distinguir vectores y matrices (adelanto).
- [ ] Distinguir ficheros de texto y binarios (adelanto).
- [ ] Reconocer JDBC y ODBC (formación posterior).

## 9. Alcance y fuentes

Fuente principal: transcripción facilitada por el estudiante. Se han omitido anécdotas y despedidas. El código, los diagramas, las precisiones técnicas y las preguntas son ampliaciones didácticas; no son preguntas oficiales. La clasificación temática es provisional hasta revisar los PDF oficiales. Los contenidos de almacenamiento, ficheros y JDBC se anuncian, pero no se desarrollan en detalle en esta sesión.
