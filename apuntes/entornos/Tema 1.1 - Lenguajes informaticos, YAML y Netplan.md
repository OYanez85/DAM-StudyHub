---
title: "Lenguajes informáticos, YAML y Netplan"
asignatura: Entornos de Desarrollo
curso: 1.º DAM
tema: 1
unidad: Desarrollo de software
tipo: Apuntes de tutoría
tags:
  - DAM
  - entornos-de-desarrollo
  - linux
  - yaml
  - netplan
  - redes
---

# Tema 1 — Lenguajes informáticos, YAML y Netplan

[[Tema 1 - Desarrollo de software]]

> [!abstract] Resumen
> No todos los lenguajes informáticos son lenguajes de programación. YAML permite representar datos estructurados y configurar sistemas como Ubuntu mediante Netplan. La evolución del software exige actualizar conocimientos y adaptarse a nuevas herramientas.

## 1. Lenguajes informáticos y lenguajes de programación

Un **lenguaje informático** permite expresar información o instrucciones mediante una sintaxis definida que un sistema informático puede interpretar.

Un **lenguaje de programación** permite expresar algoritmos y desarrollar programas.

| Lenguaje | Tipo | Finalidad |
|---|---|---|
| Java | Programación | Desarrollo de aplicaciones |
| Python | Programación | Desarrollo de programas y automatización |
| YAML | Serialización de datos | Representación de datos y configuración |

> [!important] Concepto de examen
> Todos los lenguajes de programación son lenguajes informáticos, pero no todos los lenguajes informáticos son lenguajes de programación. YAML no es, por sí mismo, un lenguaje de programación.

## 2. Linux y evolución tecnológica

Linux se utiliza como base de numerosos sistemas operativos. Ubuntu es una de sus distribuciones y dispone de versiones de escritorio y servidor.

El profesor explica cómo la configuración de red cambió al pasar de versiones antiguas de Ubuntu a Ubuntu 18.04. El método tradicional basado en archivos de configuración de interfaces fue sustituido como método predeterminado por Netplan en las instalaciones habituales correspondientes.

- Método tradicional: configuración mediante `/etc/network/interfaces` e ifupdown.
- Método moderno: Netplan, mediante archivos YAML.
- **Deprecated:** elemento desaconsejado u obsoleto cuyo uso se recomienda abandonar; no implica necesariamente que haya dejado de funcionar.

> [!note] Aprendizaje fundamental
> Una tecnología que funciona en una versión puede cambiar en otra. El desarrollador debe consultar la documentación y adaptar sus conocimientos.

## 3. YAML

**YAML** significa *YAML Ain't Markup Language*. Es un lenguaje de serialización de datos, legible por humanos y utilizado habitualmente en archivos de configuración.

### 3.1. Sintaxis básica

- Las claves y los valores se separan mediante `:`.
- La indentación representa la jerarquía de los datos.
- Se utilizan espacios para indentar, no tabuladores.
- Los elementos de una lista pueden comenzar con `-`.
- Los comentarios comienzan con `#`.

```yaml
aplicacion:
  nombre: MiAplicacion
  version: 1
  lenguajes:
    - Java
    - Python
```

En este ejemplo, `nombre`, `version` y `lenguajes` pertenecen a `aplicacion`. Java y Python son elementos de una lista.

### 3.2. Comparación de la indentación

| Lenguaje | Delimitación de estructuras | Importancia de la indentación |
|---|---|---|
| Java | Llaves `{}` en los bloques | Principalmente legibilidad |
| Python | Indentación de bloques | Obligatoria para definir bloques |
| YAML | Indentación de datos | Obligatoria para expresar jerarquía |

```java
if (activo) {
    System.out.println("Activo");
}
```

```python
if activo:
    print("Activo")
```

```yaml
aplicacion:
  activo: true
```

> [!warning] Error frecuente
> Una indentación incorrecta en YAML puede modificar la estructura de los datos o producir un error de sintaxis. En Python puede modificar los bloques de ejecución o producir un error.

## 4. Netplan

Netplan es una herramienta de configuración de red utilizada en Ubuntu. Permite describir interfaces y parámetros de red mediante archivos YAML, habitualmente situados en `/etc/netplan/`.

### 4.1. Ejemplo de configuración estática

El siguiente ejemplo didáctico reconstruye los parámetros explicados en clase. No es una copia literal del archivo mostrado por el profesor. La ruta predeterminada se expresa mediante `routes` para evitar la antigua opción `gateway4`, actualmente desaconsejada.

```yaml
network:
  version: 2
  ethernets:
    ens33:
      dhcp4: false
      addresses:
        - 192.168.1.50/24
      routes:
        - to: default
          via: 192.168.1.1
      nameservers:
        addresses:
          - 8.8.8.8
          - 8.8.4.4
```

| Parámetro | Significado |
|---|---|
| `network` | Raíz de la configuración de red |
| `version: 2` | Versión del esquema de Netplan |
| `ethernets` | Interfaces Ethernet |
| `ens33` | Nombre de una interfaz de ejemplo |
| `dhcp4: false` | Desactiva DHCP para IPv4 |
| `addresses` | Direcciones IP asignadas |
| `192.168.1.50/24` | Dirección IPv4 y prefijo de red |
| `routes` | Rutas de red |
| `via: 192.168.1.1` | Puerta de enlace de ejemplo |
| `nameservers` | Servidores DNS |

