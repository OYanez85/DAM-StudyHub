---
title: "Cortocircuito, simulación de dados y exportación de proyectos"
asignatura: Entornos de Desarrollo
curso: 1.º DAM
tema: 2
tags:
  - DAM
  - entornos-de-desarrollo
  - java
  - operadores-logicos
  - pruebas
  - IDE
tipo: apuntes
---

# Tema 2 — Cortocircuito, simulación de dados y exportación de proyectos

> [!abstract] Resumen
> La tutoría finaliza el Tema 2 mediante una demostración de un algoritmo de dados, la evaluación en cortocircuito y la exportación de proyectos entre entornos de desarrollo. Se insiste en verificar el código guardado antes de compartirlo.

## 1. Evaluación en cortocircuito

La evaluación en cortocircuito (*short-circuit evaluation*) permite evitar la evaluación de una parte de una expresión lógica cuando su resultado ya se conoce.

En Java:

| Operador | Significado | Cuándo se omite el segundo operando |
|---|---|---|
| `&&` | AND lógico | Cuando el primero es `false` |
| `\|\|` | OR lógico | Cuando el primero es `true` |

Java evalúa los operandos de izquierda a derecha. Los paréntesis determinan la agrupación de expresiones, pero no obligan a evaluar un operando que el cortocircuito permite omitir.

### Ejemplo complementario en Java

```java
if (numero != 0 && 100 / numero > 5) {
    System.out.println("Condición cumplida");
}
```

Si `numero` vale cero, la primera condición es falsa y no se realiza la división. Así se evita una división por cero.

```mermaid
flowchart TD
    A[Evaluar condición A] --> B{A es verdadera?}
    B -->|No| C[Resultado falso]
    B -->|Sí| D[Evaluar condición B]
    D --> E[Resultado de B]
```

> [!important] Para el examen
> En `A && B`, si A es falsa, B no se evalúa. En `A || B`, si A es verdadera, B no se evalúa.

## 2. Optimización de expresiones booleanas

El profesor explica que el orden de las condiciones puede aumentar las oportunidades de cortocircuito y evitar comprobaciones innecesarias.

Como ampliación didáctica, si las condiciones son independientes y no tienen efectos secundarios, puede convenir:

- En un AND, comprobar primero una condición barata o con alta probabilidad de ser falsa.
- En un OR, comprobar primero una condición barata o con alta probabilidad de ser verdadera.

> [!warning] Precaución
> Cambiar el orden no siempre es equivalente: puede modificar los efectos secundarios, las excepciones o el comportamiento del programa. La claridad y la corrección tienen prioridad sobre la microoptimización.

## 3. Simulación de un dado

El profesor ejecuta un algoritmo que asigna resultados de impacto a las tiradas. En la transcripción aparecen las categorías fallo, impacto mínimo, impacto máximo y muerte segura. Se observan los ejemplos de tirada 3 (impacto mínimo) y tirada 5 (impacto máximo).

El código original no aparece completo, por lo que no se puede reconstruir con certeza la correspondencia de todos los valores ni el intervalo utilizado. La mención del cero es ambigua y no demuestra que el algoritmo lo genere.

### Ampliación didáctica: dado convencional de seis caras

```java
import java.util.Random;

public class Dado {
    public static void main(String[] args) {
        Random random = new Random();
        int tirada = random.nextInt(6) + 1;
        System.out.println("La tirada es: " + tirada);
    }
}
```

Alternativa:

```java
int tirada = (int) (Math.random() * 6) + 1;
```

Ambas expresiones generan valores enteros entre 1 y 6. Estos ejemplos son complementarios, no una reproducción del código del profesor.

## 4. Validación y pruebas del código

Durante la demostración se producen varias tiradas y el profesor comprueba si aparecen distintos valores. También propone imprimir el valor del dado junto al resultado para facilitar la comprobación.

Una secuencia corta puede contener valores repetidos sin que exista un error en la generación aleatoria.

### Ampliación: estrategia de pruebas

- Comprobar que los valores pertenecen al intervalo previsto.
- Probar de forma controlada cada valor posible y su categoría esperada.
- Ejecutar muchas tiradas para observar su distribución.
- No confundir una prueba estadística con una prueba de la lógica de clasificación.

> [!tip] Relación con el Tema 3
> Separar la generación aleatoria de la clasificación permite probar cada componente de manera independiente.

## 5. Codificación de caracteres

El profesor observa problemas al mostrar caracteres acentuados en la salida del programa.

Como ampliación, conviene comprobar que el archivo fuente, el compilador y la consola utilizan codificaciones compatibles, preferiblemente UTF-8. Por ejemplo:

```bash
javac -encoding UTF-8 Dado.java
java Dado
```

Este comando fija la codificación del fuente durante la compilación, pero no garantiza por sí solo que la terminal muestre correctamente todos los caracteres.

## 6. Exportación e importación de proyectos

El profesor exporta el proyecto desde NetBeans y abre el archivo fuente en otro entorno. Los IDE mencionados incluyen NetBeans, Visual Studio Code e IntelliJ IDEA. Eclipse forma parte de los entornos estudiados en el Tema 2.

