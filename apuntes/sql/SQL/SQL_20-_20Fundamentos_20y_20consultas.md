---
title: "SQL — Fundamentos y consultas"
asignatura: "Entornos de Desarrollo"
tema: 1
tags:
  - DAM
  - SQL
  - bases-de-datos
  - entornos-de-desarrollo
aliases:
  - SQL
  - Structured Query Language
---

# SQL — Fundamentos y consultas

> [!abstract] Objetivos
> Comprender el modelo relacional, diseñar tablas sencillas y utilizar SQL para consultar, insertar, modificar y eliminar datos de forma segura.

## 1. Conceptos fundamentales

SQL (Structured Query Language) es un lenguaje declarativo: especificamos **qué resultado queremos**, no el algoritmo que debe ejecutarse para obtenerlo.

| Concepto | Definición |
|---|---|
| Base de datos | Conjunto organizado de datos. |
| SGBD | Sistema gestor de bases de datos, como PostgreSQL, MySQL o SQLite. |
| Tabla | Conjunto de filas y columnas. |
| Registro | Fila que representa una entidad o hecho. |
| Campo | Columna que representa un atributo. |
| Clave primaria (PK) | Identifica de forma única cada fila; no admite NULL. |
| Clave foránea (FK) | Referencia una clave de otra tabla o de la misma tabla. |
| NULL | Ausencia de valor conocido o aplicable; no equivale a cero ni a una cadena vacía. |

### Arquitectura cliente-servidor

```mermaid
graph LR
    A[Cliente / aplicación Java] -->|Consulta SQL| B[SGBD]
    B --> C[(Base de datos)]
    C --> B
    B -->|Resultado| A
```

SQLite, a diferencia de PostgreSQL o MySQL, normalmente funciona como motor integrado sin servidor independiente.

## 2. Familias de instrucciones SQL

| Familia | Finalidad | Instrucciones |
|---|---|---|
| DDL | Definir estructuras | CREATE, ALTER, DROP |
| DML | Manipular datos | INSERT, UPDATE, DELETE |
| DQL | Consultar datos | SELECT |
| DCL | Controlar permisos | GRANT, REVOKE |
| TCL | Gestionar transacciones | COMMIT, ROLLBACK, SAVEPOINT |

La clasificación DQL es habitual en enseñanza; algunas clasificaciones incluyen SELECT dentro de DML.

## 3. Tipos de datos

| Tipo | Ejemplo | Uso |
|---|---|---|
| INTEGER | 25 | Enteros |
| DECIMAL(10,2) | 125.50 | Importes exactos en motores con soporte decimal |
| VARCHAR(100) | 'Ana' | Texto variable |
| DATE | '2026-12-05' | Fecha |
| BOOLEAN | TRUE | Valor lógico |

> [!note] Dialectos
> Los ejemplos principales utilizan SQL común a PostgreSQL y MySQL. SQLite tiene reglas de tipos distintas; BOOLEAN, DATE y DECIMAL no se comportan necesariamente igual. La sintaxis de autoincremento, permisos y algunas funciones depende del SGBD.

## 4. Base de datos de prácticas

Utilizaremos alumnos, asignaturas y matrículas. Una asignatura puede tener muchos alumnos y un alumno puede cursar muchas asignaturas.

```mermaid
erDiagram
    ALUMNOS ||--o{ MATRICULAS : realiza
    ASIGNATURAS ||--o{ MATRICULAS : incluye
    ALUMNOS {
        int id_alumno PK
        string nombre
        string email
        string ciudad
    }
    ASIGNATURAS {
        int id_asignatura PK
        string nombre
    }
    MATRICULAS {
        int id_alumno PK, FK
        int id_asignatura PK, FK
        decimal nota
    }
```

### Crear tablas (DDL)

```sql
CREATE TABLE alumnos (
    id_alumno INTEGER PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    ciudad VARCHAR(100)
);

CREATE TABLE asignaturas (
    id_asignatura INTEGER PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE matriculas (
    id_alumno INTEGER NOT NULL,
    id_asignatura INTEGER NOT NULL,
    nota DECIMAL(4,2) CHECK (nota BETWEEN 0 AND 10),
    PRIMARY KEY (id_alumno, id_asignatura),
    FOREIGN KEY (id_alumno) REFERENCES alumnos(id_alumno),
    FOREIGN KEY (id_asignatura) REFERENCES asignaturas(id_asignatura)
);
```

### Insertar datos (DML)

