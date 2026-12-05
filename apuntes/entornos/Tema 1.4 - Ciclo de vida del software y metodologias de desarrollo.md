---
title: "Ciclo de vida del software y metodologías de desarrollo"
asignatura: Entornos de Desarrollo
curso: 1.º DAM
tema: 1
unidad: Desarrollo de software
tags:
  - DAM
  - entornos-de-desarrollo
  - ciclo-de-vida
  - scrum
  - examen
---

# Tema 1 — Ciclo de vida del software y metodologías de desarrollo

> [!abstract] Resumen
> El desarrollo de software no termina cuando el código funciona. Es necesario comprobar su comportamiento bajo carga, implantarlo, formar a los usuarios y mantenerlo. Los modelos de desarrollo organizan estas actividades de manera lineal o iterativa.

## 1. Pruebas de software

El profesor propone simular situaciones de elevada demanda para observar cómo reacciona el código:

- Generar 4.000 eventos simultáneos.
- Simular 5.000 usuarios inscritos en un mismo evento.
- Crear 20 eventos simultáneos, incluso solapados.

Estas cifras son ejemplos didácticos, no resultados de pruebas reales.

| Concepto | Finalidad |
|---|---|
| Pruebas de carga | Evaluar el comportamiento ante una determinada demanda. |
| Pruebas de concurrencia | Comprobar operaciones que se ejecutan simultáneamente. |
| Pruebas de estrés | Evaluar el comportamiento al superar los límites previstos. |

> [!note] Ampliación didáctica
> Las denominaciones anteriores precisan los ejemplos de la clase. Se pueden medir tiempos de respuesta, tasa de errores y consumo de recursos. La concurrencia también puede revelar inconsistencias en los datos.

## 2. Implantación del software

La **implantación** consiste en introducir el software en su entorno real de funcionamiento.

El profesor relata una migración bancaria como ejemplo de la necesidad de coordinar equipos y mantener la continuidad del servicio. Los detalles históricos de la anécdota no se han verificado.

Aspectos relevantes:

- Migración y sustitución de sistemas anteriores.
- Coordinación del personal técnico.
- Continuidad del servicio durante el cambio.
- Adaptación de los usuarios al nuevo sistema.
- Verificación de que el sistema funciona correctamente tras el cambio.

> [!important] Para el examen
> Una aplicación puede superar las pruebas y, aun así, requerir una implantación cuidadosamente planificada para funcionar en producción.

## 3. Documentación y formación de usuarios

Los usuarios finales no tienen por qué poseer conocimientos de programación. Por ello, deben disponer de instrucciones claras, adaptadas a sus tareas.

Los manuales deben explicar:

- Cómo realizar las operaciones habituales.
- Qué hacer ante errores.
- Cómo anular una operación o volver atrás, cuando el sistema lo permita.
- Cómo utilizar las nuevas funcionalidades.

La formación puede incluir cursos y prácticas en entornos de simulación antes de utilizar el sistema real.

## 4. Mantenimiento del software

El ciclo de vida de una aplicación puede durar meses o años, o limitarse a una necesidad puntual. El mantenimiento permite que siga siendo útil durante su vida operativa.

### 4.1. Tipos de mantenimiento

> [!note] Ampliación didáctica
> Esta clasificación complementa la explicación del profesor; no se enumera explícitamente en la transcripción.

| Tipo | Objetivo | Ejemplo |
|---|---|---|
| Correctivo | Corregir errores | Reparar un fallo de inscripción. |
| Adaptativo | Adaptarse a cambios externos | Compatibilidad con un nuevo sistema operativo. |
| Perfectivo | Mejorar funcionalidades o rendimiento | Optimizar una consulta. |
| Preventivo | Reducir problemas futuros | Refactorizar código difícil de mantener. |

### 4.2. Mantenimiento como modelo de negocio

El profesor destaca que desarrollar una aplicación no es necesariamente la única fuente de ingresos. También puede establecerse un contrato de mantenimiento periódico.

Ejemplo ilustrativo de la clase: cuota mensual de 150 €, hasta 10 servicios incluidos y 50 € por servicio adicional. Son cantidades hipotéticas, no tarifas recomendadas ni precios de mercado.

La reutilización y adaptación de una solución a otros clientes puede reducir el esfuerzo de desarrollo posterior.

## 5. Ciclo de vida clásico

El profesor señala que el modelo clásico presenta una estructura lineal que no siempre refleja la realidad de los proyectos.

> [!note] Esquema complementario
> La transcripción empieza en la fase de pruebas y no enumera todas las fases anteriores. El siguiente esquema es una representación simplificada para situar las fases explicadas.

```mermaid
flowchart TD
    A[Análisis de requisitos] --> B[Diseño]
    B --> C[Implementación o codificación]
    C --> D[Pruebas]
    D --> E[Implantación]
    E --> F[Mantenimiento]
```

La limitación principal de una secuencia estrictamente lineal es que durante el desarrollo pueden aparecer errores, cambios de requisitos o necesidades que obliguen a revisar fases anteriores.

## 6. Modelo en espiral y desarrollo iterativo

El profesor describe un modelo cíclico, al que llama «modelo del caracol», en el que se vuelve a revisar el análisis tras completar un ciclo de trabajo.

```mermaid
flowchart LR
    A[Análisis] --> B[Diseño]
    B --> C[Desarrollo]
    C --> D[Evaluación]
    D --> A
```

