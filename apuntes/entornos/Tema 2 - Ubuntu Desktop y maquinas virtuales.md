---
title: "Ubuntu Desktop y máquinas virtuales"
asignatura: "Entornos de Desarrollo"
curso: "1.º DAM"
tema: 2
tags:
  - DAM
  - entornos-de-desarrollo
  - linux
  - ubuntu
  - virtualizacion
  - IDE
---

# Tema 2 — Ubuntu Desktop y máquinas virtuales

> [!abstract] Objetivo de la clase
> Preparar una máquina virtual con Ubuntu Desktop para instalar entornos de desarrollo y ejecutar programas en Linux durante el siguiente caso práctico.

## 1. Virtualización y entorno de pruebas

Una máquina virtual permite ejecutar un sistema operativo invitado dentro de un equipo anfitrión, sin tener que sustituir su sistema operativo principal. En esta unidad se utiliza Ubuntu Desktop como entorno de pruebas para los IDE.

### Configuración solicitada por el profesor

| Parámetro | Configuración |
|---|---|
| Sistema operativo invitado | Ubuntu Desktop (versión 24, según la clase) |
| Memoria RAM | 4 GB |
| Disco virtual | 20 GB |
| Red | NAT |
| Usuario de demostración | `ubuntu` |
| Contraseña de demostración | `ubuntu` |

> [!warning] Seguridad
> Las credenciales de la demostración son únicamente un ejemplo de laboratorio. Utiliza una contraseña propia y robusta en una instalación real.

## 2. Instalación de Ubuntu Desktop

La grabación muestra la espera durante la fase de configuración del sistema. El profesor espera que, una vez terminada, aparezca la pantalla de inicio de sesión para introducir el usuario y la contraseña y acceder al escritorio.

El profesor plantea que almacenar la imagen ISO y el disco virtual en el mismo dispositivo podría contribuir a la lentitud. No se confirma la causa del problema.

> [!important] Resultado de la demostración
> La instalación no llega a mostrar un inicio de sesión satisfactorio durante la grabación. No se puede afirmar que haya finalizado correctamente ni que esté definitivamente bloqueada.

### Flujo esperado

```mermaid
flowchart TD
    A[Configurar máquina virtual] --> B[Instalar Ubuntu Desktop]
    B --> C[Configuración del sistema]
    C --> D[Inicio de sesión]
    D --> E[Escritorio de Ubuntu]
    E --> F[Instalación de IDE]
    F --> G[Pruebas de código]
```

## 3. Escritorio de Ubuntu

El profesor muestra una imagen orientativa del escritorio y explica sus herramientas principales.

| Herramienta | Función |
|---|---|
| Navegador | Acceder a páginas web y documentación |
| Explorador de archivos | Gestionar archivos y carpetas |
| Gestor de software | Instalar y actualizar aplicaciones |
| Terminal | Ejecutar comandos |
| Buscador de aplicaciones | Localizar programas instalados |
| Ayuda | Consultar información del sistema |
| Papelera | Gestionar archivos eliminados |

Se mencionan como ejemplos Arduino IDE, BlueJ, Chromium y Blender. Su mención no implica que estén instalados por defecto ni que sean obligatorios para la práctica.

## 4. Kali Linux y ciberseguridad

Kali Linux es una distribución basada en Debian orientada a la seguridad informática. El profesor la presenta como una posible vía de especialización profesional.

| Concepto | Significado |
|---|---|
| Hacking ético | Evaluación autorizada de la seguridad de sistemas |
| Pentesting | Pruebas de penetración para identificar vulnerabilidades |
| Vulnerabilidad | Debilidad que puede comprometer la seguridad |
| Fuerza bruta | Intentos repetidos de adivinar credenciales |
| Inyección SQL | Vulnerabilidad relacionada con el tratamiento inseguro de entradas en consultas SQL |
| Filtración de datos | Exposición no autorizada de información |

> [!note] Alcance
> Kali Linux es una referencia complementaria de la clase, no el sistema operativo solicitado para el caso práctico 2. Las auditorías deben realizarse exclusivamente con autorización y dentro del alcance acordado.

## 5. Caso práctico 2 — Instalación de IDE

Para la siguiente sesión, el alumnado debe disponer de un Ubuntu Desktop operativo dentro de una máquina virtual. Posteriormente se instalarán IDE y se realizarán pruebas con código transversal a la asignatura de Programación.

### Lista de comprobación