```sql
INSERT INTO alumnos (id_alumno, nombre, email, ciudad) VALUES
    (1, 'Ana', 'ana@example.com', 'Mataró'),
    (2, 'Marc', 'marc@example.com', 'Barcelona'),
    (3, 'Laura', 'laura@example.com', 'Mataró'),
    (4, 'Pau', 'pau@example.com', NULL);

INSERT INTO asignaturas VALUES
    (1, 'Programación'),
    (2, 'Bases de datos'),
    (3, 'Entornos de Desarrollo');

INSERT INTO matriculas VALUES
    (1, 1, 8.50), (1, 2, 9.00),
    (2, 1, 4.50), (2, 2, 7.00),
    (3, 2, NULL);
```

## 5. SELECT: consultar datos

```sql
SELECT * FROM alumnos;
SELECT nombre, ciudad FROM alumnos;
SELECT DISTINCT ciudad FROM alumnos;
SELECT nombre AS alumno FROM alumnos;
```

### WHERE: filtrar resultados

```sql
SELECT * FROM matriculas WHERE nota >= 5;
SELECT * FROM alumnos WHERE ciudad = 'Mataró';
SELECT * FROM matriculas WHERE nota BETWEEN 5 AND 9;
SELECT * FROM alumnos WHERE ciudad IN ('Mataró', 'Barcelona');
SELECT * FROM alumnos WHERE nombre LIKE 'A%';
SELECT * FROM alumnos WHERE ciudad IS NULL;
```

| Operador | Significado |
|---|---|
| =, <> | Igual, distinto |
| >, >=, <, <= | Comparaciones |
| AND, OR, NOT | Operadores lógicos |
| BETWEEN | Intervalo inclusivo |
| IN | Pertenencia a un conjunto |
| LIKE | Patrón: `%` varios caracteres, `_` uno |
| IS NULL | Comprueba la ausencia de valor |

AND tiene mayor precedencia que OR. Utiliza paréntesis para evitar ambigüedades.

```sql
SELECT * FROM matriculas
WHERE id_asignatura = 2 AND (nota >= 7 OR nota IS NULL);
```

> [!warning] Error frecuente
> `nota = NULL` no comprueba correctamente los valores nulos. Utiliza `nota IS NULL` o `nota IS NOT NULL`. Las comparaciones ordinarias con NULL producen UNKNOWN.

### Ordenación y límite

```sql
SELECT * FROM matriculas
WHERE nota IS NOT NULL
ORDER BY nota DESC, id_alumno ASC
LIMIT 3;
```

LIMIT funciona en PostgreSQL, MySQL y SQLite; otros motores pueden utilizar FETCH FIRST o TOP.

## 6. Funciones de agregación

```sql
SELECT COUNT(*) AS total_alumnos FROM alumnos;
SELECT COUNT(nota) AS notas_registradas FROM matriculas;
SELECT AVG(nota) AS media, MIN(nota) AS minima,
       MAX(nota) AS maxima, SUM(nota) AS suma
FROM matriculas;
```

COUNT(*) cuenta filas, mientras que COUNT(columna) excluye valores NULL. AVG, MIN, MAX y SUM también ignoran NULL.

### GROUP BY y HAVING

```sql
SELECT id_asignatura, AVG(nota) AS media
FROM matriculas
GROUP BY id_asignatura
HAVING AVG(nota) >= 5
ORDER BY media DESC;
```

- WHERE filtra filas antes de agrupar.
- GROUP BY forma grupos.
- HAVING filtra grupos después de la agregación.

## 7. JOIN: relacionar tablas

```sql
SELECT a.nombre AS alumno, s.nombre AS asignatura, m.nota
FROM matriculas AS m
INNER JOIN alumnos AS a ON a.id_alumno = m.id_alumno
INNER JOIN asignaturas AS s ON s.id_asignatura = m.id_asignatura;
```

| JOIN | Resultado |
|---|---|
| INNER JOIN | Solo coincidencias |
| LEFT JOIN | Todas las filas de la izquierda y sus coincidencias |
| RIGHT JOIN | Todas las filas de la derecha y sus coincidencias |
| FULL OUTER JOIN | Filas coincidentes y no coincidentes de ambos lados |
| CROSS JOIN | Producto cartesiano |

No todos los motores admiten todos los tipos de JOIN directamente (por ejemplo, MySQL no admite FULL OUTER JOIN nativo).

### Alumnos sin matrícula

