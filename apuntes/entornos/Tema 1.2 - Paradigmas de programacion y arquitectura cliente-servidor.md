---
title: "Paradigmas de programación y arquitectura cliente-servidor"
modulo: Entornos de Desarrollo
curso: 1.º DAM
tema: 1
tags:
  - DAM/EntornosDesarrollo/Tema1
  - paradigmas
  - cliente-servidor
  - SQL
  - codigo-fuente
---

# Tema 1 — Paradigmas de programación y arquitectura cliente-servidor

> [!abstract] Resumen
> Los lenguajes se pueden clasificar según su paradigma y el lugar donde se ejecutan. La tutoría explica la programación declarativa mediante SQL y la resolución de un laberinto, distingue cliente y servidor e introduce la ejecución de programas.

## 1. Clasificación según el paradigma

### Programación declarativa

Se especifica **qué resultado se desea obtener**, sin detallar necesariamente el procedimiento para conseguirlo.

El profesor recuerda un ejercicio de resolución de un laberinto mediante instrucciones lógicas: se establecen los movimientos permitidos (arriba, abajo, izquierda y derecha), los obstáculos y el objetivo. El sistema busca una solución y puede retroceder cuando encuentra un camino sin salida.

### Programación imperativa

Como contraste didáctico, en la programación imperativa se expresa **cómo resolver el problema**, mediante una secuencia de instrucciones, condiciones y bucles.

| Paradigma | Pregunta principal | Ejemplo |
|---|---|---|
| Declarativo | ¿Qué quiero obtener? | SQL, Prolog |
| Imperativo | ¿Cómo lo consigo? | Java en su uso imperativo |

> [!note] Precisión complementaria
> Lisp se menciona junto a Prolog en el contexto histórico de la inteligencia artificial. Lisp se asocia especialmente con la programación funcional y admite otros paradigmas; Prolog es un lenguaje de programación lógica. Java y Python también admiten múltiples paradigmas.

## 2. SQL y bases de datos

**SQL (Structured Query Language)** permite consultar y manipular datos en bases de datos relacionales. En una consulta declarativa se especifican los datos que se desean recuperar; el gestor decide cómo ejecutar la consulta.

### Ejemplo complementario basado en la explicación

```sql
SELECT *
FROM proveedores
WHERE provincia IN ('Barcelona', 'Girona', 'Lleida', 'Tarragona');
```

- `SELECT`: información que se desea recuperar.
- `FROM`: tabla de origen.
- `WHERE`: condición que deben cumplir los registros.
- `IN`: conjunto de valores admitidos.
- `SUM()`: función de agregación que permite sumar valores numéricos.

```sql
SELECT SUM(importe) AS total
FROM proveedores
WHERE provincia = 'Barcelona';
```

Los nombres de tablas y columnas son ilustrativos. La tutoría menciona Oracle y MySQL como gestores de bases de datos.

> [!important] Idea de examen
> SQL indica qué información obtener. El optimizador del gestor selecciona un plan de ejecución; esto no garantiza que siempre encuentre el plan óptimo absoluto.

## 3. Clasificación según el lugar de ejecución

### Lado del cliente (client-side)

El navegador recibe los recursos enviados por el servidor y los interpreta o ejecuta localmente.

| Tecnología | Función |
|---|---|
| HTML | Estructura y contenido de la página |
| CSS | Presentación y estilos |
| JavaScript | Comportamiento e interactividad |

HTML es un lenguaje de marcado, CSS un lenguaje de estilos y JavaScript un lenguaje de programación.

### Lado del servidor (server-side)

El servidor procesa solicitudes, puede consultar bases de datos y genera una respuesta para el cliente.

Tecnologías mencionadas en la clase:

- **PHP:** lenguaje de programación de código abierto, utilizado habitualmente en aplicaciones web.
- **ASP:** tecnología de Microsoft para páginas dinámicas.
- **JSP (JavaServer Pages):** tecnología Java para generar contenido web dinámico.

El código PHP ejecutado en el servidor no se entrega normalmente al navegador. Este recibe el resultado, por ejemplo, HTML.

| Característica | Cliente | Servidor |
|---|---|---|
| Lugar de procesamiento | Navegador | Entorno del servidor |
| Tecnologías del ejemplo | HTML, CSS, JavaScript | PHP, ASP, JSP |
| Función | Presentar contenido e interactividad | Procesar solicitudes y datos |
| Código fuente | Recursos enviados al navegador inspeccionables | Código interno no enviado normalmente |

> [!note] Precisión complementaria
> JavaScript también puede ejecutarse en el servidor, por ejemplo mediante Node.js. La clasificación depende del entorno de ejecución, no exclusivamente del lenguaje.

## 4. Arquitectura cliente-servidor

El ejemplo del profesor consiste en buscar una película en una tienda online. El navegador envía la búsqueda; el servidor procesa la petición, consulta los datos y devuelve los resultados, que el navegador presenta.

```mermaid
sequenceDiagram
    participant C as Navegador (cliente)
    participant S as Servidor web
    participant A as Aplicación del servidor
    participant B as Base de datos
    C->>S: Solicitud de búsqueda
    S->>A: Procesar petición
    A->>B: Consulta de datos
    B-->>A: Resultados
    A-->>S: Respuesta generada
    S-->>C: HTML y otros recursos
    Note over C: Interpretación y presentación
```