El código fuente Java puede reutilizarse en distintos IDE. Sin embargo, la configuración específica de un proyecto no siempre es directamente compatible.

| Elemento | Portabilidad |
|---|---|
| Archivos `.java` | Reutilizables si se conservan paquetes y dependencias |
| `pom.xml` | Facilita la importación de proyectos Maven compatibles |
| Configuración del IDE | Puede requerir adaptación |
| `.class` y `.jar` | Requieren un entorno de ejecución compatible |

### Incidencia de la demostración

La primera exportación no contenía los cambios que el profesor esperaba porque no había guardado correctamente el código. Guardó el proyecto, repitió la exportación y volvió a enviarlo con una aclaración.

```mermaid
flowchart TD
    A[Editar código] --> B[Guardar archivos]
    B --> C[Compilar y ejecutar]
    C --> D{Resultado correcto?}
    D -->|No| A
    D -->|Sí| E[Exportar proyecto]
    E --> F[Abrir y verificar copia exportada]
    F --> G[Compartir archivo]
```

### Lista de comprobación antes de entregar una práctica

- [ ] Guardar todos los archivos.
- [ ] Compilar y ejecutar el programa.
- [ ] Verificar los resultados y los casos límite.
- [ ] Exportar el proyecto con sus fuentes y configuración necesaria.
- [ ] Abrir la copia exportada y comprobar su contenido.
- [ ] Entregar la versión correcta.

## 7. Conceptos clave para el examen

| Concepto | Definición |
|---|---|
| Cortocircuito | Omisión de operandos cuya evaluación ya no es necesaria |
| AND lógico | Verdadero únicamente cuando ambos operandos son verdaderos |
| OR lógico | Verdadero cuando al menos un operando es verdadero |
| Número pseudoaleatorio | Valor generado mediante un algoritmo que simula aleatoriedad |
| UTF-8 | Codificación de caracteres Unicode |
| Exportación | Preparación de una copia transferible de archivos o proyecto |
| Importación | Incorporación de archivos o proyectos a un entorno de desarrollo |

## 8. Autoevaluación

### 1. ¿Cuándo deja de evaluar Java una expresión AND con `&&`?
<details><summary>Respuesta</summary>Cuando el operando izquierdo es falso.</details>

### 2. ¿Cuándo se produce cortocircuito con `||`?
<details><summary>Respuesta</summary>Cuando el operando izquierdo es verdadero.</details>

### 3. ¿Por qué importa el orden de las condiciones?
<details><summary>Respuesta</summary>Porque puede evitar evaluaciones innecesarias y también afectar a excepciones o efectos secundarios.</details>

### 4. ¿Qué diferencia existe entre `&&` y `&` con operandos booleanos?
<details><summary>Respuesta</summary>El primero permite cortocircuito; el segundo evalúa ambos operandos.</details>

### 5. ¿Cómo se genera un dado convencional con Random?
<details><summary>Respuesta</summary>Con random.nextInt(6) + 1.</details>

### 6. ¿Las tiradas repetidas demuestran que un dado está trucado?
<details><summary>Respuesta</summary>No. Las repeticiones son compatibles con la aleatoriedad.</details>

### 7. ¿Por qué conviene imprimir la tirada y su resultado?
<details><summary>Respuesta</summary>Para comprobar que la clasificación corresponde al valor generado.</details>

### 8. ¿Qué puede causar una visualización incorrecta de tildes?
<details><summary>Respuesta</summary>Una incompatibilidad de codificación entre el archivo, las herramientas y la consola.</details>

### 9. ¿Qué debe hacerse antes de exportar un proyecto?
<details><summary>Respuesta</summary>Guardar, compilar, ejecutar y verificar los archivos; posteriormente comprobar la copia exportada.</details>

### 10. ¿Puede reutilizarse el código Java entre diferentes IDE?
<details><summary>Respuesta</summary>Sí, aunque puede ser necesario adaptar la configuración, los paquetes y las dependencias.</details>

## 9. Indicaciones del profesor

- Se da por finalizado el Tema 2.
- Se prevén aproximadamente tres o cuatro sesiones para el Tema 3; es una estimación, no un calendario confirmado.
- Posteriormente se trabajará UML como herramienta gráfica para el análisis y diseño de aplicaciones orientadas a objetos.
- Las dudas pueden plantearse por el buzón o correo electrónico de la asignatura.

## 10. Apuntes relacionados

- [[ED - T2 - Ubuntu Desktop y maquinas virtuales]]
- [[ED - T2 - Java en Linux, IDE, Docker y Kubernetes]]
- [[ED - T1 - Bytecode, JVM y portabilidad]]

> [!summary] Conclusión
> El código debe ser correcto, verificable y transferible. El cortocircuito permite evitar evaluaciones innecesarias; las pruebas ayudan a verificar el comportamiento y la revisión de la exportación evita entregar versiones incompletas.

> [!note] Criterio de elaboración
> Apuntes basados en la transcripción facilitada. Los ejemplos de código, las tablas técnicas y las preguntas de autoevaluación son ampliaciones didácticas. No se dispone del código original completo del dado ni del formato exacto del archivo exportado.