- [ ] Configurar la máquina virtual con 4 GB de RAM.
- [ ] Asignar 20 GB de disco virtual.
- [ ] Configurar la red en modo NAT.
- [ ] Completar la instalación de Ubuntu Desktop.
- [ ] Verificar el inicio de sesión.
- [ ] Comprobar el acceso al escritorio.
- [ ] Localizar la terminal y el gestor de software.
- [ ] Preparar el entorno para instalar IDE en la siguiente sesión.

## 6. Ampliación didáctica

Los siguientes conceptos complementan la transcripción; no fueron desarrollados detalladamente en esta grabación.

### Anfitrión, invitado y NAT

- **Host:** sistema operativo del equipo físico.
- **Guest:** sistema operativo ejecutado dentro de la máquina virtual.
- **Hipervisor:** software que permite crear y ejecutar máquinas virtuales.
- **NAT (Network Address Translation):** modalidad de red que permite al invitado comunicarse con redes externas mediante la traducción de direcciones realizada por el entorno de virtualización.

```mermaid
flowchart TD
    A[Equipo físico / Host] --> B[Hipervisor]
    B --> C[Ubuntu Desktop / Guest]
    C --> D[IDE y programas Java]
    C --> E[Red virtual NAT]
    E --> F[Red externa]
```

### Comprobaciones básicas en Ubuntu

Una vez iniciada la sesión, pueden utilizarse estos comandos de diagnóstico, que no modifican la configuración:

```bash
cat /etc/os-release
free -h
df -h
ip addr
```

| Comando | Finalidad |
|---|---|
| `cat /etc/os-release` | Identificar distribución y versión |
| `free -h` | Consultar memoria disponible |
| `df -h` | Consultar uso del almacenamiento |
| `ip addr` | Consultar interfaces y direcciones IP |

## 7. Conceptos clave para el examen

> [!summary] Recordatorio
> - Ubuntu Desktop será el entorno invitado de trabajo.
> - La configuración solicitada es 4 GB de RAM, 20 GB de disco y NAT.
> - El objetivo es instalar y probar IDE en Linux.
> - Kali Linux está orientado a seguridad informática y se basa en Debian.
> - Un pentest es una evaluación de seguridad autorizada.
> - La instalación de la demostración quedó sin confirmar al finalizar la grabación.

## 8. Autoevaluación

> [!question]- 1. ¿Cuál es el sistema operativo elegido para el caso práctico?
> Ubuntu Desktop.

> [!question]- 2. ¿Cuánta memoria RAM debe asignarse a la máquina virtual?
> 4 GB.

> [!question]- 3. ¿Qué capacidad de disco virtual solicita el profesor?
> 20 GB.

> [!question]- 4. ¿Qué modo de conexión de red se solicita?
> NAT.

> [!question]- 5. ¿Qué diferencia existe entre anfitrión e invitado?
> El anfitrión es el sistema del equipo físico; el invitado se ejecuta dentro de la máquina virtual.

> [!question]- 6. ¿Para qué sirve el gestor de software?
> Para instalar y actualizar aplicaciones.

> [!question]- 7. ¿Qué es Kali Linux?
> Una distribución basada en Debian orientada a la seguridad informática.

> [!question]- 8. ¿Qué es un pentest?
> Una prueba de penetración autorizada para evaluar la seguridad e identificar vulnerabilidades.

> [!question]- 9. ¿Se confirma que la instalación terminó correctamente en la grabación?
> No. El profesor finaliza la grabación antes de mostrar el inicio de sesión.

> [!question]- 10. ¿Cuál es el objetivo de la siguiente sesión?
> Instalar IDE y realizar pruebas con código relacionado con Programación.

## 9. Apuntes relacionados

- [[ED - T1 - Lenguajes informaticos, YAML y Netplan]]
- [[ED - T1 - Bytecode, JVM y portabilidad]]
- [[ED - T1 - Ciclo de vida del software y metodologias de desarrollo]]

## 10. Conclusiones

La virtualización facilita disponer de un entorno Linux de pruebas sin sustituir el sistema principal. La prioridad de esta sesión es preparar Ubuntu Desktop y verificar su funcionamiento antes de instalar los IDE del caso práctico 2.

---
**Fuente:** transcripción de la clase de Entornos de Desarrollo proporcionada por el alumno. Se han eliminado las digresiones, normalizado los términos técnicos y separado las ampliaciones didácticas. La versión exacta de Ubuntu y el hipervisor utilizado no quedan identificados de forma inequívoca en este fragmento.