> [!example] Ejemplo complementario en PHP
> El siguiente fragmento ilustra la generación de HTML en el servidor; no reproduce el código de ninguna tienda real.

```php
<?php
$pelicula = "Spider-Man";
echo "<h1>Resultados para $pelicula</h1>";
?>
```

El navegador recibe el HTML generado, no necesariamente el código PHP original.

## 5. Servidores web y desarrollo local

| Servidor | Descripción |
|---|---|
| Apache HTTP Server | Servidor web de código abierto |
| Nginx | Servidor web y proxy inverso |
| IIS | Servidor web de Microsoft |

Un entorno web local permite desarrollar y probar aplicaciones sin contratar un alojamiento remoto. El servidor y el navegador pueden ejecutarse en el mismo ordenador, conservando sus funciones diferenciadas.

> [!note] Precisión complementaria
> El servidor web y el motor que ejecuta PHP son componentes distintos, aunque pueden estar integrados. La tecnología interna de la tienda mostrada por el profesor no queda confirmada en la transcripción.

## 6. Del código fuente al ejecutable

El **código fuente** se escribe utilizando una sintaxis comprensible para el programador. El procesador ejecuta instrucciones en código máquina. La tutoría anuncia este apartado para su posterior explicación.

### Ampliación didáctica

| Concepto | Definición |
|---|---|
| Código fuente | Instrucciones escritas en un lenguaje de programación |
| Compilador | Traduce código a otra representación, como código máquina o bytecode |
| Intérprete | Ejecuta un programa mediante un entorno de interpretación |
| Bytecode | Representación intermedia ejecutable por una máquina virtual |
| Código máquina | Instrucciones nativas del procesador |

Ejemplo de Java:

```mermaid
flowchart TD
    A[Codigo fuente .java] --> B[Compilador javac]
    B --> C[Bytecode .class]
    C --> D[JVM]
    D --> E[Ejecucion en el procesador]
```

Java utiliza una máquina virtual que puede interpretar y compilar bytecode durante la ejecución. Python presenta un modelo distinto; sus detalles dependen de la implementación.

## 7. Conceptos clave para el examen

- **Declarativo:** qué resultado obtener.
- **Imperativo:** cómo obtenerlo.
- **SQL:** lenguaje de consulta y manipulación de datos.
- **Cliente:** solicita recursos y procesa los que recibe.
- **Servidor:** atiende solicitudes y genera respuestas.
- **HTML / CSS / JavaScript:** estructura, presentación y comportamiento.
- **PHP:** ejemplo de programación del lado del servidor.
- **Código máquina:** instrucciones que ejecuta directamente el procesador.

## 8. Autoevaluación

> [!question]- 1. ¿Qué diferencia existe entre programación declarativa e imperativa?
> La declarativa especifica el resultado; la imperativa describe el procedimiento.

> [!question]- 2. ¿Por qué SQL se considera declarativo en sus consultas?
> Porque se indican los datos deseados y el gestor decide cómo recuperarlos.

> [!question]- 3. ¿Qué función desempeñan SELECT, FROM y WHERE?
> Seleccionar información, identificar la tabla de origen y establecer condiciones, respectivamente.

> [!question]- 4. ¿Dónde se interpretan HTML y CSS en el ejemplo de la tutoría?
> En el navegador del cliente.

> [!question]- 5. ¿Por qué no se ve normalmente el código PHP al inspeccionar una página?
> Porque se ejecuta en el servidor, que devuelve el resultado generado.

> [!question]- 6. ¿Qué ocurre cuando se realiza una búsqueda en una tienda online?
> El cliente envía una petición, el servidor procesa la búsqueda y devuelve los resultados.

> [!question]- 7. ¿Qué diferencia hay entre un servidor web local y uno remoto?
> Su ubicación respecto al usuario; ambos pueden desempeñar la función de servidor.

> [!question]- 8. ¿Qué servidores web se mencionan o identifican en la explicación?
> Apache, Nginx y el servidor de Microsoft (IIS).

> [!question]- 9. ¿Qué código ejecuta directamente el procesador?
> Código máquina.

> [!question]- 10. ¿Qué genera javac al compilar un archivo Java?
> Bytecode en archivos .class, que ejecuta la JVM. Esta pregunta pertenece a la ampliación didáctica.

## 9. Indicaciones del profesor

- Revisar la clasificación y los ejemplos de lenguajes de programación.
- Leer el apartado sobre ejecución de programas antes de la tutoría.
- Utilizar la tutoría para resolver dudas sobre las tipologías de lenguajes.

## 10. Apuntes relacionados

- [[ED - T1 - Lenguajes informaticos, YAML y Netplan]]

> [!summary] Conclusión
> Comprender los paradigmas, el lugar de ejecución y la transformación del código fuente permite entender cómo se desarrolla y ejecuta una aplicación. En una aplicación web, cliente y servidor colaboran para presentar información y procesar datos.

---
**Fuente:** transcripción de la tutoría facilitada por el estudiante. Se han eliminado digresiones, normalizado términos técnicos y marcado las ampliaciones y precisiones complementarias. La adscripción al Tema 1 se basa en el índice del módulo y la continuidad temática.