```sql
SELECT a.nombre
FROM alumnos AS a
LEFT JOIN matriculas AS m ON a.id_alumno = m.id_alumno
WHERE m.id_alumno IS NULL;
```

Resultado: Pau.

## 8. Subconsultas y EXISTS

```sql
SELECT * FROM matriculas
WHERE nota > (SELECT AVG(nota) FROM matriculas);

SELECT a.nombre FROM alumnos AS a
WHERE EXISTS (
    SELECT 1 FROM matriculas AS m
    WHERE m.id_alumno = a.id_alumno AND m.nota >= 5
);
```

## 9. UPDATE y DELETE

```sql
UPDATE matriculas
SET nota = 5.00
WHERE id_alumno = 2 AND id_asignatura = 1;

DELETE FROM matriculas
WHERE id_alumno = 3 AND id_asignatura = 2;
```

> [!danger] Precaución
> UPDATE o DELETE sin WHERE puede modificar o eliminar todas las filas. Comprueba primero el filtro con SELECT. Ejecuta estos ejemplos después de los ejercicios o deshaz los cambios con una transacción.

## 10. ALTER, DROP y restricciones

```sql
ALTER TABLE alumnos ADD COLUMN telefono VARCHAR(20);
```

- PRIMARY KEY: unicidad e identificación.
- FOREIGN KEY: integridad referencial.
- UNIQUE: evita duplicados según las reglas de NULL del motor.
- NOT NULL: exige valor.
- CHECK: restringe valores aceptables.
- DEFAULT: establece un valor por defecto.

DROP TABLE elimina la tabla y su estructura. DELETE elimina filas. TRUNCATE elimina todas las filas en motores que lo admiten; sus efectos transaccionales dependen del SGBD.

## 11. Transacciones y ACID

```sql
START TRANSACTION;
UPDATE matriculas SET nota = 10
WHERE id_alumno = 1 AND id_asignatura = 2;
ROLLBACK;
```

Para confirmar los cambios se utiliza COMMIT. En SQLite se utiliza BEGIN en lugar de START TRANSACTION. En MySQL se requiere un motor transaccional, como InnoDB.

| ACID | Significado |
|---|---|
| Atomicidad | Todas las operaciones de una transacción se confirman o se deshacen juntas. |
| Consistencia | Una transacción correcta conserva las restricciones de integridad. |
| Aislamiento | Controla la interferencia entre transacciones concurrentes. |
| Durabilidad | Los cambios confirmados sobreviven a los fallos previstos por el sistema. |

## 12. Normalización

- **1FN:** valores atómicos y ausencia de grupos repetidos.
- **2FN:** 1FN y ausencia de dependencias parciales de atributos no clave respecto de claves candidatas compuestas.
- **3FN:** evita dependencias transitivas problemáticas de atributos no clave; formalmente, para cada dependencia funcional no trivial X → A, X es superclave o A es atributo primo.

Separar alumnos, asignaturas y matrículas evita repetir los nombres de las asignaturas en cada matrícula.

## 13. Índices y vistas

```sql
CREATE INDEX idx_matriculas_asignatura
ON matriculas(id_asignatura);

CREATE VIEW alumnos_aprobados AS
SELECT id_alumno, id_asignatura, nota
FROM matriculas WHERE nota >= 5;

SELECT * FROM alumnos_aprobados;
```

Un índice puede acelerar búsquedas y JOIN, pero ocupa espacio y puede ralentizar escrituras. Una vista ordinaria representa una consulta guardada, no necesariamente datos almacenados por separado.

## 14. SQL desde Java: JDBC

```java
String sql = "SELECT nombre FROM alumnos WHERE id_alumno = ?";
try (PreparedStatement ps = conexion.prepareStatement(sql)) {
    ps.setInt(1, 1);
    try (ResultSet rs = ps.executeQuery()) {
        while (rs.next()) {
            System.out.println(rs.getString("nombre"));
        }
    }
}
```

El fragmento presupone una conexión JDBC abierta (`conexion`), el driver correspondiente y la gestión de SQLException. PreparedStatement permite parametrizar valores y evita la concatenación insegura de entradas en la consulta.

## 15. Orden lógico de una consulta

```text
FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT
→ DISTINCT → ORDER BY → LIMIT
```

Es un modelo lógico simplificado, no una descripción del plan físico de ejecución del optimizador.

## 16. Ejercicios de autoevaluación

Realiza los ejercicios sobre los datos iniciales, antes de UPDATE y DELETE.