> [!warning] Configuración de ejemplo
> Los nombres de interfaces, direcciones IP y puertas de enlace dependen del equipo y de la red. No copies esta configuración directamente en un sistema real sin comprobar sus parámetros.

### 4.2. Nombres de interfaces

El profesor compara el nombre tradicional `eth0` con nombres modernos como `ens33`. Estos identifican interfaces de red; no son direcciones IP.

## 5. Conceptos básicos de redes

| Concepto | Definición |
|---|---|
| IP | Dirección lógica de una interfaz de red |
| IPv4 | Versión del protocolo IP con direcciones de 32 bits |
| DHCP | Protocolo que permite obtener automáticamente parámetros de red |
| Gateway | Puerta de enlace que permite alcanzar otras redes |
| DNS | Sistema que resuelve nombres de dominio en registros, entre ellos direcciones IP |
| URL | Localizador de un recurso; puede incluir un nombre de dominio |
| `/24` | Prefijo de red de 24 bits, equivalente a la máscara 255.255.255.0 en IPv4 |

### 5.1. DNS

Los servidores DNS permiten utilizar nombres de dominio en lugar de memorizar direcciones IP. El profesor utiliza como ejemplo los servidores públicos de Google, `8.8.8.8` y `8.8.4.4`.

```mermaid
sequenceDiagram
    participant U as Equipo del usuario
    participant D as Servidor DNS
    participant S as Servidor web
    U->>D: Consultar nombre de dominio
    D-->>U: Devolver dirección IP
    U->>S: Solicitar recurso web
    S-->>U: Responder a la solicitud
```

> [!note] Precisión técnica
> DNS resuelve el nombre de dominio, no la URL completa. La rapidez y disponibilidad de un servidor DNS dependen de su infraestructura y de la red; no existe un proveedor universalmente mejor.

## 6. Relación entre conceptos

```mermaid
flowchart TD
    A[Lenguajes informáticos] --> B[Lenguajes de programación]
    A --> C[Serialización de datos]
    B --> D[Java]
    B --> E[Python]
    C --> F[YAML]
    F --> G[Netplan]
    G --> H[Configuración de red en Ubuntu]
    H --> I[IP y DHCP]
    H --> J[Gateway y DNS]
```

## 7. Conceptos clave para el examen

- Diferenciar lenguaje informático y lenguaje de programación.
- Identificar la función de YAML y Netplan.
- Comprender la importancia de la indentación.
- Diferenciar una dirección IP, una interfaz y una puerta de enlace.
- Explicar la finalidad de DHCP y DNS.
- Comprender el significado de *deprecated* y la necesidad de actualizar conocimientos.

## 8. Autoevaluación

> [!question]- 1. ¿Es YAML un lenguaje de programación?
> No. Es un lenguaje de serialización de datos utilizado, entre otras aplicaciones, para configurar sistemas.

> [!question]- 2. ¿Qué función tiene Netplan?
> Describe y gestiona la configuración de red mediante archivos YAML.

> [!question]- 3. ¿Por qué es importante la indentación en YAML?
> Porque determina la estructura jerárquica de los datos.

> [!question]- 4. ¿Qué diferencia existe entre la indentación de Java y Python?
> Java utiliza llaves para delimitar bloques; Python utiliza la indentación.

> [!question]- 5. ¿Qué significa DHCP?
> Dynamic Host Configuration Protocol. Permite obtener automáticamente parámetros de red.

> [!question]- 6. ¿Qué función tiene el gateway?
> Permite enviar tráfico hacia otras redes.

> [!question]- 7. ¿Qué función tiene DNS?
> Resuelve nombres de dominio en registros como las direcciones IP.

> [!question]- 8. ¿Qué significa /24 en una dirección IPv4?
> Que los primeros 24 bits corresponden al prefijo de red.

> [!question]- 9. ¿Qué significa deprecated?
> Que el uso de una característica está desaconsejado, generalmente porque existe una alternativa.

## 9. Organización de la tutoría

En la grabación, el profesor indica que el 12 de octubre no habrá tutoría por ser festivo, aunque habrá material grabado. Recomienda revisar las tutorías porque contienen preguntas y aclaraciones complementarias. Se trata de información relativa a la fecha original de la clase, no de un aviso actual.

## 10. Conclusión

YAML y Netplan ilustran que el desarrollo de software requiere conocer distintos tipos de lenguajes informáticos, además de los lenguajes de programación. La sintaxis, la documentación y la capacidad de adaptarse a cambios tecnológicos son fundamentales.

---
**Fuente:** transcripción de la tutoría facilitada por el estudiante. Los ejemplos de código, definiciones ampliadas y diagramas son complementos didácticos. La asignación al Tema 1 es una clasificación por afinidad temática basada en el índice facilitado; la transcripción no identifica expresamente el número del apartado.
