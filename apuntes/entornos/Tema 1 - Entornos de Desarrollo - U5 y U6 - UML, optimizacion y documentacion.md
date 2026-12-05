---
title: "UML, optimización y documentación del software"
asignatura: "Entornos de Desarrollo"
curso: "1.º DAM"
unidades: [5, 6]
tags:
  - DAM
  - entornos-de-desarrollo
  - UML
  - optimizacion
  - documentacion
---

# U5 y U6 — UML, optimización y documentación del software

## Índice

- [[#1. Unidad 5 — UML]]
- [[#2. Unidad 6 — Optimización del código]]
- [[#3. Documentación del software]]
- [[#4. Conceptos clave para el examen]]
- [[#5. Preguntas de autoevaluación]]
- [[#6. Próxima tutoría]]

## 1. Unidad 5 — UML

**UML (Unified Modeling Language)** significa Lenguaje Unificado de Modelado. Es un lenguaje visual estandarizado por el OMG (Object Management Group) que permite especificar, visualizar y documentar sistemas de software.

No es un lenguaje de programación ni una metodología de desarrollo por sí mismo. Se utiliza especialmente en el análisis y diseño de sistemas orientados a objetos, como los desarrollados en Java, C# o C++.

### 1.1. Finalidad

- Representar gráficamente la estructura y el comportamiento de una aplicación.
- Facilitar el análisis y diseño antes de implementar el código.
- Mejorar la comunicación entre desarrolladores.
- Documentar la arquitectura del software.
- Facilitar la generación de código mediante herramientas compatibles.

### 1.2. Diagramas UML

Como ampliación introductoria, estos son algunos diagramas habituales:

| Diagrama | Finalidad |
|---|---|
| Clases | Representa clases, atributos, métodos y relaciones. |
| Casos de uso | Representa las interacciones entre actores y el sistema. |
| Secuencia | Representa los mensajes entre participantes ordenados temporalmente. |
| Actividades | Representa flujos de trabajo y decisiones. |
| Estados | Representa los estados de un objeto y sus transiciones. |

### 1.3. Relación con Java

Ejemplo complementario de un diagrama de clases, visualizable en Obsidian mediante Mermaid:

```mermaid
classDiagram
    class Persona {
        -String nombre
        +getNombre() String
        +setNombre(String nombre) void
    }
```

Su posible implementación en Java sería:

```java
public class Persona {
    private String nombre;

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }
}
```

> [!important] Idea fundamental
> Un diagrama correctamente diseñado puede facilitar la implementación y la generación automática de código. Sin embargo, el código generado debe revisarse y no sustituye al trabajo de diseño y programación.

## 2. Unidad 6 — Optimización del código

La **optimización del código** consiste en mejorar la eficiencia de una solución informática conservando su comportamiento requerido.

Que un programa funcione no significa necesariamente que esté bien desarrollado.

### 2.1. Criterios de calidad

- Tiempo de ejecución.
- Consumo de CPU y memoria.
- Uso de recursos de almacenamiento.
- Legibilidad y mantenibilidad.
- Corrección de los resultados.

### 2.2. Ejemplo del profesor: cálculo de la letra del NIF

| Característica | Solución A | Solución B |
|---|---:|---:|
| Líneas de código | 8.000 | 6–8 |
| Tiempo de ejecución | 3 minutos | 0,01 segundos |
| Resultado correcto | Sí | Sí |
| Eficiencia ilustrativa | Baja | Alta |

Son cifras hipotéticas utilizadas para explicar el concepto, no resultados de una prueba de rendimiento real.

Como ejemplo complementario, la letra de un DNI numérico puede calcularse en Java mediante el resto de la división entre 23:

```java
String letras = "TRWAGMYFPDXBNJZSQVHLCKE";
int dni = 12345678;
char letra = letras.charAt(dni % 23);
System.out.println(letra); // Z
```

Este fragmento ilustra el algoritmo; no incluye validación completa de entradas ni contempla otros tipos de NIF.

### 2.3. Funcionamiento frente a eficiencia

El profesor utiliza el ejemplo de diferentes medios de transporte para llegar a un mismo destino. Todos pueden conseguir el objetivo, pero sus costes en tiempo y recursos son distintos.

> [!warning] No confundir brevedad con eficiencia
> Un código más corto no es necesariamente más rápido ni consume menos recursos. La eficiencia debe evaluarse mediante mediciones y teniendo en cuenta la complejidad del algoritmo, sin sacrificar innecesariamente la legibilidad.

## 3. Documentación del software

La documentación comprende los recursos que explican cómo funciona, se utiliza, mantiene o modifica una aplicación.

### 3.1. Importancia

- Facilita que otros programadores comprendan el proyecto.
- Permite recuperar y modificar código antiguo.
- Reduce el coste del mantenimiento.
- Facilita la detección y corrección de errores.
- Ayuda a los usuarios a utilizar la aplicación.

### 3.2. Ofuscación del código

La **ofuscación** es la transformación deliberada del código para dificultar su comprensión. No debe confundirse con la optimización ni con un código simplemente mal escrito.

El uso de nombres poco descriptivos y expresiones innecesariamente complejas dificulta la comprensión del programa, aunque no constituye necesariamente una ofuscación deliberada.

```java
// Poco descriptivo
int a = 100;
int b = 21;
double c = a * (1 + b / 100.0);

// Más legible
double precioBase = 100;
double porcentajeIVA = 21;
double precioFinal = precioBase * (1 + porcentajeIVA / 100);
```

### 3.3. Técnicas de documentación

| Técnica | Finalidad |
|---|---|
| Comentarios | Explicar decisiones o fragmentos no evidentes del código. |
| Documentación técnica | Describir arquitectura, componentes y funcionamiento interno. |
| Manual de usuario | Enseñar a utilizar la aplicación. |
| Guía didáctica | Facilitar el aprendizaje mediante ejemplos. |
| Videotutorial | Mostrar visualmente procedimientos concretos. |
| Preguntas frecuentes (FAQ) | Resolver dudas habituales. |

En Java también se puede utilizar **Javadoc** para documentar clases y métodos.

### 3.4. Ejemplo práctico: Clickedu

El profesor destaca Clickedu como ejemplo de aplicación que dispone de recursos explicativos para tareas concretas, como pasar lista o introducir calificaciones de recuperación.

> [!tip] Buena práctica
> Escribir código pensando tanto en quien lo utiliza actualmente como en quien tendrá que mantenerlo en el futuro. Los comentarios deben aportar información útil, no repetir instrucciones evidentes.

## 4. Conceptos clave para el examen

| Concepto | Definición esencial |
|---|---|
| UML | Lenguaje visual estandarizado de modelado de sistemas. |
| Diagrama UML | Representación gráfica de un aspecto del sistema. |
| Generación de código | Obtención de código a partir de modelos mediante herramientas compatibles. |
| Optimización | Mejora de la eficiencia conservando el comportamiento requerido. |
| Legibilidad | Facilidad con la que se comprende el código. |
| Mantenibilidad | Facilidad con la que se corrige, adapta o amplía el software. |
| Ofuscación | Transformación deliberada para dificultar la comprensión del código. |
| Documentación | Información que facilita el uso, comprensión y mantenimiento del software. |

> [!summary] Resumen
> UML permite modelar el software; la optimización mejora su eficiencia; y la documentación facilita su comprensión, utilización y mantenimiento. Las tres actividades contribuyen a la calidad del producto final.

## 5. Preguntas de autoevaluación

> [!question]- ¿Qué significan las siglas UML?
> Unified Modeling Language (Lenguaje Unificado de Modelado).

> [!question]- ¿Es UML un lenguaje de programación?
> No. Es un lenguaje de modelado visual.

> [!question]- ¿Qué organismo estandariza UML?
> Object Management Group (OMG).

> [!question]- ¿Por qué no basta con que un programa funcione?
> Porque también debe ser eficiente, legible y mantenible, entre otros requisitos de calidad.

> [!question]- ¿Un código más corto es siempre más eficiente?
> No. La eficiencia depende del algoritmo, la implementación y los recursos empleados.

> [!question]- ¿Qué diferencia existe entre optimización y ofuscación?
> La optimización busca mejorar la eficiencia; la ofuscación busca dificultar la comprensión del código.

> [!question]- ¿Por qué es importante documentar una aplicación?
> Porque facilita su utilización, mantenimiento, ampliación y transferencia a otros desarrolladores.

> [!question]- ¿Qué técnicas de documentación existen?
> Comentarios, documentación técnica, manuales de usuario, guías didácticas, vídeos y FAQ, entre otras.

## 6. Próxima tutoría

- El profesor anuncia que en la tutoría del día 5 comenzará la Unidad 1.
- Recomienda revisar previamente el material introductorio.
- Advierte que posiblemente no se alcance a desarrollar toda la Unidad 6.

No se especifica el mes ni el nombre de la herramienta UML que se utilizará.

---

*Fuente: transcripción de la tutoría. Los diagramas, ejemplos Java, definiciones precisadas y preguntas de autoevaluación se han añadido como apoyo didáctico. No constituyen una reproducción literal del temario oficial.*
