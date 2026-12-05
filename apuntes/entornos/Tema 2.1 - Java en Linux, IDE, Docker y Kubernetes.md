---
title: "Java en Linux, IDE, Docker y Kubernetes"
modulo: Entornos de Desarrollo
curso: 1º DAM
tema: 2
unidad: Instalación y uso de entornos de desarrollo
tags:
  - DAM
  - entornos-de-desarrollo
  - java
  - linux
  - IDE
  - docker
  - kubernetes
---

# Tema 2 — Java en Linux, IDE, Docker y Kubernetes

> [!abstract] Resumen
> Compilación y ejecución de Java desde Linux, configuración del JDK, uso de diferentes IDE y aproximación a las tecnologías de virtualización y contenedores.

## 1. Compilación y ejecución de Java en Linux

El profesor demuestra la ejecución de una clase Java desde la terminal. Durante la demostración se produce un error al incluir la extensión `.class` en el comando de ejecución; finalmente se utiliza únicamente el nombre de la clase.

### Ejemplo práctico complementario

Archivo `Prueba.java`:

```java
public class Prueba {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}
```

```bash
javac Prueba.java
ls -l
java Prueba
```

| Comando | Función |
|---|---|
| `javac Prueba.java` | Compila el código fuente y genera `Prueba.class`. |
| `java Prueba` | Ejecuta la clase mediante la JVM. |
| `ls -l` | Lista los archivos con información detallada. |
| `clear` | Limpia la pantalla de la terminal. |

> [!warning] Error frecuente
> `java Prueba.class` no es la sintaxis correcta para ejecutar una clase compilada. El lanzador espera el nombre de la clase, no el nombre del archivo `.class`. En Linux deben respetarse las mayúsculas y minúsculas. Si existe un paquete, debe utilizarse el nombre cualificado de la clase y el classpath adecuado.

```mermaid
flowchart TD
    A[Prueba.java] -->|javac| B[Prueba.class]
    B -->|java Prueba| C[JVM]
    C --> D[Hello World]
```

## 2. JDK y entornos de desarrollo

El profesor comprueba si NetBeans detecta el JDK instalado. Crea un proyecto denominado `prueba`, lo ejecuta y observa que funciona correctamente.

### Ampliación didáctica

| Concepto | Definición |
|---|---|
| JDK | Java Development Kit: herramientas para desarrollar y ejecutar aplicaciones Java, incluido el compilador. |
| JVM | Java Virtual Machine: ejecuta bytecode Java. |
| JRE | Entorno de ejecución de Java; concepto que engloba la JVM y bibliotecas de ejecución. |
| IDE | Entorno de desarrollo integrado que reúne edición, compilación, ejecución y depuración. |

Comprobación de las herramientas instaladas:

```bash
java -version
javac -version
```

## 3. IDE y editores en Linux

| Herramienta | Característica |
|---|---|
| Visual Studio Code | Editor extensible; admite desarrollo Java mediante extensiones. |
| Eclipse | IDE con herramientas de desarrollo Java. |
| Apache NetBeans | IDE utilizado por el profesor para crear y ejecutar el proyecto de prueba. |

El profesor deja como trabajo autónomo revisar las instalaciones y probar los entornos. También menciona la posibilidad de integrar Trello con Visual Studio Code, recuperando la práctica del Tema 1. No demuestra esa integración en este fragmento.

### Caso práctico 2

- [ ] Comprobar que Ubuntu funciona correctamente.
- [ ] Verificar la instalación del JDK.
- [ ] Compilar y ejecutar una clase Java desde la terminal.
- [ ] Instalar o configurar Visual Studio Code.
- [ ] Instalar y probar Eclipse.
- [ ] Crear y ejecutar un proyecto en NetBeans.
- [ ] Revisar la posible integración con Trello.
- [ ] Preparar el ejercicio de simulación de dados en los distintos entornos, según el enunciado oficial.

> [!note] La lista es una guía de preparación, no una reproducción del enunciado oficial de entrega. El profesor anuncia que explicará el ejercicio con más detalle en la siguiente sesión.

## 4. Redes de máquinas virtuales

El profesor menciona NAT y Bridge como contenidos que se revisarán en tutoría. Las siguientes definiciones son una ampliación didáctica:

| Modo | Funcionamiento |
|---|---|
| NAT | La máquina virtual accede a redes externas mediante la traducción de direcciones realizada por el sistema de virtualización. |
| Bridge (puente) | La máquina virtual se conecta a la red física como otro equipo, normalmente con su propia dirección IP de esa red. |

## 5. Docker y contenedores

Docker permite construir, distribuir y ejecutar aplicaciones en contenedores. El profesor lo presenta como un entorno controlado para aplicaciones y procesos, en contraste con la virtualización de sistemas operativos completos.

Docker Desktop proporciona una interfaz para trabajar con contenedores en Windows, macOS y Linux.

### Ampliación: máquina virtual frente a contenedor