1. Mostrar todos los alumnos de Mataró.
2. Mostrar las matrículas aprobadas, ordenadas por nota descendente.
3. Contar alumnos y notas registradas.
4. Calcular la nota media de cada asignatura con notas registradas.
5. Mostrar los nombres de alumnos y asignaturas matriculadas.
6. Encontrar alumnos sin matrícula.
7. Mostrar las asignaturas sin alumnos matriculados.
8. Identificar matrículas con nota pendiente.
9. Mostrar alumnos con alguna nota superior a la media global.
10. Modificar la nota de Marc en Programación dentro de una transacción y deshacerla.

### Soluciones

```sql
-- 1
SELECT * FROM alumnos WHERE ciudad = 'Mataró';
-- 2
SELECT * FROM matriculas WHERE nota >= 5 ORDER BY nota DESC;
-- 3
SELECT COUNT(*) FROM alumnos;
SELECT COUNT(nota) FROM matriculas;
-- 4
SELECT s.nombre, AVG(m.nota) AS media
FROM asignaturas s JOIN matriculas m ON s.id_asignatura = m.id_asignatura
WHERE m.nota IS NOT NULL
GROUP BY s.id_asignatura, s.nombre;
-- 5
SELECT a.nombre, s.nombre AS asignatura
FROM matriculas m JOIN alumnos a ON m.id_alumno = a.id_alumno
JOIN asignaturas s ON m.id_asignatura = s.id_asignatura;
-- 6
SELECT a.nombre FROM alumnos a LEFT JOIN matriculas m
ON a.id_alumno = m.id_alumno WHERE m.id_alumno IS NULL;
-- 7
SELECT s.nombre FROM asignaturas s LEFT JOIN matriculas m
ON s.id_asignatura = m.id_asignatura WHERE m.id_asignatura IS NULL;
-- 8
SELECT * FROM matriculas WHERE nota IS NULL;
-- 9
SELECT DISTINCT a.nombre FROM alumnos a JOIN matriculas m
ON a.id_alumno = m.id_alumno
WHERE m.nota > (SELECT AVG(nota) FROM matriculas);
-- 10
START TRANSACTION;
UPDATE matriculas SET nota = 6
WHERE id_alumno = 2 AND id_asignatura = 1;
ROLLBACK;
```

Resultados de control: 4 alumnos, 5 matrículas, 4 notas registradas, media global 7.25, Programación 6.50, Bases de datos 8.00. Pau no está matriculado y Entornos de Desarrollo no tiene matrículas.

## 17. Preguntas de examen

| Pregunta | Respuesta |
|---|---|
| ¿Qué diferencia hay entre SQL y Java? | SQL es principalmente declarativo; Java es un lenguaje de propósito general. |
| ¿Qué diferencia hay entre PK y FK? | La PK identifica filas; la FK garantiza referencias válidas. |
| ¿WHERE o HAVING para filtrar una media? | HAVING cuando la media es una agregación del grupo. |
| ¿INNER JOIN o LEFT JOIN para conservar alumnos sin matrícula? | LEFT JOIN desde alumnos. |
| ¿Cómo se comprueba NULL? | IS NULL. |
| ¿Cómo se deshace una transacción no confirmada? | ROLLBACK. |
| ¿Cómo se evita concatenar entradas externas en JDBC? | PreparedStatement con parámetros. |

## 18. Lista de comprobación

- [ ] Distingo DDL, DML, DQL, DCL y TCL.
- [ ] Puedo crear tablas con claves primarias y foráneas.
- [ ] Utilizo SELECT, WHERE y ORDER BY.
- [ ] Distingo WHERE de HAVING.
- [ ] Comprendo INNER JOIN y LEFT JOIN.
- [ ] Sé tratar valores NULL.
- [ ] Comprendo transacciones y ACID.
- [ ] Puedo escribir consultas parametrizadas desde Java.

## 19. Recursos de referencia

- [Documentación de PostgreSQL](https://www.postgresql.org/docs/)
- [Documentación de MySQL](https://dev.mysql.com/doc/)
- [Documentación de SQLite](https://www.sqlite.org/lang.html)
- [Tutorial JDBC de Oracle](https://docs.oracle.com/javase/tutorial/jdbc/)

**Notas relacionadas:** arquitectura cliente-servidor, SGBD, Java y JDBC, modelo entidad-relación.

---

*Material complementario de estudio DAM. No constituye una transcripción ni una reproducción del temario oficial del centro.*
