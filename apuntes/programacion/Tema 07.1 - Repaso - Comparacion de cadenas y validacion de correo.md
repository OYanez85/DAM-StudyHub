---
title: Comparación de cadenas y validación de correo electrónico
asignatura: Programación
curso: 1.º DAM
tema: 4
tipo: repaso
estado: parcial
tags: [DAM, Java, String, examen]
---
# Comparación de cadenas y validación de correo electrónico

[[Inicio - Programación]] · [[Repaso - String, substring y limites exclusivos]]

> [!note] Alcance
> La transcripción desarrolla `equalsIgnoreCase()`, menciona `indexOf()` y `split()` como alternativas para el ejercicio de correo y anuncia las condicionales. La clasificación en el Tema 04 es provisional. Los ejemplos, detalles técnicos y preguntas siguientes son ampliaciones didácticas; las reglas completas del correo proceden de la práctica trabajada anteriormente, no de esta transcripción.

## 1. Comparación de cadenas
`equalsIgnoreCase()` compara el contenido sin distinguir mayúsculas de minúsculas y devuelve un `boolean`.

```java
String a = "Java";
String b = "JAVA";
System.out.println(a.equals(b)); // false
System.out.println(a.equalsIgnoreCase(b)); // true
```

| Operación | Significado |
|---|---|
| `equals()` | Compara contenido distinguiendo mayúsculas |
| `equalsIgnoreCase()` | Compara contenido ignorando diferencias de caja |
| `==` | Compara identidad de referencias en objetos String |

> [!important] Examen
> No utilizar `==` para comprobar el contenido de dos cadenas. Java distingue mayúsculas y minúsculas en los identificadores. Los métodos y variables suelen utilizar lowerCamelCase; las clases, UpperCamelCase.

## 2. Localización de caracteres
```java
String correo = "ana.lopez@gmail.com";
int primera = correo.indexOf('@'); // 9
int ultima = correo.lastIndexOf('@'); // 9
```
Si no se encuentra el carácter, ambos métodos devuelven `-1`.

```java
boolean unicaArroba = primera != -1 && primera == ultima;
```
Después de validar la arroba, podemos separar las partes:
```java
String usuario = correo.substring(0, primera);
String dominio = correo.substring(primera + 1);
```
Recordar que el segundo índice de `substring()` es exclusivo.

## 3. Método split()
El profesor menciona que un alumno propuso esta alternativa, que anticipa el estudio de los vectores.
```java
String[] partes = correo.split("@", -1);
// partes[0] = "ana.lopez"
// partes[1] = "gmail.com"
```
`split()` recibe una expresión regular y devuelve un `String[]`. El límite `-1` conserva las cadenas vacías finales, útil para detectar entradas incorrectas. Para separar por un punto literal se utiliza `split("\\.", -1)`.

| Método | Tipo devuelto | Finalidad |
|---|---|---|
| `indexOf()` | int | Primera posición |
| `lastIndexOf()` | int | Última posición |
| `substring()` | String | Extraer una parte |
| `split()` | String[] | Dividir en partes |
| `equalsIgnoreCase()` | boolean | Comparar contenido sin distinguir caja |

## 4. Aplicación: ComprobarEmail
Según las reglas de la práctica anterior: una única arroba, dos palabras de letras separadas por un punto en la parte local, y dominio perteneciente a la lista autorizada. La transcripción actual no enumera dicha lista; consultar el enunciado oficial.

```mermaid
flowchart TD
 A([Inicio]) --> B[Leer correo]
 B --> C{Una única arroba}
 C -->|No| X[Incorrecto]
 C -->|Sí| D[Separar parte local y dominio]
 D --> E{Parte local válida}
 E -->|No| X
 E -->|Sí| F{Dominio autorizado}
 F -->|No| X
 F -->|Sí| G[Correcto]
 X --> H([Fin])
 G --> H
```

Ejemplo parcial, no solución completa:
```java
boolean dominioValido = dominio.equalsIgnoreCase("gmail.com");
```
Comprobar todos los dominios del enunciado, respetando sus reglas de mayúsculas y minúsculas.

## 5. API y próximos contenidos
Consultar firma, parámetros, retorno y comportamiento de cada método. El profesor anuncia las condicionales, los bucles y posteriormente los vectores. No tomar las fechas de entrega de una grabación reutilizada como fechas vigentes: consultar el campus.

## 6. Preguntas de examen
> [!question]- 1. ¿Qué devuelve `"Java".equalsIgnoreCase("JAVA")`?
> `true`.

> [!question]- 2. ¿Qué devuelve `"Java".equals("JAVA")`?
> `false`.

> [!question]- 3. ¿Qué tipo devuelve equalsIgnoreCase()?
> `boolean`.

> [!question]- 4. ¿Qué devuelve indexOf() si no encuentra el carácter?
> `-1`.

> [!question]- 5. ¿Qué devuelve `"ana.lopez@gmail.com".indexOf('@')`?
> `9`.

> [!question]- 6. ¿Qué tipo devuelve split()?
> `String[]`.

> [!question]- 7. ¿Cómo comprobar una única arroba?
> `primera != -1 && primera == ultima`, usando indexOf y lastIndexOf.

> [!question]- 8. ¿Cómo extraer el dominio después de la arroba?
> `correo.substring(primera + 1)` después de validar la posición.

> [!question]- 9. ¿Para qué sirve el límite -1 de split()?
> Conserva las cadenas vacías finales.

> [!question]- 10. ¿Por qué no utilizar == para comparar el contenido de String?
> Porque compara identidad de referencias, no contenido.

## 7. Checklist de examen
- [ ] Diferenciar equals, equalsIgnoreCase y ==.
- [ ] Recordar la nomenclatura camelCase.
- [ ] Interpretar indexOf, lastIndexOf y substring.
- [ ] Comprender el retorno String[] de split.
- [ ] Validar la presencia de una única arroba.
- [ ] Separar usuario y dominio.
- [ ] Consultar las reglas exactas del ejercicio.
- [ ] Consultar la API y practicar con entradas válidas e inválidas.

## Fuentes
Transcripción facilitada por el estudiante y reglas de la práctica anterior. Ejemplos y autoevaluación elaborados para el estudio; no son preguntas oficiales.