| Máquina virtual | Contenedor |
|---|---|
| Incluye un sistema operativo invitado con su propio kernel. | Comparte el kernel del entorno anfitrión de contenedores. |
| Virtualiza un equipo. | Aísla procesos y dependencias de aplicaciones. |
| Suele necesitar más recursos. | Suele ser más ligero y rápido de iniciar. |

> [!important] El aislamiento de un contenedor no garantiza seguridad absoluta. Docker Desktop puede utilizar una máquina virtual Linux para ejecutar contenedores Linux, según la plataforma.

## 6. Kubernetes (K8s)

Kubernetes es una plataforma de código abierto para la orquestación de aplicaciones contenerizadas. El profesor la introduce como una tecnología avanzada, posiblemente vinculada a módulos posteriores.

Funciones principales mencionadas:

- Automatización del despliegue.
- Escalado de aplicaciones.
- Gestión del tráfico de red.
- Gestión de contenedores a gran escala.

```mermaid
flowchart TD
    A[Aplicación] --> B[Imagen de contenedor]
    B --> C[Contenedores]
    C --> D[Kubernetes: orquestación]
    D --> E[Despliegue]
    D --> F[Escalado]
    D --> G[Gestión de servicios]
```

> [!tip] Diferencia clave
> Docker facilita la creación y ejecución de contenedores; Kubernetes coordina el despliegue y la gestión de cargas contenerizadas. Kubernetes no requiere Docker Engine como runtime.

## 7. Conceptos clave para el examen

- `javac` compila; `java` ejecuta.
- `.java` contiene código fuente; `.class` contiene bytecode.
- El JDK proporciona las herramientas de desarrollo Java.
- Un IDE facilita el ciclo de desarrollo.
- NAT y Bridge son modos de conexión de red virtual.
- Una máquina virtual y un contenedor no son equivalentes.
- Docker permite trabajar con aplicaciones contenerizadas.
- Kubernetes permite orquestar cargas contenerizadas.

## 8. Autoevaluación

<details>
<summary>1. ¿Qué comando compila Prueba.java?</summary>

`javac Prueba.java`.
</details>

<details>
<summary>2. ¿Cómo se ejecuta Prueba.class si no tiene paquete?</summary>

`java Prueba`, desde un directorio y classpath adecuados.
</details>

<details>
<summary>3. ¿Por qué falla java Prueba.class?</summary>

Porque el lanzador espera el nombre de la clase, sin la extensión `.class`.
</details>

<details>
<summary>4. ¿Cómo se comprueba la versión del compilador Java?</summary>

`javac -version`.
</details>

<details>
<summary>5. ¿Qué IDE utiliza el profesor para comprobar el funcionamiento del JDK?</summary>

Apache NetBeans.
</details>

<details>
<summary>6. ¿Qué diferencia existe entre NAT y Bridge?</summary>

NAT traduce las direcciones de red de la máquina virtual; Bridge la conecta a la red física como otro equipo.
</details>

<details>
<summary>7. ¿Qué es Docker?</summary>

Una tecnología para construir, distribuir y ejecutar aplicaciones mediante contenedores.
</details>

<details>
<summary>8. ¿Qué diferencia existe entre un contenedor y una máquina virtual?</summary>

El contenedor aísla procesos y comparte el kernel del entorno anfitrión; la máquina virtual ejecuta un sistema operativo invitado con su propio kernel.
</details>

<details>
<summary>9. ¿Qué significa K8s?</summary>

Es una abreviatura de Kubernetes.
</details>

<details>
<summary>10. ¿Para qué sirve Kubernetes?</summary>

Para orquestar aplicaciones contenerizadas, automatizando su despliegue, escalado y gestión.
</details>

## 9. Indicaciones del profesor

- Revisar Visual Studio Code, Eclipse y los demás entornos de la unidad.
- Preparar el ejercicio práctico transversal con Programación.
- Revisar el JDK, las máquinas virtuales y los modos NAT y Bridge.
- Consultar las referencias bibliográficas de Editorial ENI si se desea profundizar.

## 10. Apuntes relacionados

- [[ED - T2 - Ubuntu Desktop y maquinas virtuales]]
- [[ED - T1 - Bytecode, JVM y portabilidad]]
- [[ED - T1 - Ciclo de vida del software y metodologias de desarrollo]]

## 11. Conclusiones

El desarrollo Java en Linux puede realizarse desde la terminal o utilizando un IDE. El JDK proporciona las herramientas necesarias para compilar y ejecutar los programas. Las máquinas virtuales permiten preparar entornos completos de trabajo, mientras que los contenedores y Kubernetes introducen formas de desplegar y gestionar aplicaciones.

> [!note] Criterio de elaboración
> Se han eliminado las digresiones y corregido términos mal transcritos. Los ejemplos de código, las definiciones detalladas de NAT y Bridge, la comparación de contenedores y máquinas virtuales y las precisiones sobre Kubernetes son ampliaciones didácticas. La versión exacta de NetBeans instalada en Linux no se identifica inequívocamente y no se demuestra una instalación de Docker ni Kubernetes.