> [!note] Precisión terminológica
> El diagrama representa la idea iterativa expuesta en clase, no todas las características formales del modelo en espiral. En su formulación clásica, este modelo concede especial importancia a la evaluación y gestión de riesgos en cada ciclo.

El número de iteraciones depende de las necesidades del proyecto. No se trata necesariamente de repetir indefinidamente todas las tareas con idéntico esfuerzo.

| Modelo clásico lineal | Desarrollo iterativo |
|---|---|
| Fases predominantemente secuenciales | Ciclos sucesivos de revisión y mejora |
| Menor flexibilidad ante cambios en una aplicación estricta | Permite incorporar cambios entre ciclos |

## 7. Scrum y Trello

El profesor recomienda estudiar Scrum, consultar el vídeo final del capítulo y utilizar Trello para comprender la organización del trabajo. Advierte que puede aparecer una pregunta tipo test y que Scrum no tiene por qué ser adecuado para todos los proyectos.

> [!info] Ampliación didáctica para el examen
> Scrum es un marco de trabajo ágil. Los conceptos siguientes complementan la transcripción, que remite su estudio al material del módulo.

| Término | Significado |
|---|---|
| Sprint | Ciclo de trabajo de duración fija, de un mes o menos. |
| Product Backlog | Lista ordenada de trabajo necesario para el producto. |
| Sprint Backlog | Objetivo del Sprint, elementos seleccionados y plan de trabajo. |
| Incremento | Resultado utilizable que cumple la definición de terminado. |
| Product Owner | Responsable de maximizar el valor del producto. |
| Scrum Master | Responsable de establecer Scrum y favorecer la eficacia del equipo. |
| Developers | Profesionales que crean el incremento. |

Trello es una herramienta de gestión visual que puede apoyar el trabajo del equipo. Utilizar Trello no equivale por sí solo a aplicar Scrum.

### Ejemplo aplicado a una práctica de DAM

Un tablero sencillo para un simulador de dados puede tener las columnas Pendiente, En curso, Revisión y Terminado. Cada tarjeta representa una tarea, por ejemplo implementar `Math.random()`, probar la clase `Random` o documentar los resultados.

## 8. Conceptos clave para el examen

- **Pruebas:** verificar el comportamiento del software antes de su uso real.
- **Implantación:** introducir el sistema en producción.
- **Mantenimiento:** conservar y mejorar el software durante su vida operativa.
- **Ciclo de vida:** conjunto de actividades que abarcan el desarrollo y la evolución del software.
- **Iteración:** repetición de un ciclo de trabajo para revisar o mejorar el producto.
- **Scrum:** marco de trabajo ágil basado en Sprints.
- **Trello:** herramienta de organización visual de tareas.

## 9. Autoevaluación

> [!question]- 1. ¿Qué prueba realizarías para evaluar 5.000 inscripciones simultáneas?
> Una prueba de carga con usuarios concurrentes.

> [!question]- 2. ¿Qué es la implantación?
> La puesta en funcionamiento del software en su entorno real.

> [!question]- 3. ¿Por qué es necesaria la formación de usuarios?
> Para que puedan utilizar correctamente el sistema y resolver situaciones habituales sin conocimientos técnicos especializados.

> [!question]- 4. ¿Qué tipo de mantenimiento corrige errores?
> El mantenimiento correctivo.

> [!question]- 5. ¿Qué tipo de mantenimiento permite adaptar una aplicación a un nuevo sistema operativo?
> El mantenimiento adaptativo.

> [!question]- 6. ¿Cuál es la principal limitación de un modelo estrictamente lineal?
> La dificultad para gestionar cambios que requieren volver a fases anteriores.

> [!question]- 7. ¿Qué diferencia al desarrollo iterativo del lineal?
> El desarrollo iterativo revisa y mejora el producto mediante ciclos sucesivos.

> [!question]- 8. ¿Qué es un Sprint?
> Un ciclo de trabajo de duración fija, de un mes o menos, dentro de Scrum.

> [!question]- 9. ¿Es Trello una metodología de desarrollo?
> No. Es una herramienta de gestión de tareas que puede apoyar distintas metodologías y marcos de trabajo.

> [!question]- 10. ¿Termina el ciclo de vida cuando la aplicación se implanta?
> No. Habitualmente continúa con el mantenimiento y la evolución hasta su retirada.

## 10. Indicaciones del profesor

- Revisar el apartado 4.2 del material del Tema 1 (su título exacto no se identifica en la transcripción).
- Estudiar los modelos alternativos del ciclo de vida.
- Repasar Scrum y el vídeo de Trello, especialmente de cara al examen tipo test.
- Tema 1 finalizado.
- Próximo tema: instalación y uso de entornos de desarrollo, creación de una máquina virtual con Ubuntu y pruebas de herramientas como NetBeans, Eclipse, IntelliJ IDEA y Visual Studio Code.

## 11. Apuntes relacionados

- [[ED - T1 - Lenguajes informaticos, YAML y Netplan]]
- [[ED - T1 - Paradigmas de programacion y arquitectura cliente-servidor]]
- [[ED - T1 - Bytecode, JVM y portabilidad]]

> [!summary] Conclusión
> El éxito de una aplicación depende tanto de su desarrollo como de sus pruebas, implantación, documentación y mantenimiento. Los modelos iterativos permiten revisar el trabajo cuando surgen nuevas necesidades.

---
Fuente: transcripción de la tutoría facilitada por el estudiante. Se han eliminado digresiones y se han identificado expresamente las ampliaciones técnicas. No se han verificado las anécdotas históricas ni las cifras comerciales del profesor.
